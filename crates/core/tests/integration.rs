use serde_json::Value;
use svg2lottie_core::{compile_svg_to_lottie, CompileError};

const FPS: f64 = 60.0;
const SPINNER: &str = include_str!("../../../fixtures/spinner.svg");
const CHECKMARK: &str = include_str!("../../../fixtures/checkmark.svg");
const PULSE: &str = include_str!("../../../fixtures/pulse.svg");

fn fixture(svg: &str) -> Value {
    let json = compile_svg_to_lottie(svg, FPS).expect("fixture should compile");
    let animation: Value = serde_json::from_str(&json).expect("compiler should return JSON");
    assert!(animation["v"].as_str().is_some_and(|v| v.starts_with("5.")));
    near(number(&animation["fr"]), FPS);
    near(number(&animation["ip"]), 0.0);
    near(number(&animation["w"]), 64.0);
    near(number(&animation["h"]), 64.0);
    assert!(!array(&animation["layers"]).is_empty());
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
    let animation = fixture(SPINNER);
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
    let animation = fixture(CHECKMARK);
    assert!(
        number(&animation["op"]) > 39.0,
        "final frame remains visible"
    );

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
    let animation = fixture(PULSE);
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
