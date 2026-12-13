//! JavaScript binding for the native SVG-to-Lottie compiler API.

use wasm_bindgen::prelude::*;

/// Compile an SVG document with embedded CSS animations into Lottie JSON.
/// `fps` sets the output frame rate and must be finite and positive.
///
/// # Errors
///
/// Throws a JavaScript `Error` with the native compiler diagnostic if the
/// frame rate is invalid or the document cannot be converted.
#[wasm_bindgen]
pub fn compile(svg: &str, fps: f64) -> Result<String, JsValue> {
    svg2lottie_core::compile_svg_to_lottie(svg, fps)
        .map_err(|error| JsError::new(&error.to_string()).into())
}

/// Serialize a diagnostic report for the typed Node.js and browser adapters.
/// The regular compile path never builds this envelope.
#[wasm_bindgen(js_name = compileWithDiagnostics)]
pub fn compile_with_diagnostics(svg: &str, fps: f64) -> Result<String, JsValue> {
    let result = svg2lottie_core::compile_svg_with_diagnostics(svg, fps)
        .map_err(|error| JsError::new(&error.to_string()))?;
    serde_json::to_string(&result).map_err(|error| JsError::new(&error.to_string()).into())
}
