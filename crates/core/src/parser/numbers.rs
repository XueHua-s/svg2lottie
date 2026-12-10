pub(super) fn finite_number(text: &str) -> Option<f64> {
    let value: f64 = text.parse().ok()?;
    value.is_finite().then_some(value)
}

pub(super) fn parse_num(text: &str) -> Option<f64> {
    let text = text.trim();
    match text.strip_suffix('%') {
        Some(number) => finite_number(number).map(|value| value / 100.0),
        None => finite_number(text),
    }
}

pub(super) fn parse_length(text: &str) -> Option<f64> {
    let text = text.trim();
    finite_number(text.strip_suffix("px").unwrap_or(text))
}

pub(super) fn number_list(text: &str) -> Option<Vec<f64>> {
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
