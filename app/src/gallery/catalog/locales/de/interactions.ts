import type { CategoryCopy } from '../../specs';

export const interactions_de: CategoryCopy<'interactions'> = {
  payment: {
    name: 'Zahlung erfolgreich',
    summary: 'Die Karte hebt sich, das Bestätigungsabzeichen ploppt auf und der Haken wird gezeichnet.',
    prompt: 'Ändere in payment.svg die Karte auf Indigo und behalte das grüne Abzeichen. Zeichne den Haken ab 500 ms über 400 ms. Einmal abspielen und den fertigen Haken halten.',
  },
  like: {
    name: 'Gefällt-mir-Button',
    summary: 'Federndes Herz mit radialen Funken, das den aktiven Zustand hält.',
    prompt: 'Passe like.svg für ein dezenteres Tippen an. Reduziere die maximale Skalierung auf 1.06 und verkürze beide Spuren auf 500 ms. Halte das Herz sichtbar, nachdem die Funken verblassen.',
  },
  typing: {
    name: 'Tippanzeige',
    summary: 'Drei versetzte Chat-Punkte steigen und verblassen in nahtloser Schleife.',
    prompt: 'Bearbeite typing.svg für eine dunkle Chat-Blase. Verwende drei mintgrüne Punkte und kehre die Reihenfolge der Verzögerungen um, sodass die Welle von rechts nach links läuft. Behalte den 1,2-Sekunden-Zyklus bei.',
  },
  sparkles: {
    name: 'KI-Funkeln',
    summary: 'Drei vierzackige Sterne funkeln mit versetzten negativen Verzögerungen.',
    prompt: 'Färbe sparkles.svg in warmes Gold und Violett um und lasse den Funkelzyklus über 1,5 Sekunden laufen. Behalte die negativen Verzögerungen bei und prüfe eine Schleife mit 90 Frames bei 60 fps.',
  },
  bookmark: {
    name: 'Lesezeichen gespeichert',
    summary: 'Band schnappt elastisch in den aktiven Zustand und lässt einen Stern aufploppen.',
    prompt: 'Bearbeite bookmark.svg mit einem bernsteinfarbenen Band, das über 450 ms auf 1.12x federt, und lasse den oberen Stern sauber aufploppen. Einmal abspielen und das gespeicherte Lesezeichen halten.',
  },
  toggle: {
    name: 'Umschalter',
    summary: 'Schalterknopf gleitet von links nach rechts, gefolgt von einem gezeichneten Haken.',
    prompt: 'Lasse in toggle.svg den Knopf über 350 ms mit einer weichen cubic-bezier-Kurve gleiten und zeichne den Haken über 250 ms. Einmal abspielen und den aktiven Schalter halten.',
  },
  trophy: {
    name: 'Trophäe freigeschaltet',
    summary: 'Pokal ploppt mit feierlichen Funken auf, während die Sockellinie gezeichnet wird.',
    prompt: 'Passe trophy.svg so an, dass der Pokal in 500 ms einskaliert, die Funken bei 550 ms ihren Höhepunkt erreichen und die Sockellinie sauber gezeichnet wird. Einmal abspielen und die Trophäe halten.',
  },
  'thumbs-up': {
    name: 'Daumen hoch',
    summary: 'Zustimmungs-Badge kippt kurz zurück und springt mit drei Akzentpunkten nach vorn.',
    prompt: 'Bearbeite thumbs-up.svg für eine -10-Grad-Neigung mit anschließendem Sprung auf 1.1x über 550 ms, während die drei Punkte erscheinen. Einmal mit forwards-Fill abspielen und das Badge halten.',
  },
  'star-rating': {
    name: 'Stern-Favorit',
    summary: 'Goldener fünfzackiger Stern federt mit fünf radialen Funken ins Bild.',
    prompt: 'Ändere star-rating.svg so, dass der Stern in 500 ms von 0.5x über 1.12x auf 1.0x federt, während die Funken sauber verblassen. Einmal abspielen und den Stern sichtbar halten.',
  },
  'copy-success': {
    name: 'In Zwischenablage kopiert',
    summary: 'Vorderes Blatt rückt leicht nach rechts oben, während ein grüner Haken gezeichnet wird.',
    prompt: 'Verschiebe in copy-success.svg das vordere Blatt in 350 ms um 4 px nach rechts oben und zeichne ab 300 ms über 300 ms den grünen Haken. Einmal abspielen und halten.',
  },
  'share-nodes': {
    name: 'Knoten teilen',
    summary: 'Zwei Verbindungslinien zeichnen sich vom Zentrum zu aufploppenden Zielknoten.',
    prompt: 'Bearbeite share-nodes.svg so, dass beide Zweige über 400 ms gezeichnet werden und die zwei äußeren Knoten bei 350 ms aufploppen. Einmal mit forwards-Fill abspielen und das Netz halten.',
  },
  'filter-sliders': {
    name: 'Filter-Regler',
    summary: 'Drei horizontale Reglerspuren, deren Knöpfe in eingestellte Positionen gleiten.',
    prompt: 'Aktualisiere filter-sliders.svg so, dass alle drei Knöpfe mit 80 ms Staffelung in 600 ms einrasten. Einmal abspielen und den eingestellten Filterzustand halten.',
  },
  'menu-close': {
    name: 'Menü zu Schließen',
    summary: 'Menübalken fahren zusammen und drehen sich um 45 Grad zu einem klaren Schließen-Kreuz.',
    prompt: 'Passe menu-close.svg so an, dass sich der obere und untere Balken in 400 ms kreuzen, während der mittlere in 200 ms ausblendet. Einmal abspielen und das Schließen-Icon halten.',
  },
  'plus-expand': {
    name: 'Aktion erweitern',
    summary: 'Schwebender Plus-Button dreht sich um 90 Grad mit sich ausdehnendem Akzentring.',
    prompt: 'Drehe in plus-expand.svg das Pluszeichen in 450 ms um 90 Grad und dehne den Akzentring sanft um die Mitte aus. Einmal abspielen und den scharfen Button halten.',
  },
  'cart-add': {
    name: 'In den Warenkorb',
    summary: 'Warenkorb rollt leicht vor, während ein Paket hineinfällt und der Zähler aufploppt.',
    prompt: 'Bearbeite cart-add.svg so, dass das Paket bei 400 ms landet und das Zähler-Badge oben rechts auf 1.15x springt und bei 1.0x ruht. Einmal abspielen und den gefüllten Warenkorb halten.',
  },
  'gift-unbox': {
    name: 'Geschenk öffnen',
    summary: 'Deckel hebt und neigt sich, während drei bunte Feierpunkte nach oben schweben.',
    prompt: 'Ändere gift-unbox.svg so, dass sich der Deckel in 550 ms um 10 px hebt und um 8 Grad neigt, während die drei Punkte sauber aufsteigen. Einmal abspielen und das offene Geschenk halten.',
  },
  'confetti-pop': {
    name: 'Konfetti-Ausbruch',
    summary: 'Zentrales Medaillon skaliert ein, während acht Konfettiteile nach außen springen.',
    prompt: 'Passe confetti-pop.svg so an, dass das mittlere Abzeichen in 450 ms einrastet und die acht Konfettiteile 20 Prozent weiter streuen. Einmal abspielen und den festlichen Zustand halten.',
  },
  'clap-applause': {
    name: 'Applaus-Reaktion',
    summary: 'Reaktions-Badge pulsiert zweimal, während sich oben drei Jubelstrahlen auffächern.',
    prompt: 'Lasse in clap-applause.svg das Badge innerhalb von 650 ms zweimal pulsieren und zeige die drei oberen Strahlen sauber an. Einmal mit forwards-Fill abspielen und das aktive Badge halten.',
  },
  'crown-vip': {
    name: 'VIP-Krone',
    summary: 'Goldene Krone senkt sich auf ihren Sockel, während drei Juwelen nacheinander aufploppen.',
    prompt: 'Bearbeite crown-vip.svg so, dass sich die Krone in 450 ms setzt und die drei Juwelen im Abstand von 100 ms aufploppen. Einmal abspielen und die fertige goldene Krone halten.',
  },
  'slider-adjust': {
    name: 'Bereichsregler',
    summary: 'Aktiver Reglerknopf und Wertblase gleiten auf einer Schiene hin und her.',
    prompt: 'Stelle slider-adjust.svg auf einen 1,2-Sekunden-Zyklus mit alternate und ease-in-out ein. Halte Knopf und Blase ausgerichtet und prüfe 144 Frames bei 60 fps.',
  },
  'checkbox-tick': {
    name: 'Checkbox aktiviert',
    summary: 'Abgerundete Checkbox federt kurz auf, gefolgt von einem gezeichneten Haken.',
    prompt: 'Ändere checkbox-tick.svg auf ein smaragdgrünes Kästchen, das in 300 ms federt, und zeichne den weißen Haken über 280 ms. Einmal abspielen und den aktivierten Zustand halten.',
  },
  'radio-select': {
    name: 'Optionsfeld gewählt',
    summary: 'Äußerer Ring pulsiert dezent, während der innere Punkt einspringt.',
    prompt: 'Bearbeite radio-select.svg so, dass der innere Punkt in 350 ms von 0.2x auf 1.0x skaliert, begleitet von einem sanften Ringpuls. Einmal abspielen und das gewählte Optionsfeld halten.',
  },
  'dropdown-open': {
    name: 'Dropdown öffnen',
    summary: 'Auswahlpfeil dreht sich um 180 Grad, während ein dreizeiliges Menü aufgleitet.',
    prompt: 'Drehe in dropdown-open.svg den Pfeil in 300 ms und staffele die drei Menüzeilen um jeweils 80 ms. Einmal mit forwards-Fill abspielen und das offene Menü halten.',
  },
  'swipe-gesture': {
    name: 'Wischgeste',
    summary: 'Berührungspunkt gleitet über eine Spur mit sanft verblassendem Bewegungsstreifen.',
    prompt: 'Aktualisiere swipe-gesture.svg auf eine 1,5-Sekunden-Schleife mit ease-in-out von links nach rechts. Halte den Punkt vertikal zentriert und prüfe 90 Frames bei 60 fps.',
  },
  'mic-record': {
    name: 'Sprachaufnahme',
    summary: 'Mikrofon-Icon mit zwei konzentrischen Pulsringen für aktive Aufnahme.',
    prompt: 'Ändere mic-record.svg so, dass die Aufnahmeringe in einer 1-Sekunden-Schleife mit alternate korallenrot pulsieren. Halte das Mikrofon zentriert und prüfe 120 Frames bei 60 fps.',
  },
};
