//! SVG and CSS parser. The parser intentionally keeps SVG geometry in user units;
//! the viewport mapping is represented separately on [`SceneIr`].
mod animation;
mod transform;

use crate::error::CompileError;
use crate::ir::*;
use animation::{Frame, Setting, Settings};
use kurbo::{Affine, BezPath, Rect, Shape};
use lightningcss::{
    declaration::DeclarationBlock,
    printer::PrinterOptions,
    properties::{Property, PropertyId},
    rules::{
        keyframes::{KeyframeSelector, KeyframesName},
        CssRule as LightningRule,
    },
    selector::{Combinator, Component, Selector},
    stylesheet::{ParserOptions, StyleSheet},
    values::color::CssColor,
};
use roxmltree::{Document, Node};
use std::collections::{BTreeMap, HashMap, HashSet};
use transform::{parse_origin, parse_transform, with_origin};

struct CssRule {
    selectors: Vec<(u32, Vec<SelectorPart>)>,
    decls: Vec<Decl>,
}

#[derive(Clone)]
enum SelectorPart {
    Tag(String),
    Class(String),
    Id(String),
    Child,
    Descendant,
}

#[derive(Clone)]
enum Value {
    PaintOrTransform(String),
    Animation(Setting),
}

struct Decl {
    name: &'static str,
    value: Value,
    important: bool,
}

#[derive(Default)]
struct Css {
    rules: Vec<CssRule>,
    keyframes: HashMap<String, Vec<Frame>>,
}

#[derive(Clone, Debug, Default)]
struct Props {
    color: Option<String>,
    fill: Option<String>,
    stroke: Option<String>,
    fill_opacity: Option<f64>,
    stroke_opacity: Option<f64>,
    stroke_width: Option<f64>,
    linecap: Option<LineCap>,
    dasharray: Option<Vec<f64>>,
    dashoffset: Option<f64>,
    opacity: Option<f64>,
    transform: Option<String>,
    origin: Option<String>,
    transform_box: Option<String>,
    animation: Settings,
    animation_blockers: HashSet<&'static str>,
}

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
        walk(child, None, &inherited, &css, view_box, &mut layers)?;
    }
    Ok(SceneIr {
        width,
        height,
        viewport_transform,
        layers,
    })
}

fn parse_css(root: Node<'_, '_>) -> Result<Css, CompileError> {
    let mut out = Css::default();
    for node in root.descendants().filter(|node| node.has_tag_name("style")) {
        let text: String = node.children().filter_map(|child| child.text()).collect();
        let stylesheet = StyleSheet::parse(&text, ParserOptions::default())
            .map_err(|e| CompileError::InvalidCss(e.to_string()))?;
        for rule in &stylesheet.rules.0 {
            match rule {
                LightningRule::Style(style) => {
                    let selectors = style
                        .selectors
                        .0
                        .iter()
                        .filter_map(selector_parts)
                        .collect();
                    out.rules.push(CssRule {
                        selectors,
                        decls: declarations(&style.declarations)?,
                    });
                }
                LightningRule::Keyframes(rule) => {
                    let name = match &rule.name {
                        KeyframesName::Ident(name) => name.0.to_string(),
                        KeyframesName::Custom(name) => name.to_string(),
                    };
                    let mut frames: BTreeMap<u32, Frame> = BTreeMap::new();
                    for frame in &rule.keyframes {
                        for selector in &frame.selectors {
                            let offset = match selector {
                                KeyframeSelector::From => 0.0,
                                KeyframeSelector::To => 1.0,
                                KeyframeSelector::Percentage(p) if (0.0..=1.0).contains(&p.0) => {
                                    p.0.abs()
                                }
                                KeyframeSelector::Percentage(_) => continue,
                                KeyframeSelector::TimelineRangePercentage(_) => {
                                    return Err(CompileError::UnsupportedFeature(
                                        "keyframe timeline ranges".into(),
                                    ))
                                }
                            };
                            let resolved =
                                frames.entry(offset.to_bits()).or_insert_with(|| Frame {
                                    offset: f64::from(offset),
                                    ..Frame::default()
                                });
                            for property in &frame.declarations.declarations {
                                match property {
                                    Property::AnimationTimingFunction(list, _) => {
                                        resolved.easing = list.first().cloned()
                                    }
                                    property => {
                                        let field = match property.property_id().name() {
                                            "opacity" => &mut resolved.opacity,
                                            "stroke-dashoffset" => &mut resolved.dash_offset,
                                            "transform" => &mut resolved.transform,
                                            _ => continue,
                                        };
                                        *field = Some(css_text(property)?);
                                    }
                                }
                            }
                        }
                    }
                    out.keyframes.insert(name, frames.into_values().collect());
                }
                LightningRule::Media(_) | LightningRule::Supports(_) | LightningRule::Import(_) => {
                    return Err(CompileError::UnsupportedFeature(
                        "conditional or external stylesheets".into(),
                    ));
                }
                _ => {}
            }
        }
    }
    Ok(out)
}

