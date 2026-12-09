use crate::ir::{Easing, FrameKeyframe, Transform};
use serde_json::{json, Value};

pub(super) fn scalar(value: f64) -> Value {
    json!({"a": 0, "k": value})
}

pub(super) fn animated<T, const N: usize>(
    base: T,
    keys: &[FrameKeyframe<T>],
    map: impl Fn(&T) -> [f64; N],
) -> Value {
    let base = keys
        .first()
        .map_or_else(|| map(&base), |key| map(&key.value));
    if keys.iter().all(|key| {
        map(&key.value) == base && key.end_value.as_ref().is_none_or(|end| map(end) == base)
    }) {
        return if N == 1 {
            scalar(base[0])
        } else {
            json!({"a": 0, "k": &base[..]})
        };
    }
    let mut result = Vec::with_capacity(keys.len());
    for (index, key) in keys.iter().enumerate() {
        let start = map(&key.value);
        let Some(next) = keys.get(index + 1) else {
            result.push(json!({"t": key.frame, "s": &start[..]}));
            break;
        };
        if key.hold {
            result.push(json!({"t": key.frame, "s": &start[..], "h": 1}));
            continue;
        }
        let next_start = map(&next.value);
        let end = key.end_value.as_ref().map_or(next_start, &map);
        let [x1, y1, x2, y2] = match key.easing {
            Easing::Linear => [0.0, 0.0, 1.0, 1.0],
            Easing::CubicBezier { x1, y1, x2, y2 } => [x1, y1, x2, y2],
        };
        result.push(json!({"t": key.frame, "s": &start[..], "e": &end[..], "o": {"x": x1, "y": y1}, "i": {"x": x2, "y": y2}}));
        if end != next_start {
            // lottie-web targets the following `s` ahead of the current `e`.
            // Keep a renderer-readable endpoint immediately before the reset.
            let epsilon = ((next.frame - key.frame) * 0.25).min(0.0001);
            let frame = next.frame - epsilon;
            if frame > key.frame && frame < next.frame {
                result.push(json!({"t": frame, "s": &end[..], "h": 1}));
            }
        }
    }
    json!({"a": 1, "k": result})
}

pub(super) fn transform(
    base: Transform,
    origin: [f64; 2],
    keys: &[FrameKeyframe<Transform>],
    opacity: Value,
) -> Value {
    json!({
        "a": {"a": 0, "k": [origin[0], origin[1], 0.0]},
        "p": animated(base, keys, |value| [origin[0] + value.translation[0], origin[1] + value.translation[1], 0.0]),
        "s": animated(base, keys, |value| [value.scale[0] * 100.0, value.scale[1] * 100.0, 100.0]),
        "r": animated(base, keys, |value| [value.rotation]),
        "sk": animated(base, keys, |value| [-value.skew_x]),
        "sa": scalar(0.0),
        "o": opacity,
    })
}
