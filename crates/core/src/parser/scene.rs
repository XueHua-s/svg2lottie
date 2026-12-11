use super::{
    css::{parse_css, Css},
    geometry::shape_path,
    style::{paint, resolve_props, Props},
    transform::{parse_origin, parse_transform, with_origin},
    viewport::{canvas_size, parse_viewbox, viewport},
};
use crate::error::CompileError;
use crate::ir::*;
use kurbo::{Affine, Rect, Shape};
use roxmltree::{Document, Node};

/// Parse an SVG document into the shared scene IR.
pub fn parse_svg(svg: &str) -> Result<SceneIr, CompileError> {
    let doc = Document::parse(svg).map_err(|e| CompileError::InvalidSvg(e.to_string()))?;
    let root = doc.root_element();
    if root.tag_name().name() != "svg" {
        return Err(CompileError::InvalidSvg(
            "document root is not <svg>".into(),
        ));
    }
    let view_box = root.attribute("viewBox").map(parse_viewbox).transpose()?;
    let (width, height) = (
        canvas_size(root, "width", view_box.map(|rect| rect.width()))?,
        canvas_size(root, "height", view_box.map(|rect| rect.height()))?,
    );
    let viewport_transform = viewport(root, view_box, width, height)?;
    let view_box = view_box.unwrap_or_else(|| Rect::new(0.0, 0.0, width, height));
    let css = parse_css(root)?;
    let mut layers = Vec::new();
    let inherited = resolve_props(root, &Props::default(), &css)?;
    for child in root.children().filter(|n| n.is_element()) {
        walk(child, None, 0, &inherited, &css, view_box, &mut layers)?;
    }
    Ok(SceneIr {
        width,
        height,
        viewport_transform,
        layers,
    })
}

fn walk(
    node: Node<'_, '_>,
    parent: Option<usize>,
    depth: u32,
    inherited: &Props,
    css: &Css,
    view_box: Rect,
    layers: &mut Vec<LayerIr>,
) -> Result<(), CompileError> {
    if depth >= 500 {
        return Err(CompileError::UnsupportedFeature(
            "deeply nested SVG groups (depth > 500)".into(),
        ));
    }
    let tag = node.tag_name().name();
    if matches!(tag, "style" | "defs" | "title" | "desc" | "metadata") {
        return Ok(());
    }
    let is_group = matches!(tag, "g" | "a");
    if tag == "svg" {
        return Err(CompileError::UnsupportedFeature(
            "nested SVG viewport".into(),
        ));
    }
    let path = if is_group { None } else { shape_path(node)? };
    if !is_group && path.is_none() {
        return Ok(());
    }
    let own = resolve_props(node, inherited, css)?;
    let my_index = layers.len();
    let transform = parse_transform(own.transform.as_deref())?;
    let (fill, stroke) = if is_group { (None, None) } else { paint(&own)? };
    let animations = own.animation.tracks(&own, transform, &css.keyframes)?;
    layers.push(LayerIr {
        id: node.attribute("id").map(str::to_string),
        parent,
        path,
        fill,
        stroke,
        opacity: own.opacity.unwrap_or(1.0),
        transform,
        transform_origin: [0.0, 0.0],
        animations,
    });
    for child in node.children().filter(|n| n.is_element()) {
        walk(child, Some(my_index), depth + 1, &own, css, view_box, layers)?;
    }
    let path = layers[my_index].path.as_ref();
    let fill_box = if is_group
        && matches!(
            own.transform_box.as_deref(),
            Some("fill-box" | "content-box")
        ) {
        group_bounds(&layers[my_index + 1..], my_index)
    } else {
        Rect::ZERO
    };
    layers[my_index].transform_origin = parse_origin(
        own.origin.as_deref(),
        own.transform_box.as_deref(),
        view_box,
        fill_box,
        path,
    )?;
    Ok(())
}

fn group_bounds(children: &[LayerIr], group: usize) -> Rect {
    let mut transforms = Vec::with_capacity(children.len() + 1);
    transforms.push(Affine::IDENTITY);
    let mut bounds: Option<Rect> = None;
    for layer in children {
        let parent = layer.parent.map_or(0, |index| index - group);
        let transform = transforms[parent] * with_origin(layer.transform, layer.transform_origin);
        transforms.push(transform);
        if let Some(path) = &layer.path {
            let rect = (transform * path).bounding_box();
            bounds = Some(bounds.map_or(rect, |bounds| bounds.union(rect)));
        }
    }
    bounds.unwrap_or(Rect::ZERO)
}
