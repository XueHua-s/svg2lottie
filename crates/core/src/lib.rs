//! Pure Rust SVG and CSS animation compiler for Lottie.

mod error;
pub mod ir;

pub use error::CompileError;

/// Compile an SVG document into Lottie JSON at the given frame rate.
///
/// Returns [`CompileError::InvalidFps`] for a nonpositive or non-finite rate.
/// The pipeline scaffold returns [`CompileError::CompilerUnavailable`].
pub fn compile_svg_to_lottie(_svg: &str, fps: f64) -> Result<String, CompileError> {
    if !fps.is_finite() || fps <= 0.0 {
        return Err(CompileError::InvalidFps { fps });
    }

    Err(CompileError::CompilerUnavailable)
}
