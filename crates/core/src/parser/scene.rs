use super::{
    css::{parse_css, Css},
    geometry::shape_path,
    style::{paint, resolve_props, Props},
    transform::{parse_origin, parse_transform, with_origin},
    unqualified_attribute,
    viewport::{canvas_size, parse_viewbox, viewport},
    Diagnostics,
};
use crate::error::CompileError;
use crate::ir::*;
use kurbo::{Affine, Rect, Shape};
use roxmltree::{Children, Document, Node};

// Allow 500 element levels below the root (e.g. 499 groups plus a shape).
const MAX_ELEMENT_LEVELS: usize = 500;

/// Parse an SVG document into the shared scene IR.
pub fn parse_svg(svg: &str, report: Option<&mut Diagnostics>) -> Result<SceneIr, CompileError> {
    let doc = Document::parse(svg).map_err(|e| CompileError::InvalidSvg(e.to_string()))?;
    let root = doc.root_element();
    if root.tag_name().name() != "svg" {
        return Err(CompileError::InvalidSvg(
            "document root is not <svg>".into(),
        ));
    }
    let view_box = unqualified_attribute(root, "viewBox")
        .map(parse_viewbox)
        .transpose()?;
    let (width, height) = (
        canvas_size(root, "width", view_box.map(|rect| rect.width()))?,
        canvas_size(root, "height", view_box.map(|rect| rect.height()))?,
    );
    let viewport_transform = viewport(root, view_box, width, height)?;
    let view_box = view_box.unwrap_or_else(|| Rect::new(0.0, 0.0, width, height));
    let css = parse_css(root)?;
    let layers = walk(root, &css, view_box, report)?;
    Ok(SceneIr {
        width,
        height,
        viewport_transform,
        layers,
    })
}

struct WalkFrame<'a, 'input: 'a> {
    children: Children<'a, 'input>,
    props: Props,
    layer: Option<usize>,
}

fn walk(
    root: Node<'_, '_>,
    css: &Css,
    view_box: Rect,
    mut report: Option<&mut Diagnostics>,
) -> Result<Vec<LayerIr>, CompileError> {
    let mut layers = Vec::new();
    // Keep traversal state on the heap even for inputs within the depth limit.
    let mut stack = vec![WalkFrame {
        children: root.children(),
        props: resolve_props(root, &Props::default(), css)?,
        layer: None,
    }];
    while let Some(depth) = stack.len().checked_sub(1) {
        let frame = &mut stack[depth];
        if let Some(node) = frame.children.find(Node::is_element) {
            if depth >= MAX_ELEMENT_LEVELS {
                return Err(CompileError::UnsupportedFeature(format!(
                    "deeply nested SVG groups (depth > {MAX_ELEMENT_LEVELS})"
                )));
            }
            if let Some(child) = enter_layer(node, frame, css, &mut layers, report.as_deref_mut())?
            {
                stack.push(child);
            }
        } else if let Some(WalkFrame {
            layer: Some(index),
            props,
            ..
        }) = stack.pop()
        {
            // A group origin can depend on the completed descendant geometry.
            resolve_origin(&mut layers, index, &props, view_box)?;
        }
    }
    Ok(layers)
}

fn enter_layer<'a, 'input>(
    node: Node<'a, 'input>,
    parent: &WalkFrame<'a, 'input>,
    css: &Css,
    layers: &mut Vec<LayerIr>,
    report: Option<&mut Diagnostics>,
) -> Result<Option<WalkFrame<'a, 'input>>, CompileError> {
    let tag = node.tag_name().name();
    if matches!(tag, "style" | "defs" | "title" | "desc" | "metadata") {
        return Ok(None);
    }
    let is_group = matches!(tag, "g" | "a");
    if tag == "svg" {
        return Err(CompileError::UnsupportedFeature(
            "nested SVG viewport".into(),
        ));
    }
    let path = if is_group { None } else { shape_path(node)? };
    if !is_group && path.is_none() {
        if let Some(report) = report {
            report.skip(node);
        }
        return Ok(None);
    }
    let own = resolve_props(node, &parent.props, css)?;
    let my_index = layers.len();
    let transform = parse_transform(own.transform.as_deref())?;
    let (fill, stroke) = if is_group { (None, None) } else { paint(&own)? };
    let animations = own.animation.tracks(&own, transform, &css.keyframes)?;
    layers.push(LayerIr {
        id: unqualified_attribute(node, "id").map(str::to_string),
        parent: parent.layer,
        path,
        fill,
        stroke,
        opacity: own.opacity.unwrap_or(1.0),
        transform,
        transform_origin: [0.0, 0.0],
        animations,
    });
    Ok(Some(WalkFrame {
        children: node.children(),
        props: own,
        layer: Some(my_index),
    }))
}

fn resolve_origin(
    layers: &mut [LayerIr],
    index: usize,
    own: &Props,
    view_box: Rect,
) -> Result<(), CompileError> {
    let path = layers[index].path.as_ref();
    let fill_box = if path.is_none()
        && matches!(
            own.transform_box.as_deref(),
            Some("fill-box" | "content-box")
        ) {
        group_bounds(&layers[index + 1..], index)
    } else {
        Rect::ZERO
    };
    layers[index].transform_origin = parse_origin(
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
