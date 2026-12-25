import type { CategoryCopy } from '../../specs';

export const icons_de: CategoryCopy<'icons'> = {
  rocket: {
    name: 'Raketenstart',
    summary: 'Schwebende Rakete mit vier pulsierenden Flammenzyklen pro Schleife.',
    prompt: 'Bearbeite rocket.svg für einen Onboarding-Bildschirm. Verdopple die vertikale Schwebedistanz, halte die Sterne fixiert und behalte vier Flammenpulse pro 2,4-Sekunden-Schleife bei.',
  },
  bell: {
    name: 'Benachrichtigungsglocke',
    summary: 'Gedämpft schwingende Glocke mit einblendendem rotem Hinweisabzeichen.',
    prompt: 'Halbiere die Schwingungswinkel in bell.svg und halte den Drehpunkt bei (64, 23) fest. Einmal läuten, aufrecht auspendeln und das rote Benachrichtigungsabzeichen sichtbar lassen.',
  },
  checkmark: {
    name: 'Haken zeichnen',
    summary: 'Sequenzielle Strich-Enthüllung: erst der Außenkreis, dann der Haken.',
    prompt: 'Ändere checkmark.svg so, dass der Ring in 500 ms und anschließend der Haken in 300 ms gezeichnet wird. Passe die Verzögerung an die Ringdauer an und halte am Ende beide Striche.',
  },
  sync: {
    name: 'Synchronisationspfeile',
    summary: 'Zwei kreisförmige Aktualisierungspfeile rotieren kontinuierlich in nahtloser Schleife.',
    prompt: 'Lasse sync.svg mit linear-Easing in 1,2 Sekunden rotieren und färbe die Bögen himmelblau. Halte die Drehung zentriert und prüfe eine Schleife mit 72 Frames bei 60 fps.',
  },
  upload: {
    name: 'Cloud-Upload',
    summary: 'Wolkenkontur mit einem wiederholt aufsteigenden und sauber verblassenden Pfeil.',
    prompt: 'Bearbeite upload.svg so, dass der Upload-Pfeil in einer 1,2-Sekunden-Schleife mit ease-in-out sanft aufsteigt, während die Wolke fixiert bleibt. Prüfe eine Schleife mit 72 Frames bei 60 fps.',
  },
  download: {
    name: 'Download abgeschlossen',
    summary: 'Pfeil senkt sich in die Ablage, gefolgt von einer Fortschrittslinie per Strich-Enthüllung.',
    prompt: 'Lasse in download.svg den Pfeil in 450 ms absinken und zeichne anschließend die Fortschrittslinie in 350 ms. Einmal mit forwards-Fill abspielen und den fertigen Zustand halten.',
  },
  lock: {
    name: 'Sicherheitsschloss',
    summary: 'Schlossbügel gleitet nach unten und rastet mit einem spürbaren Rückfedern ein.',
    prompt: 'Bearbeite lock.svg so, dass der Bügel in 400 ms schließt, gefolgt von einem dezenten 1.05x-Einschwingen des Korpus. Einmal abspielen und das verriegelte Schloss im letzten Frame halten.',
  },
  send: {
    name: 'Nachricht gesendet',
    summary: 'Papierflieger gleitet diagonal mit gezeichneter Spur und Bestätigungshaken.',
    prompt: 'Passe send.svg so an, dass der Papierflieger in 500 ms gleitet, während die Spur dahinter entsteht, und lasse dann den grünen Haken aufploppen. Einmal abspielen und den letzten Frame halten.',
  },
  'mail-open': {
    name: 'E-Mail geöffnet',
    summary: 'Umschlag öffnet sich, während der Brief herausgleitet und ein Akzentabzeichen erscheint.',
    prompt: 'Hebe in mail-open.svg das Briefblatt über 500 ms um 14 px an und lasse das Akzentabzeichen bei 450 ms aufploppen. Einmal abspielen und den geöffneten Umschlag halten.',
  },
  'search-zoom': {
    name: 'Such-Scan',
    summary: 'Lupe gleitet in einer sanften Suchbewegung, während ihr innerer Ring pulsiert.',
    prompt: 'Aktualisiere search-zoom.svg auf eine 1,8-Sekunden-Schleife mit sanftem indigofarbenem Linsenpuls. Halte die Lupe innerhalb der viewBox und prüfe eine Schleife mit 108 Frames bei 60 fps.',
  },
  'calendar-check': {
    name: 'Termin geplant',
    summary: 'Kalenderkarte schwingt ein, gefolgt von einem klar gezeichneten Haken.',
    prompt: 'Ändere calendar-check.svg so, dass die Kopfleiste korallenrot ist und der Haken ab 400 ms über 350 ms gezeichnet wird. Einmal abspielen und den fertigen Haken halten.',
  },
  'folder-open': {
    name: 'Ordner öffnen',
    summary: 'Dokumentblatt gleitet aus dem Ordner nach oben, während sich die Vorderklappe setzt.',
    prompt: 'Bearbeite folder-open.svg so, dass das innere Blatt über 450 ms mit ease-out um 10 px steigt. Einmal mit forwards-Fill abspielen und den offenen Ordner sichtbar halten.',
  },
  'clipboard-check': {
    name: 'Aufgabe erledigt',
    summary: 'Klemmbrett mit Listenzeilen und anschließender Strich-Enthüllung eines Hakens.',
    prompt: 'Versetze in clipboard-check.svg die beiden Listenbalken um 120 ms und zeichne danach den Haken über 350 ms. Einmal abspielen und die abgehakte Liste halten.',
  },
  'trash-bin': {
    name: 'Papierkorb leeren',
    summary: 'Deckel kippt auf und schließt wieder mit einem dezenten Nachfedern des Behälters.',
    prompt: 'Passe trash-bin.svg so an, dass der Deckel um 22 Grad um sein Scharnier kippt, in 700 ms sanft schließt und der Behälter leicht nachfedert. Einmal abspielen und geschlossen halten.',
  },
  'edit-pen': {
    name: 'Signatur bearbeiten',
    summary: 'Geneigter Stift gleitet von links nach rechts und zeichnet dabei eine klare Linie.',
    prompt: 'Lasse edit-pen.svg in 650 ms synchron zur stroke-dashoffset-Enthüllung über die Linie gleiten. Einmal abspielen und am Ende Stift und Linie halten.',
  },
  'link-chain': {
    name: 'Link verbunden',
    summary: 'Zwei abgerundete Kettenglieder gleiten ineinander und lösen einen zentralen Impuls aus.',
    prompt: 'Bearbeite link-chain.svg so, dass beide Kettenglieder in 450 ms nach innen gleiten und einen kurzen Lichtimpuls in der Mitte auslösen. Einmal abspielen und den verbundenen Zustand halten.',
  },
  'scissors-cut': {
    name: 'Scherenschnitt',
    summary: 'Zwei Scherenklingen öffnen und schließen sich entlang einer gestrichelten Schnittlinie.',
    prompt: 'Stelle scissors-cut.svg auf einen 1-Sekunden-Zyklus mit alternate und ease-in-out um die Gelenkschraube ein. Prüfe eine saubere Schleife mit 120 Frames bei 60 fps.',
  },
  unlock: {
    name: 'Schloss entsperren',
    summary: 'Schlossbügel hebt sich nach oben mit grünem Entsperrungs-Bestätigungspunkt.',
    prompt: 'Hebe in unlock.svg den Bügel über 450 ms um 12 px an und lasse den smaragdgrünen Statuspunkt bei 400 ms aufploppen. Einmal mit forwards-Fill abspielen und das offene Schloss halten.',
  },
  'eye-blink': {
    name: 'Augenzwinkern',
    summary: 'Augen-Icon blinzelt einmal pro nahtlosem Zyklus über vertikale Skalierung.',
    prompt: 'Bearbeite eye-blink.svg so, dass das Auge die meiste Zeit der 2-Sekunden-Schleife offen bleibt und in der Mitte kurz blinzelt. Halte die vertikale Mitte fest und prüfe 120 Frames bei 60 fps.',
  },
  'camera-shutter': {
    name: 'Kamera-Auslöser',
    summary: 'Kameralinse zieht sich im Auslösemoment kurz zusammen, begleitet von einem oberen Blitzfunken.',
    prompt: 'Passe camera-shutter.svg so an, dass der Objektivring in 350 ms zuschnappt und der obere Funken bei 200 ms aufblitzt. Einmal abspielen und die Kamera im letzten Frame scharf halten.',
  },
  'printer-sheet': {
    name: 'Dokument drucken',
    summary: 'Drucker gibt ein Dokumentblatt mit verblassenden Textzeilen nach unten aus.',
    prompt: 'Ändere printer-sheet.svg so, dass alle 1,6 Sekunden ein Blatt mit sanfter ease-in-out-Bewegung ausgegeben wird. Halte das Druckergehäuse statisch und prüfe 96 Frames bei 60 fps.',
  },
  'location-pin': {
    name: 'Karten-Pin',
    summary: 'Standort-Pin schwebt vertikal, während sein ovaler Schatten gegenläufig skaliert.',
    prompt: 'Bearbeite location-pin.svg so, dass der Pin in einer 1,2-Sekunden-Schleife 8 px nach oben schwebt, während sich der Schatten auf 0.72 verkleinert. Prüfe eine Schleife mit 72 Frames bei 60 fps.',
  },
  'code-brackets': {
    name: 'Code-Klammern',
    summary: 'Spitze Klammern atmen symmetrisch nach außen, während sich der mittlere Schrägstrich neigt.',
    prompt: 'Aktualisiere code-brackets.svg so, dass die Klammern in einem 1-Sekunden-Zyklus mit alternate 6 px nach außen weichen, und färbe den Schrägstrich violett. Prüfe 120 Frames bei 60 fps.',
  },
  'terminal-cursor': {
    name: 'Terminal-Cursor',
    summary: 'Minimalistisches Eingabefenster mit gleichmäßig pulsierendem Cursorbalken.',
    prompt: 'Stelle terminal-cursor.svg auf eine 1-Sekunden-Schleife mit ease-in-out und grünem Prompt-Winkel ein. Prüfe einen flüssigen 60-Frame-Zyklus bei 60 fps.',
  },
  'globe-meridian': {
    name: 'Globales Netzwerk',
    summary: 'Drahtgitter-Globus mit umlaufendem Satellitenpunkt und sanft pulsierenden Knoten.',
    prompt: 'Lasse in globe-meridian.svg den Satelliten alle 2 Sekunden linear um den Globusmittelpunkt kreisen. Halte alle Meridiane scharf und prüfe 120 Frames bei 60 fps.',
  },
};
