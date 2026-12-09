//! CSS timing projection, including exact clipping of cubic timing functions.

use crate::{
    ir::{
        Animation, AnimationDirection, AnimationTiming, Easing, FillMode, FrameKeyframe,
        IterationCount, Keyframe, LayerTimeline, SceneIr, Timeline, Transform,
    },
    CompileError,
};
use kurbo::{CubicBez, ParamCurve, Point};

const MAX_FRAMES: f64 = 120_000.0;
const MAX_KEYS: usize = 20_000;
const TICKS_PER_FRAME: f64 = 1000.0;

pub(crate) fn resolve_timeline(scene: &SceneIr, fps: f64) -> Result<Timeline, CompileError> {
    if !fps.is_finite() || fps <= 0.0 {
        return Err(CompileError::InvalidFps { fps });
    }
    let out_frame = composition_end(scene, fps)?;
    let layers = scene
        .layers
        .iter()
        .map(|layer| {
            Ok(LayerTimeline {
                transform: resolve_track(
                    layer.animations.transform.as_ref(),
                    layer.transform,
                    fps,
                    out_frame,
                )?,
                opacity: resolve_track(
                    layer.animations.opacity.as_ref(),
                    layer.opacity,
                    fps,
                    out_frame,
                )?,
                dash_offset: resolve_track(
                    layer.animations.dash_offset.as_ref(),
                    layer.stroke.as_ref().map_or(0.0, |s| s.dash_offset),
                    fps,
                    out_frame,
                )?,
            })
        })
        .collect::<Result<_, CompileError>>()?;
    Ok(Timeline {
        fps,
        out_frame,
        layers,
    })
}

fn composition_end(scene: &SceneIr, fps: f64) -> Result<f64, CompileError> {
    let mut finite_end: f64 = 1.0;
    let mut infinite_end: f64 = 1.0;
    let mut periods = Vec::new();
    for layer in &scene.layers {
        let tracks = [
            layer.animations.transform.as_ref().map(|a| a.timing),
            layer.animations.opacity.as_ref().map(|a| a.timing),
            layer.animations.dash_offset.as_ref().map(|a| a.timing),
        ];
        for timing in tracks.into_iter().flatten() {
            let (delay, duration) = frame_timing(timing, fps)?;
            match timing.iterations {
                IterationCount::Finite(count) => {
                    finite_end = finite_end.max(stable_ceil(delay + count * duration) + 1.0);
                }
                IterationCount::Infinite if duration > 0.0 => {
                    let period = duration
                        * if timing.direction == AnimationDirection::Alternate {
                            2.0
                        } else {
                            1.0
                        };
                    infinite_end = infinite_end.max(delay.max(0.0) + period);
                    periods.push(period);
                }
                IterationCount::Infinite => finite_end = finite_end.max(stable_ceil(delay) + 1.0),
            }
        }
    }
    let minimum = finite_end.max(stable_ceil(infinite_end)).min(MAX_FRAMES);
    let mut ticks = TICKS_PER_FRAME as u64;
    for period in periods {
        let next = (period * TICKS_PER_FRAME).round().max(1.0) as u64;
        // Reject a quantized common period when rounding changes the source period.
        if (next as f64 / TICKS_PER_FRAME - period).abs() > 1e-7 {
            return Ok(minimum);
        }
        ticks = (ticks / gcd(ticks, next)).saturating_mul(next);
        if ticks as f64 > MAX_FRAMES * TICKS_PER_FRAME {
            return Ok(minimum);
        }
    }
    let period = ticks as f64 / TICKS_PER_FRAME;
    let aligned = stable_ceil(minimum / period) * period;
    Ok(if aligned <= MAX_FRAMES {
        aligned
    } else {
        minimum
    })
}

fn stable_ceil(x: f64) -> f64 {
    if (x - x.round()).abs() < 1e-9 {
        x.round()
    } else {
        x.ceil()
    }
}

fn gcd(mut x: u64, mut y: u64) -> u64 {
    while y != 0 {
        (x, y) = (y, x % y);
    }
    x
}

fn frame_timing(timing: AnimationTiming, fps: f64) -> Result<(f64, f64), CompileError> {
    let delay = timing.delay_seconds * fps;
    let duration = timing.duration_seconds * fps;
    if !delay.is_finite() || !duration.is_finite() || timing.duration_seconds < 0.0 {
        return Err(timing_error(
            "duration and delay must be representable in output frames",
        ));
    }
    if let IterationCount::Finite(count) = timing.iterations {
        if !count.is_finite() || count < 0.0 || !(delay + duration * count).is_finite() {
            return Err(timing_error(
                "finite iteration count or active interval is invalid",
            ));
        }
    }
    Ok((delay, duration))
}

fn timing_error(message: &str) -> CompileError {
    CompileError::InvalidTimeline(message.into())
}

pub(crate) trait Interpolate: Clone + PartialEq {
    fn interpolate(&self, other: &Self, amount: f64) -> Self;
}

