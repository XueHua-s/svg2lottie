//! Projects parsed CSS animations into one absolute frame timeline per scene.

mod easing;
mod timing;
mod track;

#[cfg(test)]
mod tests;

use crate::{
    ir::{LayerTimeline, SceneIr, Timeline},
    CompileError,
};
use timing::composition_end;
use track::resolve_track;

pub(crate) fn resolve_timeline(scene: &SceneIr, fps: f64) -> Result<Timeline, CompileError> {
    if !fps.is_finite() || fps <= 0.0 {
        return Err(CompileError::InvalidFps { fps });
    }
    let timings = scene.layers.iter().flat_map(|layer| {
        let tracks = &layer.animations;
        [
            tracks.transform.as_ref().map(|a| a.timing),
            tracks.opacity.as_ref().map(|a| a.timing),
            tracks.dash_offset.as_ref().map(|a| a.timing),
        ]
        .into_iter()
        .flatten()
    });
    let out_frame = composition_end(timings, fps)?;
    let layers = scene
        .layers
        .iter()
        .map(|layer| {
            Ok(LayerTimeline {
                transform: resolve_track(
                    layer.animations.transform.as_ref(),
                    layer.transform,
                    fps,
                    out_frame,
                )?,
                opacity: resolve_track(
                    layer.animations.opacity.as_ref(),
                    layer.opacity,
                    fps,
                    out_frame,
                )?,
                dash_offset: resolve_track(
                    layer.animations.dash_offset.as_ref(),
                    layer.stroke.as_ref().map_or(0.0, |s| s.dash_offset),
                    fps,
                    out_frame,
                )?,
            })
        })
        .collect::<Result<_, CompileError>>()?;
    Ok(Timeline {
        fps,
        out_frame,
        layers,
    })
}

fn timeline_error(message: &str) -> CompileError {
    CompileError::InvalidTimeline(message.into())
}
