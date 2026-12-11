use super::{
    numbers::{number_list, parse_length},
    unqualified_attribute,
};
use crate::error::CompileError;
use crate::ir::Transform;
use kurbo::Rect;
use roxmltree::Node;

pub(super) fn canvas_size(
    root: Node<'_, '_>,
    name: &str,
    fallback: Option<f64>,
) -> Result<f64, CompileError> {
    let value = match unqualified_attribute(root, name) {
        Some(value) => parse_length(value),
        None => fallback,
    };
    value.filter(|n| *n > 0.0).ok_or_else(|| {
        CompileError::InvalidSvg(format!("SVG {name} must be a positive pixel length"))
    })
}

pub(super) fn viewport(
    root: Node<'_, '_>,
    view_box: Option<Rect>,
    width: f64,
    height: f64,
) -> Result<Transform, CompileError> {
    let Some(view_box) = view_box else {
        return Ok(Transform::default());
    };
    let mode = unqualified_attribute(root, "preserveAspectRatio").unwrap_or("xMidYMid");
    let mut parts = mode.split_ascii_whitespace();
    let align = parts.next();
    let fit = parts.next();
    let invalid = || CompileError::InvalidSvg(format!("invalid preserveAspectRatio: {mode}"));
    if parts.next().is_some() || !matches!(fit, None | Some("meet" | "slice")) {
        return Err(invalid());
    }
    let sx = width / view_box.width();
    let sy = height / view_box.height();
    let (dx, dy, sx, sy) = if align == Some("none") {
        (0.0, 0.0, sx, sy)
    } else {
        let alignment = |s| match s {
            "Min" => Some(0.0),
            "Mid" => Some(0.5),
            "Max" => Some(1.0),
            _ => None,
        };
        let (ax, ay) = align
            .and_then(|align| align.strip_prefix('x'))
            .and_then(|align| align.split_once('Y'))
            .ok_or_else(invalid)?;
        let s = if fit == Some("slice") {
            sx.max(sy)
        } else {
            sx.min(sy)
        };
        (
            (width - view_box.width() * s) * alignment(ax).ok_or_else(invalid)?,
            (height - view_box.height() * s) * alignment(ay).ok_or_else(invalid)?,
            s,
            s,
        )
    };
    let translation = [dx - view_box.x0 * sx, dy - view_box.y0 * sy];
    if ![translation[0], translation[1], sx, sy]
        .iter()
        .all(|n| n.is_finite())
    {
        return Err(CompileError::InvalidSvg(
            "viewBox mapping is outside the supported range".into(),
        ));
    }
    Ok(Transform {
        translation,
        scale: [sx, sy],
        ..Transform::default()
    })
}

pub(super) fn parse_viewbox(text: &str) -> Result<Rect, CompileError> {
    let invalid = || CompileError::InvalidSvg(format!("invalid viewBox: {text}"));
    let numbers = number_list(text).ok_or_else(invalid)?;
    match numbers.as_slice() {
        &[x, y, w, h]
            if w > 0.0
                && h > 0.0
                && (x + w).is_finite()
                && (y + h).is_finite()
                && x + w > x
                && y + h > y =>
        {
            Ok(Rect::new(x, y, x + w, y + h))
        }
        _ => Err(invalid()),
    }
}
