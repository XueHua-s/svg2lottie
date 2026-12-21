//! Shared contract for SVG parsing, timeline resolution, and Lottie emission.
//!
//! The compiler connects `parser::parse_svg(&str, Option<&mut Diagnostics>) -> Result<SceneIr, CompileError>`,
//! `timeline::resolve_timeline(&SceneIr, f64) -> Result<Timeline, CompileError>`,
//! and `lottie::emit_lottie(&SceneIr, &Timeline) -> Result<String, CompileError>`.
//! These stage boundaries keep SVG coordinates, CSS timing, and Lottie fields
//! independent. The public compiler takes the SVG text and an output frame rate.

use kurbo::BezPath;
use serde::{Deserialize, Serialize};

/// Parsed document with output dimensions in CSS pixels and geometry in SVG user units.
#[derive(Clone, Debug, PartialEq, Serialize, Deserialize)]
pub struct SceneIr {
    pub width: f64,
    pub height: f64,
    /// Maps SVG root user units to canvas pixels, including any viewBox offset.
    /// Applied once to the roots, outside their own transform and origin.
    pub viewport_transform: Transform,
    /// SVG preorder. Later siblings paint above earlier siblings. Indices are stable.
    pub layers: Vec<LayerIr>,
}

/// A drawable shape or a structural group. Paint is resolved on drawable layers.
#[derive(Clone, Debug, PartialEq, Serialize, Deserialize)]
pub struct LayerIr {
    /// Source `id` when present. Layer indices provide unique internal identity.
    pub id: Option<String>,
    /// Zero-based group index in `SceneIr::layers`. A parent precedes its children.
    pub parent: Option<usize>,
    /// Untransformed SVG user coordinates. Groups have no path.
    pub path: Option<BezPath>,
    pub fill: Option<FillStyle>,
    pub stroke: Option<StrokeStyle>,
    /// Local element or group opacity in `[0, 1]`, before ancestor compositing.
    pub opacity: f64,
    /// The underlying transform used when CSS does not supply an animated value.
    pub transform: Transform,
    /// Resolved origin in local SVG user coordinates, including for groups.
    /// The parser resolves transform-box and percentages before building the layer.
    /// Apply the pivot as `T(origin) * transform * T(-origin)` for every value.
    pub transform_origin: [f64; 2],
    pub animations: AnimTracks,
}

/// Local affine components applied to column vectors as `T * R * skewX * S`.
/// The layer applies its origin separately. Animated components retain authored
/// angles so e.g. 0 to 360 degrees makes a complete turn.
#[derive(Clone, Copy, Debug, PartialEq, Serialize, Deserialize)]
pub struct Transform {
    /// SVG user units. Positive x is right and positive y is down.
    pub translation: [f64; 2],
    /// Clockwise degrees in SVG's downwards-y coordinate system.
    pub rotation: f64,
    /// Unitless multipliers. The identity is `[1, 1]`.
    pub scale: [f64; 2],
    /// X shear angle in degrees, with positive x displacement for positive y.
    pub skew_x: f64,
}

impl Default for Transform {
    fn default() -> Self {
        Self {
            translation: [0.0, 0.0],
            rotation: 0.0,
            scale: [1.0, 1.0],
            skew_x: 0.0,
        }
    }
}

/// Fill rule for paint. Maps to Lottie's fill `r` field (1 nonzero, 2 even-odd).
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq, Serialize, Deserialize)]
pub enum FillRule {
    #[default]
    NonZero,
    EvenOdd,
}

#[derive(Clone, Debug, PartialEq, Serialize, Deserialize)]
pub struct FillStyle {
    /// RGB components in `[0, 1]`.
    pub color: [f64; 3],
    /// Resolved paint alpha in `[0, 1]`, including fill opacity and color alpha.
    pub opacity: f64,
    pub rule: FillRule,
}

#[derive(Clone, Debug, PartialEq, Serialize, Deserialize)]
pub struct StrokeStyle {
    /// RGB components in `[0, 1]`.
    pub color: [f64; 3],
    /// Resolved paint alpha in `[0, 1]`, including stroke opacity and color alpha.
    pub opacity: f64,
    /// Stroke width in SVG user units.
    pub width: f64,
    pub line_cap: LineCap,
    /// Alternating dash and gap lengths in SVG user units. The parser repeats
    /// odd-length SVG lists to make the count even. An empty list is solid.
    pub dash_array: Vec<f64>,
    /// Signed static SVG dash offset in SVG user units.
    pub dash_offset: f64,
}

#[derive(Clone, Copy, Debug, Default, PartialEq, Eq, Serialize, Deserialize)]
pub enum LineCap {
    #[default]
    Butt,
    Round,
    Square,
}

