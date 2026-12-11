use crate::{error::CompileError, geometry::bbox_origin, ir::Transform};
use kurbo::{Affine, BezPath, Rect, Vec2};

use super::numbers::{finite_number, parse_length};

pub(super) fn parse_transform(text: Option<&str>) -> Result<Transform, CompileError> {
    let Some(text) = text.map(str::trim).filter(|s| *s != "none") else {
        return Ok(Transform::default());
    };
    let invalid = || CompileError::InvalidSvg(format!("invalid transform: {text}"));
    if text.is_empty() || !text.ends_with(')') {
        return Err(invalid());
    }
    let mut affine = Affine::IDENTITY;
    let mut authored_rotation: f64 = 0.0;
    for (index, part) in text.split_terminator(')').enumerate() {
        let part = part.trim();
        let part = if index > 0 {
            part.strip_prefix(',').unwrap_or(part).trim()
        } else {
            part
        };
        let (name, args) = part.split_once('(').ok_or_else(invalid)?;
        let args = arguments(args).ok_or_else(invalid)?;
        let number = |arg: &str| finite_number(arg).ok_or_else(invalid);
        let length = |arg: &str| parse_length(arg).ok_or_else(invalid);
        let angle = |arg: &str| parse_angle(arg).ok_or_else(invalid);
        let operation = match (name.trim().to_ascii_lowercase().as_str(), args.as_slice()) {
            ("translate" | "translatex", [x]) => Affine::translate((length(x)?, 0.0)),
            ("translate", [x, y]) => Affine::translate((length(x)?, length(y)?)),
            ("translatey", [y]) => Affine::translate((0.0, length(y)?)),
            ("scale", [s]) => Affine::scale(number(s)?),
            ("scale", [x, y]) => Affine::scale_non_uniform(number(x)?, number(y)?),
            ("scalex", [x]) => Affine::scale_non_uniform(number(x)?, 1.0),
            ("scaley", [y]) => Affine::scale_non_uniform(1.0, number(y)?),
            ("rotate" | "rotatez", [a]) => {
                let degrees = angle(a)?;
                authored_rotation += degrees;
                Affine::rotate(degrees.to_radians())
            }
            ("rotate", [a, x, y]) => {
                let degrees = angle(a)?;
                authored_rotation += degrees;
                let center = Vec2::new(number(x)?, number(y)?);
                Affine::translate(center)
                    * Affine::rotate(degrees.to_radians())
                    * Affine::translate(-center)
            }
            ("skewx", [a]) => Affine::new([1.0, 0.0, angle(a)?.to_radians().tan(), 1.0, 0.0, 0.0]),
            ("skewy", [a]) => Affine::new([1.0, angle(a)?.to_radians().tan(), 0.0, 1.0, 0.0, 0.0]),
            ("matrix", [a, b, c, d, x, y]) => Affine::new([
                number(a)?,
                number(b)?,
                number(c)?,
                number(d)?,
                number(x)?,
                number(y)?,
            ]),
            (
                "translate" | "translatex" | "translatey" | "scale" | "scalex" | "scaley"
                | "rotate" | "rotatez" | "skewx" | "skewy" | "matrix",
                _,
            ) => return Err(invalid()),
            _ => {
                return Err(CompileError::UnsupportedFeature(format!(
                    "transform function {name}"
                )))
            }
        };
        affine *= operation;
    }
    // Check for non-finite values before calling decompose
    if !affine.is_finite() || !authored_rotation.is_finite() {
        return Err(CompileError::InvalidSvg(
            "transform matrix contains non-finite values".into(),
        ));
    }
    decompose(affine, authored_rotation).ok_or_else(invalid)
}

fn arguments(input: &str) -> Option<Vec<&str>> {
    let mut args = Vec::new();
    for group in input.split(',') {
        let start = args.len();
        args.extend(group.split_ascii_whitespace());
        if args.len() == start {
            return None;
        }
    }
    Some(args)
}

fn parse_angle(value: &str) -> Option<f64> {
    let units = [
        ("deg", 1.0),
        ("grad", 0.9),
        ("rad", 180.0 / std::f64::consts::PI),
        ("turn", 360.0),
    ];
    for (unit, factor) in units {
        if let Some(value) = value.strip_suffix(unit) {
            return finite_number(value)
                .map(|n| n * factor)
                .filter(|n| n.is_finite());
        }
    }
    finite_number(value)
}

