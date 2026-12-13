//! Pure Rust SVG and CSS animation compiler for Lottie.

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
