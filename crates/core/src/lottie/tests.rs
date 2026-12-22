use super::*;
use crate::{
    ir::{
        AnimTracks, Animation, AnimationDirection, AnimationTiming, Easing, FillMode, FillRule,
        IterationCount, Keyframe,
    },
    timeline::resolve_timeline,
};
use kurbo::BezPath;

fn layer(name: &str, parent: Option<usize>, path: Option<&str>) -> LayerIr {
    LayerIr {
        id: Some(name.into()),
        parent,
        path: path.map(|d| BezPath::from_svg(d).expect("valid path")),
        fill: Some(FillStyle {
            color: [0.25, 0.5, 0.75],
            opacity: 0.8,
            rule: FillRule::NonZero,
        }),
        stroke: None,
        opacity: 1.0,
        transform: Transform::default(),
        transform_origin: [0.0; 2],
        animations: AnimTracks::default(),
    }
}

fn scene(layers: Vec<LayerIr>) -> SceneIr {
    SceneIr {
        width: 100.0,
        height: 80.0,
        viewport_transform: Transform::default(),
        layers,
    }
}

fn compile(scene: &SceneIr) -> Value {
    let timeline = resolve_timeline(scene, 60.0).expect("valid timeline");
    serde_json::from_str(&emit_lottie(scene, &timeline).expect("valid composition"))
        .expect("valid JSON")
}

fn animation<T>(from: T, to: T, iterations: IterationCount) -> Animation<T> {
    Animation {
        timing: AnimationTiming {
            duration_seconds: 1.0,
            delay_seconds: 0.0,
            iterations,
            direction: AnimationDirection::Normal,
            fill_mode: FillMode::Forwards,
        },
        keyframes: vec![
            Keyframe {
                offset: 0.0,
                value: from,
                easing: Easing::CubicBezier {
                    x1: 0.25,
                    y1: 0.1,
                    x2: 0.25,
                    y2: 1.0,
                },
            },
            Keyframe {
                offset: 1.0,
                value: to,
                easing: Easing::Linear,
            },
        ],
    }
}

#[test]
fn reverses_paint_order_and_keeps_viewport_outside_local_pivot() {
    let mut first = layer("lower", Some(0), Some("M1,2 L5,6"));
    first.transform_origin = [3.0, 4.0];
    first.transform.translation = [5.0, 7.0];
    first.transform.rotation = 20.0;
    first.transform.scale = [0.5, 0.75];
    let second = layer("upper", Some(0), Some("M5,6 L1,2"));
    let mut scene = scene(vec![layer("parent", None, None), first, second]);
    scene.viewport_transform = Transform {
        scale: [2.0, 3.0],
        translation: [-1.0, 8.0],
        ..Transform::default()
    };
    let output = compile(&scene);
    let layers = output["layers"].as_array().expect("layers");
    let lower = &layers[1];
    assert_eq!(
        layers.iter().map(|value| &value["ty"]).collect::<Vec<_>>(),
        [&json!(4), &json!(4), &json!(3), &json!(3)]
    );
    assert_eq!(layers[0]["nm"], "upper");
    assert_eq!(lower["parent"], layers[2]["ind"]);
    assert_eq!(layers[2]["parent"], layers[3]["ind"]);
    assert_eq!(layers[3]["ks"]["p"]["k"], json!([-1.0, 8.0, 0.0]));
    assert_eq!(lower["ks"]["a"]["k"], json!([3.0, 4.0, 0.0]));
    assert_eq!(lower["ks"]["p"]["k"], json!([8.0, 11.0, 0.0]));
    assert_eq!(lower["ks"]["s"]["k"], json!([50.0, 75.0, 100.0]));
    assert_eq!(
        lower["shapes"][0]["ks"]["k"]["v"],
        json!([[1.0, 2.0], [5.0, 6.0]])
    );
    assert_eq!(lower["shapes"][1]["c"]["k"], json!([0.25, 0.5, 0.75, 1.0]));
}

