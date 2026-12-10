//! Maps CSS iteration timing to the composition's frame axis.

use super::timeline_error;
use crate::{
    ir::{AnimationDirection, AnimationTiming, FillMode, IterationCount},
    CompileError,
};

const MAX_FRAMES: f64 = 120_000.0;
const TICKS_PER_FRAME: f64 = 1000.0;

/// The exclusive scene end, aligned to common infinite periods when representable.
pub(super) fn composition_end(
    timings: impl IntoIterator<Item = AnimationTiming>,
    fps: f64,
) -> Result<f64, CompileError> {
    let mut finite_end: f64 = 1.0;
    let mut infinite_end: f64 = 1.0;
    let mut periods = Vec::new();
    for timing in timings {
        let timing = FrameTiming::new(timing, fps)?;
        if let Some(period) = timing.preview_period() {
            infinite_end = infinite_end.max(timing.delay.max(0.0) + period);
            periods.push(period);
        } else {
            finite_end = finite_end.max(stable_ceil(timing.end) + 1.0);
        }
    }
    let minimum = finite_end.max(stable_ceil(infinite_end)).min(MAX_FRAMES);
    let mut ticks = TICKS_PER_FRAME as u64;
    for period in periods {
        let next = (period * TICKS_PER_FRAME).round().max(1.0) as u64;
        // Reject a quantized common period when rounding changes the source period.
        if (next as f64 / TICKS_PER_FRAME - period).abs() > 1e-7 {
            return Ok(minimum);
        }
        ticks = (ticks / gcd(ticks, next)).saturating_mul(next);
        if ticks as f64 > MAX_FRAMES * TICKS_PER_FRAME {
            return Ok(minimum);
        }
    }
    let period = ticks as f64 / TICKS_PER_FRAME;
    let aligned = stable_ceil(minimum / period) * period;
    Ok(if aligned <= MAX_FRAMES {
        aligned
    } else {
        minimum
    })
}

fn stable_ceil(x: f64) -> f64 {
    if (x - x.round()).abs() < 1e-9 {
        x.round()
    } else {
        x.ceil()
    }
}

fn gcd(mut x: u64, mut y: u64) -> u64 {
    while y != 0 {
        (x, y) = (y, x % y);
    }
    x
}

pub(super) struct FrameTiming {
    duration: f64,
    delay: f64,
    end: f64,
    count: IterationCount,
    alternate: bool,
    fill_forwards: bool,
}

pub(super) struct Terminal {
    pub(super) frame: f64,
    /// Keyframe offset to keep; `None` restores the underlying value.
    pub(super) offset: Option<f64>,
}

impl FrameTiming {
    pub(super) fn new(timing: AnimationTiming, fps: f64) -> Result<Self, CompileError> {
        let delay = timing.delay_seconds * fps;
        let duration = timing.duration_seconds * fps;
        if !delay.is_finite() || !duration.is_finite() || timing.duration_seconds < 0.0 {
            return Err(timeline_error(
                "duration and delay must be representable in output frames",
            ));
        }
        let end = match timing.iterations {
            IterationCount::Finite(count) => {
                let end = delay + duration * count;
                if !count.is_finite() || count < 0.0 || !end.is_finite() {
                    return Err(timeline_error(
                        "finite iteration count or active interval is invalid",
                    ));
                }
                end
            }
            IterationCount::Infinite if duration == 0.0 => delay,
            IterationCount::Infinite => f64::INFINITY,
        };
        Ok(Self {
            duration,
            delay,
            end,
            count: timing.iterations,
            alternate: timing.direction == AnimationDirection::Alternate,
            fill_forwards: timing.fill_mode == FillMode::Forwards,
        })
    }

    fn preview_period(&self) -> Option<f64> {
        (self.count == IterationCount::Infinite && self.duration > 0.0)
            .then_some(self.duration * if self.alternate { 2.0 } else { 1.0 })
    }

    fn is_reversed(&self, iteration: f64) -> bool {
        self.alternate && iteration % 2.0 == 1.0
    }

    pub(super) fn has_initial_delay(&self) -> bool {
        self.delay > 0.0
    }

    /// Visit only active iterations that intersect the output interval, in frame order.
    pub(super) fn for_each_cycle(
        &self,
        out: f64,
        mut visit: impl FnMut(Cycle) -> Result<(), CompileError>,
    ) -> Result<(), CompileError> {
        let start = self.delay.max(0.0);
        let cutoff = self.end.min(out);
        if self.duration <= 0.0 || start >= cutoff {
            return Ok(());
        }
        // Advance from the phase at time zero, without walking expired iterations.
        let mut iteration = ((start - self.delay) / self.duration).floor();
        if iteration >= 2_f64.powi(53) {
            return Err(timeline_error(
                "negative delay exceeds supported iteration precision",
            ));
        }
        let mut cycle_start = self.delay + iteration * self.duration;
        while cycle_start < cutoff {
            visit(Cycle {
                cycle_start,
                duration: self.duration,
                start,
                cutoff,
                reversed: self.is_reversed(iteration),
            })?;
            iteration += 1.0;
            let next = self.delay + iteration * self.duration;
            if next <= cycle_start {
                return Err(timeline_error(
                    "iteration spacing is below supported frame precision",
                ));
            }
            cycle_start = next;
        }
        Ok(())
    }

    /// The value transition when the active interval ends within the composition.
    pub(super) fn terminal(&self, out: f64) -> Option<Terminal> {
        (self.end <= out).then(|| Terminal {
            frame: self.end.max(0.0),
            offset: self.fill_forwards.then(|| self.terminal_offset()),
        })
    }

    fn terminal_offset(&self) -> f64 {
        let (iteration, progress) = match self.count {
            IterationCount::Finite(count) if count > 0.0 => {
                let fraction = count.fract();
                (
                    (count.ceil() - 1.0).max(0.0),
                    if fraction == 0.0 { 1.0 } else { fraction },
                )
            }
            _ => (0.0, 0.0),
        };
        if self.is_reversed(iteration) {
            1.0 - progress
        } else {
            progress
        }
    }
}

pub(super) struct Cycle {
    cycle_start: f64,
    duration: f64,
    start: f64,
    cutoff: f64,
    reversed: bool,
}

pub(super) struct ClippedSpan {
    pub(super) start_frame: f64,
    pub(super) end_frame: f64,
    pub(super) start_progress: f64,
    pub(super) end_progress: f64,
}

impl Cycle {
    pub(super) fn reversed(&self) -> bool {
        self.reversed
    }

    /// Map directed cycle offsets to the visible frame span and its progress
    /// within the original segment (not within the whole cycle).
    pub(super) fn clip(&self, from: f64, to: f64) -> Option<ClippedSpan> {
        let from = self.cycle_start + from * self.duration;
        let to = self.cycle_start + to * self.duration;
        let start_frame = from.max(self.start);
        let end_frame = to.min(self.cutoff);
        (start_frame < end_frame).then(|| ClippedSpan {
            start_frame,
            end_frame,
            start_progress: (start_frame - from) / (to - from),
            end_progress: (end_frame - from) / (to - from),
        })
    }
}