fn css_text(property: &Property<'_>) -> Result<String, CompileError> {
    property
        .value_to_css_string(PrinterOptions::default())
        .map_err(|e| CompileError::InvalidCss(e.to_string()))
}

fn declarations(block: &DeclarationBlock<'_>) -> Result<Vec<Decl>, CompileError> {
    let mut out = Vec::new();
    for (items, important) in [
        (&block.declarations, false),
        (&block.important_declarations, true),
    ] {
        for property in items {
            if let Some(name) = presentation_property(property.property_id().name()) {
                out.push(Decl {
                    name,
                    value: Value::PaintOrTransform(css_text(property)?),
                    important,
                });
                continue;
            }
            for value in animation::settings(property) {
                out.push(Decl {
                    name: value.property(),
                    value: Value::Animation(value),
                    important,
                });
            }
        }
    }
    Ok(out)
}

fn selector_parts(selector: &Selector<'_>) -> Option<(u32, Vec<SelectorPart>)> {
    let mut parts = Vec::new();
    for component in selector.iter_raw_match_order() {
        parts.push(match component {
            Component::LocalName(tag) => SelectorPart::Tag(tag.name.0.to_string()),
            Component::Class(class) => SelectorPart::Class(class.0.to_string()),
            Component::ID(id) => SelectorPart::Id(id.0.to_string()),
            Component::Combinator(Combinator::Child) => SelectorPart::Child,
            Component::Combinator(Combinator::Descendant) => SelectorPart::Descendant,
            Component::ExplicitUniversalType => continue,
            _ => return None,
        });
    }
    Some((selector.specificity(), parts))
}

fn matches_selector(node: Node<'_, '_>, parts: &[SelectorPart]) -> bool {
    for (index, part) in parts.iter().enumerate() {
        match part {
            SelectorPart::Tag(tag) if node.tag_name().name() != tag => return false,
            SelectorPart::Id(id) if node.attribute("id") != Some(id.as_str()) => return false,
            SelectorPart::Class(class)
                if !node
                    .attribute("class")
                    .unwrap_or_default()
                    .split_ascii_whitespace()
                    .any(|v| v == class) =>
            {
                return false
            }
            SelectorPart::Child => {
                return node
                    .parent_element()
                    .is_some_and(|parent| matches_selector(parent, &parts[index + 1..]))
            }
            SelectorPart::Descendant => {
                return node
                    .ancestors()
                    .skip(1)
                    .filter(Node::is_element)
                    .any(|parent| matches_selector(parent, &parts[index + 1..]))
            }
            _ => {}
        }
    }
    true
}

