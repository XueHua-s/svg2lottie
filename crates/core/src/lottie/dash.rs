use crate::{
    geometry::perimeter,
    ir::{FrameKeyframe, StrokeStyle},
    CompileError,
};
use serde_json::{json, Value};

use super::properties::{animated, finite, scalar};

pub(super) fn pattern(
    stroke: &StrokeStyle,
    offset: &[FrameKeyframe<f64>],
) -> Result<Option<Vec<Value>>, CompileError> {
    if stroke.dash_array.is_empty() || stroke.dash_array.iter().all(|length| *length == 0.0) {
        return Ok(None);
    }
    let mut pattern: Vec<_> = stroke.dash_array.iter().enumerate().map(|(index, length)| {
        json!({"n": if index % 2 == 0 { "d" } else { "g" }, "v": scalar(*length)})
    }).collect();
    let offset = animated(stroke.dash_offset, offset, "dash offset", |value| [*value])?;
    pattern.push(json!({"n": "o", "v": offset}));
    Ok(Some(pattern))
}

pub(super) fn trim(
    path: &kurbo::BezPath,
    stroke: &StrokeStyle,
    offset: &[FrameKeyframe<f64>],
    contours: usize,
) -> Result<Option<Value>, CompileError> {
    if offset.len() < 2 || contours != 1 {
        return Ok(None);
    }
    let [dash, gap] = stroke.dash_array.as_slice() else {
        return Ok(None);
    };
    let length = perimeter(path);
    if length <= f64::EPSILON || *dash <= 0.0 || *gap <= 0.0 {
        return Ok(None);
    }
    let circumference = dash + gap;
    if path.elements().last() == Some(&kurbo::PathEl::ClosePath)
        && (circumference - length).abs() <= length * 0.001
    {
        let [end] = finite([100.0 * dash / length], "trim end")?;
        let offset = animated(stroke.dash_offset, offset, "trim offset", |value| {
            [-360.0 * value / length]
        })?;
        return Ok(Some(json!({"ty": "tm", "s": scalar(0.0), "e": scalar(end),
            "o": offset, "m": 1, "nm": "Dash travel"})));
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
        let end = animated(stroke.dash_offset, offset, "trim end", |value| {
            [(dash - value) * 100.0 / length]
        })?;
        return Ok(Some(json!({"ty": "tm", "s": scalar(0.0),
            "e": end, "o": scalar(0.0), "m": 1, "nm": "Stroke reveal"})));
    }
    // General dash patterns retain their native animated dash offset.
    Ok(None)
}
