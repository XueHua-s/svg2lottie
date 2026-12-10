use super::super::{
    numbers::{parse_length, parse_num},
    style::Props,
    transform::parse_transform,
};
use super::css::Setting;
use crate::error::CompileError;
use crate::ir::{
    AnimTracks, Animation, AnimationDirection, AnimationTiming, Easing, FillMode, IterationCount,
    Keyframe, Transform,
};
use lightningcss::{
    properties::animation::{
        AnimationDirection as Direction, AnimationFillMode as Fill,
        AnimationIterationCount as Count,
    },
    values::{easing::EasingFunction, time::Time},
};

#[derive(Clone, Debug, Default)]
pub(in crate::parser) struct Settings {
    names: Vec<Option<String>>,
    durations: Vec<Time>,
    delays: Vec<Time>,
    easings: Vec<EasingFunction>,
    counts: Vec<Count>,
    directions: Vec<Direction>,
    fills: Vec<Fill>,
    running: Vec<bool>,
    auto_timeline: Vec<bool>,
}

impl Settings {
    pub(in crate::parser) fn set(&mut self, value: Setting) {
        match value {
            Setting::Name(x) => self.names = x,
            Setting::Duration(x) => self.durations = x,
            Setting::Delay(x) => self.delays = x,
            Setting::Easing(x) => self.easings = x,
            Setting::Count(x) => self.counts = x,
            Setting::Direction(x) => self.directions = x,
            Setting::Fill(x) => self.fills = x,
            Setting::State(x) => self.running = x,
            Setting::Timeline(x) => self.auto_timeline = x,
        }
    }

    pub(in crate::parser) fn tracks(
        &self,
        props: &Props,
        transform: Transform,
        keyframes: &std::collections::HashMap<String, Vec<Frame>>,
    ) -> Result<AnimTracks, CompileError> {
        let mut out = AnimTracks::default();
        for (index, name) in self.names.iter().enumerate() {
            let Some(frames) = name.as_ref().and_then(|name| keyframes.get(name)) else {
                continue;
            };
            let duration = repeating(&self.durations, index).map_or(0.0, seconds);
            let delay = repeating(&self.delays, index).map_or(0.0, seconds);
            let iterations = match repeating(&self.counts, index) {
                Some(Count::Infinite) => IterationCount::Infinite,
                Some(Count::Number(count)) if count.is_finite() && *count >= 0.0 => {
                    IterationCount::Finite(f64::from(*count))
                }
                None => IterationCount::Finite(1.0),
                _ => {
                    return Err(CompileError::InvalidCss(
                        "animation-iteration-count must be nonnegative and finite, or infinite"
                            .into(),
                    ))
                }
            };
            if !duration.is_finite() || duration < 0.0 || !delay.is_finite() {
                return Err(CompileError::InvalidCss(
                    "animation times must be finite and duration must be nonnegative".into(),
                ));
            }
            let direction = match repeating(&self.directions, index) {
                None | Some(Direction::Normal) => AnimationDirection::Normal,
                Some(Direction::Alternate) => AnimationDirection::Alternate,
                Some(_) => return Err(unsupported("reverse animation direction")),
            };
            let fill_mode = match repeating(&self.fills, index) {
                None | Some(Fill::None) => FillMode::None,
                Some(Fill::Forwards) => FillMode::Forwards,
                Some(_) => return Err(unsupported("backwards animation fill")),
            };
            if repeating(&self.running, index) == Some(&false) {
                return Err(unsupported("paused animations"));
            }
            if repeating(&self.auto_timeline, index) == Some(&false) {
                return Err(unsupported("custom animation timelines"));
            }
            let timing = AnimationTiming {
                duration_seconds: duration,
                delay_seconds: delay,
                iterations,
                direction,
                fill_mode,
            };
            let default_ease =
                easing(repeating(&self.easings, index).unwrap_or(&EasingFunction::Ease))?;
            if !props.animation_blockers.contains("transform") {
                if let Some(track) = track(frames, timing, default_ease, transform, |f| {
                    f.transform
                        .as_deref()
                        .map(|v| parse_transform(Some(v)))
                        .transpose()
                })? {
                    out.transform = Some(track);
                }
            }
            if !props.animation_blockers.contains("opacity") {
                if let Some(track) = track(
                    frames,
                    timing,
                    default_ease,
                    props.opacity.unwrap_or(1.0),
                    |f| {
                        f.opacity
                            .as_deref()
                            .map(|v| {
                                parse_num(v)
                                    .map(|v| v.clamp(0.0, 1.0))
                                    .ok_or_else(|| invalid_value("opacity", v))
                            })
                            .transpose()
                    },
                )? {
                    out.opacity = Some(track);
                }
            }
            if !props.animation_blockers.contains("stroke-dashoffset") {
                if let Some(track) = track(
                    frames,
                    timing,
                    default_ease,
                    props.dashoffset.unwrap_or(0.0),
                    |f| {
                        f.dash_offset
                            .as_deref()
                            .map(|v| {
                                parse_length(v).ok_or_else(|| invalid_value("stroke-dashoffset", v))
                            })
                            .transpose()
                    },
                )? {
                    out.dash_offset = Some(track);
                }
            }
        }
        Ok(out)
    }
}

