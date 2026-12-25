import type { CategoryCopy } from '../../specs';

export const icons_fr: CategoryCopy<'icons'> = {
  rocket: {
    name: 'Décollage de fusée',
    summary: 'Fusée en lévitation avec quatre pulsations de flamme par boucle.',
    prompt: 'Modifiez rocket.svg pour un écran d’accueil. Doublez l’amplitude verticale de flottement, gardez les étoiles fixes et conservez quatre pulsations de flamme par boucle de 2,4 secondes.',
  },
  bell: {
    name: 'Cloche de notification',
    summary: 'Cloche à oscillation amortie avec apparition d’un badge d’alerte rouge.',
    prompt: 'Réduisez de moitié les angles d’oscillation dans bell.svg tout en gardant le pivot fixe à (64, 23). Sonnez une fois, revenez à la verticale et gardez le badge rouge visible.',
  },
  checkmark: {
    name: 'Tracer une coche',
    summary: 'Révélation séquentielle du trait dessinant d’abord le cercle extérieur puis la coche.',
    prompt: 'Modifiez checkmark.svg pour tracer l’anneau sur 500 ms, puis révéler la coche sur 300 ms. Alignez le délai sur la durée de l’anneau et maintenez les deux traits à la fin.',
  },
  sync: {
    name: 'Flèches de synchronisation',
    summary: 'Double flèche circulaire d’actualisation tournant en continu sans couture.',
    prompt: 'Faites tourner sync.svg en 1,2 seconde avec lissage linear et passez les arcs en bleu ciel. Gardez la rotation centrée et vérifiez une boucle de 72 images à 60 fps.',
  },
  upload: {
    name: 'Envoi vers le cloud',
    summary: 'Contour de nuage avec une flèche qui monte en boucle et s’estompe proprement.',
    prompt: 'Modifiez upload.svg pour que la flèche d’envoi monte doucement sur une boucle ease-in-out de 1,2 seconde tandis que le nuage reste fixe. Vérifiez une boucle de 72 images à 60 fps.',
  },
  download: {
    name: 'Téléchargement terminé',
    summary: 'Flèche descendant dans le bac suivie d’une ligne de progression tracée.',
    prompt: 'Dans download.svg, faites descendre la flèche en 450 ms, puis tracez la ligne de progression du bac en 350 ms. Jouez une fois en mode forwards et maintenez l’état terminé.',
  },
  lock: {
    name: 'Verrou de sécurité',
    summary: 'Anse de cadenas glissant en position fermée avec léger rebond d’ancrage.',
    prompt: 'Modifiez lock.svg pour fermer l’anse en 400 ms suivi d’un discret rebond du corps à 1.05x. Jouez une fois et maintenez le cadenas verrouillé sur la dernière image.',
  },
  send: {
    name: 'Message envoyé',
    summary: 'Avion en papier planant en diagonale avec traînée tracée et coche de confirmation.',
    prompt: 'Ajustez send.svg pour que l’avion en papier plane en 500 ms pendant que la traînée se dessine, puis faites apparaître la coche verte. Jouez une fois et maintenez l’image finale.',
  },
  'mail-open': {
    name: 'Courrier ouvert',
    summary: 'Enveloppe s’ouvrant tandis que la lettre s’élève avec un nouveau badge d’accent.',
    prompt: 'Dans mail-open.svg, élevez la carte de lettre de 14 px sur 500 ms et faites apparaître le badge d’accent à 450 ms. Jouez une fois et maintenez l’enveloppe ouverte.',
  },
  'search-zoom': {
    name: 'Balayage de recherche',
    summary: 'Loupe effectuant un balayage doux pendant que son anneau intérieur pulse.',
    prompt: 'Mettez à jour search-zoom.svg pour balayer sur une boucle de 1,8 seconde avec une pulsation indigo douce de la lentille. Gardez la loupe dans le viewBox et vérifiez une boucle de 108 images à 60 fps.',
  },
  'calendar-check': {
    name: 'Événement planifié',
    summary: 'Carte de calendrier se mettant en place suivie d’une coche tracée avec netteté.',
    prompt: 'Modifiez calendar-check.svg pour passer l’en-tête en rouge corail et tracer la coche sur 350 ms à partir de 400 ms. Jouez une fois et maintenez la coche complète.',
  },
  'folder-open': {
    name: 'Dossier ouvert',
    summary: 'Feuille de document sortant du dossier pendant que le rabat avant se stabilise.',
    prompt: 'Modifiez folder-open.svg pour lever la feuille intérieure de 10 px sur 450 ms avec une courbe ease-out. Jouez une fois en mode forwards et gardez le dossier ouvert visible.',
  },
  'clipboard-check': {
    name: 'Tâche cochée',
    summary: 'Presse-papiers muni de lignes de liste et d’une coche révélée en séquence.',
    prompt: 'Dans clipboard-check.svg, décalez les deux barres de liste de 120 ms, puis tracez la coche sur 350 ms. Jouez une fois et maintenez la liste validée.',
  },
  'trash-bin': {
    name: 'Mise à la corbeille',
    summary: 'Couvercle de corbeille s’inclinant puis se refermant avec un léger rebond du bac.',
    prompt: 'Ajustez trash-bin.svg pour incliner le couvercle de 22 degrés autour de sa charnière, le refermer en douceur sur 700 ms et ajouter un léger rebond au bac. Jouez une fois et maintenez fermé.',
  },
  'edit-pen': {
    name: 'Signature d’édition',
    summary: 'Stylo incliné glissant de gauche à droite tout en traçant une ligne horizontale nette.',
    prompt: 'Faites glisser edit-pen.svg le long de la ligne en 650 ms en synchronisation avec la révélation stroke-dashoffset. Jouez une fois et maintenez le stylo et le trait à la fin.',
  },
  'link-chain': {
    name: 'Lien connecté',
    summary: 'Deux maillons arrondis glissant l’un vers l’autre pour s’imbriquer avec un éclat.',
    prompt: 'Modifiez link-chain.svg pour rapprocher les deux maillons en 450 ms et déclencher une brève pulsation centrale. Jouez une fois et maintenez l’état connecté.',
  },
  'scissors-cut': {
    name: 'Coup de ciseaux',
    summary: 'Paire de lames pivotant en ouverture et fermeture le long d’un guide pointillé.',
    prompt: 'Réglez scissors-cut.svg pour couper en douceur sur un cycle alternate ease-in-out de 1 seconde autour de la vis centrale. Vérifiez une boucle nette de 120 images à 60 fps.',
  },
  unlock: {
    name: 'Déverrouillage sécurisé',
    summary: 'Anse de cadenas se soulevant avec un badge vert confirmant l’ouverture.',
    prompt: 'Dans unlock.svg, soulevez l’anse de 12 px sur 450 ms et faites apparaître le point vert émeraude à 400 ms. Jouez une fois en mode forwards et maintenez le cadenas ouvert.',
  },
  'eye-blink': {
    name: 'Clignement de visibilité',
    summary: 'Icône d’œil clignant en douceur par échelle verticale une fois par boucle.',
    prompt: 'Modifiez eye-blink.svg pour que l’œil reste ouvert la majeure partie d’une boucle de 2 secondes et cligne nettement à mi-parcours. Gardez le centre vertical fixe et vérifiez 120 images à 60 fps.',
  },
  'camera-shutter': {
    name: 'Capture photo',
    summary: 'Objectif se contractant en un déclenchement vif accompagné d’un éclat de flash.',
    prompt: 'Ajustez camera-shutter.svg pour contracter l’anneau d’objectif en 350 ms et déclencher l’éclat supérieur à 200 ms. Jouez une fois et maintenez l’appareil net sur l’image finale.',
  },
  'printer-sheet': {
    name: 'Impression de document',
    summary: 'Imprimante faisant descendre une feuille dont les lignes de texte s’estompent.',
    prompt: 'Modifiez printer-sheet.svg pour faire avancer une feuille toutes les 1,6 seconde avec un mouvement ease-in-out fluide. Gardez le corps de l’imprimante fixe et vérifiez une boucle de 96 images à 60 fps.',
  },
  'location-pin': {
    name: 'Repère de carte flottant',
    summary: 'Épingle de localisation flottant verticalement tandis que son ombre rétrécit à l’inverse.',
    prompt: 'Modifiez location-pin.svg pour flotter de 8 px vers le haut sur une boucle de 1,2 seconde pendant que l’ombre au sol se réduit à une échelle de 0.72. Vérifiez une boucle de 72 images à 60 fps.',
  },
  'code-brackets': {
    name: 'Chevrons de code',
    summary: 'Chevrons s’écartant symétriquement tandis que la barre oblique centrale s’incline.',
    prompt: 'Mettez à jour code-brackets.svg pour écarter les chevrons de 6 px sur un cycle alternate de 1 seconde et teintez la barre oblique en violet. Vérifiez une boucle de 120 images à 60 fps.',
  },
  'terminal-cursor': {
    name: 'Curseur de terminal',
    summary: 'Fenêtre d’invite de commande minimaliste avec curseur clignotant en douceur.',
    prompt: 'Réglez terminal-cursor.svg pour clignoter sur une boucle ease-in-out de 1 seconde avec un chevron d’invite vert. Vérifiez un cycle fluide de 60 images à 60 fps.',
  },
  'globe-meridian': {
    name: 'Réseau mondial',
    summary: 'Globe filaire accompagné d’un satellite en orbite et de nœuds légèrement pulsants.',
    prompt: 'Faites orbiter le satellite de globe-meridian.svg autour du centre du globe toutes les 2 secondes en rotation linear. Gardez les méridiens nets et vérifiez 120 images à 60 fps.',
  },
};
