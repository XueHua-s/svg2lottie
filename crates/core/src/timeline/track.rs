//! Resolve one property into frame keys, preserving discontinuities at shared boundaries.

use super::{easing, timeline_error, timing::FrameTiming};
use crate::{
    ir::{Animation, Easing, FrameKeyframe, Keyframe, Transform},
    CompileError,
};

const MAX_KEYS: usize = 20_000;

pub(super) trait Interpolate: Clone + PartialEq {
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

/// An absent or visually static track uses the underlying value, with no frame keys.
pub(super) fn resolve_track<T: Interpolate>(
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
        || keys.iter().any(|key| !easing::is_valid(key.easing))
    {
        return Err(timeline_error(
            "animation needs ordered keyframes from 0% to 100% and valid easing",
        ));
    }
    let timing = FrameTiming::new(animation.timing, fps)?;
    let mut track = Vec::new();
    if timing.has_initial_delay() {
        set_key(&mut track, hold(0.0, underlying.clone()));
    }
    timing.for_each_cycle(out, |cycle| {
        for index in 0..keys.len() - 1 {
            let segment = directed_segment(keys, index, cycle.reversed());
            if let Some(span) = cycle.clip(segment.from, segment.to) {
                let clipped = segment.clip(span.start_progress, span.end_progress);
                let limit = clipped.end.clone();
                set_key(
                    &mut track,
                    FrameKeyframe {
                        frame: span.start_frame,
                        value: clipped.start,
                        end_value: Some(clipped.end),
                        easing: clipped.easing,
                        hold: false,
                    },
                );
                set_key(&mut track, hold(span.end_frame, limit));
                if track.len() > MAX_KEYS {
                    return Err(timeline_error(
                        "animation exceeds the 20,000-keyframe projection limit",
                    ));
                }
            }
        }
        Ok(())
    })?;
    if let Some(terminal) = timing.terminal(out) {
        let value = terminal
            .offset
            .map_or_else(|| underlying.clone(), |offset| value_at(keys, offset));
        set_key(&mut track, hold(terminal.frame, value));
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
            easing: easing::mirror(end.easing),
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

fn value_at<T: Interpolate>(keys: &[Keyframe<T>], offset: f64) -> T {
    let index = keys
        .partition_point(|key| key.offset < offset)
        .clamp(1, keys.len() - 1);
    let (start, end) = (&keys[index - 1], &keys[index]);
    let amount = (offset - start.offset) / (end.offset - start.offset);
    start
        .value
        .interpolate(&end.value, easing::ease_at(start.easing, amount))
}

struct Clipped<T> {
    start: T,
    end: T,
    easing: Easing,
}

impl<T: Interpolate> Segment<'_, T> {
    fn clip(&self, from: f64, to: f64) -> Clipped<T> {
        if from <= 0.0 && to >= 1.0 {
            return Clipped {
                start: self.start.clone(),
                end: self.end.clone(),
                easing: self.easing,
            };
        }
        let (start, end, easing) = easing::clip(self.easing, from, to);
        Clipped {
            start: self.start.interpolate(self.end, start),
            end: self.start.interpolate(self.end, end),
            easing,
        }
    }
}