impl Interpolate for f64 {
    fn interpolate(&self, other: &Self, amount: f64) -> Self {
        self + (other - self) * amount
    }
}

impl Interpolate for Transform {
    fn interpolate(&self, other: &Self, amount: f64) -> Self {
        let pair = |start: [f64; 2], end: [f64; 2]| {
            [
                start[0].interpolate(&end[0], amount),
                start[1].interpolate(&end[1], amount),
            ]
        };
        Self {
            translation: pair(self.translation, other.translation),
            rotation: self.rotation.interpolate(&other.rotation, amount),
            scale: pair(self.scale, other.scale),
            skew_x: self.skew_x.interpolate(&other.skew_x, amount),
        }
    }
}

fn resolve_track<T: Interpolate>(
    animation: Option<&Animation<T>>,
    underlying: T,
    fps: f64,
    out: f64,
) -> Result<Vec<FrameKeyframe<T>>, CompileError> {
    let Some(animation) = animation else {
        return Ok(Vec::new());
    };
    let keys = &animation.keyframes;
    if keys.first().is_none_or(|key| key.offset != 0.0)
        || keys.last().is_none_or(|key| key.offset != 1.0)
        || keys
            .windows(2)
            .any(|pair| !pair[1].offset.is_finite() || pair[0].offset >= pair[1].offset)
        || keys.iter().any(|key| !valid_easing(key.easing))
    {
        return Err(timing_error(
            "animation needs ordered keyframes from 0% to 100% and valid easing",
        ));
    }
    let timing = animation.timing;
    let (delay, duration) = frame_timing(timing, fps)?;
    let (count, end) = match timing.iterations {
        IterationCount::Finite(count) => (count, delay + duration * count),
        IterationCount::Infinite => (
            f64::INFINITY,
            if duration == 0.0 {
                delay
            } else {
                f64::INFINITY
            },
        ),
    };
    let mut track = Vec::new();
    if delay > 0.0 {
        set_key(&mut track, hold(0.0, underlying.clone()));
    }
    let start = delay.max(0.0);
    let cutoff = end.min(out);
    if duration > 0.0 && start < cutoff {
        let mut iteration = ((start - delay) / duration).floor();
        if iteration >= 2_f64.powi(53) {
            return Err(timing_error(
                "negative delay exceeds supported iteration precision",
            ));
        }
        let mut cycle_start = delay + iteration * duration;
        // Advance from the phase at time zero, without walking expired iterations.
        while cycle_start < cutoff {
            let reversed = is_reversed(timing, iteration);
            for index in 0..keys.len() - 1 {
                let segment = directed_segment(keys, index, reversed);
                let from = cycle_start + segment.from * duration;
                let to = cycle_start + segment.to * duration;
                let clipped_from = from.max(start);
                let clipped_to = to.min(cutoff);
                if clipped_from < clipped_to {
                    let window = (
                        (clipped_from - from) / (to - from),
                        (clipped_to - from) / (to - from),
                    );
                    let clipped = segment.clip(window.0, window.1);
                    set_key(
                        &mut track,
                        FrameKeyframe {
                            frame: clipped_from,
                            value: clipped.start,
                            end_value: Some(clipped.end),
                            easing: clipped.easing,
                            hold: false,
                        },
                    );
                    set_key(&mut track, hold(clipped_to, clipped.limit));
                    if track.len() > MAX_KEYS {
                        return Err(timing_error(
                            "animation exceeds the 20,000-keyframe projection limit",
                        ));
                    }
                }
            }
            iteration += 1.0;
            let next = delay + iteration * duration;
            if next <= cycle_start {
                return Err(timing_error(
                    "iteration spacing is below supported frame precision",
                ));
            }
            cycle_start = next;
        }
    }
    if end <= out {
        let terminal = if timing.fill_mode == FillMode::Forwards {
            let iteration = if count.is_finite() {
                (count.ceil() - 1.0).max(0.0)
            } else {
                0.0
            };
            let progress = if count == 0.0 || !count.is_finite() {
                0.0
            } else if count.fract() == 0.0 {
                1.0
            } else {
                count.fract()
            };
            terminal_value(keys, progress, is_reversed(timing, iteration))
        } else {
            underlying.clone()
        };
        set_key(&mut track, hold(end.max(0.0), terminal));
    }
    if track.is_empty() {
        return Ok(track);
    }
    if track[0].frame > 0.0 {
        track.insert(0, hold(0.0, underlying.clone()));
    }
    if track.iter().all(|key| {
        key.value == underlying && key.end_value.as_ref().is_none_or(|end| end == &underlying)
    }) {
        track.clear();
    }
    Ok(track)
}

fn valid_easing(easing: Easing) -> bool {
    match easing {
        Easing::Linear => true,
        Easing::CubicBezier { x1, y1, x2, y2 } => {
            (0.0..=1.0).contains(&x1)
                && (0.0..=1.0).contains(&x2)
                && y1.is_finite()
                && y2.is_finite()
        }
    }
}

