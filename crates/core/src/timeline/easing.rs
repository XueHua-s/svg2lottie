//! CSS cubic easing, evaluated and sliced on the time (x) axis.

use crate::ir::Easing;
use kurbo::{CubicBez, ParamCurve, Point};

pub(super) fn is_valid(easing: Easing) -> bool {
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

pub(super) fn mirror(easing: Easing) -> Easing {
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

pub(super) fn ease_at(easing: Easing, progress: f64) -> f64 {
    cubic(easing).map_or(progress, |curve| {
        curve.eval(parameter_at_x(curve, progress)).y
    })
}

/// Return the y-values at the bounds and the normalized easing between them.
pub(super) fn clip(easing: Easing, from: f64, to: f64) -> (f64, f64, Easing) {
    let Some(curve) = cubic(easing) else {
        return (from, to, Easing::Linear);
    };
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
}
