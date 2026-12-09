//! Pure Rust SVG and CSS animation compiler for Lottie.

mod error;
mod geometry;
pub mod ir;
mod lottie;
mod parser;
mod timeline;

pub use error::CompileError;

/// Compile an SVG document into Lottie JSON at the given frame rate.
///
/// Returns [`CompileError::InvalidFps`] for a nonpositive or non-finite rate.
/// A valid rate is required before the SVG and its embedded CSS are parsed.
pub fn compile_svg_to_lottie(svg: &str, fps: f64) -> Result<String, CompileError> {
    if !fps.is_finite() || fps <= 0.0 {
        return Err(CompileError::InvalidFps { fps });
    }

    let scene = parser::parse_svg(svg)?;
    let timeline = timeline::resolve_timeline(&scene, fps)?;
    lottie::emit_lottie(&scene, &timeline)
}
