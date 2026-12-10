use super::{
    easing::ease_at,
    resolve_timeline,
    track::{resolve_track, Interpolate},
};
use crate::ir::{
    AnimTracks, Animation, AnimationDirection, AnimationTiming, Easing, FillMode, IterationCount,
    Keyframe, LayerIr, SceneIr, Transform,
};

const EASE: Easing = Easing::CubicBezier {
    x1: 0.25,
    y1: 0.0,
    x2: 0.75,
    y2: 0.25,
};

fn anim(
    duration: f64,
    iterations: IterationCount,
    direction: AnimationDirection,
) -> Animation<f64> {
    Animation {
        timing: AnimationTiming {
            duration_seconds: duration,
            delay_seconds: 0.0,
            iterations,
            direction,
            fill_mode: FillMode::Forwards,
        },
        keyframes: vec![
            Keyframe {
                offset: 0.0,
                value: 0.0,
                easing: EASE,
            },
            Keyframe {
                offset: 1.0,
                value: 1.0,
                easing: Easing::Linear,
            },
        ],
    }
}

#[test]
fn alternate_keeps_turn_and_mirrors_asymmetric_easing() {
    let a = anim(
        1.0,
        IterationCount::Finite(2.0),
        AnimationDirection::Alternate,
    );
    let keys = resolve_track(Some(&a), 0.4, 10.0, 21.0).expect("valid timing");
    assert_eq!(keys.len(), 3);
    assert_eq!(keys[0].easing, EASE);
    assert_eq!(
        (keys[1].frame, keys[1].value, keys[1].easing),
        (
            10.0,
            1.0,
            Easing::CubicBezier {
                x1: 0.25,
                y1: 0.75,
                x2: 0.75,
                y2: 1.0
            }
        )
    );
    assert_eq!((keys[2].frame, keys[2].value), (20.0, 0.0));
}

#[test]
fn negative_delay_and_fractional_end_split_the_cubic() {
    let mut a = anim(
        1.0,
        IterationCount::Finite(0.75),
        AnimationDirection::Normal,
    );
    a.timing.delay_seconds = -0.25;
    let keys = resolve_track(Some(&a), 0.6, 100.0, 51.0).expect("valid timing");
    assert_eq!(keys.len(), 2);
    assert_eq!(keys[1].frame, 50.0);
    assert!((keys[0].value - ease_at(EASE, 0.25)).abs() < 1e-12);
    assert!((keys[1].value - ease_at(EASE, 0.75)).abs() < 1e-12);
    let midpoint = keys[0]
        .value
        .interpolate(&keys[1].value, ease_at(keys[0].easing, 0.5));
    assert!((midpoint - ease_at(EASE, 0.5)).abs() < 1e-12);
}

#[test]
fn positive_delay_and_reversions_preserve_both_sides_of_jumps() {
    let mut a = anim(1.0, IterationCount::Finite(2.0), AnimationDirection::Normal);
    a.timing.delay_seconds = 0.5;
    a.timing.fill_mode = FillMode::None;
    let keys = resolve_track(Some(&a), 0.8, 10.0, 26.0).expect("valid timing");
    assert!(keys[0].hold);
    assert_eq!((keys[1].frame, keys[1].end_value), (5.0, Some(1.0)));
    assert_eq!(
        (keys[2].frame, keys[2].value, keys[2].end_value),
        (15.0, 0.0, Some(1.0))
    );
    assert_eq!((keys[3].frame, keys[3].value), (25.0, 0.8));
}

#[test]
fn extends_to_common_period_beyond_finite_track() {
    let tracks = [
        anim(1.0, IterationCount::Infinite, AnimationDirection::Normal),
        anim(
            0.75,
            IterationCount::Infinite,
            AnimationDirection::Alternate,
        ),
        anim(4.0, IterationCount::Finite(1.0), AnimationDirection::Normal),
    ];
    let scene = SceneIr {
        width: 20.0,
        height: 20.0,
        viewport_transform: Transform::default(),
        layers: tracks
            .into_iter()
            .map(|animation| LayerIr {
                id: None,
                parent: None,
                path: None,
                fill: None,
                stroke: None,
                opacity: 1.0,
                transform: Transform::default(),
                transform_origin: [0.; 2],
                animations: AnimTracks {
                    opacity: Some(animation),
                    ..AnimTracks::default()
                },
            })
            .collect(),
    };
    assert_eq!(
        resolve_timeline(&scene, 10.0)
            .expect("valid timeline")
            .out_frame,
        60.0
    );
}

#[test]
fn finite_animation_is_clipped_at_maximum_composition_length() {
    let animation = anim(
        2_001.0,
        IterationCount::Finite(1.0),
        AnimationDirection::Normal,
    );
    let fps = 60.0;
    let out = super::timing::composition_end([animation.timing], fps).expect("valid timing");
    assert_eq!(out, 120_000.0);
    let keys = resolve_track(Some(&animation), 0.4, fps, out).expect("valid timing");
    assert_eq!(keys[1].frame, out);
    assert!((keys[1].value - ease_at(EASE, 2_000.0 / 2_001.0)).abs() < 1e-12);
    assert!(keys[1].value < 1.0);
}

#[test]
fn negative_delay_and_fractional_alternate_fill_use_directed_terminal_offset() {
    let mut animation = anim(
        1.0,
        IterationCount::Finite(1.25),
        AnimationDirection::Alternate,
    );
    animation.timing.delay_seconds = -0.25;
    let keys = resolve_track(Some(&animation), 0.4, 100.0, 101.0).expect("valid timing");
    assert_eq!(keys.len(), 3);
    assert_eq!(
        (keys[0].frame, keys[1].frame, keys[2].frame),
        (0.0, 75.0, 100.0)
    );
    assert!((keys[2].value - ease_at(EASE, 0.75)).abs() < 1e-12);
    assert!(keys[2].hold);
}