fn walk(
    node: Node<'_, '_>,
    parent: Option<usize>,
    inherited: &Props,
    css: &Css,
    view_box: Rect,
    layers: &mut Vec<LayerIr>,
) -> Result<(), CompileError> {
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
        walk(child, Some(my_index), &own, css, view_box, layers)?;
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

type Specificity = (bool, bool, u32);

fn resolve_props(node: Node<'_, '_>, inherited: &Props, css: &Css) -> Result<Props, CompileError> {
    let mut props = Props {
        color: inherited.color.clone(),
        fill: inherited.fill.clone(),
        stroke: inherited.stroke.clone(),
        fill_opacity: inherited.fill_opacity,
        stroke_opacity: inherited.stroke_opacity,
        stroke_width: inherited.stroke_width,
        linecap: inherited.linecap,
        dasharray: inherited.dasharray.clone(),
        dashoffset: inherited.dashoffset,
        ..Props::default()
    };
    let inherited_paint = props.clone();
    let mut values = HashMap::new();
    for attr in node.attributes() {
        if let Some(name) = presentation_property(attr.name()) {
            values.insert(
                name,
                (
                    (false, false, 0),
                    Value::PaintOrTransform(attr.value().into()),
                ),
            );
        }
    }
    for rule in &css.rules {
        if let Some(specificity) = rule
            .selectors
            .iter()
            .filter(|(_, parts)| matches_selector(node, parts))
            .map(|(specificity, _)| *specificity)
            .max()
        {
            for decl in &rule.decls {
                cascade(&mut values, decl, (decl.important, false, specificity));
            }
        }
    }
    if let Some(style) = node.attribute("style") {
        let block = DeclarationBlock::parse_string(style, ParserOptions::default())
            .map_err(|e| CompileError::InvalidCss(format!("style attribute: {e:?}")))?;
        for decl in declarations(&block)? {
            cascade(&mut values, &decl, (decl.important, true, 0));
        }
    }
    let initial = Props::default();
    for (name, ((important, _, _), value)) in values {
        match value {
            Value::Animation(setting) => props.animation.set(setting),
            Value::PaintOrTransform(text) => {
                if important {
                    props.animation_blockers.insert(name);
                }
                let source = match text.trim() {
                    value if name == "color" && value.eq_ignore_ascii_case("currentcolor") => {
                        Some(inherited)
                    }
                    "inherit" => Some(inherited),
                    "initial" => Some(&initial),
                    "unset" => Some(&inherited_paint),
                    _ => None,
                };
                assign_prop(&mut props, name, text.trim(), source)?;
            }
        }
    }
    Ok(props)
}

fn cascade(
    values: &mut HashMap<&'static str, (Specificity, Value)>,
    decl: &Decl,
    priority: Specificity,
) {
    if values
        .get(decl.name)
        .is_none_or(|(old, _)| priority >= *old)
    {
        values.insert(decl.name, (priority, decl.value.clone()));
    }
}

fn presentation_property(name: &str) -> Option<&'static str> {
    [
        "color",
        "fill",
        "stroke",
        "fill-opacity",
        "stroke-opacity",
        "stroke-width",
        "stroke-linecap",
        "stroke-dasharray",
        "stroke-dashoffset",
        "opacity",
        "transform",
        "transform-origin",
        "transform-box",
    ]
    .into_iter()
    .find(|value| *value == name)
}

fn assign_prop(
    p: &mut Props,
    name: &str,
    text: &str,
    source: Option<&Props>,
) -> Result<(), CompileError> {
    let invalid = || CompileError::InvalidSvg(format!("invalid {name}: {text}"));
    let opacity = || {
        parse_num(text)
            .map(|value| value.clamp(0.0, 1.0))
            .ok_or_else(invalid)
    };
    let positive_length = || {
        parse_length(text)
            .filter(|value| *value >= 0.0)
            .ok_or_else(invalid)
    };
    macro_rules! assign {
        ($field:ident, $value:expr) => {{
            p.$field = if let Some(source) = source {
                source.$field.clone()
            } else {
                Some($value)
            };
        }};
    }
    match name {
        "color" => assign!(color, text.to_string()),
        "fill" => assign!(fill, text.to_string()),
        "stroke" => assign!(stroke, text.to_string()),
        "fill-opacity" => assign!(fill_opacity, opacity()?),
        "stroke-opacity" => assign!(stroke_opacity, opacity()?),
        "stroke-width" => assign!(stroke_width, positive_length()?),
        "stroke-linecap" => assign!(
            linecap,
            match text {
                "round" => LineCap::Round,
                "square" => LineCap::Square,
                "butt" => LineCap::Butt,
                _ => return Err(invalid()),
            }
        ),
        "stroke-dasharray" => assign!(
            dasharray,
            if text == "none" {
                Vec::new()
            } else {
                text.split(|ch: char| ch == ',' || ch.is_ascii_whitespace())
                    .filter(|s| !s.is_empty())
                    .map(|value| {
                        parse_length(value)
                            .filter(|n| *n >= 0.0)
                            .ok_or_else(invalid)
                    })
                    .collect::<Result<Vec<_>, _>>()?
            }
        ),
        "stroke-dashoffset" => assign!(dashoffset, parse_length(text).ok_or_else(invalid)?),
        "opacity" => assign!(opacity, opacity()?),
        "transform" => assign!(transform, text.to_string()),
        "transform-origin" => assign!(origin, text.to_string()),
        "transform-box" => assign!(transform_box, text.to_string()),
        _ => {}
    }
    Ok(())
}

