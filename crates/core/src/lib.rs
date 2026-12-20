//! Pure Rust SVG and embedded CSS `@keyframes` compiler for Lottie v5 JSON.
//!
//! Compiles a documented subset of SVG geometry (`<path>`, basic shapes, solid
//! colors, groups) and embedded CSS animations (`transform`, `opacity`,
//! `stroke-dashoffset`) into compact Lottie JSON suitable for `lottie-web`,
//! `lottie-react-native`, `lottie-android`, and `lottie-ios`.
//!
//! - Online converter: <https://svg2lottie.pages.dev/>
//! - Support matrix: <https://github.com/XueHua-s/svg2lottie/blob/main/docs/supported-matrix.md>
//!
//! Use [`compile_svg_to_lottie`] when you only need the JSON string, or
//! [`compile_svg_with_diagnostics`] to inspect skipped scene elements:
//!
//! ```
//! use svg2lottie_core::{compile_svg_with_diagnostics, Warning};
//!
//! let svg = r#"<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="8"/><text>Hi</text></svg>"#;
//! let output = compile_svg_with_diagnostics(svg, 60.0)?;
//! assert_eq!(output.omitted_warnings, 0);
//! assert!(matches!(
//!     output.warnings.as_slice(),
//!     [Warning::SkippedElement { element, .. }] if element == "text"
//! ));
//! # Ok::<(), svg2lottie_core::CompileError>(())
//! ```

mod error;
mod geometry;
pub mod ir;
mod lottie;
mod parser;
mod timeline;

pub use error::CompileError;
pub use parser::Warning;

/// Lottie JSON and a bounded list of nonfatal conversion warnings in source order.
#[derive(Debug, serde::Serialize)]
#[serde(rename_all = "camelCase")]
pub struct Compilation {
    pub json: String,
    pub warnings: Vec<Warning>,
    /// Number of further warnings beyond the first 32.
    pub omitted_warnings: usize,
}

/// Compile and report skipped scene subtrees. The JSON and errors are identical
/// to [`compile_svg_to_lottie`]. Unused definitions and metadata are excluded.
pub fn compile_svg_with_diagnostics(svg: &str, fps: f64) -> Result<Compilation, CompileError> {
    let mut report = parser::Diagnostics::default();
    let json = convert(svg, fps, Some(&mut report))?;
    Ok(Compilation {
        json,
        warnings: report.warnings,
        omitted_warnings: report.omitted,
    })
}

/// Compile an SVG document into Lottie JSON at the given frame rate.
///
/// Returns [`CompileError::InvalidFps`] for a nonpositive or non-finite rate.
/// A valid rate is required before the SVG and its embedded CSS are parsed.
/// Unsupported elements may be skipped. A valid document with no supported
/// shapes can produce an empty composition.
///
/// ```
/// let svg = r#"<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="4"/></svg>"#;
/// let json = svg2lottie_core::compile_svg_to_lottie(svg, 60.0)?;
/// let animation: serde_json::Value = serde_json::from_str(&json)?;
/// assert_eq!(animation["layers"][0]["ty"], 4);
/// # Ok::<(), Box<dyn std::error::Error>>(())
/// ```
pub fn compile_svg_to_lottie(svg: &str, fps: f64) -> Result<String, CompileError> {
    convert(svg, fps, None)
}

fn convert(
    svg: &str,
    fps: f64,
    report: Option<&mut parser::Diagnostics>,
) -> Result<String, CompileError> {
    if !fps.is_finite() || fps <= 0.0 {
        return Err(CompileError::InvalidFps { fps });
    }

    let scene = parser::parse_svg(svg, report)?;
    let timeline = timeline::resolve_timeline(&scene, fps)?;
    lottie::emit_lottie(&scene, &timeline)
}
