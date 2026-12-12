// The native test deliberately runs with a fixed stack; the wasm32-unknown-unknown
// binding cannot spawn threads and is exercised through its JavaScript API.
#![cfg(not(target_arch = "wasm32"))]

use std::{
    thread,
    time::{Duration, Instant},
};

use serde_json::Value;
use svg2lottie_core::{compile_svg_to_lottie, CompileError};

fn nested_svg(groups: usize, rule: &str, outer_class: &str) -> String {
    let mut svg = format!(r#"<svg viewBox="0 0 64 64"><style>{rule}</style>"#);
    svg.push_str(&format!(r#"<g class="{outer_class}">"#));
    svg.push_str(&"<g>".repeat(groups - 1));
    svg.push_str(r#"<rect width="44" height="44"/>"#);
    svg.push_str(&"</g>".repeat(groups));
    svg.push_str("</svg>");
    svg
}

fn compile_nested_groups(groups: usize) -> Result<String, CompileError> {
    // Use a fixed stack so debug and release runs exercise the same budget.
    thread::Builder::new()
        .stack_size(2 * 1024 * 1024)
        .spawn(move || compile_svg_to_lottie(&nested_svg(groups, "", ""), 60.0))
        .expect("spawn compile thread")
        .join()
        .expect("compile thread should not panic")
}

fn assert_depth_rejected(groups: usize) {
    // A stack overflow aborts the test binary instead of returning this error.
    match compile_nested_groups(groups) {
        Err(CompileError::UnsupportedFeature(msg)) => {
            assert!(msg.contains("deeply nested SVG groups"), "{msg}");
        }
        Err(error) => panic!("expected a depth error at {groups} groups, got {error}"),
        Ok(_) => panic!("expected {groups} groups to be rejected"),
    }
}

#[test]
fn accepts_groups_below_depth_limit() {
    for groups in [100, 499] {
        let json = compile_nested_groups(groups)
            .unwrap_or_else(|err| panic!("expected {groups} groups to compile: {err}"));
        let animation: Value = serde_json::from_str(&json).expect("valid JSON");
        let layers = animation["layers"].as_array().expect("Lottie layers");
        assert_eq!(layers.len(), groups + 1, "groups and the leaf shape");
        assert!(layers.iter().any(|layer| layer["ty"] == 4));
    }
}

#[test]
fn rejects_500_nested_groups_with_leaf() {
    assert_depth_rejected(500);
}

#[test]
fn rejects_2000_nested_groups_without_stack_overflow() {
    assert_depth_rejected(2_000);
}

fn rect_fill(json: &str) -> Value {
    let animation: Value = serde_json::from_str(json).expect("valid JSON");
    let layers = animation["layers"].as_array().expect("Lottie layers");
    let rect = layers
        .iter()
        .find(|layer| layer["ty"] == 4)
        .expect("rect layer");
    let fill = rect["shapes"]
        .as_array()
        .expect("rect shapes")
        .iter()
        .find(|shape| shape["ty"] == "fl")
        .expect("rect fill");
    fill["c"]["k"].clone()
}

#[test]
fn unmatched_descendant_selector_cost_is_bounded() {
    // The leading compound never matches. Naive backtracking explores the
    // combinations of eight `g` ancestors among 40 nested groups.
    let svg = nested_svg(40, "x g g g g g g g g rect { fill: red }", "");
    let budget = Duration::from_millis(500);
    let start = Instant::now();
    let json = compile_svg_to_lottie(&svg, 60.0).expect("selector input should compile");
    let elapsed = start.elapsed();
    assert!(
        elapsed < budget,
        "descendant matching took {elapsed:?}, budget {budget:?}"
    );
    assert_eq!(rect_fill(&json), serde_json::json!([0.0, 0.0, 0.0, 1.0]));
}

#[test]
fn distant_descendant_selector_still_matches() {
    let svg = nested_svg(40, ".x g g g g g g g g rect { fill: red }", "x");
    let json = compile_svg_to_lottie(&svg, 60.0).expect("selector input should compile");
    assert_eq!(rect_fill(&json), serde_json::json!([1.0, 0.0, 0.0, 1.0]));
}

#[test]
fn selector_combinator_limit_is_reported_instead_of_dropping_the_rule() {
    let rule = |combinators| format!("{}rect {{ fill: red }}", "g > ".repeat(combinators));
    let accepted = nested_svg(32, &rule(32), "");
    let json = compile_svg_to_lottie(&accepted, 60.0).expect("32 child combinators are supported");
    assert_eq!(rect_fill(&json), serde_json::json!([1.0, 0.0, 0.0, 1.0]));

    let rejected = nested_svg(33, &rule(33), "");
    let error =
        compile_svg_to_lottie(&rejected, 60.0).expect_err("33 combinators exceed the limit");
    assert!(
        matches!(&error, CompileError::UnsupportedFeature(msg) if msg.contains("32 combinators")),
        "expected a selector limit diagnostic, got {error}"
    );
}

#[test]
fn mixed_selector_can_skip_a_nearer_partial_match() {
    let svg = r#"<svg viewBox="0 0 64 64">
  <style>.outer > .candidate rect { fill: red }</style>
  <g class="outer"><g class="candidate"><g><g class="candidate">
    <rect width="44" height="44"/>
  </g></g></g></g>
</svg>"#;
    let json = compile_svg_to_lottie(svg, 60.0).expect("selector input should compile");
    assert_eq!(rect_fill(&json), serde_json::json!([1.0, 0.0, 0.0, 1.0]));
}

#[test]
fn repeated_animation_reports_the_projection_limit_through_the_public_api() {
    let compile = |cycles| {
        let svg = format!(
            r#"<svg viewBox="0 0 8 8"><style>
              rect {{ animation: fade 1ms linear {cycles} }}
              @keyframes fade {{ from {{ opacity: 0 }} to {{ opacity: 1 }} }}
            </style><rect width="8" height="8"/></svg>"#
        );
        compile_svg_to_lottie(&svg, 60.0)
    };
    let json = compile(100).expect("small finite animation");
    let animation: Value = serde_json::from_str(&json).unwrap();
    assert_eq!(animation["layers"][0]["ks"]["o"]["a"], 1);
    let error = compile(21_000).expect_err("excessive projection");
    assert!(matches!(error, CompileError::InvalidTimeline(msg) if msg.contains("20,000")));
}
