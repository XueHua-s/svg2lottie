//! Lottie v5 JSON emission from normalized geometry and resolved timing.

mod dash;
mod properties;

use crate::{
    geometry::bezpath_to_lottie,
    ir::{
        FillRule, FillStyle, LayerIr, LayerTimeline, LineCap, SceneIr, StrokeStyle, Timeline,
        Transform,
    },
    CompileError,
};
use properties::{animated, scalar, transform};
use serde_json::{json, Value};

pub(crate) fn emit_lottie(scene: &SceneIr, timeline: &Timeline) -> Result<String, CompileError> {
    if timeline.layers.len() != scene.layers.len() {
        return Err(CompileError::InvalidTimeline(
            "timeline layer count does not match scene".into(),
        ));
    }
    let mut children = vec![Vec::new(); scene.layers.len()];
    let mut roots = Vec::new();
    for (index, layer) in scene.layers.iter().enumerate() {
        if let Some(parent) = layer.parent {
            if parent >= index || scene.layers[parent].path.is_some() {
                return Err(CompileError::InvalidSvg(
                    "scene parent must be a preceding structural layer".into(),
                ));
            }
            children[parent].push(index);
        } else {
            roots.push(index);
        }
    }
    let mut emitter = Emitter {
        scene,
        timeline,
        children,
        assets: Vec::new(),
    };
    let viewport = emitter.viewport_layer()?;
    let mut layers = Vec::new();
    emitter.emit_layers(&roots, viewport.as_ref().map(|_| 1), &mut layers)?;
    layers.extend(viewport);
    Ok(serde_json::to_string(&json!({
        "v": "5.7.0", "fr": timeline.fps, "ip": 0, "op": timeline.out_frame,
        "w": scene.width.ceil(), "h": scene.height.ceil(), "nm": "SVG animation",
        "ddd": 0, "assets": emitter.assets, "layers": layers,
    }))?)
}

struct Emitter<'a> {
    scene: &'a SceneIr,
    timeline: &'a Timeline,
    children: Vec<Vec<usize>>,
    assets: Vec<Value>,
}

impl Emitter<'_> {
    fn layer(&self, ty: u8, ind: usize, name: &str, parent: Option<usize>, ks: Value) -> Value {
        let mut layer = json!({"ddd": 0, "ind": ind, "ty": ty, "nm": name, "sr": 1, "ks": ks,
            "ao": 0, "ip": 0, "op": self.timeline.out_frame, "st": 0, "bm": 0});
        if let Some(parent) = parent {
            layer["parent"] = json!(parent);
        }
        layer
    }

    fn viewport_layer(&self) -> Result<Option<Value>, CompileError> {
        let viewport = self.scene.viewport_transform;
        // Keep the viewport outside every authored transform, including nonuniform scaling.
        if viewport == Transform::default() {
            return Ok(None);
        }
        let ks = transform(viewport, [0.0; 2], &[], scalar(100.0))?;
        Ok(Some(self.layer(3, 1, "SVG viewport", None, ks)))
    }

    fn group_transform(&self, index: usize, parent: Option<usize>) -> Result<Value, CompileError> {
        let source = &self.scene.layers[index];
        let name = source.id.as_deref().unwrap_or("SVG group");
        let ks = transform(
            source.transform,
            source.transform_origin,
            &self.timeline.layers[index].transform,
            scalar(100.0),
        )?;
        Ok(self.layer(3, layer_index(index), name, parent, ks))
    }

    fn emit_layers(
        &mut self,
        indices: &[usize],
        parent: Option<usize>,
        output: &mut Vec<Value>,
    ) -> Result<(), CompileError> {
        for &index in indices.iter().rev() {
            let source = &self.scene.layers[index];
            let tracks = &self.timeline.layers[index];
            let ind = layer_index(index);
            let name = source
                .id
                .clone()
                .unwrap_or_else(|| format!("SVG element {}", index + 1));
            let opacity = animated(source.opacity, &tracks.opacity, "opacity", |value| {
                [value * 100.0]
            })?;
            if let Some(path) = &source.path {
                let ks = transform(
                    source.transform,
                    source.transform_origin,
                    &tracks.transform,
                    opacity,
                )?;
                let mut layer = self.layer(4, ind, &name, parent, ks);
                layer["shapes"] = json!(shape_items(path, source, tracks)?);
                output.push(layer);
            } else {
                let children = self.children[index].clone();
                if opacity != scalar(100.0) && !children.is_empty() {
                    output.push(self.opacity_composition(index, &children, &name, opacity)?);
                } else {
                    self.emit_layers(&children, Some(ind), output)?;
                    output.push(self.group_transform(index, parent)?);
                }
            }
        }
        Ok(())
    }

    fn opacity_composition(
        &mut self,
        index: usize,
        children: &[usize],
        name: &str,
        opacity: Value,
    ) -> Result<Value, CompileError> {
        let mut layers = Vec::new();
        self.emit_layers(children, Some(layer_index(index)), &mut layers)?;
        // Precomps clip to their own dimensions. Recreate the transform chain inside
        // the asset so this box is the actual canvas, even for transformed children.
        let viewport = self.viewport_layer()?;
        let mut current = Some(index);
        while let Some(group) = current {
            current = self.scene.layers[group].parent;
            let parent = current
                .map(layer_index)
                .or_else(|| viewport.as_ref().map(|_| 1));
            layers.push(self.group_transform(group, parent)?);
        }
        layers.extend(viewport);
        let id = format!("svg-group-{index}");
        self.assets.push(json!({"id": id, "layers": layers}));
        let mut composition = self.layer(
            0,
            layer_index(index),
            name,
            None,
            transform(Transform::default(), [0.0; 2], &[], opacity)?,
        );
        composition["refId"] = json!(id);
        composition["w"] = json!(self.scene.width.ceil());
        composition["h"] = json!(self.scene.height.ceil());
        Ok(composition)
    }
}