/// Each property can come from a different CSS animation and has its own timing.
#[derive(Clone, Debug, Default, PartialEq, Serialize, Deserialize)]
pub struct AnimTracks {
    pub transform: Option<Animation<Transform>>,
    /// Values in `[0, 1]` use the same local opacity semantics as `LayerIr`.
    pub opacity: Option<Animation<f64>>,
    /// Signed offsets in user units use the same semantics as `StrokeStyle`.
    pub dash_offset: Option<Animation<f64>>,
}

#[derive(Clone, Debug, PartialEq, Serialize, Deserialize)]
pub struct Animation<T> {
    pub timing: AnimationTiming,
    /// Sorted by normalized offset with duplicate offsets resolved through the
    /// cascade. The parser synthesizes missing 0 and 1 from the underlying
    /// property value, including when an endpoint rule omits this property.
    pub keyframes: Vec<Keyframe<T>>,
}

#[derive(Clone, Debug, PartialEq, Serialize, Deserialize)]
pub struct Keyframe<T> {
    /// Normalized iteration progress in `[0, 1]`.
    pub offset: f64,
    pub value: T,
    /// Applies from this keyframe to the next in the forward direction.
    pub easing: Easing,
}

#[derive(Clone, Copy, Debug, PartialEq, Serialize, Deserialize)]
pub struct AnimationTiming {
    /// Nonnegative length of one iteration in seconds.
    pub duration_seconds: f64,
    /// Signed CSS start offset in seconds. Negative values advance at time zero.
    pub delay_seconds: f64,
    pub iterations: IterationCount,
    pub direction: AnimationDirection,
    pub fill_mode: FillMode,
}

#[derive(Clone, Copy, Debug, PartialEq, Serialize, Deserialize)]
pub enum IterationCount {
    /// Nonnegative CSS count. Fractional counts end partway through an iteration.
    Finite(f64),
    Infinite,
}

#[derive(Clone, Copy, Debug, Default, PartialEq, Eq, Serialize, Deserialize)]
pub enum AnimationDirection {
    #[default]
    Normal,
    /// Even zero-based iterations run forward. Odd iterations run in reverse,
    /// including the segment easing (`1 - f(1 - progress)`).
    Alternate,
}

#[derive(Clone, Copy, Debug, Default, PartialEq, Eq, Serialize, Deserialize)]
pub enum FillMode {
    /// The underlying value applies outside the active interval.
    #[default]
    None,
    /// Before a positive delay the underlying value applies. After the animation
    /// ends the directed terminal value applies, including fractional progress.
    Forwards,
}

#[derive(Clone, Copy, Debug, Default, PartialEq, Serialize, Deserialize)]
pub enum Easing {
    #[default]
    Linear,
    /// Cubic from `(0, 0)` to `(1, 1)` with CSS x constraints in `[0, 1]`.
    /// CSS timing keywords are normalized to these control points by the parser.
    CubicBezier { x1: f64, y1: f64, x2: f64, y2: f64 },
}

/// Resolved output timeline. Scene time starts at frame zero.
///
/// The active interval excludes the exact finite end. A positive integral
/// iteration count ends at the end of its final directed iteration. One period
/// per infinite normal animation or two per infinite alternate animation set a
/// finite preview span after any positive delay. Finite tracks can extend that
/// span. Hosts can loop the whole Lottie composition.
#[derive(Clone, Debug, PartialEq)]
pub struct Timeline {
    pub fps: f64,
    /// Exclusive composition end frame, at least one.
    pub out_frame: f64,
    /// Exactly one entry per scene layer, in scene index order.
    pub layers: Vec<LayerTimeline>,
}

/// Output property tracks. Empty vectors use the corresponding static values.
/// A single keyframe represents a constant override across the composition.
#[derive(Clone, Debug, Default, PartialEq)]
pub struct LayerTimeline {
    pub transform: Vec<FrameKeyframe<Transform>>,
    pub opacity: Vec<FrameKeyframe<f64>>,
    pub dash_offset: Vec<FrameKeyframe<f64>>,
}

/// Resolved absolute keyframe. Nonconstant tracks start at frame zero.
#[derive(Clone, Debug, PartialEq)]
pub struct FrameKeyframe<T> {
    /// Absolute output frame on `[0, Timeline::out_frame]`. Fractional frames
    /// retain sub-frame offsets. Track frames increase strictly.
    pub frame: f64,
    /// Value at this frame, including at a discontinuity.
    pub value: T,
    /// Optional value approached immediately before the next keyframe. When
    /// absent, interpolation targets the next value. An explicit end preserves
    /// jumps at repeat boundaries and when a finite animation reverts to static.
    pub end_value: Option<T>,
    /// Easing for the segment to the next keyframe, in output time order.
    pub easing: Easing,
    /// Keep this value until the next keyframe, then switch immediately.
    /// Easing is unused for hold segments and terminal keyframes.
    pub hold: bool,
}
