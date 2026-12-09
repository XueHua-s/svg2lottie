//! JavaScript binding for the native SVG-to-Lottie compiler API.

use wasm_bindgen::prelude::*;

/// Return Lottie JSON, or throw an error with the compiler diagnostic.
#[wasm_bindgen(js_name = convertSvgToLottie)]
pub fn convert_svg_to_lottie(svg: &str, fps: f64) -> Result<String, JsError> {
    svg2lottie_core::compile_svg_to_lottie(svg, fps)
        .map_err(|error| JsError::new(&error.to_string()))
}
