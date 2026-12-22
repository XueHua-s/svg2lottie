use serde_json::Value;
use svg2lottie_core::{compile_svg_to_lottie, CompileError};

const FPS: f64 = 60.0;
const SPINNER: &str = include_str!("../fixtures/spinner.svg");
const CHECKMARK: &str = include_str!("../fixtures/checkmark.svg");
const PULSE: &str = include_str!("../fixtures/pulse.svg");

fn fixture(svg: &str, fps: f64) -> Value {
    let json = compile_svg_to_lottie(svg, fps).expect("fixture should compile");
    let animation: Value = serde_json::from_str(&json).expect("compiler should return JSON");
    assert!(animation["v"].as_str().is_some_and(|v| v.starts_with("5.")));
    near(number(&animation["fr"]), fps);
    near(number(&animation["ip"]), 0.0);
    near(number(&animation["w"]), 64.0);
    near(number(&animation["h"]), 64.0);
    assert!(!array(&animation["layers"]).is_empty());
    assert_finite_json(&animation, "$");
    animation
}

fn array(value: &Value) -> &[Value] {
    value.as_array().expect("expected a JSON array")
}

fn number(value: &Value) -> f64 {
    value.as_f64().expect("expected a JSON number")
}

fn near(actual: f64, expected: f64) {
    assert!(
        (actual - expected).abs() < 1e-6,
        "expected {expected}, got {actual}"
    );
}

fn assert_finite_json(value: &Value, path: &str) {
    match value {
        // serde_json emits null for non-finite f64s.
        Value::Null => panic!("null at {path}"),
        Value::Number(_) => assert!(number(value).is_finite(), "non-finite number at {path}"),
        Value::Array(items) => {
            for (index, item) in items.iter().enumerate() {
                assert_finite_json(item, &format!("{path}[{index}]"));
            }
        }
        Value::Object(fields) => {
            for (key, field) in fields {
                assert_finite_json(field, &format!("{path}.{key}"));
            }
        }
        Value::Bool(_) | Value::String(_) => {}
    }
}

fn shapes<'a>(items: &'a [Value], ty: &str) -> Vec<&'a Value> {
    items
        .iter()
        .flat_map(|item| match item["it"].as_array() {
            Some(children) => shapes(children, ty),
            None if item["ty"] == ty => vec![item],
            None => Vec::new(),
        })
        .collect()
}

fn keys(property: &Value) -> &[Value] {
    assert_eq!(property["a"], 1, "expected an animated property");
    let keys = array(&property["k"]);
    assert!(keys.len() >= 2);
    assert!(keys
        .windows(2)
        .all(|pair| number(&pair[0]["t"]) < number(&pair[1]["t"])));
    keys
}

fn start_at(keys: &[Value], frame: f64) -> &Value {
    let key = keys
        .iter()
        .find(|key| (number(&key["t"]) - frame).abs() < 1e-6)
        .unwrap_or_else(|| panic!("expected keyframe at {frame}"));
    &array(&key["s"])[0]
}

#[test]
fn spinner_rotates_its_nested_arc_and_animates_trim_offset() {
    let animation = fixture(SPINNER, FPS);
    near(number(&animation["op"]), 84.0);

    let layers = array(&animation["layers"]);
    let arc = layers
        .iter()
        .find(|layer| layer["ty"] == 4)
        .expect("spinner arc shape layer");
    let trim_items = shapes(array(&arc["shapes"]), "tm");
    let [trim] = trim_items.as_slice() else {
        panic!("spinner arc should have Trim Paths");
    };
    let travel = keys(&trim["o"]);
    near(number(start_at(travel, 0.0)), 0.0);
    assert!((number(start_at(travel, 84.0)) - 360.0).abs() < 0.2);
    let visible_percent = number(&trim["e"]["k"]);
    let expected_percent = 100.0 * 48.0 / (48.0 * std::f64::consts::PI);
    assert!((visible_percent - expected_percent).abs() < 0.02);

    let mut ancestor = arc;
    for _ in layers {
        let Some(parent) = ancestor["parent"].as_u64() else {
            break;
        };
        ancestor = layers
            .iter()
            .find(|layer| layer["ind"] == parent)
            .expect("valid Lottie parent index");
        if ancestor["ks"]["r"]["a"] == 1 {
            let rotation = keys(&ancestor["ks"]["r"]);
            near(number(start_at(rotation, 0.0)), 0.0);
            near(number(start_at(rotation, 84.0)), 360.0);
            return;
        }
    }
    panic!("spinner arc should inherit animated rotation");
}

