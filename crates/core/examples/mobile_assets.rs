//! Build the native player fixtures from this checkout, before npm publication.
use svg2lottie_core::compile_svg_to_lottie;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let samples = [
        ("pulse", include_str!("../fixtures/pulse.svg")),
        ("payment", include_str!("../fixtures/payment.svg")),
        ("equalizer", include_str!("../fixtures/equalizer.svg")),
    ];
    let mut assets = std::collections::BTreeMap::new();
    for (id, source) in samples {
        assets.insert(id, compile_svg_to_lottie(source, 60.0)?);
    }
    println!("{}", serde_json::to_string(&assets)?);
    Ok(())
}
