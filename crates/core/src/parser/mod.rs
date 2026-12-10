//! SVG parsing into the shared scene IR.
mod animation;
mod css;
mod geometry;
mod numbers;
mod scene;
mod style;
mod transform;
mod viewport;

#[cfg(test)]
mod tests;

pub use scene::parse_svg;
