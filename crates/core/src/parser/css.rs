use super::{
    animation::{Frame, Setting},
    unqualified_attribute,
};
use crate::error::CompileError;
use lightningcss::{
    declaration::DeclarationBlock,
    printer::PrinterOptions,
    properties::Property,
    rules::{
        keyframes::{KeyframeSelector, KeyframesName},
        CssRule as LightningRule,
    },
    selector::{Combinator, Component, Selector},
    stylesheet::{ParserOptions, StyleSheet},
};
use roxmltree::Node;
use std::collections::{BTreeMap, HashMap};

const MAX_SELECTOR_COMBINATORS: usize = 32;

pub(super) struct CssRule {
    pub(super) selectors: Vec<(u32, Vec<SelectorPart>)>,
    pub(super) decls: Vec<Decl>,
}

#[derive(Clone)]
pub(super) enum SelectorPart {
    Tag(String),
    Class(String),
    Id(String),
    Child,
    Descendant,
}

#[derive(Clone)]
pub(super) enum Value {
    PaintOrTransform(String),
    Animation(Setting),
}

pub(super) struct Decl {
    pub(super) name: &'static str,
    pub(super) value: Value,
    pub(super) important: bool,
}

#[derive(Default)]
pub(super) struct Css {
    pub(super) rules: Vec<CssRule>,
    pub(super) keyframes: HashMap<String, Vec<Frame>>,
}

pub(super) fn presentation_property(name: &str) -> Option<&'static str> {
    [
        "color",
        "fill",
        "fill-rule",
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

pub(super) fn parse_css(root: Node<'_, '_>) -> Result<Css, CompileError> {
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
                        .map(check_selector_length)
                        .collect::<Result<_, _>>()?;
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

pub(super) fn declarations(block: &DeclarationBlock<'_>) -> Result<Vec<Decl>, CompileError> {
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
            for value in super::animation::settings(property) {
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

fn check_selector_length(
    selector: (u32, Vec<SelectorPart>),
) -> Result<(u32, Vec<SelectorPart>), CompileError> {
    if selector
        .1
        .iter()
        .filter(|part| matches!(part, SelectorPart::Child | SelectorPart::Descendant))
        .count()
        > MAX_SELECTOR_COMBINATORS
    {
        return Err(CompileError::UnsupportedFeature(format!(
            "CSS selector exceeds {MAX_SELECTOR_COMBINATORS} combinators"
        )));
    }
    Ok(selector)
}

pub(super) fn matches_selector(mut node: Node<'_, '_>, parts: &[SelectorPart]) -> bool {
    // COST: O(depth) per compound selector part.
    // Match whole child-only chains. The nearest matching chain leaves at least
    // as many ancestors for the remaining chains as any farther match would.
    for (index, chain) in parts
        .split(|part| matches!(part, SelectorPart::Descendant))
        .enumerate()
    {
        let matched = if index == 0 {
            match_child_chain(node, chain)
        } else {
            node.ancestors()
                .skip(1)
                .filter(Node::is_element)
                .find_map(|ancestor| match_child_chain(ancestor, chain))
        };
        let Some(last) = matched else {
            return false;
        };
        node = last;
    }
    true
}

// Returns the furthest ancestor consumed by the chain, starting at `node`.
fn match_child_chain<'a, 'input>(
    mut node: Node<'a, 'input>,
    parts: &[SelectorPart],
) -> Option<Node<'a, 'input>> {
    for part in parts {
        match part {
            SelectorPart::Tag(tag) if node.tag_name().name() != tag => return None,
            SelectorPart::Id(id) if unqualified_attribute(node, "id") != Some(id.as_str()) => {
                return None
            }
            SelectorPart::Class(class)
                if !unqualified_attribute(node, "class")
                    .unwrap_or_default()
                    .split_ascii_whitespace()
                    .any(|v| v == class) =>
            {
                return None
            }
            SelectorPart::Child => node = node.parent_element()?,
            _ => {}
        }
    }
    Some(node)
}