#[test]
fn isolates_group_opacity_in_one_precomposition() {
    let mut outer = layer("outer", None, None);
    outer.transform.translation = [100.0, 0.0];
    outer.opacity = 0.8;
    let mut group = layer("translucent", Some(0), None);
    group.animations.opacity = Some(animation(0.5, 1.0, IterationCount::Finite(1.0)));
    let first = layer("one", Some(1), Some("M-90 10 H-50 V50 H-90 Z"));
    let second = layer("two", Some(1), Some("M-70 30 H-30 V70 H-70 Z"));
    let mut scene = scene(vec![outer, group, first, second]);
    scene.viewport_transform.scale = [1.2, 1.2];
    let output = compile(&scene);
    let outer_wrapper = &output["layers"][0];
    let inner_wrapper = &output["assets"][1]["layers"][0];
    let inner_layers = &output["assets"][0]["layers"];
    assert_eq!(outer_wrapper["refId"], output["assets"][1]["id"]);
    assert_eq!(outer_wrapper["ks"]["o"]["k"], 80.0);
    assert_eq!(inner_wrapper["ty"], 0);
    assert_eq!(inner_wrapper["refId"], output["assets"][0]["id"]);
    assert_eq!(inner_wrapper["ks"]["o"]["k"][0]["s"], json!([50.0]));
    assert_eq!(inner_layers[0]["ks"]["o"]["k"], 100.0);
    assert_eq!(inner_layers[0]["parent"], inner_layers[2]["ind"]);
    assert_eq!(inner_layers[2]["parent"], inner_layers[3]["ind"]);
    assert_eq!(inner_layers[3]["ks"]["p"]["k"], json!([100.0, 0.0, 0.0]));
    assert_eq!(inner_layers[3]["parent"], inner_layers[4]["ind"]);
    assert_eq!(
        inner_layers[4]["ks"]["s"]["k"],
        json!([120.0, 120.0, 100.0])
    );
    assert_eq!(inner_wrapper["w"], 100.0);
    assert_eq!(inner_wrapper["h"], 80.0);
}

#[test]
fn emits_authored_rotation_and_preserves_reset_before_repeat() {
    let mut shape = layer("spin", None, Some("M1 1 L4 4"));
    shape.animations.transform = Some(animation(
        Transform::default(),
        Transform {
            rotation: 360.0,
            ..Transform::default()
        },
        IterationCount::Finite(2.0),
    ));
    let output = compile(&scene(vec![shape]));
    let rotation = output["layers"][0]["ks"]["r"]["k"]
        .as_array()
        .expect("rotation keys");
    assert_eq!(rotation[0]["o"], json!({"x": 0.25, "y": 0.1}));
    assert_eq!(rotation[1]["s"], json!([360.0]));
    assert!(rotation[1]["t"].as_f64().expect("frame") < 60.0);
    assert_eq!(rotation[1]["h"], 1);
    assert_eq!(rotation[2]["t"], 60.0);
    assert_eq!(rotation[2]["s"], json!([0.0]));
}

#[test]
fn trim_reveal_keeps_fill_separate_and_native_dashes_keep_sign() {
    let mut shape = layer("draw", None, Some("M0 0 H10"));
    let mut stroke = StrokeStyle {
        color: [1.0, 0.0, 0.0],
        opacity: 0.5,
        width: 2.0,
        line_cap: LineCap::Round,
        dash_array: vec![11.0, 11.0],
        dash_offset: 11.0,
    };
    shape.stroke = Some(stroke.clone());
    shape.animations.dash_offset = Some(animation(11.0, 0.0, IterationCount::Finite(1.0)));
    let output = compile(&scene(vec![shape.clone()]));
    let items = &output["layers"][0]["shapes"];
    assert_eq!(items[0]["it"][1]["ty"], "st");
    assert_eq!(items[0]["it"][2]["ty"], "tm");
    assert_eq!(items[0]["it"][2]["e"]["k"][0]["s"], json!([0.0]));
    assert_eq!(items[1]["it"][1]["ty"], "fl");
    stroke.dash_offset = -2.0;
    shape.stroke = Some(stroke);
    shape.animations = AnimTracks::default();
    let output = compile(&scene(vec![shape]));
    let items = &output["layers"][0]["shapes"];
    assert_eq!(items[1]["ty"], "st");
    assert_eq!(items[2]["ty"], "fl");
    assert_eq!(
        items[1]["d"][2],
        json!({"n": "o", "v": {"a": 0, "k": -2.0}})
    );
}

#[test]
fn a_negative_offset_travels_forward_along_a_single_dash_cycle() {
    let mut shape = layer("arc", None, Some("M0 0 H6 V8 Z"));
    shape.stroke = Some(StrokeStyle {
        color: [1.0; 3],
        opacity: 1.0,
        width: 1.0,
        line_cap: LineCap::Butt,
        dash_array: vec![6.0, 18.0],
        dash_offset: 0.0,
    });
    shape.animations.dash_offset = Some(animation(0.0, -24.0, IterationCount::Infinite));
    let output = compile(&scene(vec![shape]));
    let trim = &output["layers"][0]["shapes"][0]["it"][2];
    assert_eq!(trim["e"]["k"], 25.0);
    assert_eq!(trim["o"]["k"][0]["e"], json!([360.0]));
}