#[derive(Clone, Debug, Default)]
pub(in crate::parser) struct Frame {
    pub offset: f64,
    pub opacity: Option<String>,
    pub transform: Option<String>,
    pub dash_offset: Option<String>,
    pub easing: Option<EasingFunction>,
}

fn track<T: Copy>(
    frames: &[Frame],
    timing: AnimationTiming,
    default_ease: Easing,
    base: T,
    value: impl Fn(&Frame) -> Result<Option<T>, CompileError>,
) -> Result<Option<Animation<T>>, CompileError> {
    let mut keyframes = Vec::new();
    for frame in frames {
        if let Some(value) = value(frame)? {
            keyframes.push(Keyframe {
                offset: frame.offset,
                value,
                easing: if frame.offset == 1.0 {
                    Easing::Linear
                } else {
                    local_easing(frame, default_ease)?
                },
            });
        }
    }
    let (Some(first), Some(last)) = (keyframes.first(), keyframes.last()) else {
        return Ok(None);
    };
    let missing_end = last.offset < 1.0;
    if first.offset > 0.0 {
        let start_ease = frames
            .first()
            .filter(|frame| frame.offset == 0.0)
            .map(|frame| local_easing(frame, default_ease))
            .transpose()?
            .unwrap_or(default_ease);
        keyframes.insert(
            0,
            Keyframe {
                offset: 0.0,
                easing: start_ease,
                value: base,
            },
        );
    }
    if missing_end {
        keyframes.push(Keyframe {
            offset: 1.0,
            easing: Easing::Linear,
            value: base,
        });
    }
    Ok(Some(Animation { timing, keyframes }))
}

fn repeating<T>(list: &[T], index: usize) -> Option<&T> {
    if list.is_empty() {
        None
    } else {
        list.get(index % list.len())
    }
}

fn seconds(time: &Time) -> f64 {
    let (value, units_per_second) = match time {
        Time::Seconds(value) => (value, 1.0),
        Time::Milliseconds(value) => (value, 1000.0),
    };
    // Preserve the shortest CSS decimal represented by lightningcss's f32.
    // Widening its binary value can create a sliver of an extra repeat at the out point.
    let decimal = value
        .to_string()
        .parse::<f64>()
        .unwrap_or(f64::from(*value));
    decimal / units_per_second
}

fn local_easing(frame: &Frame, default: Easing) -> Result<Easing, CompileError> {
    Ok(frame
        .easing
        .as_ref()
        .map(easing)
        .transpose()?
        .unwrap_or(default))
}

fn easing(easing: &EasingFunction) -> Result<Easing, CompileError> {
    let [x1, y1, x2, y2] = match *easing {
        EasingFunction::Linear => return Ok(Easing::Linear),
        EasingFunction::Ease => [0.25, 0.1, 0.25, 1.0],
        EasingFunction::EaseIn => [0.42, 0.0, 1.0, 1.0],
        EasingFunction::EaseOut => [0.0, 0.0, 0.58, 1.0],
        EasingFunction::EaseInOut => [0.42, 0.0, 0.58, 1.0],
        EasingFunction::CubicBezier { x1, y1, x2, y2 } => [x1, y1, x2, y2].map(f64::from),
        EasingFunction::Steps { .. } => return Err(unsupported("step animation easing")),
    };
    if !(0.0..=1.0).contains(&x1)
        || !(0.0..=1.0).contains(&x2)
        || !y1.is_finite()
        || !y2.is_finite()
    {
        return Err(CompileError::InvalidCss(
            "invalid cubic-bezier control points".into(),
        ));
    }
    Ok(Easing::CubicBezier { x1, y1, x2, y2 })
}

fn invalid_value(property: &str, value: &str) -> CompileError {
    CompileError::InvalidCss(format!("invalid keyframe {property}: {value}"))
}

fn unsupported(feature: &str) -> CompileError {
    CompileError::UnsupportedFeature(feature.into())
}
