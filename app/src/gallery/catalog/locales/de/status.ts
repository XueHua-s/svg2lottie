import type { CategoryCopy } from '../../specs';

export const status_de: CategoryCopy<'status'> = {
  equalizer: {
    name: 'Audiowellenform',
    summary: 'Elf vertikale Balken pulsieren mit versetzten negativen Verzögerungen.',
    prompt: 'Bearbeite equalizer.svg so, dass die elf Balken halb so schnell pulsieren. Verdopple die Dauer und jede negative Verzögerung. Halte die vertikalen Mittelpunkte fest und prüfe eine Schleife mit 144 Frames bei 60 fps.',
  },
  reconnect: {
    name: 'Verbindung wiederhergestellt',
    summary: 'Drei versetzte Signalbögen gefolgt von einem Bestätigungsabzeichen mit Haken.',
    prompt: 'Verzögere in reconnect.svg das Bestätigungsabzeichen von 700 ms auf 900 ms. Behalte den Versatz der drei Signalbögen bei und prüfe, dass der Haken im letzten der 73 Frames bei 60 fps bleibt.',
  },
  pulse: {
    name: 'Status-Puls',
    summary: 'Zentrierter Statuspunkt mit wechselnder Skalierung und Deckkraft für Live-Anzeigen.',
    prompt: 'Verlangsame pulse.svg auf 900 ms pro Richtung. Behalte Mittelpunkt und Deckkraftbereich bei. Kompiliere mit 60 fps und prüfe eine Schleife mit 108 Frames.',
  },
  radar: {
    name: 'Radar-Scan',
    summary: 'Rotierender Radarstrahl begleitet von versetzt pulsierenden Zielpunkten.',
    prompt: 'Bearbeite radar.svg für einen Umlauf im Uhrzeigersinn alle 2 Sekunden mit smaragdgrünen Zielpunkten. Halte den Strahl zentriert und prüfe eine Schleife mit 120 Frames bei 60 fps.',
  },
  charging: {
    name: 'Akku lädt',
    summary: 'Batterierahmen mit nacheinander füllenden Balken und pulsierendem Blitz.',
    prompt: 'Aktualisiere charging.svg so, dass die Ladebalken eine 1,5-Sekunden-Schleife durchlaufen, während der Blitz sanft pulsiert. Halte den Batterierahmen statisch und prüfe 90 Frames bei 60 fps.',
  },
  alert: {
    name: 'Warnhinweis',
    summary: 'Warndreieck pendelt aus einem gedämpften Wackeln aus, mit gezeichnetem Ausrufezeichen.',
    prompt: 'Reduziere die Wackelamplitude in alert.svg um ein Drittel und zeichne den Strich des Ausrufezeichens über 300 ms. Einmal abspielen und das aufrechte Warn-Icon halten.',
  },
  'heart-beat': {
    name: 'Herzschlag-Monitor',
    summary: 'Herz-Icon schlägt in einem klaren Doppelpuls-Rhythmus pro Zyklus.',
    prompt: 'Passe heart-beat.svg auf einen 1,2-Sekunden-Doppelschlag mit rosenroter Füllung an. Halte die Skalierung zentriert und prüfe eine Schleife mit 72 Frames bei 60 fps.',
  },
  'shield-check': {
    name: 'Sicherheit bestätigt',
    summary: 'Schildkontur zeichnet sich entlang des Umrisses, gefolgt von einem zentrierten Haken.',
    prompt: 'Zeichne in shield-check.svg den Schildumriss über 550 ms und enthülle den Haken ab 500 ms über 300 ms. Einmal abspielen und beide Striche halten.',
  },
  'cloud-done': {
    name: 'Cloud synchronisiert',
    summary: 'Wolkenkontur setzt sich sanft, während ein grünes Abzeichen aufploppt und den Haken zeichnet.',
    prompt: 'Bearbeite cloud-done.svg so, dass sich die Wolke in 350 ms setzt, das Abzeichen bei 350 ms aufploppt und der Haken über 300 ms gezeichnet wird. Einmal abspielen und den Zustand halten.',
  },
  'wifi-scan': {
    name: 'WLAN-Suche',
    summary: 'Drei konzentrische Signalbögen leuchten in einer wiederholten Welle nach oben auf.',
    prompt: 'Lasse in wifi-scan.svg die drei Signalbögen nacheinander in einer 1,2-Sekunden-Schleife mit versetzten negativen Verzögerungen aufleuchten. Prüfe eine nahtlose Schleife mit 72 Frames bei 60 fps.',
  },
  'server-ping': {
    name: 'Server-Heartbeat',
    summary: 'Gestapelte Server-Einheiten mit versetzt blinkenden LEDs und Aktivitätsbalken.',
    prompt: 'Bearbeite server-ping.svg für eine 1,2-Sekunden-Schleife der Status-LEDs und färbe die aktiven Anzeigen cyan. Halte beide Rack-Rahmen fixiert und prüfe 72 Frames bei 60 fps.',
  },
  'cpu-active': {
    name: 'CPU-Auslastung',
    summary: 'Mikrochip-Kern pulsiert gleichmäßig, während die äußeren Kontakte paarweise schimmern.',
    prompt: 'Aktualisiere cpu-active.svg so, dass der innere Kern und die wechselnden Pin-Gruppen in einem 1-Sekunden-Zyklus mit alternate pulsieren. Prüfe eine saubere Schleife mit 120 Frames bei 60 fps.',
  },
  'database-sync': {
    name: 'Datenbank-Sync',
    summary: 'Drei gestapelte Zylinderebenen mit Statuspunkten, die von oben nach unten pulsieren.',
    prompt: 'Passe database-sync.svg so an, dass die drei Statuspunkte in einer 1,5-Sekunden-Schleife mit gleichmäßigen negativen Verzögerungen nacheinander pulsieren. Prüfe 90 Frames bei 60 fps.',
  },
  'git-merge': {
    name: 'Git-Merge',
    summary: 'Feature-Branch-Kurve zeichnet sich in den Hauptzweig ein, während der Merge-Knoten grün aufploppt.',
    prompt: 'Zeichne in git-merge.svg die Branch-Kurve über 500 ms und lasse den grünen Merge-Commit-Knoten bei 480 ms aufploppen. Einmal mit forwards-Fill abspielen und den Graphen halten.',
  },
  'build-pass': {
    name: 'CI-Build bestanden',
    summary: 'Pipeline-Stufen füllen sich von links nach rechts bis zum grünen Bestätigungsabzeichen.',
    prompt: 'Bearbeite build-pass.svg so, dass sich die Pipeline in 650 ms füllt, bevor das grüne Haken-Abzeichen aufploppt. Einmal abspielen und den Erfolgsstatus im letzten Frame halten.',
  },
  'error-cross': {
    name: 'Fehlermeldung',
    summary: 'Roter Warnkreis führt ein gedämpftes horizontales Schütteln aus, während sich das Kreuz zeichnet.',
    prompt: 'Halbiere in error-cross.svg den horizontalen Schüttelweg und zeichne die beiden Kreuzstriche im Abstand von 120 ms. Einmal abspielen und das vollständige Fehler-Icon halten.',
  },
  'info-badge': {
    name: 'Info-Hinweis',
    summary: 'Blauer Kreis skaliert ein, während sich der Strich des i zeichnet und der Punkt aufploppt.',
    prompt: 'Skaliere in info-badge.svg den blauen Kreis über 350 ms, zeichne den Stamm über 250 ms und lasse den oberen Punkt sauber aufploppen. Einmal abspielen und das Info-Icon halten.',
  },
  'sun-rays': {
    name: 'Sonniges Wetter',
    summary: 'Warmer Sonnenkern mit acht umlaufenden Strahlen, die gleichmäßig um 360 Grad rotieren.',
    prompt: 'Verlangsame sun-rays.svg auf eine lineare 2,4-Sekunden-Drehung um den Sonnenmittelpunkt. Halte den Kern ruhig und prüfe eine nahtlose Schleife mit 144 Frames bei 60 fps.',
  },
  'moon-stars': {
    name: 'Nachtmodus',
    summary: 'Mondsichel wiegt sich sanft neben zwei versetzt funkelnden Sternen.',
    prompt: 'Bearbeite moon-stars.svg so, dass sich der Mond in einer 1,2-Sekunden-Schleife mit alternate um plus oder minus 5 Grad wiegt, während beide Sterne phasenversetzt funkeln. Prüfe 144 Frames bei 60 fps.',
  },
  'rain-cloud': {
    name: 'Regenschauer',
    summary: 'Weiche Wolke über drei schrägen Regentropfen, die versetzt fallen und verblassen.',
    prompt: 'Ändere rain-cloud.svg so, dass die drei Regentropfen in einer 1,2-Sekunden-Schleife mit versetzten negativen Verzögerungen fallen. Halte die Wolke statisch und prüfe 72 Frames bei 60 fps.',
  },
  'flame-hot': {
    name: 'Trend-Flamme',
    summary: 'Äußere und innere Flamme pulsieren natürlich um ihren unteren Drehpunkt.',
    prompt: 'Passe flame-hot.svg für ein sanftes Flackern in einem 600-ms-Zyklus mit alternate und ease-in-out am unteren Ankerpunkt an. Prüfe eine Schleife mit 72 Frames bei 60 fps.',
  },
  'bluetooth-pair': {
    name: 'Bluetooth gekoppelt',
    summary: 'Zentrales Bluetooth-Abzeichen setzt sich, während linke und rechte Kopplungsbögen aufleuchten.',
    prompt: 'Lasse in bluetooth-pair.svg den inneren und äußeren Kopplungsbogen im Abstand von 180 ms nach dem Abzeichen aufleuchten. Einmal mit forwards-Fill abspielen und alle Bögen aktiv halten.',
  },
  'gps-lock': {
    name: 'GPS erfasst',
    summary: 'Äußerer Zielring dreht sich um 90 Grad und zieht sich sauber auf den Mittelpunkt zusammen.',
    prompt: 'Bearbeite gps-lock.svg so, dass sich das Fadenkreuz über 550 ms mit ease-out um die Mitte dreht und zusammenzieht. Einmal abspielen und das erfasste Ziel halten.',
  },
  'volume-wave': {
    name: 'Ton aktiv',
    summary: 'Lautsprecher-Icon sendet drei geschwungene Schallwellen in versetzter Schleife aus.',
    prompt: 'Aktualisiere volume-wave.svg so, dass die drei Schallbögen in einer 1,2-Sekunden-Schleife mit gleichmäßigen negativen Verzögerungen nach außen pulsieren. Prüfe 72 Frames bei 60 fps.',
  },
  'live-beacon': {
    name: 'Live-Übertragung',
    summary: 'Sendemast strahlt abwechselnd linke und rechte Funkwellen nach außen ab.',
    prompt: 'Passe live-beacon.svg so an, dass beide Funkwellen in einer 1-Sekunden-Schleife mit alternate karmesinrot pulsieren. Halte den mittleren Mast scharf und prüfe 120 Frames bei 60 fps.',
  },
};