fn hold<T>(frame: f64, value: T) -> FrameKeyframe<T> {
    FrameKeyframe {
        frame,
        value,
        end_value: None,
        easing: Easing::Linear,
        hold: true,
    }
}

fn set_key<T>(keys: &mut Vec<FrameKeyframe<T>>, key: FrameKeyframe<T>) {
    if keys.last().is_some_and(|last| {
        (last.frame - key.frame).abs() <= f64::EPSILON * key.frame.max(1.0) * 4.0
    }) {
        keys.pop();
    }
    keys.push(key);
}

fn is_reversed(timing: AnimationTiming, iteration: f64) -> bool {
    timing.direction == AnimationDirection::Alternate && iteration % 2.0 == 1.0
}

struct Segment<'a, T> {
    from: f64,
    to: f64,
    start: &'a T,
    end: &'a T,
    easing: Easing,
}

fn directed_segment<T>(keys: &[Keyframe<T>], index: usize, reversed: bool) -> Segment<'_, T> {
    if reversed {
        let end = keys.len() - index - 1;
        let (start, end) = (&keys[end], &keys[end - 1]);
        Segment {
            from: 1.0 - start.offset,
            to: 1.0 - end.offset,
            start: &start.value,
            end: &end.value,
            easing: mirror(end.easing),
        }
    } else {
        let (start, end) = (&keys[index], &keys[index + 1]);
        Segment {
            from: start.offset,
            to: end.offset,
            start: &start.value,
            end: &end.value,
            easing: start.easing,
        }
    }
}

fn mirror(easing: Easing) -> Easing {
    match easing {
        Easing::Linear => easing,
        Easing::CubicBezier { x1, y1, x2, y2 } => Easing::CubicBezier {
            x1: 1.0 - x2,
            y1: 1.0 - y2,
            x2: 1.0 - x1,
            y2: 1.0 - y1,
        },
    }
}

fn terminal_value<T: Interpolate>(keys: &[Keyframe<T>], progress: f64, reversed: bool) -> T {
    let offset = if reversed { 1.0 - progress } else { progress };
    let index = keys
        .partition_point(|key| key.offset < offset)
        .clamp(1, keys.len() - 1);
    let (start, end) = (&keys[index - 1], &keys[index]);
    let amount = (offset - start.offset) / (end.offset - start.offset);
    start
        .value
        .interpolate(&end.value, ease_at(start.easing, amount))
}

fn cubic(easing: Easing) -> Option<CubicBez> {
    let Easing::CubicBezier { x1, y1, x2, y2 } = easing else {
        return None;
    };
    Some(CubicBez::new(
        Point::ZERO,
        Point::new(x1, y1),
        Point::new(x2, y2),
        Point::new(1.0, 1.0),
    ))
}

fn parameter_at_x(curve: CubicBez, x: f64) -> f64 {
    if x <= 0.0 || x >= 1.0 {
        return x.clamp(0.0, 1.0);
    }
    let (mut lower, mut upper) = (0.0, 1.0);
    for _ in 0..48 {
        let mid = (lower + upper) * 0.5;
        if curve.eval(mid).x < x {
            lower = mid;
        } else {
            upper = mid;
        }
    }
    (lower + upper) * 0.5
}

fn ease_at(easing: Easing, progress: f64) -> f64 {
    cubic(easing).map_or(progress, |curve| {
        curve.eval(parameter_at_x(curve, progress)).y
    })
}

struct Clipped<T> {
    start: T,
    end: T,
    limit: T,
    easing: Easing,
}

impl<T: Interpolate> Segment<'_, T> {
    fn clip(&self, from: f64, to: f64) -> Clipped<T> {
        if from <= 0.0 && to >= 1.0 {
            return Clipped {
                start: self.start.clone(),
                end: self.end.clone(),
                limit: self.end.clone(),
                easing: self.easing,
            };
        }
        let (start, end, easing) = if let Some(curve) = cubic(self.easing) {
            let part = curve.subsegment(parameter_at_x(curve, from)..parameter_at_x(curve, to));
            let span_x = part.p3.x - part.p0.x;
            let span_y = part.p3.y - part.p0.y;
            let easing = if span_x > f64::EPSILON && span_y.abs() > f64::EPSILON {
                Easing::CubicBezier {
                    x1: ((part.p1.x - part.p0.x) / span_x).clamp(0.0, 1.0),
                    y1: (part.p1.y - part.p0.y) / span_y,
                    x2: ((part.p2.x - part.p0.x) / span_x).clamp(0.0, 1.0),
                    y2: (part.p2.y - part.p0.y) / span_y,
                }
            } else {
                Easing::Linear
            };
            (part.p0.y, part.p3.y, easing)
        } else {
            (from, to, Easing::Linear)
        };
        let end = self.start.interpolate(self.end, end);
        Clipped {
            start: self.start.interpolate(self.end, start),
            limit: end.clone(),
            end,
            easing,
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::ir::{AnimTracks, LayerIr};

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
}