fn decompose(affine: Affine, authored_rotation: f64) -> Option<Transform> {
    if !affine.is_finite() || !authored_rotation.is_finite() {
        return None;
    }
    let [a, b, c, d, x, y] = affine.as_coeffs();
    let first = Vec2::new(a, b);
    let second = Vec2::new(c, d);
    let (sin, cos) = authored_rotation.to_radians().sin_cos();
    let expected = Vec2::new(cos, sin);
    let rotation = if first.hypot() > 0.0 {
        if expected.cross(first).abs() <= 1e-12 * first.hypot() {
            authored_rotation
        } else {
            let principal = b.atan2(a).to_degrees();
            principal + ((authored_rotation - principal) / 360.0).round() * 360.0
        }
    } else if expected.dot(second).abs() <= 1e-12 * second.hypot() {
        authored_rotation
    } else {
        let principal = (-c).atan2(d).to_degrees();
        principal + ((authored_rotation - principal) / 360.0).round() * 360.0
    };
    let (sin, cos) = rotation.to_radians().sin_cos();
    let axis = Vec2::new(cos, sin);
    let sx = axis.dot(first);
    let mut sy = axis.cross(second);
    let shear = axis.dot(second);
    let skew_x = if shear.abs() <= 1e-12 * second.hypot() {
        0.0
    } else {
        // A collinear nonzero second column cannot be expressed as skewX * S.
        if sy.abs() <= 1e-12 * second.hypot() {
            return None;
        }
        (shear / sy).atan().to_degrees()
    };
    if sy == -0.0 {
        sy = 0.0;
    }
    [sx, sy, skew_x, rotation]
        .iter()
        .all(|v| v.is_finite())
        .then_some(Transform {
            translation: [x, y],
            rotation,
            scale: [sx, sy],
            skew_x,
        })
}

pub(super) fn with_origin(transform: Transform, origin: [f64; 2]) -> Affine {
    let [ox, oy] = origin;
    let [tx, ty] = transform.translation;
    let pivot = Vec2::new(ox, oy);
    let shear = Affine::new([1.0, 0.0, transform.skew_x.to_radians().tan(), 1.0, 0.0, 0.0]);
    Affine::translate(Vec2::new(tx, ty) + pivot)
        * Affine::rotate(transform.rotation.to_radians())
        * shear
        * Affine::scale_non_uniform(transform.scale[0], transform.scale[1])
        * Affine::translate(-pivot)
}

pub(super) fn parse_origin(
    text: Option<&str>,
    transform_box: Option<&str>,
    view_box: Rect,
    fill_box: Rect,
    path: Option<&BezPath>,
) -> Result<[f64; 2], CompileError> {
    let (bounds, path) = match transform_box {
        None | Some("view-box" | "border-box") => (view_box, None),
        Some("fill-box" | "content-box") => (fill_box, path),
        Some(value) => {
            return Err(CompileError::UnsupportedFeature(format!(
                "transform-box: {value}"
            )))
        }
    };
    let text = text.unwrap_or("0 0");
    let invalid = || CompileError::InvalidSvg(format!("invalid transform-origin: {text}"));
    let parts: Vec<_> = text.split_ascii_whitespace().collect();
    let (x, y) = match parts.as_slice() {
        [y @ ("top" | "bottom")] => ("center", *y),
        [x] => (*x, "center"),
        [y @ ("top" | "bottom"), x] | [y, x @ ("left" | "right")] => (*x, *y),
        [x, y] => (*x, *y),
        [x, y, z] if parse_length(z) == Some(0.0) => (*x, *y),
        _ => return Err(invalid()),
    };
    let (rx, dx) = origin_part(x, "left", "right").ok_or_else(invalid)?;
    let (ry, dy) = origin_part(y, "top", "bottom").ok_or_else(invalid)?;
    let [x, y] = path.map_or_else(
        || {
            [
                bounds.x0 + bounds.width() * rx,
                bounds.y0 + bounds.height() * ry,
            ]
        },
        |path| bbox_origin(path, [rx, ry]),
    );
    let origin = [x + dx, y + dy];
    origin
        .iter()
        .all(|v| v.is_finite())
        .then_some(origin)
        .ok_or_else(invalid)
}

fn origin_part(value: &str, start: &str, end: &str) -> Option<(f64, f64)> {
    match value {
        "center" => Some((0.5, 0.0)),
        v if v == start => Some((0.0, 0.0)),
        v if v == end => Some((1.0, 0.0)),
        v => match v.strip_suffix('%') {
            Some(percent) => finite_number(percent).map(|n| (n / 100.0, 0.0)),
            None => parse_length(v).map(|length| (0.0, length)),
        },
    }
}
