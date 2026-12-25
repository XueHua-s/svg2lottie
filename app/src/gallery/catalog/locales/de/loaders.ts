import type { CategoryCopy } from '../../specs';

export const loaders_de: CategoryCopy<'loaders'> = {
  spinner: {
    name: 'Lade-Spinner',
    summary: 'Kontinuierlich rotierender Ring mit wanderndem, abgerundetem Strichbogen.',
    prompt: 'Stelle spinner.svg für Rotation und Strichverlauf auf einen 1-Sekunden-Zyklus um. Behalte die abgerundeten Enden bei und prüfe, dass die Schleife bei Frame 60 keinen Sprung zeigt.',
  },
  orbit: {
    name: 'Orbital-Loader',
    summary: 'Konzentrische Umlaufbahnen mit einem Satellitenpunkt in kontinuierlicher Rotation.',
    prompt: 'Aktualisiere orbit.svg auf eine lineare 1,5-Sekunden-Schleife und färbe den Satellitenpunkt türkis. Halte beide Umlaufbahnen zentriert und prüfe eine nahtlose Schleife mit 90 Frames bei 60 fps.',
  },
  hourglass: {
    name: 'Wendende Sanduhr',
    summary: 'Sanduhr-Rahmen, der sich um 180 Grad dreht, während der Sand durchläuft und sich neu füllt.',
    prompt: 'Verlangsame hourglass.svg auf eine 2-Sekunden-Schleife und färbe den Sand warm bernsteinfarben. Halte die 180-Grad-Drehung zentriert und prüfe einen sauberen 120-Frame-Zyklus bei 60 fps.',
  },
  'dots-wave': {
    name: 'Punktewelle',
    summary: 'Drei horizontale Punkte hüpfen in einer versetzten Welle mit negativen Verzögerungen.',
    prompt: 'Bearbeite dots-wave.svg so, dass die drei Punkte in einem 1,2-Sekunden-Zyklus 20 Prozent höher hüpfen. Halte die negativen Verzögerungen gleichmäßig gestaffelt und prüfe eine Schleife mit 72 Frames bei 60 fps.',
  },
  'ring-chase': {
    name: 'Ringverfolgung',
    summary: 'Zwei konzentrische Bogenstriche rotieren harmonisch mit 1-facher und 2-facher Geschwindigkeit.',
    prompt: 'Ändere ring-chase.svg so, dass der äußere Bogen alle 1,6 Sekunden eine Umdrehung und der innere zwei Umdrehungen vollendet. Prüfe eine nahtlose Schleife mit 96 Frames bei 60 fps.',
  },
  pendulum: {
    name: 'Kugelpendel',
    summary: 'Pendel mit drei Kugeln schwingt gleichmäßig nach links und rechts um den oberen Drehpunkt.',
    prompt: 'Verkleinere den Schwingungswinkel in pendulum.svg um ein Drittel und halte den oberen Drehpunkt fest. Nutze einen 1,2-Sekunden-Zyklus mit alternate und ease-in-out und prüfe 144 Frames bei 60 fps.',
  },
  ripple: {
    name: 'Konzentrische Welle',
    summary: 'Zwei Ringe dehnen sich von einem Mittelpunkt nach außen aus und verblassen versetzt.',
    prompt: 'Passe ripple.svg auf einen 1,5-Sekunden-Zyklus mit -0,75 Sekunden Versatz für den zweiten Ring an. Halte den Mittelpunkt scharf und prüfe eine Schleife mit 90 Frames bei 60 fps.',
  },
  'grid-pulse': {
    name: 'Raster-Puls',
    summary: '3x3-Raster aus abgerundeten Quadraten pulsiert in Skalierung und Deckkraft als diagonale Welle.',
    prompt: 'Färbe grid-pulse.svg violett ein und lasse die diagonale Welle in einer 1,2-Sekunden-Schleife laufen. Behalte den Mittelpunkt jeder Kachel bei und prüfe eine Schleife mit 72 Frames bei 60 fps.',
  },
  'infinity-loop': {
    name: 'Ovalbahn-Schleife',
    summary: 'Abgerundete Ovalbahn mit einem gleichmäßig umlaufenden Strichsegment.',
    prompt: 'Bearbeite infinity-loop.svg so, dass das leuchtende Segment mit linear-Easing alle 1,5 Sekunden eine Runde vollendet. Behalte die runden Enden bei und prüfe eine Schleife mit 90 Frames bei 60 fps.',
  },
  'clock-sweep': {
    name: 'Uhrzeiger-Durchlauf',
    summary: 'Minimalistisches Zifferblatt mit kontinuierlich umlaufendem Minutenzeiger und Stundenakzent.',
    prompt: 'Stelle clock-sweep.svg so ein, dass der Minutenzeiger in 1,5 Sekunden eine volle Umdrehung um den festen Mittelpunkt ausführt. Prüfe eine Schleife mit 90 Frames bei 60 fps.',
  },
  'bars-scale': {
    name: 'Symmetrische Balken',
    summary: 'Fünf vertikale abgerundete Balken skalieren symmetrisch von der Mitte nach außen.',
    prompt: 'Ändere bars-scale.svg auf eine 1-Sekunden-Schleife mit smaragdgrünen Balken. Spiegele die versetzten Verzögerungen um den mittleren Balken und prüfe eine Schleife mit 60 Frames bei 60 fps.',
  },
  'cube-shift': {
    name: 'Kachel-Verschiebung',
    summary: 'Vier 2x2-Kacheln mit runden Ecken skalieren und verschieben sich rhythmisch nacheinander.',
    prompt: 'Bearbeite cube-shift.svg, um den Verschiebungsweg der Kacheln zu verkürzen, und stelle eine 1,6-Sekunden-Schleife ein. Behalte alle vier abgerundeten Ecken einheitlich und prüfe 96 Frames bei 60 fps.',
  },
  'compass-spin': {
    name: 'Kompassnadel',
    summary: 'Kompassring mit einer Rautennadel, die sanft um die Mitte pendelt.',
    prompt: 'Passe compass-spin.svg so an, dass die Nadel in einem 1-Sekunden-Zyklus mit alternate sanft zwischen -35 und +35 Grad um die Mitte schwingt. Prüfe eine Schleife mit 120 Frames bei 60 fps.',
  },
  'dna-helix': {
    name: 'DNA-Helix',
    summary: 'Vier gegenüberliegende Punktpaare kreuzen sich vertikal mit Tiefenskalierung und Deckkraft.',
    prompt: 'Aktualisiere dna-helix.svg auf Stränge in Cyan und Indigo in einer 1,6-Sekunden-Schleife. Behalte die versetzten Phasen bei und prüfe eine Schleife mit 96 Frames bei 60 fps.',
  },
  metronome: {
    name: 'Metronom-Takt',
    summary: 'Metronomgehäuse mit gewichtetem Pendelarm, der gleichmäßig hin und her tickt.',
    prompt: 'Stelle metronome.svg auf 120 BPM mit einem 500-ms-Schwenk (alternate, ease-in-out) um den unteren Drehpunkt ein. Prüfe eine vollständige Hin-und-her-Schleife mit 60 Frames bei 60 fps.',
  },
  windmill: {
    name: 'Windrad-Loader',
    summary: 'Geometrisches Windrad mit vier Flügeln, das gleichmäßig um die Nabe rotiert.',
    prompt: 'Bearbeite windmill.svg für eine lineare 1,2-Sekunden-Schleife gegen den Uhrzeigersinn. Halte den Nabenpunkt statisch und prüfe eine Schleife mit 72 Frames bei 60 fps.',
  },
  'typing-dots-circle': {
    name: 'Kreisförmiger Punktering',
    summary: 'Acht im Kreis angeordnete Punkte lassen Deckkraft und Skalierung reihum wandern.',
    prompt: 'Ändere typing-dots-circle.svg auf schieferblaue Punkte in einer 1,2-Sekunden-Schleife mit gleichmäßig gestaffelten negativen Verzögerungen. Prüfe einen nahtlosen 72-Frame-Zyklus bei 60 fps.',
  },
  'flip-card': {
    name: 'Wendekarte',
    summary: 'Abgerundete Karte, die horizontal um ihre Mittelachse kippt, mit pulsierendem Abzeichen.',
    prompt: 'Passe flip-card.svg so an, dass die Karte in 1,5 Sekunden sauber per scaleX um ihre Mitte wendet. Halte die Kontur am Mittelpunkt sichtbar und prüfe 90 Frames bei 60 fps.',
  },
  'progress-fill': {
    name: 'Fortschrittsbalken',
    summary: 'Horizontaler abgerundeter Balken füllt sich von links nach rechts mit abschließendem Punkt-Pop.',
    prompt: 'Bearbeite progress-fill.svg so, dass sich der Balken in 900 ms füllt und der Abschlusspunkt bei 850 ms aufploppt. Einmal mit forwards-Fill abspielen und den vollen Balken halten.',
  },
  'skeleton-shimmer': {
    name: 'Skelett-Schimmer',
    summary: 'UI-Kartenplatzhalter mit Avatar-Kreis und Textzeilen in versetzt pulsierender Deckkraft.',
    prompt: 'Passe skeleton-shimmer.svg für dunkle Hintergründe mit gedämpften schiefergrauen Balken in einer 1,5-Sekunden-Schleife an. Behalte die versetzte Schimmerwelle bei und prüfe 90 Frames bei 60 fps.',
  },
  eclipse: {
    name: 'Sonnenfinsternis',
    summary: 'Mondsichelbogen umkreist gleichmäßig einen sanft pulsierenden Sonnenkern.',
    prompt: 'Ändere eclipse.svg auf einen goldenen Kern mit einer indigofarbenen Sichel in einer 2-Sekunden-Schleife. Halte beide Formen zentriert und prüfe eine Schleife mit 120 Frames bei 60 fps.',
  },
  'gears-turn': {
    name: 'Zahnräder',
    summary: 'Zwei ineinandergreifende Zahnräder drehen sich synchron gegenläufig.',
    prompt: 'Aktualisiere gears-turn.svg so, dass beide Zahnräder mit linear-Easing alle 2 Sekunden eine volle Gegenumdrehung ausführen. Halte beide Drehpunkte zentriert und prüfe 120 Frames bei 60 fps.',
  },
  'step-loader': {
    name: 'Schrittfortschritt',
    summary: 'Drei Schrittknoten und Verbindungslinien leuchten nacheinander von links nach rechts auf.',
    prompt: 'Aktiviere in step-loader.svg die drei Schritte im Abstand von 300 ms und zeichne jede Verbindung über 250 ms. Einmal abspielen und alle drei Knoten am Ende aktiv halten.',
  },
  'gauge-sweep': {
    name: 'Messanzeige',
    summary: 'Halbkreisförmiger Messbogen mit Zeiger, der hochschwenkt und am Zielwert stehen bleibt.',
    prompt: 'Bearbeite gauge-sweep.svg so, dass der Zeiger über 800 ms mit einer sanften ease-out-Kurve von -75 auf +60 Grad schwenkt. Einmal abspielen und den Endwert halten.',
  },
  'bullseye-load': {
    name: 'Zielscheibe',
    summary: 'Drei konzentrische Ringe werden nacheinander gezeichnet, bevor der Mittelpunkt aufploppt.',
    prompt: 'Passe bullseye-load.svg so an, dass der äußere, mittlere und innere Ring im Abstand von 150 ms erscheinen und danach der Mittelpunkt aufploppt. Einmal abspielen und alle Ringe sichtbar halten.',
  },
};
