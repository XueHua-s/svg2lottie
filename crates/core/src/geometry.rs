//! Geometry lowering for Lottie shape paths.

use crate::CompileError;
use kurbo::{BezPath, PathEl, Point, Shape, Vec2};
use serde::Serialize;

#[derive(Debug, Default, PartialEq, Serialize)]
pub(crate) struct LottiePath {
    #[serde(rename = "v")]
    pub(crate) vertices: Vec<[f64; 2]>,
    #[serde(rename = "i")]
    in_tangents: Vec<[f64; 2]>,
    #[serde(rename = "o")]
    out_tangents: Vec<[f64; 2]>,
    #[serde(rename = "c")]
    closed: bool,
}

impl LottiePath {
    fn add_vertex(&mut self, point: Point, inbound: Vec2) {
        self.vertices.push([point.x, point.y]);
        self.in_tangents.push([inbound.x, inbound.y]);
        self.out_tangents.push([0.0, 0.0]);
    }

    fn add_segment(
        &mut self,
        start: Point,
        end: Point,
        outbound: Vec2,
        inbound: Vec2,
    ) -> Result<(), CompileError> {
        if !start.is_finite() || !end.is_finite() || !outbound.is_finite() || !inbound.is_finite() {
            return Err(CompileError::InvalidSvg(
                "Lottie path contains non-finite vertices or tangents".into(),
            ));
        }
        if self.vertices.is_empty() {
            self.add_vertex(start, Vec2::ZERO);
        }
        if let Some(tangent) = self.out_tangents.last_mut() {
            *tangent = [outbound.x, outbound.y];
        }
        self.add_vertex(end, inbound);
        Ok(())
    }

    fn close(&mut self) {
        self.closed = true;
        if self.vertices.len() > 2 && self.vertices.first() == self.vertices.last() {
            self.vertices.pop();
            self.out_tangents.pop();
            if let Some(inbound) = self.in_tangents.pop() {
                self.in_tangents[0] = inbound;
            }
        }
    }

    fn finish(&mut self, paths: &mut Vec<Self>) {
        let contour = std::mem::take(self);
        if contour.vertices.len() > 1 {
            paths.push(contour);
        }
    }
}

/// Splits disjoint contours while preserving their directions and closed seams.
/// Rejects non-finite coordinates, including overflow when lowering relative tangents.
pub(crate) fn bezpath_to_lottie(path: &BezPath) -> Result<Vec<LottiePath>, CompileError> {
    let mut paths = Vec::new();
    let mut contour = LottiePath::default();
    let mut start = Point::ZERO;
    let mut current = start;
    for element in path.elements() {
        match *element {
            PathEl::MoveTo(point) => {
                contour.finish(&mut paths);
                start = point;
                current = point;
            }
            PathEl::LineTo(point) => {
                contour.add_segment(current, point, Vec2::ZERO, Vec2::ZERO)?;
                current = point;
            }
            PathEl::QuadTo(control, point) => {
                contour.add_segment(
                    current,
                    point,
                    (control - current) * (2.0 / 3.0),
                    (control - point) * (2.0 / 3.0),
                )?;
                current = point;
            }
            PathEl::CurveTo(first, second, point) => {
                contour.add_segment(current, point, first - current, second - point)?;
                current = point;
            }
            PathEl::ClosePath => {
                contour.close();
                contour.finish(&mut paths);
                current = start;
            }
        }
    }
    contour.finish(&mut paths);
    Ok(paths)
}

/// Resolves a fractional origin within the geometric (unpainted) bounding box.
pub(crate) fn bbox_origin(path: &BezPath, ratios: [f64; 2]) -> [f64; 2] {
    let bounds = path.bounding_box();
    [
        bounds.x0 + bounds.width() * ratios[0],
        bounds.y0 + bounds.height() * ratios[1],
    ]
}

pub(crate) fn perimeter(path: &BezPath) -> f64 {
    path.perimeter(1e-6)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn converts_quadratic_and_preserves_both_tangents_at_close() {
        let path =
            BezPath::from_svg("M0,0 Q3,6 6,0 C6,-6 0,-6 0,0 Z M10,7 L12,7").expect("valid path");
        let contours = bezpath_to_lottie(&path).expect("finite path");
        assert_eq!(contours.len(), 2);
        let closed = &contours[0];
        assert!(closed.closed);
        assert_eq!(closed.vertices, [[0., 0.], [6., 0.]]);
        assert_eq!(closed.in_tangents, [[0., -6.], [-2., 4.]]);
        assert_eq!(closed.out_tangents, [[2., 4.], [0., -6.]]);
        assert!(!contours[1].closed);
        assert_eq!(contours[1].vertices, [[10., 7.], [12., 7.]]);
    }

    #[test]
    fn rejects_overflow_when_lowering_relative_tangents() {
        let path = BezPath::from_svg("M-1e308,0 C1e308,0 0,0 1,1").expect("valid path");
        assert!(matches!(
            bezpath_to_lottie(&path),
            Err(CompileError::InvalidSvg(reason)) if reason.contains("non-finite vertices or tangents")
        ));
    }

    #[test]
    fn close_then_line_starts_at_original_move_and_perimeter_counts_closure() {
        let path = BezPath::from_svg("M4,5 L7,5 L7,9 Z L4,8").expect("valid path");
        let contours = bezpath_to_lottie(&path).expect("finite path");
        assert_eq!(contours[1].vertices, [[4., 5.], [4., 8.]]);
        assert_eq!(bbox_origin(&path, [0.5, 0.5]), [5.5, 7.]);
        assert!((perimeter(&path) - 15.).abs() < 1e-8);
    }
}
