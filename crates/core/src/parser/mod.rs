//! SVG parsing into the shared scene IR.
mod animation;
mod css;
mod diagnostics;
mod geometry;
mod numbers;
mod scene;
mod style;
mod transform;
mod viewport;

#[cfg(test)]
mod tests;

pub(crate) use diagnostics::Diagnostics;
pub use diagnostics::Warning;
pub use scene::parse_svg;

/// Look up an unqualified SVG attribute without matching namespaced extensions.
fn unqualified_attribute<'a>(node: roxmltree::Node<'a, '_>, name: &str) -> Option<&'a str> {
    node.attributes()
        .find(|attr| attr.namespace().is_none() && attr.name() == name)
        .map(|attr| attr.value())
}
