import type { LandingCopy } from '../types';

export const deLanding: LandingCopy = {
  comparisonHeading: 'Warum SVG + CSS-Keyframes statt Lottie-JSON von Hand zu bearbeiten?',
  comparisonLead: 'Halte Vektoranimationen in lesbaren SVG-Dateien, die Entwickler und KI-Coding-Agenten sauber bearbeiten können, und kompiliere lokal deterministisches Lottie-v5-JSON mit Rust und WebAssembly.',
  columns: ['Kriterium', 'svg2lottie (SVG + CSS)', 'Rohes Lottie-JSON', 'After Effects + Bodymovin'],
  rows: [
    {
      topic: 'Bearbeitung durch KI-Agenten',
      svg2lottie: 'Zuverlässig: Agenten bearbeiten klare SVG-Formen und CSS-@keyframes und kompilieren deterministisch neu.',
      rawJson: 'Fragil: Verschachtelte Zahlen-Arrays und Bézier-Tangenten werden leicht fehlgeneriert oder beschädigt.',
      afterEffects: 'Binäre .aep-Projektdateien können von textbasierten Coding-Agenten nicht direkt bearbeitet werden.',
    },
    {
      topic: 'Git-Diffs & Reviews',
      svg2lottie: 'Winzige, lesbare Diffs (z. B. 650ms auf 900ms im CSS ändern).',
      rawJson: 'Große numerische JSON-Diffs, die sich kaum prüfen oder von Hand anpassen lassen.',
      afterEffects: 'Undurchsichtige Projektdateien samt komplett neu exportiertem JSON.',
    },
    {
      topic: 'Build & Datenschutz',
      svg2lottie: 'Lokales Rust + WebAssembly in Node.js 22+ oder Browser-Web-Worker. Kein Server-Upload.',
      rawJson: 'Kein Compiler, aber jede Zeitänderung erfordert manuelle Frame- und Easing-Berechnung.',
      afterEffects: 'Erfordert Desktop-Creative-Cloud-Lizenz und manuellen Plugin-Export.',
    },
    {
      topic: 'Ziel-Player',
      svg2lottie: 'Standard-Lottie-v5-JSON für lottie-web, lottie-react-native, Expo, lottie-android und lottie-ios (kein WASM im App-Bundle).',
      rawJson: 'Standard-Lottie-JSON, sofern manuell passend zu jedem Player gepflegt.',
      afterEffects: 'Großer Lottie-Funktionsumfang inkl. Effekten jenseits von CSS-Animationen.',
    },
    {
      topic: 'Am besten geeignet für',
      svg2lottie: 'Loader, Häkchen, Status-Pulse, Icons und UI-Mikrointeraktionen im dokumentierten Funktionsumfang.',
      rawJson: 'Einmalige Korrekturen, wenn keine Quelldateien vorliegen.',
      afterEffects: 'Komplexe Charakter-Rigs, Pfad-Morphing, Masken, Verläufe und Videoszenen.',
    },
  ],
  workflowHeading: 'Gebaut für Animations-Workflows mit KI-Coding-Agenten',
  workflowLead: 'Kombiniere Claude, Codex, Cursor oder andere Agenten mit editierbaren SVG-+-CSS-Quellen, statt Modelle rohes Lottie-JSON von Grund auf schreiben zu lassen.',
  steps: [
    {
      title: '1. SVG & CSS-@keyframes bearbeiten',
      body: 'Pflege Formen, Farben, Dauern, Verzögerungen und cubic-bezier-Kurven in einer normalen .svg-Datei mit eingebettetem <style>-Block.',
    },
    {
      title: '2. Deterministisch kompilieren',
      body: 'Starte svg2lottie lokal in diesem Browser-Konverter, per npx svg2lottie im Terminal (0.3.0+) oder über die Node.js-22+- und Vite-ESM-API.',
    },
    {
      title: '3. Statisches Lottie-JSON ausliefern',
      body: 'Übergib das erzeugte JSON direkt an lottie-web, lottie-react-native, lottie-android oder lottie-ios. Mobil-Builds enthalten reines JSON ohne WebAssembly.',
    },
  ],
  skillLabel: 'Optionaler Agent-Skill',
  readSkill: 'SKILL.md lesen',
  supportMatrix: 'Support-Matrix',
  faqHeading: 'Häufig gestellte Fragen',
  faq: [
    {
      q: 'Wie konvertiert svg2lottie CSS-@keyframes in Lottie-JSON?',
      a: 'svg2lottie kompiliert eine dokumentierte Teilmenge von SVG-Geometrie und eingebetteten CSS-@keyframes in Rust (zu WebAssembly kompiliert). Es löst Stile und Transformationen in eine Timeline auf, projiziert transform-, opacity- und stroke-dashoffset-Spuren bei der gewählten FPS und gibt lokal kompaktes Lottie-v5-JSON aus.',
    },
    {
      q: 'Warum sollten KI-Agenten SVG + CSS statt rohem Lottie-JSON bearbeiten?',
      a: 'Rohes Lottie-JSON kodiert Pfade, Keyframes und Easing-Handles als dichte verschachtelte Zahlenobjekte, bei denen LLMs oft ungültige Timings oder Feldreihenfolgen halluzinieren. Lesbares SVG + CSS hält Änderungen klein und prüfbar, während svg2lottie exakte Keyframes erzeugt.',
    },
    {
      q: 'Wie nutze ich svg2lottie mit React Native und Expo?',
      a: 'Installiere svg2lottie als Node.js-22+-devDependency, kompiliere deine SVGs vor dem Metro-Bundling zu Lottie-JSON und lade das statische JSON mit lottie-react-native. WebAssembly läuft niemals in der mobilen App. Beim Upgrade von 0.1.x mit 0.2.0+ neu kompilieren und Schlüsselreihenfolge für Android beibehalten.',
    },
    {
      q: 'Gibt es ein Kommandozeilenwerkzeug (CLI)?',
      a: 'Ja. svg2lottie (ab 0.3.0) enthält eine abhängigkeitsfreie Node.js-22+-CLI neben der Node.js- und Vite-ESM-API. Mit npx svg2lottie <input.svg|-> [-o output.json] [--fps 60] [--diagnostics] [--strict] lassen sich Dateien oder stdin kompilieren, Warnungen erscheinen auf stderr.',
    },
    {
      q: 'Welche SVG- und CSS-Features werden unterstützt oder übersprungen?',
      a: 'Unterstützt werden Pfade, Grundformen (rect, circle, ellipse, line, polyline, polygon), Volltonfüllungen und -konturen, Transformationen, Deckkraft sowie stroke-dashoffset-Keyframes. Text, <use>-Referenzen, Verläufe, Filter, Masken, SMIL und Pfad-Morphing werden nicht konvertiert. compileWithDiagnostics(svg, fps) listet bis zu 32 übersprungene Elemente mit 1-basierten Zeilen- und Spaltenangaben.',
    },
    {
      q: 'Warum erzeugt eine CSS-infinite-Animation eine endliche Frame-Anzahl?',
      a: 'Lottie-JSON-Kompositionen verlangen endliche Start- und End-Frames (ip und op). Daher projiziert svg2lottie infinite-Animationen auf einen begrenzten Zyklus (maximal 120.000 Frames und 20.000 Keys pro Spur). Aktiviere loop im Lottie-Player für Endloswiedergabe.',
    },
    {
      q: 'Exportiert svg2lottie .lottie-(DotLottie)-Archive?',
      a: 'Nein. svg2lottie gibt ausschließlich kompakte Lottie-v5-JSON-Strings aus. Ein DotLottie-Packager oder Browser-DOM-Renderer ist nicht Teil dieses Repositories; verpacke das JSON bei Bedarf separat.',
    },
    {
      q: 'Werden meine SVG-Dateien auf einen Server hochgeladen?',
      a: 'Nein. Der Online-Konverter führt den Rust-+-WebAssembly-Compiler lokal in einem Browser-Web-Worker unter strikter Same-Origin-CSP aus (1 MiB Eingabe, 8 MiB Vorschau, 15 s Timeout). SVG und JSON verlassen dein Gerät nicht.',
    },
  ],
};
