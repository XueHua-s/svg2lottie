use lightningcss::properties::{
    animation::{
        AnimationDirection as Direction, AnimationFillMode as Fill,
        AnimationIterationCount as Count, AnimationName, AnimationPlayState, AnimationTimeline,
    },
    Property,
};
use lightningcss::values::{easing::EasingFunction, time::Time};

#[derive(Clone, Debug)]
pub(in crate::parser) enum Setting {
    Name(Vec<Option<String>>),
    Duration(Vec<Time>),
    Delay(Vec<Time>),
    Easing(Vec<EasingFunction>),
    Count(Vec<Count>),
    Direction(Vec<Direction>),
    Fill(Vec<Fill>),
    State(Vec<bool>),
    Timeline(Vec<bool>),
}

impl Setting {
    pub(in crate::parser) fn property(&self) -> &'static str {
        match self {
            Self::Name(_) => "animation-name",
            Self::Duration(_) => "animation-duration",
            Self::Delay(_) => "animation-delay",
            Self::Easing(_) => "animation-timing-function",
            Self::Count(_) => "animation-iteration-count",
            Self::Direction(_) => "animation-direction",
            Self::Fill(_) => "animation-fill-mode",
            Self::State(_) => "animation-play-state",
            Self::Timeline(_) => "animation-timeline",
        }
    }
}

fn animation_name(name: &AnimationName<'_>) -> Option<String> {
    match name {
        AnimationName::None => None,
        AnimationName::Ident(name) => Some(name.0.to_string()),
        AnimationName::String(name) => Some(name.0.to_string()),
    }
}

pub(in crate::parser) fn settings(property: &Property<'_>) -> Vec<Setting> {
    match property {
        Property::Animation(list, _) => vec![
            Setting::Name(list.iter().map(|a| animation_name(&a.name)).collect()),
            Setting::Duration(list.iter().map(|a| a.duration.clone()).collect()),
            Setting::Delay(list.iter().map(|a| a.delay.clone()).collect()),
            Setting::Easing(list.iter().map(|a| a.timing_function.clone()).collect()),
            Setting::Count(list.iter().map(|a| a.iteration_count.clone()).collect()),
            Setting::Direction(list.iter().map(|a| a.direction).collect()),
            Setting::Fill(list.iter().map(|a| a.fill_mode).collect()),
            Setting::State(
                list.iter()
                    .map(|a| a.play_state == AnimationPlayState::Running)
                    .collect(),
            ),
            Setting::Timeline(
                list.iter()
                    .map(|a| a.timeline == AnimationTimeline::Auto)
                    .collect(),
            ),
        ],
        Property::AnimationName(list, _) => {
            vec![Setting::Name(list.iter().map(animation_name).collect())]
        }
        Property::AnimationDuration(list, _) => vec![Setting::Duration(list.to_vec())],
        Property::AnimationDelay(list, _) => vec![Setting::Delay(list.to_vec())],
        Property::AnimationTimingFunction(list, _) => vec![Setting::Easing(list.to_vec())],
        Property::AnimationIterationCount(list, _) => vec![Setting::Count(list.to_vec())],
        Property::AnimationDirection(list, _) => vec![Setting::Direction(list.to_vec())],
        Property::AnimationFillMode(list, _) => vec![Setting::Fill(list.to_vec())],
        Property::AnimationPlayState(list, _) => vec![Setting::State(
            list.iter()
                .map(|x| *x == AnimationPlayState::Running)
                .collect(),
        )],
        Property::AnimationTimeline(list) => vec![Setting::Timeline(
            list.iter().map(|x| *x == AnimationTimeline::Auto).collect(),
        )],
        _ => Vec::new(),
    }
}