type PaintColor = ([f64; 3], f64);
type Paint = (Option<FillStyle>, Option<StrokeStyle>);

fn paint(p: &Props) -> Result<Paint, CompileError> {
    let current_color = p.color.as_deref().unwrap_or("black");
    let fill =
        paint_color(p.fill.as_deref().unwrap_or("black"), current_color)?.map(|(c, a)| FillStyle {
            color: c,
            opacity: a * p.fill_opacity.unwrap_or(1.0),
        });
    let stroke =
        paint_color(p.stroke.as_deref().unwrap_or("none"), current_color)?.map(|(c, a)| {
            StrokeStyle {
                color: c,
                opacity: a * p.stroke_opacity.unwrap_or(1.0),
                width: p.stroke_width.unwrap_or(1.0),
                line_cap: p.linecap.unwrap_or_default(),
                dash_array: normalized_dash(p.dasharray.clone().unwrap_or_default()),
                dash_offset: p.dashoffset.unwrap_or(0.0),
            }
        });
    Ok((fill, stroke))
}

fn paint_color(text: &str, current: &str) -> Result<Option<PaintColor>, CompileError> {
    if text.eq_ignore_ascii_case("none") {
        return Ok(None);
    }
    let text = if text.eq_ignore_ascii_case("currentcolor") {
        current
    } else {
        text
    };
    let property = Property::parse_string(PropertyId::Color, text, ParserOptions::default())
        .map_err(|err| CompileError::InvalidSvg(format!("invalid paint {text}: {err:?}")))?;
    if let Property::Color(color) = property {
        if let Ok(CssColor::RGBA(rgba)) = color.to_rgb() {
            let channel = |byte| f64::from(byte) / 255.0;
            return Ok(Some((
                [channel(rgba.red), channel(rgba.green), channel(rgba.blue)],
                channel(rgba.alpha),
            )));
        }
    }
    Err(CompileError::UnsupportedFeature(format!("paint: {text}")))
}

fn normalized_dash(mut d: Vec<f64>) -> Vec<f64> {
    if d.len() % 2 == 1 {
        let c = d.clone();
        d.extend(c);
    }
    d
}

