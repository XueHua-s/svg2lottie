use super::{
    numbers::{number_list, parse_length},
    unqualified_attribute,
};
use crate::error::CompileError;
use kurbo::BezPath;
use roxmltree::Node;

pub(super) fn shape_path(n: Node<'_, '_>) -> Result<Option<BezPath>, CompileError> {
    let t = n.tag_name().name();
    let mut p = BezPath::new();
    match t {
        "path" => {
            let Some(d) = unqualified_attribute(n, "d") else {
                return Ok(None);
            };
            if !d.trim().is_empty() {
                p = BezPath::from_svg(d).map_err(|err| {
                    CompileError::InvalidSvg(format!("invalid path data: {err:?}"))
                })?;
            }
        }
        "circle" => {
            let (cx, cy, r) = (attr(n, "cx", 0.)?, attr(n, "cy", 0.)?, attr(n, "r", 0.)?);
            if r <= 0. {
                return Ok(None);
            };
            ellipse_path(&mut p, cx, cy, r, r);
        }
        "ellipse" => {
            let (cx, cy, rx, ry) = (
                attr(n, "cx", 0.)?,
                attr(n, "cy", 0.)?,
                attr(n, "rx", 0.)?,
                attr(n, "ry", 0.)?,
            );
            if rx <= 0. || ry <= 0. {
                return Ok(None);
            };
            ellipse_path(&mut p, cx, cy, rx, ry);
        }
        "rect" => {
            let (x, y, w, h) = (
                attr(n, "x", 0.)?,
                attr(n, "y", 0.)?,
                attr(n, "width", 0.)?,
                attr(n, "height", 0.)?,
            );
            if w <= 0. || h <= 0. {
                return Ok(None);
            };
            // A missing radius inherits the other axis's *unclamped* value.
            let rx = attr(n, "rx", attr(n, "ry", 0.)?)?;
            let ry = attr(n, "ry", rx)?.min(h / 2.);
            let rx = rx.min(w / 2.);
            if rx <= 0. || ry <= 0. {
                p.move_to((x, y));
                p.line_to((x + w, y));
                p.line_to((x + w, y + h));
                p.line_to((x, y + h));
                p.close_path();
            } else {
                rounded_rect(&mut p, x, y, w, h, rx, ry)
            }
        }
        "line" => {
            p.move_to((attr(n, "x1", 0.)?, attr(n, "y1", 0.)?));
            p.line_to((attr(n, "x2", 0.)?, attr(n, "y2", 0.)?));
        }
        "polyline" | "polygon" => {
            let Some(points) = unqualified_attribute(n, "points") else {
                return Ok(None);
            };
            if points.trim().is_empty() {
                return Ok(None);
            }
            let coordinates = number_list(points)
                .filter(|n| n.len() % 2 == 0)
                .ok_or_else(|| CompileError::InvalidSvg(format!("invalid {t} points: {points}")))?;
            for (index, pair) in coordinates.as_chunks::<2>().0.iter().enumerate() {
                if index == 0 {
                    p.move_to((pair[0], pair[1]));
                } else {
                    p.line_to((pair[0], pair[1]));
                }
            }
            if t == "polygon" {
                p.close_path();
            }
        }
        _ => return Ok(None),
    }
    if !p.is_finite() {
        return Err(CompileError::InvalidSvg(format!("non-finite {t} geometry")));
    }
    Ok((!p.elements().is_empty()).then_some(p))
}
fn attr(n: Node<'_, '_>, name: &str, default: f64) -> Result<f64, CompileError> {
    unqualified_attribute(n, name).map_or(Ok(default), |value| {
        parse_length(value)
            .ok_or_else(|| CompileError::InvalidSvg(format!("invalid {name}: {value}")))
    })
}
fn ellipse_path(p: &mut BezPath, cx: f64, cy: f64, rx: f64, ry: f64) {
    let k = 0.5522847498307936;
    p.move_to((cx + rx, cy));
    p.curve_to(
        (cx + rx, cy + k * ry),
        (cx + k * rx, cy + ry),
        (cx, cy + ry),
    );
    p.curve_to(
        (cx - k * rx, cy + ry),
        (cx - rx, cy + k * ry),
        (cx - rx, cy),
    );
    p.curve_to(
        (cx - rx, cy - k * ry),
        (cx - k * rx, cy - ry),
        (cx, cy - ry),
    );
    p.curve_to(
        (cx + k * rx, cy - ry),
        (cx + rx, cy - k * ry),
        (cx + rx, cy),
    );
    p.close_path();
}
fn rounded_rect(p: &mut BezPath, x: f64, y: f64, w: f64, h: f64, rx: f64, ry: f64) {
    let k = 0.5522847498307936;
    p.move_to((x + rx, y));
    p.line_to((x + w - rx, y));
    p.curve_to(
        (x + w - rx + k * rx, y),
        (x + w, y + ry - k * ry),
        (x + w, y + ry),
    );
    p.line_to((x + w, y + h - ry));
    p.curve_to(
        (x + w, y + h - ry + k * ry),
        (x + w - rx + k * rx, y + h),
        (x + w - rx, y + h),
    );
    p.line_to((x + rx, y + h));
    p.curve_to(
        (x + rx - k * rx, y + h),
        (x, y + h - ry + k * ry),
        (x, y + h - ry),
    );
    p.line_to((x, y + ry));
    p.curve_to((x, y + ry - k * ry), (x + rx - k * rx, y), (x + rx, y));
    p.close_path();
}