#[test]
fn checkmark_draws_in_order_and_keeps_both_strokes_visible() {
    let animation = fixture(CHECKMARK, FPS);
    near(number(&animation["op"]), 40.0); // Frame 39 remains visible.

    let mut reveals: Vec<_> = array(&animation["layers"])
        .iter()
        .filter_map(|layer| layer["shapes"].as_array())
        .flat_map(|items| shapes(items, "tm"))
        .map(|trim| keys(&trim["e"]))
        .collect();
    assert_eq!(reveals.len(), 2);
    reveals.sort_by(|a, b| {
        number(&a.last().expect("circle key")["t"])
            .total_cmp(&number(&b.last().expect("tick key")["t"]))
    });
    for reveal in &reveals {
        near(number(start_at(reveal, 0.0)), 0.0);
        let final_value = number(&reveal.last().expect("reveal endpoint")["s"][0]);
        assert!(
            (100.0..=103.0).contains(&final_value),
            "expected full visible stroke, got {final_value}"
        );
    }
    assert!(number(start_at(reveals[0], 24.0)) >= 100.0);
    near(number(start_at(reveals[1], 24.0)), 0.0);
    assert!(number(start_at(reveals[1], 39.0)) >= 100.0);
}

#[test]
fn pulse_scales_and_fades_about_its_center_over_an_alternating_cycle() {
    let animation = fixture(PULSE, FPS);
    near(number(&animation["op"]), 78.0);
    let dot = array(&animation["layers"])
        .iter()
        .find(|layer| layer["ty"] == 4)
        .expect("pulse shape layer");
    assert_eq!(shapes(array(&dot["shapes"]), "fl").len(), 1);
    let anchor = array(&dot["ks"]["a"]["k"]);
    near(number(&anchor[0]), 32.0);
    near(number(&anchor[1]), 32.0);

    for (property, from, to) in [("s", 70.0, 100.0), ("o", 40.0, 100.0)] {
        let track = keys(&dot["ks"][property]);
        near(number(start_at(track, 0.0)), from);
        near(number(start_at(track, 39.0)), to);
        near(number(start_at(track, 78.0)), from);
    }
}

#[test]
fn checkmark_keeps_its_final_frame_at_fractional_frame_rates() {
    // The last stroke finishes at 650 ms. The exclusive out point is one
    // frame past the first whole frame that shows the completed stroke.
    for (fps, expected_out) in [(29.97, 21.0), (59.94, 40.0)] {
        let animation = fixture(CHECKMARK, fps);
        near(number(&animation["op"]), expected_out);
    }
}

#[test]
fn prefixed_attributes_do_not_shadow_svg_width_or_class() {
    let svg = r#"<svg xmlns="http://www.w3.org/2000/svg" xmlns:ext="urn:ext"
    ext:width="128" width="64" height="64" viewBox="0 0 64 64">
  <style>.real { fill: red }</style>
  <rect ext:class="other" class="real" width="44" height="44"/>
</svg>"#;
    let animation = fixture(svg, FPS); // Also asserts the unprefixed width (64).
    let [rect] = array(&animation["layers"]) else {
        panic!("expected one rectangle layer");
    };
    let fills = shapes(array(&rect["shapes"]), "fl");
    let [fill] = fills.as_slice() else {
        panic!("expected one fill");
    };
    assert_eq!(fill["c"]["k"], serde_json::json!([1.0, 0.0, 0.0, 1.0]));
}

#[test]
fn prefixed_presentation_attributes_are_ignored() {
    let svg = r#"<svg xmlns="http://www.w3.org/2000/svg" xmlns:ext="urn:ext"
    ext:fill-rule="bogus" width="64" height="64" viewBox="0 0 64 64">
  <rect fill="red" ext:fill="blue" ext:fill-rule="evenodd" width="44" height="44"/>
</svg>"#;
    let animation = fixture(svg, FPS);
    let [rect] = array(&animation["layers"]) else {
        panic!("expected one rectangle layer");
    };
    let fills = shapes(array(&rect["shapes"]), "fl");
    let [fill] = fills.as_slice() else {
        panic!("expected one fill");
    };
    assert_eq!(fill["c"]["k"], serde_json::json!([1.0, 0.0, 0.0, 1.0]));
    near(number(&fill["r"]), 1.0);
}

#[test]
fn rejects_invalid_fps_and_malformed_svg_with_typed_errors() {
    for fps in [0.0, -1.0, f64::INFINITY, f64::NEG_INFINITY, f64::NAN] {
        assert!(matches!(
            compile_svg_to_lottie(SPINNER, fps),
            Err(CompileError::InvalidFps { .. })
        ));
    }
    assert!(matches!(
        compile_svg_to_lottie("<svg>", FPS),
        Err(CompileError::InvalidSvg(_))
    ));
}

