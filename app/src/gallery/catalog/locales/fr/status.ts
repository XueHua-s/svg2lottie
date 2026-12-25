import type { CategoryCopy } from '../../specs';

export const status_fr: CategoryCopy<'status'> = {
  equalizer: {
    name: 'Onde audio',
    summary: 'Onze barres verticales qui pulsent avec des délais négatifs décalés.',
    prompt: 'Modifiez equalizer.svg pour que les onze barres pulsent deux fois plus lentement. Doublez la durée et chaque délai négatif. Gardez les centres verticaux fixes et vérifiez une boucle de 144 images à 60 fps.',
  },
  reconnect: {
    name: 'Connexion rétablie',
    summary: 'Trois arcs de signal progressifs suivis d’un badge de confirmation coché.',
    prompt: 'Dans reconnect.svg, retardez le badge de confirmation de 700 ms à 900 ms. Gardez les trois arcs de signal décalés et vérifiez que la coche reste visible sur la dernière des 73 images à 60 fps.',
  },
  pulse: {
    name: 'Impulsion d’état',
    summary: 'Point d’état centré alternant échelle et opacité pour les indicateurs en direct.',
    prompt: 'Ralentissez pulse.svg à 900 ms par sens. Conservez le centre et la plage d’opacité. Compilez à 60 fps et vérifiez une boucle de 108 images.',
  },
  radar: {
    name: 'Balayage radar',
    summary: 'Faisceau radar rotatif accompagné d’échos pulsants décalés.',
    prompt: 'Modifiez radar.svg pour effectuer un balayage horaire toutes les 2 secondes avec des échos vert émeraude. Gardez le balayage centré et vérifiez une boucle de 120 images à 60 fps.',
  },
  charging: {
    name: 'Batterie en charge',
    summary: 'Cadre de batterie aux barres se remplissant en séquence avec un éclair pulsant.',
    prompt: 'Mettez à jour charging.svg pour faire défiler les barres de charge sur une boucle de 1,5 seconde pendant que l’éclair pulse doucement. Gardez le contour de batterie fixe et vérifiez 90 images à 60 fps.',
  },
  alert: {
    name: 'Alerte d’avertissement',
    summary: 'Triangle d’alerte à secousse amortie accompagné d’un point d’exclamation tracé.',
    prompt: 'Réduisez d’un tiers l’amplitude de la secousse dans alert.svg et tracez le point d’exclamation en 300 ms. Jouez une fois et maintenez l’icône d’avertissement droite.',
  },
  'heart-beat': {
    name: 'Moniteur cardiaque',
    summary: 'Icône de cœur santé battant selon un double battement net à chaque cycle.',
    prompt: 'Ajustez heart-beat.svg sur un cycle à double battement de 1,2 seconde avec un remplissage rouge rosé. Gardez la mise à l’échelle centrée et vérifiez une boucle de 72 images à 60 fps.',
  },
  'shield-check': {
    name: 'Sécurité vérifiée',
    summary: 'Contour de bouclier se traçant sur son périmètre suivi d’une coche centrée.',
    prompt: 'Dans shield-check.svg, tracez le contour du bouclier en 550 ms et révélez la coche en 300 ms à partir de 500 ms. Jouez une fois et maintenez les deux traits.',
  },
  'cloud-done': {
    name: 'Cloud synchronisé',
    summary: 'Nuage se posant doucement pendant qu’un badge vert apparaît et trace sa coche.',
    prompt: 'Modifiez cloud-done.svg pour poser le nuage en 350 ms, faire apparaître le badge à 350 ms et tracer la coche en 300 ms. Jouez une fois et maintenez l’état synchronisé.',
  },
  'wifi-scan': {
    name: 'Recherche Wi-Fi',
    summary: 'Trois arcs de signal concentriques s’illuminant vers le haut en vague répétée.',
    prompt: 'Faites s’illuminer séquentiellement les trois arcs de wifi-scan.svg sur une boucle de 1,2 seconde avec des délais négatifs décalés. Vérifiez une boucle fluide de 72 images à 60 fps.',
  },
  'server-ping': {
    name: 'Battement serveur',
    summary: 'Unités de baie empilées avec diodes clignotantes décalées et barres d’activité.',
    prompt: 'Modifiez server-ping.svg pour cadencer les diodes d’état sur une boucle de 1,2 seconde et teintez les témoins actifs en cyan. Gardez les deux baies fixes et vérifiez 72 images à 60 fps.',
  },
  'cpu-active': {
    name: 'Processeur actif',
    summary: 'Cœur de puce pulsant régulièrement tandis que les broches scintillent par paires.',
    prompt: 'Mettez à jour cpu-active.svg pour faire pulser la puce centrale et les groupes de broches alternés sur un cycle alternate de 1 seconde. Vérifiez une boucle nette de 120 images à 60 fps.',
  },
  'database-sync': {
    name: 'Synchronisation de base',
    summary: 'Trois cylindres empilés dont les points d’état pulsent en cascade de haut en bas.',
    prompt: 'Ajustez database-sync.svg pour enchaîner les trois points d’état sur une boucle de 1,5 seconde avec délais négatifs réguliers. Vérifiez une boucle de 90 images à 60 fps.',
  },
  'git-merge': {
    name: 'Fusion Git',
    summary: 'Courbe de branche se traçant vers le tronc principal avant l’apparition du nœud vert.',
    prompt: 'Dans git-merge.svg, tracez la courbe de branche en 500 ms et faites apparaître le nœud de fusion vert à 480 ms. Jouez une fois en mode forwards et maintenez le graphe fusionné.',
  },
  'build-pass': {
    name: 'Build CI réussi',
    summary: 'Étapes de pipeline se remplissant de gauche à droite jusqu’au badge vert validé.',
    prompt: 'Modifiez build-pass.svg pour remplir le pipeline en 650 ms avant d’afficher le badge de réussite vert. Jouez une fois et maintenez le statut réussi sur la dernière image.',
  },
  'error-cross': {
    name: 'Alerte d’erreur',
    summary: 'Cercle rouge effectuant une secousse horizontale amortie pendant le tracé de la croix.',
    prompt: 'Modifiez error-cross.svg pour réduire de moitié l’amplitude de secousse horizontale et tracer les deux traits de la croix à 120 ms d’intervalle. Jouez une fois et maintenez l’icône d’erreur complète.',
  },
  'info-badge': {
    name: 'Badge d’information',
    summary: 'Badge circulaire bleu grossissant tandis que le trait vertical se dessine et le point apparaît.',
    prompt: 'Dans info-badge.svg, mettez à l’échelle le cercle bleu en 350 ms, tracez la barre en 250 ms et faites apparaître nettement le point supérieur. Jouez une fois et maintenez l’icône d’information.',
  },
  'sun-rays': {
    name: 'Temps ensoleillé',
    summary: 'Cœur solaire chaleureux entouré de huit rayons tournant fluidement sur 360 degrés.',
    prompt: 'Ralentissez sun-rays.svg sur une rotation linear de 2,4 secondes autour du centre solaire. Gardez le cœur stable et vérifiez une boucle fluide de 144 images à 60 fps.',
  },
  'moon-stars': {
    name: 'Mode nuit',
    summary: 'Croissant de lune se balançant doucement aux côtés de deux étoiles scintillantes décalées.',
    prompt: 'Modifiez moon-stars.svg pour balancer la lune de plus ou moins 5 degrés sur une boucle alternate de 1,2 seconde pendant que les deux étoiles scintillent en déphasage. Vérifiez 144 images à 60 fps.',
  },
  'rain-cloud': {
    name: 'Averse de pluie',
    summary: 'Nuage doux surplombant trois gouttes inclinées tombant et s’effaçant en boucle décalée.',
    prompt: 'Modifiez rain-cloud.svg pour faire tomber les trois gouttes sur une boucle de 1,2 seconde avec délais négatifs décalés. Gardez le nuage fixe et vérifiez 72 images à 60 fps.',
  },
  'flame-hot': {
    name: 'Flamme tendance',
    summary: 'Flammes extérieure et intérieure superposées pulsant naturellement autour de leur base.',
    prompt: 'Ajustez flame-hot.svg pour vaciller en douceur sur un cycle alternate ease-in-out de 600 ms ancré à la base. Vérifiez une boucle de 72 images à 60 fps.',
  },
  'bluetooth-pair': {
    name: 'Bluetooth appairé',
    summary: 'Badge Bluetooth central se stabilisant pendant que les arcs d’appairage s’illuminent.',
    prompt: 'Dans bluetooth-pair.svg, allumez les arcs d’appairage intérieur et extérieur à 180 ms d’intervalle après la stabilisation du badge. Jouez une fois en mode forwards et maintenez tous les arcs allumés.',
  },
  'gps-lock': {
    name: 'Signal GPS verrouillé',
    summary: 'Réticule extérieur pivotant de 90 degrés et se contractant net sur le point central.',
    prompt: 'Modifiez gps-lock.svg pour faire pivoter et contracter le réticule en 550 ms avec une courbe ease-out autour du centre. Jouez une fois et maintenez la cible verrouillée.',
  },
  'volume-wave': {
    name: 'Son actif',
    summary: 'Icône de haut-parleur émettant trois arcs d’ondes sonores en boucle décalée.',
    prompt: 'Mettez à jour volume-wave.svg pour faire pulser les trois arcs sonores vers l’extérieur sur une boucle de 1,2 seconde avec délais négatifs réguliers. Vérifiez une boucle de 72 images à 60 fps.',
  },
  'live-beacon': {
    name: 'Diffusion en direct',
    summary: 'Antenne d’émission diffusant des ondes radio alternées à gauche et à droite.',
    prompt: 'Ajustez live-beacon.svg pour faire pulser les deux ondes radio en rouge cramoisi sur une boucle alternate de 1 seconde. Gardez l’antenne centrale nette et vérifiez 120 images à 60 fps.',
  },
};
