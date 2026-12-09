use thiserror::Error;

/// Conversion failures shared by the native and WebAssembly entry points.
#[derive(Debug, Error)]
pub enum CompileError {
    #[error("frame rate must be finite and positive, got {fps}")]
    InvalidFps { fps: f64 },
    #[error("invalid SVG: {0}")]
    InvalidSvg(String),
    #[error("invalid CSS: {0}")]
    InvalidCss(String),
    #[error("unsupported SVG or CSS feature: {0}")]
    UnsupportedFeature(String),
    #[error("invalid animation timeline: {0}")]
    InvalidTimeline(String),
    #[error("could not serialize Lottie JSON: {0}")]
    Serialization(#[from] serde_json::Error),
    #[error("the SVG-to-Lottie compiler pipeline is not available yet")]
    CompilerUnavailable,
}