fn layer_index(scene_index: usize) -> usize {
    scene_index + 2
}

fn shape_items(
    path: &kurbo::BezPath,
    source: &LayerIr,
    tracks: &LayerTimeline,
) -> Result<Vec<Value>, CompileError> {
    let paths: Vec<_> = bezpath_to_lottie(path)?
        .into_iter()
        .map(|contour| json!({"ty": "sh", "ks": {"a": 0, "k": contour}, "nm": "Path", "hd": false}))
        .collect();
    if paths.is_empty() {
        return Ok(paths);
    }
    let fill = source.fill.as_ref().map(fill_item);
    if let Some(stroke) = &source.stroke {
        // Trim Paths modify geometry. Isolate stroke geometry so fill stays intact.
        if let Some(trim) = dash::trim(path, stroke, &tracks.dash_offset, paths.len())? {
            let mut stroke_items = paths.clone();
            stroke_items.extend([stroke_item(stroke), trim]);
            let mut items = vec![group(stroke_items, "Trimmed stroke")?];
            if let Some(fill) = fill {
                let mut fill_items = paths;
                fill_items.push(fill);
                items.push(group(fill_items, "Untrimmed fill")?);
            }
            return Ok(items);
        }
    }
    let mut items = paths;
    // Lottie shape items paint in reverse order. Stroke overlays the fill.
    if let Some(stroke) = &source.stroke {
        let mut item = stroke_item(stroke);
        if let Some(dashes) = dash::pattern(stroke, &tracks.dash_offset)? {
            item["d"] = json!(dashes);
        }
        items.push(item);
    }
    items.extend(fill);
    Ok(items)
}

fn group(mut items: Vec<Value>, name: &str) -> Result<Value, CompileError> {
    let mut identity = transform(Transform::default(), [0.0; 2], &[], scalar(100.0))?;
    // Lottie Android skips fields before the item discriminator, including
    // "ks" on paths and "it" on groups. Keep ty first for every shape item.
    identity
        .as_object_mut()
        .ok_or_else(|| CompileError::InvalidSvg("invalid group transform".into()))?
        .shift_insert(0, "ty".into(), json!("tr"));
    items.push(identity);
    Ok(json!({"ty": "gr", "it": items, "nm": name, "np": items.len() - 1, "bm": 0, "hd": false}))
}

fn color(rgb: [f64; 3]) -> Value {
    json!({"a": 0, "k": [rgb[0], rgb[1], rgb[2], 1.0]})
}

fn fill_item(fill: &FillStyle) -> Value {
    let rule = match fill.rule {
        FillRule::NonZero => 1,
        FillRule::EvenOdd => 2,
    };
    json!({"ty": "fl", "c": color(fill.color), "o": scalar(fill.opacity * 100.0), "r": rule, "bm": 0, "nm": "Fill"})
}

fn stroke_item(stroke: &StrokeStyle) -> Value {
    let cap = match stroke.line_cap {
        LineCap::Butt => 1,
        LineCap::Round => 2,
        LineCap::Square => 3,
    };
    json!({"ty": "st", "c": color(stroke.color), "o": scalar(stroke.opacity * 100.0), "w": scalar(stroke.width),
        "lc": cap, "lj": 1, "ml": 4, "bm": 0, "nm": "Stroke"})
}

#[cfg(test)]
mod tests;
