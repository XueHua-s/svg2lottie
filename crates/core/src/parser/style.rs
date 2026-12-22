use super::{
    animation::Settings,
    css::{declarations, matches_selector, presentation_property, Css, Decl, Value},
    numbers::{parse_length, parse_num},
    unqualified_attribute,
};
use crate::error::CompileError;
use crate::ir::{FillRule, FillStyle, LineCap, StrokeStyle};
use lightningcss::{
    declaration::DeclarationBlock,
    properties::{Property, PropertyId},
    stylesheet::ParserOptions,
    values::color::CssColor,
};
use roxmltree::Node;
use std::collections::{BTreeMap, HashSet};

#[derive(Clone, Debug, Default)]
pub(super) struct Props {
    pub(super) color: Option<String>,
    pub(super) fill: Option<String>,
    pub(super) fill_rule: Option<FillRule>,
    pub(super) stroke: Option<String>,
    pub(super) fill_opacity: Option<f64>,
    pub(super) stroke_opacity: Option<f64>,
    pub(super) stroke_width: Option<f64>,
    pub(super) linecap: Option<LineCap>,
    pub(super) dasharray: Option<Vec<f64>>,
    pub(super) dashoffset: Option<f64>,
    pub(super) opacity: Option<f64>,
    pub(super) transform: Option<String>,
    pub(super) origin: Option<String>,
    pub(super) transform_box: Option<String>,
    pub(super) animation: Settings,
    pub(super) animation_blockers: HashSet<&'static str>,
}

type Specificity = (bool, bool, u32);

pub(super) fn resolve_props(
    node: Node<'_, '_>,
    inherited: &Props,
    css: &Css,
) -> Result<Props, CompileError> {
    let mut props = Props {
        color: inherited.color.clone(),
        fill: inherited.fill.clone(),
        fill_rule: inherited.fill_rule,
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
    let mut values = BTreeMap::new();
    for attr in node.attributes().filter(|attr| attr.namespace().is_none()) {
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
    if let Some(style) = unqualified_attribute(node, "style") {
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
    values: &mut BTreeMap<&'static str, (Specificity, Value)>,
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
        "fill-rule" => assign!(
            fill_rule,
            match text {
                "nonzero" => FillRule::NonZero,
                "evenodd" => FillRule::EvenOdd,
                _ => return Err(invalid()),
            }
        ),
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

pub(super) fn paint(p: &Props) -> Result<Paint, CompileError> {
    let current_color = p.color.as_deref().unwrap_or("black");
    let fill =
        paint_color(p.fill.as_deref().unwrap_or("black"), current_color)?.map(|(c, a)| FillStyle {
            color: c,
            opacity: a * p.fill_opacity.unwrap_or(1.0),
            rule: p.fill_rule.unwrap_or_default(),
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