#[test]
fn omitted_corner_radius_is_copied_before_each_axis_is_clamped() {
    for (attrs, expected) in [
        (r#"width="10" height="50" rx="20""#, [5., 20.]),
        (r#"width="50" height="10" ry="20""#, [20., 5.]),
        (r#"width="10" height="50" rx="20" ry="3""#, [5., 3.]),
    ] {
        let animation = fixture(
            &format!(r#"<svg width="64" height="64"><rect {attrs}/></svg>"#),
            FPS,
        );
        let vertices = &animation["layers"][0]["shapes"][0]["ks"]["k"]["v"];
        near(number(&vertices[0][0]), expected[0]);
        near(number(&vertices[2][1]), expected[1]);
    }
}

#[test]
fn skipped_elements_preserve_the_supported_subset() {
    let skipped = r##"<defs><circle id="a" r="5"/></defs><use href="#a"/><text>Hi</text>"##;
    let svg = |body: &str| format!(r#"<svg width="64" height="64">{skipped}{body}</svg>"#);
    let empty: Value =
        serde_json::from_str(&compile_svg_to_lottie(&svg(""), FPS).unwrap()).unwrap();
    assert_eq!(empty["layers"], serde_json::json!([]));
    let mixed = fixture(&svg(r#"<circle cx="32" cy="32" r="8"/>"#), FPS);
    assert_eq!(array(&mixed["layers"]).len(), 1);
    assert_eq!(mixed["layers"][0]["ty"], 4);
}

#[test]
fn android_can_read_shape_type_before_its_payload() {
    // ContentModelParser consumes fields until it finds 'ty'. An ordinary
    // value comparison misses an otherwise correct shape with an unreadable path.
    for source in [
        r#"<svg viewBox="0 0 8 8"><path d="M1 1H5V5Z"/></svg>"#,
        SPINNER,
        CHECKMARK,
        include_str!("../fixtures/payment.svg"),
        r#"<svg viewBox="0 0 8 8"><path d="M1 1H5" stroke="red" stroke-dasharray="2 1"/></svg>"#,
    ] {
        let json = compile_svg_to_lottie(source, FPS).unwrap();
        let mut count = 0;
        for kind in ["sh", "st", "fl", "tr", "gr", "tm"] {
            let tag = format!(r#""ty":"{kind}""#);
            let occurrences = json.matches(&tag).count();
            assert_eq!(
                json.matches(&format!("{{{tag}")).count(),
                occurrences,
                "{kind} must start with ty"
            );
            count += occurrences;
        }
        assert!(count > 1);
        assert!(json.contains(r#""ty":"sh""#));
    }
}

#[test]
fn fill_rule_defaults_to_nonzero_and_preserves_inherited_evenodd() {
    let svg = r#"<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
      <style>.css-even { fill-rule: evenodd; } .css-upper { fill-rule: EVENODD; }</style>
      <g id="even-group" fill-rule="evenodd">
        <path id="inherited" d="M0 0 H64 V64 H0 Z M16 16 H48 V48 H16 Z"/>
        <path id="override-nonzero" fill-rule="nonzero" d="M0 0 H64 V64 H0 Z M16 16 H48 V48 H16 Z"/>
        <path id="style-initial" style="fill-rule: initial" d="M0 0 H64 V64 H0 Z M16 16 H48 V48 H16 Z"/>
        <path id="style-unset" style="fill-rule: unset" d="M0 0 H64 V64 H0 Z M16 16 H48 V48 H16 Z"/>
      </g>
      <path id="attribute" fill-rule="evenodd" d="M0 0 H64 V64 H0 Z M16 16 H48 V48 H16 Z"/>
      <path id="inline-style" style="fill-rule: evenodd" d="M0 0 H64 V64 H0 Z M16 16 H48 V48 H16 Z"/>
      <path id="css" class="css-even" d="M0 0 H64 V64 H0 Z M16 16 H48 V48 H16 Z"/>
      <path id="css-upper" class="css-upper" d="M0 0 H64 V64 H0 Z M16 16 H48 V48 H16 Z"/>
      <path id="default" d="M0 0 H64 V64 H0 Z M16 16 H48 V48 H16 Z"/>
    </svg>"#;
    let animation = fixture(svg, FPS);
    let layers = array(&animation["layers"]);
    let rule = |name: &str| {
        let layer = layers
            .iter()
            .find(|layer| layer["ty"] == 4 && layer["nm"] == name)
            .unwrap_or_else(|| panic!("missing {name} shape layer"));
        let fills = shapes(array(&layer["shapes"]), "fl");
        let [fill] = fills.as_slice() else {
            panic!("expected one fill on {name}");
        };
        number(&fill["r"])
    };
    near(rule("inherited"), 2.0);
    near(rule("override-nonzero"), 1.0);
    near(rule("style-initial"), 1.0);
    near(rule("style-unset"), 2.0);
    near(rule("attribute"), 2.0);
    near(rule("inline-style"), 2.0);
    near(rule("css"), 2.0);
    near(rule("css-upper"), 2.0);
    near(rule("default"), 1.0);
}

#[test]
fn rejects_invalid_fill_rule_with_typed_error() {
    let svg = r#"<svg width="16" height="16"><path fill-rule="bogus" d="M0 0 H4 V4 Z"/></svg>"#;
    assert!(matches!(
        compile_svg_to_lottie(svg, FPS),
        Err(CompileError::InvalidSvg(message)) if message.contains("fill-rule")
    ));
}