fn shape_path(n: Node<'_, '_>) -> Result<Option<BezPath>, CompileError> {
    let t = n.tag_name().name();
    let mut p = BezPath::new();
    match t {
        "path" => {
            let Some(d) = n.attribute("d") else {
                return Ok(None);
            };
            if !d.trim().is_empty() {
                p = BezPath::from_svg(d).map_err(|err| {
                    CompileError::InvalidSvg(format!("invalid path data: {err:?}"))
                })?;
            }
        }
        "circle" => {
            let (cx, cy, r) = (attr(n, "cx", 0.)?, attr(n, "cy", 0.)?, attr(n, "r", 0.)?);
            if r <= 0. {
                return Ok(None);
            };
            ellipse_path(&mut p, cx, cy, r, r);
        }
        "ellipse" => {
            let (cx, cy, rx, ry) = (
                attr(n, "cx", 0.)?,
                attr(n, "cy", 0.)?,
                attr(n, "rx", 0.)?,
                attr(n, "ry", 0.)?,
            );
            if rx <= 0. || ry <= 0. {
                return Ok(None);
            };
            ellipse_path(&mut p, cx, cy, rx, ry);
        }
        "rect" => {
            let (x, y, w, h) = (
                attr(n, "x", 0.)?,
                attr(n, "y", 0.)?,
                attr(n, "width", 0.)?,
                attr(n, "height", 0.)?,
            );
            if w <= 0. || h <= 0. {
                return Ok(None);
            };
            let rx = attr(n, "rx", attr(n, "ry", 0.)?)?.min(w / 2.);
            let ry = attr(n, "ry", rx)?.min(h / 2.);
            if rx <= 0. || ry <= 0. {
                p.move_to((x, y));
                p.line_to((x + w, y));
                p.line_to((x + w, y + h));
                p.line_to((x, y + h));
                p.close_path();
            } else {
                rounded_rect(&mut p, x, y, w, h, rx, ry)
            }
        }
        "line" => {
            p.move_to((attr(n, "x1", 0.)?, attr(n, "y1", 0.)?));
            p.line_to((attr(n, "x2", 0.)?, attr(n, "y2", 0.)?));
        }
        "polyline" | "polygon" => {
            let Some(points) = n.attribute("points") else {
                return Ok(None);
            };
            if points.trim().is_empty() {
                return Ok(None);
            }
            let coordinates = number_list(points)
                .filter(|n| n.len() % 2 == 0)
                .ok_or_else(|| CompileError::InvalidSvg(format!("invalid {t} points: {points}")))?;
            for (index, pair) in coordinates.as_chunks::<2>().0.iter().enumerate() {
                if index == 0 {
                    p.move_to((pair[0], pair[1]));
                } else {
                    p.line_to((pair[0], pair[1]));
                }
            }
            if t == "polygon" {
                p.close_path();
            }
        }
        _ => return Ok(None),
    }
    if !p.is_finite() {
        return Err(CompileError::InvalidSvg(format!("non-finite {t} geometry")));
    }
    Ok((!p.elements().is_empty()).then_some(p))
}
fn attr(n: Node<'_, '_>, name: &str, default: f64) -> Result<f64, CompileError> {
    n.attribute(name).map_or(Ok(default), |value| {
        parse_length(value)
            .ok_or_else(|| CompileError::InvalidSvg(format!("invalid {name}: {value}")))
    })
}
fn ellipse_path(p: &mut BezPath, cx: f64, cy: f64, rx: f64, ry: f64) {
    let k = 0.5522847498307936;
    p.move_to((cx + rx, cy));
    p.curve_to(
        (cx + rx, cy + k * ry),
        (cx + k * rx, cy + ry),
        (cx, cy + ry),
    );
    p.curve_to(
        (cx - k * rx, cy + ry),
        (cx - rx, cy + k * ry),
        (cx - rx, cy),
    );
    p.curve_to(
        (cx - rx, cy - k * ry),
        (cx - k * rx, cy - ry),
        (cx, cy - ry),
    );
    p.curve_to(
        (cx + k * rx, cy - ry),
        (cx + rx, cy - k * ry),
        (cx + rx, cy),
    );
    p.close_path();
}
fn rounded_rect(p: &mut BezPath, x: f64, y: f64, w: f64, h: f64, rx: f64, ry: f64) {
    let k = 0.5522847498307936;
    p.move_to((x + rx, y));
    p.line_to((x + w - rx, y));
    p.curve_to(
        (x + w - rx + k * rx, y),
        (x + w, y + ry - k * ry),
        (x + w, y + ry),
    );
    p.line_to((x + w, y + h - ry));
    p.curve_to(
        (x + w, y + h - ry + k * ry),
        (x + w - rx + k * rx, y + h),
        (x + w - rx, y + h),
    );
    p.line_to((x + rx, y + h));
    p.curve_to(
        (x + rx - k * rx, y + h),
        (x, y + h - ry + k * ry),
        (x, y + h - ry),
    );
    p.line_to((x, y + ry));
    p.curve_to((x, y + ry - k * ry), (x + rx - k * rx, y), (x + rx, y));
    p.close_path();
}

fn canvas_size(root: Node<'_, '_>, name: &str, fallback: Option<f64>) -> Result<f64, CompileError> {
    let value = match root.attribute(name) {
        Some(value) => parse_length(value),
        None => fallback,
    };
    value.filter(|n| *n > 0.0).ok_or_else(|| {
        CompileError::InvalidSvg(format!("SVG {name} must be a positive pixel length"))
    })
}

