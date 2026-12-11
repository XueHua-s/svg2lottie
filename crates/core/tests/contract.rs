//! Output contract: every number in emitted Lottie JSON is finite.
//!
//! JSON has no NaN or Infinity, so `serde_json` writes a non-finite `f64` as
//! `null`, which Lottie players reject or misrender. An input whose values
//! overflow while being lowered must either compile to finite output or fail
//! with a typed input diagnostic; it must never emit `null` (audit defect D1).
//!
//! The overflow can happen after parsing accepted only finite numbers, e.g.
//! when a scale becomes a percentage, a translation is offset by its origin,
//! or a path control point becomes a relative tangent.
use serde_json::Value;
use svg2lottie_core::{compile_svg_to_lottie, CompileError};

fn svg(body: &str) -> String {
    format!(
        r#"<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">{body}</svg>"#
    )
}

/// Compiles `body` and requires finite output or a typed input diagnostic.
fn assert_finite_or_rejected(body: &str) {
    match compile_svg_to_lottie(&svg(body), 60.0) {
        Ok(json) => {
            let animation: Value =
                serde_json::from_str(&json).expect("compiler should return JSON");
            assert_finite(&animation, "$", body);
        }
        Err(err @ (CompileError::InvalidFps { .. } | CompileError::Serialization(_))) => {
            panic!("expected finite output or an input diagnostic for {body}, got {err:?}")
        }
        Err(_) => {}
    }
}

/// Walks the whole document: no value may be `null` or a non-finite number.
fn assert_finite(value: &Value, path: &str, body: &str) {
    match value {
        Value::Null => panic!("null at {path} for {body}"),
        Value::Number(number) => {
            let number = number.as_f64().expect("JSON number");
            assert!(number.is_finite(), "{number} at {path} for {body}");
        }
        Value::Array(items) => {
            for (index, item) in items.iter().enumerate() {
                assert_finite(item, &format!("{path}[{index}]"), body);
            }
        }
        Value::Object(fields) => {
            for (key, field) in fields {
                assert_finite(field, &format!("{path}.{key}"), body);
            }
        }
        Value::Bool(_) | Value::String(_) => {}
    }
}

#[test]
fn static_scale_percentage_overflow_is_finite_or_rejected() {
    // 1e308 is finite, but the Lottie scale percentage (x100) is not.
    assert_finite_or_rejected(r#"<rect width="44" height="44" transform="scale(1e308)"/>"#);
}

#[test]
fn translation_plus_origin_overflow_is_finite_or_rejected() {
    // Both operands are finite; their sum in the emitted position is not.
    assert_finite_or_rejected(
        r#"<rect width="4" height="4" transform="translate(1.7e308,0)" transform-origin="1.7e308 0"/>"#,
    );
}

#[test]
fn path_tangent_overflow_is_finite_or_rejected() {
    // Every coordinate is finite; the relative tangent 1e308 - (-1e308) is not.
    assert_finite_or_rejected(r#"<path d="M-1e308,0 C1e308,0 0,0 1,1"/>"#);
}

#[test]
fn animated_scale_overflow_is_finite_or_rejected() {
    assert_finite_or_rejected(
        r#"<style>.a { animation: s 1s infinite } @keyframes s { to { transform: scale(1e308) } }</style>
        <rect class="a" width="4" height="4"/>"#,
    );
}

#[test]
fn large_finite_translation_stays_finite() {
    let body = r#"<rect width="4" height="4" transform="translate(1e308, 1e308)"/>"#;
    let json = compile_svg_to_lottie(&svg(body), 60.0).expect("finite translation is encodable");
    let animation: Value = serde_json::from_str(&json).expect("compiler should return JSON");
    assert_finite(&animation, "$", body);
    assert_eq!(
        animation["layers"][0]["ks"]["p"]["k"],
        serde_json::json!([1e308, 1e308, 0.0])
    );
}

#[test]
fn singular_matrix_stays_finite() {
    let body = r#"<rect width="4" height="4" transform="matrix(0, 0, 0, 0, 0, 0)"/>"#;
    let json = compile_svg_to_lottie(&svg(body), 60.0).expect("zero scale is encodable");
    let animation: Value = serde_json::from_str(&json).expect("compiler should return JSON");
    assert_finite(&animation, "$", body);
    assert_eq!(
        animation["layers"][0]["ks"]["s"]["k"],
        serde_json::json!([0.0, 0.0, 100.0])
    );
}
