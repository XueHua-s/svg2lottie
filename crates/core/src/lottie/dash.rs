use crate::{
    geometry::perimeter,
    ir::{FrameKeyframe, StrokeStyle},
};
use serde_json::{json, Value};

use super::properties::{animated, scalar};

pub(super) fn pattern(stroke: &StrokeStyle, offset: &[FrameKeyframe<f64>]) -> Option<Vec<Value>> {
    if stroke.dash_array.is_empty() || stroke.dash_array.iter().all(|length| *length == 0.0) {
        return None;
    }
    let mut pattern: Vec<_> = stroke.dash_array.iter().enumerate().map(|(index, length)| {
        json!({"n": if index % 2 == 0 { "d" } else { "g" }, "v": scalar(*length)})
    }).collect();
    pattern.push(json!({"n": "o", "v": animated(stroke.dash_offset, offset, |value| [*value])}));
    Some(pattern)
}

pub(super) fn trim(
    path: &kurbo::BezPath,
    stroke: &StrokeStyle,
    offset: &[FrameKeyframe<f64>],
    contours: usize,
) -> Option<Value> {
    if offset.len() < 2 || contours != 1 {
        return None;
    }
    let [dash, gap] = stroke.dash_array.as_slice() else {
        return None;
    };
    let length = perimeter(path);
    if length <= f64::EPSILON || *dash <= 0.0 || *gap <= 0.0 {
        return None;
    }
    let circumference = dash + gap;
    if path.elements().last() == Some(&kurbo::PathEl::ClosePath)
        && (circumference - length).abs() <= length * 0.001
    {
        return Some(
            json!({"ty": "tm", "s": scalar(0.0), "e": scalar(100.0 * dash / length),
            "o": animated(stroke.dash_offset, offset, |value| [-360.0 * value / length]), "m": 1, "nm": "Dash travel"}),
        );
    }
    // A single dash at least as long as the path is the common SVG reveal.
    // This range keeps the stroke within the first dash/gap pair.
    if *dash >= length
        && *gap >= length
        && offset
            .iter()
            .flat_map(|key| std::iter::once(key.value).chain(key.end_value))
            .all(|value| (0.0..=*dash).contains(&value))
        && offset.iter().all(|key| match key.easing {
            crate::ir::Easing::Linear => true,
            crate::ir::Easing::CubicBezier { y1, y2, .. } => {
                (0.0..=1.0).contains(&y1) && (0.0..=1.0).contains(&y2)
            }
        })
    {
        return Some(json!({"ty": "tm", "s": scalar(0.0),
            "e": animated(stroke.dash_offset, offset, |value| [(dash - value) * 100.0 / length]),
            "o": scalar(0.0), "m": 1, "nm": "Stroke reveal"}));
    }
    // General dash patterns retain their native animated dash offset.
    None
}