fn viewport(
    root: Node<'_, '_>,
    view_box: Option<Rect>,
    width: f64,
    height: f64,
) -> Result<Transform, CompileError> {
    let Some(view_box) = view_box else {
        return Ok(Transform::default());
    };
    let mode = root.attribute("preserveAspectRatio").unwrap_or("xMidYMid");
    let mut parts = mode.split_ascii_whitespace();
    let align = parts.next();
    let fit = parts.next();
    let invalid = || CompileError::InvalidSvg(format!("invalid preserveAspectRatio: {mode}"));
    if parts.next().is_some() || !matches!(fit, None | Some("meet" | "slice")) {
        return Err(invalid());
    }
    let sx = width / view_box.width();
    let sy = height / view_box.height();
    let (dx, dy, sx, sy) = if align == Some("none") {
        (0.0, 0.0, sx, sy)
    } else {
        let alignment = |s| match s {
            "Min" => Some(0.0),
            "Mid" => Some(0.5),
            "Max" => Some(1.0),
            _ => None,
        };
        let (ax, ay) = align
            .and_then(|align| align.strip_prefix('x'))
            .and_then(|align| align.split_once('Y'))
            .ok_or_else(invalid)?;
        let s = if fit == Some("slice") {
            sx.max(sy)
        } else {
            sx.min(sy)
        };
        (
            (width - view_box.width() * s) * alignment(ax).ok_or_else(invalid)?,
            (height - view_box.height() * s) * alignment(ay).ok_or_else(invalid)?,
            s,
            s,
        )
    };
    let translation = [dx - view_box.x0 * sx, dy - view_box.y0 * sy];
    if ![translation[0], translation[1], sx, sy]
        .iter()
        .all(|n| n.is_finite())
    {
        return Err(CompileError::InvalidSvg(
            "viewBox mapping is outside the supported range".into(),
        ));
    }
    Ok(Transform {
        translation,
        scale: [sx, sy],
        ..Transform::default()
    })
}

fn parse_viewbox(text: &str) -> Result<Rect, CompileError> {
    let invalid = || CompileError::InvalidSvg(format!("invalid viewBox: {text}"));
    let numbers = number_list(text).ok_or_else(invalid)?;
    match numbers.as_slice() {
        &[x, y, w, h]
            if w > 0.0
                && h > 0.0
                && (x + w).is_finite()
                && (y + h).is_finite()
                && x + w > x
                && y + h > y =>
        {
            Ok(Rect::new(x, y, x + w, y + h))
        }
        _ => Err(invalid()),
    }
}

fn number_list(text: &str) -> Option<Vec<f64>> {
    let mut numbers = Vec::new();
    for group in text.split(',') {
        let start = numbers.len();
        for word in group.split_ascii_whitespace() {
            numbers.push(finite_number(word)?);
        }
        if numbers.len() == start {
            return None;
        }
    }
    Some(numbers)
}

fn finite_number(text: &str) -> Option<f64> {
    let value: f64 = text.parse().ok()?;
    value.is_finite().then_some(value)
}

fn parse_num(text: &str) -> Option<f64> {
    let text = text.trim();
    match text.strip_suffix('%') {
        Some(number) => finite_number(number).map(|value| value / 100.0),
        None => finite_number(text),
    }
}

fn parse_length(text: &str) -> Option<f64> {
    let text = text.trim();
    finite_number(text.strip_suffix("px").unwrap_or(text))
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn parses_all_fixtures() {
        for name in ["checkmark.svg", "spinner.svg", "pulse.svg"] {
            let p = std::path::Path::new(env!("CARGO_MANIFEST_DIR"))
                .join("../../fixtures")
                .join(name);
            let s = std::fs::read_to_string(&p).unwrap_or_else(|e| panic!("{}: {e}", p.display()));
            let scene = parse_svg(&s).expect(name);
            assert_eq!(scene.width, 64.0);
            assert!(!scene.layers.is_empty(), "{name} layers");
        }
    }
    #[test]
    fn converts_basic_shapes_and_viewbox() {
        let s = r#"<svg width='100' height='50' viewBox='10 20 20 10'><g id='g'><rect id='r' x='1' y='2' width='4' height='5'/><line x1='0' y1='0' x2='2' y2='2'/></g></svg>"#;
        let scene = parse_svg(s).unwrap();
        assert_eq!(scene.layers.len(), 3);
        assert_eq!(scene.layers[0].id.as_deref(), Some("g"));
        assert_eq!(scene.layers[1].parent, Some(0));
        assert!((scene.viewport_transform.scale[0] - 5.0).abs() < 1e-9);
    }
}
