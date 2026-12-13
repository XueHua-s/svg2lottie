use super::parse_svg;

#[test]
fn parses_all_fixtures() {
    for name in ["checkmark.svg", "spinner.svg", "pulse.svg"] {
        let p = std::path::Path::new(env!("CARGO_MANIFEST_DIR"))
            .join("fixtures")
            .join(name);
        let s = std::fs::read_to_string(&p).unwrap_or_else(|e| panic!("{}: {e}", p.display()));
        let scene = parse_svg(&s, None).expect(name);
        assert_eq!(scene.width, 64.0);
        assert!(!scene.layers.is_empty(), "{name} layers");
    }
}

#[test]
fn converts_basic_shapes_and_viewbox() {
    let s = r#"<svg width='100' height='50' viewBox='10 20 20 10'><g id='g'><rect id='r' x='1' y='2' width='4' height='5'/><line x1='0' y1='0' x2='2' y2='2'/></g></svg>"#;
    let scene = parse_svg(s, None).unwrap();
    assert_eq!(scene.layers.len(), 3);
    assert_eq!(scene.layers[0].id.as_deref(), Some("g"));
    assert_eq!(scene.layers[1].parent, Some(0));
    assert!((scene.viewport_transform.scale[0] - 5.0).abs() < 1e-9);
}
