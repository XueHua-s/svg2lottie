use svg2lottie_core::{compile_svg_to_lottie, CompileError};

#[test]
fn invalid_presentation_attributes_report_the_same_diagnostic_on_every_run() {
    // The public API returns only the first error. Present several invalid
    // attributes out of name order to expose nondeterministic iteration.
    let svg = r#"<svg width="64" height="64" viewBox="0 0 64 64">
  <rect x="10" y="10" width="44" height="44"
        stroke-linecap="nonsense" opacity="junk"
        fill-opacity="not-a-number" stroke-width="also-not-a-number"/>
</svg>"#;

    for run in 1..=50 {
        let error = compile_svg_to_lottie(svg, 60.0).expect_err("invalid presentation attributes");
        assert!(
            matches!(error, CompileError::InvalidSvg(_)),
            "run {run}: {error}"
        );
        assert_eq!(
            error.to_string(),
            "invalid SVG: invalid fill-opacity: not-a-number",
            "diagnostic changed on run {run}"
        );
    }
}

#[test]
fn successful_compiles_are_byte_identical_across_runs() {
    let svg = r#"<svg width="64" height="64" viewBox="0 0 64 64">
  <rect x="10" y="10" width="44" height="44" fill="red" stroke="blue"
        stroke-width="2" stroke-linecap="round" opacity="0.5"/>
</svg>"#;

    let first = compile_svg_to_lottie(svg, 60.0).expect("valid SVG should compile");
    for run in 2..=20 {
        let current = compile_svg_to_lottie(svg, 60.0).expect("valid SVG should compile");
        assert_eq!(first, current, "output JSON changed on run {run}");
    }
}
