use svg2lottie_core::{compile_svg_to_lottie, compile_svg_with_diagnostics, CompileError, Warning};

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

#[test]
fn reports_skipped_subtrees_in_source_order_without_changing_json() {
    let source = r##"<svg viewBox="0 0 20 20">
  <title>Test</title><desc>Ignore</desc><metadata/><style/><defs><text/></defs>
  <path d="M0 0h5v5z"/>
  <text>Pay<tspan>now</tspan></text>
  <g><use href="#badge"/></g>
</svg>"##;
    let result = compile_svg_with_diagnostics(source, 60.).unwrap();
    assert_eq!(result.json, compile_svg_to_lottie(source, 60.).unwrap());
    let data: serde_json::Value = serde_json::from_str(&result.json).unwrap();
    assert!(data["layers"]
        .as_array()
        .unwrap()
        .iter()
        .any(|layer| layer["ty"] == 4));
    assert_eq!(
        result.warnings,
        [
            Warning::SkippedElement {
                element: "text".into(),
                line: 4,
                column: 3
            },
            Warning::SkippedElement {
                element: "use".into(),
                line: 5,
                column: 6
            },
        ]
    );
    assert_eq!(result.omitted_warnings, 0);
}

#[test]
fn warning_limit_and_errors_are_per_compile() {
    let svg = format!(
        "<svg viewBox='0 0 1 1'>{}</svg>",
        "<rect width='0'/>".repeat(40)
    );
    let report = compile_svg_with_diagnostics(&svg, 30.).unwrap();
    assert_eq!(report.warnings.len(), 32);
    assert_eq!(report.omitted_warnings, 8);
    assert_eq!(report.json, compile_svg_to_lottie(&svg, 30.).unwrap());
    let clean = compile_svg_with_diagnostics(include_str!("../fixtures/pulse.svg"), 30.).unwrap();
    assert!(clean.warnings.is_empty());
    assert_eq!(clean.omitted_warnings, 0);
    for (input, fps) in [
        ("<svg>", 60.),
        ("<svg/>", 0.),
        ("<svg viewBox='0 0 1 1'><text/><svg/></svg>", 60.),
    ] {
        assert_eq!(
            compile_svg_with_diagnostics(input, fps)
                .unwrap_err()
                .to_string(),
            compile_svg_to_lottie(input, fps).unwrap_err().to_string()
        );
    }
}
