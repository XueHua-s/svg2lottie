import type { CategoryCopy } from '../../specs';

export const loaders_fr: CategoryCopy<'loaders'> = {
  spinner: {
    name: 'Indicateur de chargement',
    summary: 'Anneau en rotation continue avec arc de contour arrondi en mouvement.',
    prompt: 'Configurez spinner.svg sur un cycle de 1 seconde pour la rotation et le parcours du trait. Conservez les extrémités arrondies et vérifiez l’absence de saut à l’image 60.',
  },
  orbit: {
    name: 'Chargeur orbital',
    summary: 'Anneaux orbitaux concentriques avec un point satellite en rotation continue.',
    prompt: 'Mettez à jour orbit.svg pour une boucle linear de 1,5 seconde et passez le point satellite en bleu sarcelle. Gardez les deux anneaux centrés et vérifiez une boucle fluide de 90 images à 60 fps.',
  },
  hourglass: {
    name: 'Sablier pivotant',
    summary: 'Sablier qui pivote de 180 degrés pendant que ses chambres de sable se vident et se remplissent.',
    prompt: 'Ralentissez hourglass.svg sur une boucle de 2 secondes et teintez le sable en ambre chaud. Gardez la rotation de 180 degrés centrée et vérifiez un cycle net de 120 images à 60 fps.',
  },
  'dots-wave': {
    name: 'Vague de points',
    summary: 'Trois points horizontaux rebondissant en vague décalée grâce à des délais négatifs.',
    prompt: 'Modifiez dots-wave.svg pour que les trois points rebondissent 20 pour cent plus haut sur un cycle de 1,2 seconde. Gardez les délais négatifs régulièrement espacés et vérifiez une boucle de 72 images à 60 fps.',
  },
  'ring-chase': {
    name: 'Course d’anneaux',
    summary: 'Double arc concentrique tournant à des vitesses harmoniques 1x et 2x.',
    prompt: 'Modifiez ring-chase.svg pour que l’arc extérieur fasse un tour toutes les 1,6 seconde et l’arc intérieur deux tours. Vérifiez une boucle de 96 images à 60 fps sans couture.',
  },
  pendulum: {
    name: 'Pendule de Newton',
    summary: 'Pendule à trois billes oscillant doucement de gauche à droite autour de son pivot supérieur.',
    prompt: 'Réduisez d’un tiers l’angle d’oscillation dans pendulum.svg tout en gardant le pivot supérieur fixe. Utilisez un cycle alternate ease-in-out de 1,2 seconde et vérifiez 144 images à 60 fps.',
  },
  ripple: {
    name: 'Onde concentrique',
    summary: 'Deux anneaux s’élargissant depuis un point central avec fondu décalé.',
    prompt: 'Ajustez ripple.svg sur un cycle de 1,5 seconde avec un décalage de -0,75 seconde sur le second anneau. Gardez le point central net et vérifiez une boucle de 90 images à 60 fps.',
  },
  'grid-pulse': {
    name: 'Grille pulsante',
    summary: 'Grille 3x3 de carrés arrondis pulsant en échelle et opacité selon une onde diagonale.',
    prompt: 'Teintez grid-pulse.svg en violet et exécutez l’onde diagonale sur une boucle de 1,2 seconde. Préservez le centre de chaque case et vérifiez une boucle de 72 images à 60 fps.',
  },
  'infinity-loop': {
    name: 'Boucle en piste ovale',
    summary: 'Piste aux extrémités arrondies parcourue en continu par un segment de trait fluide.',
    prompt: 'Modifiez infinity-loop.svg pour que le segment lumineux effectue un tour toutes les 1,5 seconde avec lissage linear. Conservez les extrémités arrondies et vérifiez une boucle de 90 images à 60 fps.',
  },
  'clock-sweep': {
    name: 'Balayage d’horloge',
    summary: 'Cadran minimaliste avec aiguille des minutes en balayage continu et repère d’heure.',
    prompt: 'Faites en sorte que clock-sweep.svg effectue une révolution complète de la grande aiguille en 1,5 seconde en gardant le centre fixe. Vérifiez une boucle de 90 images à 60 fps.',
  },
  'bars-scale': {
    name: 'Barres symétriques',
    summary: 'Cinq barres verticales arrondies s’étirant symétriquement depuis le centre.',
    prompt: 'Passez bars-scale.svg sur une boucle de 1 seconde avec des barres vert émeraude. Gardez les délais décalés en miroir autour de la barre centrale et vérifiez une boucle de 60 images à 60 fps.',
  },
  'cube-shift': {
    name: 'Décalage de cubes',
    summary: 'Quatre tuiles arrondies en 2x2 qui changent d’échelle et glissent en rythme.',
    prompt: 'Modifiez cube-shift.svg pour réduire la distance de déplacement des tuiles sur une boucle de 1,6 seconde. Gardez les quatre coins arrondis uniformes et vérifiez un cycle de 96 images à 60 fps.',
  },
  'compass-spin': {
    name: 'Aiguille de boussole',
    summary: 'Anneau de boussole avec aiguille losange oscillant doucement autour du centre.',
    prompt: 'Ajustez compass-spin.svg pour osciller doucement entre -35 et +35 degrés autour du centre du cadran sur un cycle alternate de 1 seconde. Vérifiez une boucle de 120 images à 60 fps.',
  },
  'dna-helix': {
    name: 'Hélice d’ADN',
    summary: 'Quatre paires de points opposés se croisant verticalement avec échelle et opacité de profondeur.',
    prompt: 'Mettez à jour dna-helix.svg avec des brins cyan et indigo sur une boucle de 1,6 seconde. Conservez les déphasages décalés et vérifiez une boucle de 96 images à 60 fps.',
  },
  metronome: {
    name: 'Battement de métronome',
    summary: 'Corps de métronome avec bras lesté battant régulièrement de gauche à droite.',
    prompt: 'Réglez metronome.svg sur 120 BPM avec un balayage alternate ease-in-out de 500 ms autour du pivot inférieur. Vérifiez une boucle complète gauche-droite-gauche de 60 images à 60 fps.',
  },
  windmill: {
    name: 'Moulinet de chargement',
    summary: 'Moulinet géométrique à quatre pales tournant fluidement autour de son moyeu central.',
    prompt: 'Modifiez windmill.svg pour tourner dans le sens antihoraire sur une boucle linear de 1,2 seconde. Gardez le moyeu central fixe et vérifiez une boucle de 72 images à 60 fps.',
  },
  'typing-dots-circle': {
    name: 'Anneau de points circulaire',
    summary: 'Huit points disposés en cercle enchaînant opacité et échelle autour de l’anneau.',
    prompt: 'Passez typing-dots-circle.svg à des points bleu ardoise sur une boucle de 1,2 seconde avec délais négatifs réguliers. Vérifiez un cycle fluide de 72 images à 60 fps.',
  },
  'flip-card': {
    name: 'Carte retournée',
    summary: 'Carte arrondie pivotant horizontalement autour de son axe central avec badge pulsant.',
    prompt: 'Ajustez flip-card.svg pour effectuer un retournement net en 1,5 seconde via scaleX autour du centre de la carte. Gardez le contour visible à mi-parcours et vérifiez 90 images à 60 fps.',
  },
  'progress-fill': {
    name: 'Barre de progression',
    summary: 'Piste horizontale arrondie se remplissant de gauche à droite avant l’apparition d’un point final.',
    prompt: 'Modifiez progress-fill.svg pour remplir la barre en 900 ms et faire apparaître le point final à 850 ms. Jouez une fois en mode forwards et maintenez la barre remplie.',
  },
  'skeleton-shimmer': {
    name: 'Squelette scintillant',
    summary: 'Carte de substitution avec avatar circulaire et lignes de texte à opacité décalée.',
    prompt: 'Adaptez skeleton-shimmer.svg à un fond sombre avec des barres ardoise atténuées sur une boucle de 1,5 seconde. Conservez l’onde scintillante décalée et vérifiez 90 images à 60 fps.',
  },
  eclipse: {
    name: 'Éclipse solaire',
    summary: 'Arc croissant orbitant doucement autour d’un cœur solaire légèrement pulsant.',
    prompt: 'Modifiez eclipse.svg pour un cœur doré et un croissant indigo orbitant sur une boucle de 2 secondes. Gardez les deux formes centrées et vérifiez une boucle de 120 images à 60 fps.',
  },
  'gears-turn': {
    name: 'Engrenages synchronisés',
    summary: 'Deux roues dentées imbriquées tournant en sens inverse de façon synchronisée.',
    prompt: 'Mettez à jour gears-turn.svg pour que chaque engrenage effectue un tour complet en sens opposé toutes les 2 secondes avec lissage linear. Gardez chaque pivot centré et vérifiez 120 images à 60 fps.',
  },
  'step-loader': {
    name: 'Progression par étapes',
    summary: 'Trois nœuds d’étapes et leurs connecteurs s’illuminant séquentiellement de gauche à droite.',
    prompt: 'Dans step-loader.svg, allumez les trois étapes à 300 ms d’intervalle et tracez chaque connecteur en 250 ms. Jouez une fois et maintenez les trois nœuds actifs à la fin.',
  },
  'gauge-sweep': {
    name: 'Balayage de jauge',
    summary: 'Arc de jauge semi-circulaire dont l’aiguille monte se stabiliser sur la valeur cible.',
    prompt: 'Modifiez gauge-sweep.svg pour que l’aiguille balaie de -75 degrés à +60 degrés en 800 ms avec une courbe ease-out douce. Jouez une fois et maintenez la mesure finale.',
  },
  'bullseye-load': {
    name: 'Cible concentrique',
    summary: 'Trois anneaux concentriques se traçant en séquence avant l’apparition du point central.',
    prompt: 'Ajustez bullseye-load.svg pour révéler les anneaux extérieur, intermédiaire et intérieur à 150 ms d’intervalle, puis faire apparaître le point central. Jouez une fois et gardez tous les anneaux visibles.',
  },
};
