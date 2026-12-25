import type { CategoryCopy } from '../../specs';

export const interactions_fr: CategoryCopy<'interactions'> = {
  payment: {
    name: 'Paiement réussi',
    summary: 'La carte s’élève, le badge de confirmation apparaît et la coche se dessine.',
    prompt: 'Dans payment.svg, passez la carte en indigo et gardez le badge vert. Dessinez la coche sur 400 ms à partir de 500 ms. Jouez une seule fois et maintenez la coche complète.',
  },
  like: {
    name: 'Bouton J’aime',
    summary: 'Cœur rebondissant avec éclats radiaux qui conserve son état actif.',
    prompt: 'Adaptez like.svg pour un retour tactile plus discret. Réduisez l’échelle maximale à 1.06 et raccourcissez les deux pistes à 500 ms. Gardez le cœur visible après la disparition des éclats.',
  },
  typing: {
    name: 'Indicateur de saisie',
    summary: 'Trois points de discussion décalés qui montent et s’estompent en boucle.',
    prompt: 'Modifiez typing.svg pour une bulle de chat sombre. Utilisez trois points vert menthe et inversez l’ordre des délais pour que l’onde aille de droite à gauche. Conservez le cycle de 1,2 seconde.',
  },
  sparkles: {
    name: 'Éclats IA',
    summary: 'Trois étoiles à quatre branches scintillant avec des délais négatifs décalés.',
    prompt: 'Recolorez sparkles.svg en or chaud et violet et exécutez le scintillement sur 1,5 seconde. Gardez les délais négatifs décalés et vérifiez une boucle de 90 images à 60 fps.',
  },
  bookmark: {
    name: 'Favori enregistré',
    summary: 'Ruban passant en état actif avec rebond élastique et apparition d’une étoile.',
    prompt: 'Modifiez bookmark.svg pour utiliser un ruban ambre, rebondir à l’échelle 1.12x en 450 ms et faire apparaître nettement l’étoile supérieure. Jouez une fois et maintenez le favori enregistré.',
  },
  toggle: {
    name: 'Interrupteur bascule',
    summary: 'Curseur d’interrupteur glissant de gauche à droite suivi d’une coche tracée.',
    prompt: 'Dans toggle.svg, faites glisser le curseur en 350 ms avec une courbe cubic-bezier douce, puis tracez la coche sur 250 ms. Jouez une fois et maintenez l’interrupteur actif.',
  },
  trophy: {
    name: 'Trophée débloqué',
    summary: 'Coupe de succès apparaissant avec éclats festifs et tracé du socle.',
    prompt: 'Ajustez trophy.svg pour que la coupe apparaisse par mise à l’échelle en 500 ms, que les éclats culminent à 550 ms et que le trait du socle se dessine nettement. Jouez une fois et maintenez le trophée débloqué.',
  },
  'thumbs-up': {
    name: 'Pouce levé',
    summary: 'Badge d’approbation s’inclinant vers l’arrière avant de jaillir avec trois points d’accent.',
    prompt: 'Modifiez thumbs-up.svg pour incliner de -10 degrés puis jaillir à 1.1x en 550 ms pendant l’apparition des trois points. Jouez une fois en mode forwards et maintenez le badge stabilisé.',
  },
  'star-rating': {
    name: 'Étoile favorite',
    summary: 'Étoile dorée à cinq branches jaillissant avec cinq étincelles radiales.',
    prompt: 'Modifiez star-rating.svg pour que l’étoile passe de 0.5x à 1.12x puis 1.0x en 500 ms tandis que les étincelles disparaissent proprement. Jouez une fois et gardez l’étoile visible.',
  },
  'copy-success': {
    name: 'Copié dans le presse-papiers',
    summary: 'Feuille avant se décalant vers le haut droit tandis qu’une coche verte se trace.',
    prompt: 'Dans copy-success.svg, décalez la feuille avant de 4 px vers le haut droit en 350 ms et tracez la coche verte en 300 ms à partir de 300 ms. Jouez une fois et maintenez l’état final.',
  },
  'share-nodes': {
    name: 'Nœuds de partage',
    summary: 'Deux branches se traçant depuis un nœud central vers des nœuds cibles qui apparaissent.',
    prompt: 'Modifiez share-nodes.svg pour tracer les deux branches en 400 ms et faire apparaître les deux nœuds extérieurs à 350 ms. Jouez une fois en mode forwards et maintenez le graphe connecté.',
  },
  'filter-sliders': {
    name: 'Curseurs de filtre',
    summary: 'Trois rails de réglage horizontaux dont les curseurs glissent vers leur position cible.',
    prompt: 'Mettez à jour filter-sliders.svg pour que les trois curseurs terminent leur course en 600 ms avec un décalage de 80 ms. Jouez une fois et maintenez l’état filtré.',
  },
  'menu-close': {
    name: 'Menu vers fermeture',
    summary: 'Barres de menu hamburger se rassemblant et pivotant de 45 degrés en croix nette.',
    prompt: 'Ajustez menu-close.svg pour que les barres supérieure et inférieure se croisent en 400 ms pendant que la barre centrale disparaît en 200 ms. Jouez une fois et maintenez l’icône de fermeture.',
  },
  'plus-expand': {
    name: 'Action d’expansion',
    summary: 'Bouton plus flottant pivotant de 90 degrés avec un anneau extérieur en expansion.',
    prompt: 'Dans plus-expand.svg, faites pivoter le signe plus de 90 degrés en 450 ms et dilatez doucement l’anneau d’accent autour du centre. Jouez une fois et maintenez le bouton net.',
  },
  'cart-add': {
    name: 'Ajouté au panier',
    summary: 'Panier avançant tandis qu’un colis tombe dedans et que le badge compteur apparaît.',
    prompt: 'Modifiez cart-add.svg pour que le colis arrive à 400 ms et que le badge en haut à droite monte à 1.15x avant de se stabiliser à 1.0x. Jouez une fois et maintenez le panier rempli.',
  },
  'gift-unbox': {
    name: 'Ouverture de cadeau',
    summary: 'Couvercle de cadeau se levant et s’inclinant tandis que trois points festifs s’élèvent.',
    prompt: 'Modifiez gift-unbox.svg pour lever le couvercle de 10 px avec une inclinaison de 8 degrés en 550 ms pendant que les trois points montent nettement. Jouez une fois et maintenez le cadeau ouvert.',
  },
  'confetti-pop': {
    name: 'Pluie de confettis',
    summary: 'Médaillon festif central apparaissant pendant que huit confettis jaillissent autour.',
    prompt: 'Adaptez confetti-pop.svg pour stabiliser le badge central en 450 ms et écarter les huit confettis de 20 pour cent de plus. Jouez une fois et maintenez l’état festif.',
  },
  'clap-applause': {
    name: 'Réaction d’applaudissement',
    summary: 'Badge de réaction à double pulsation surmonté de trois rayons festifs en éventail.',
    prompt: 'Dans clap-applause.svg, faites pulser le badge deux fois en 650 ms et révélez nettement les trois rayons supérieurs. Jouez une fois en mode forwards et maintenez le badge actif.',
  },
  'crown-vip': {
    name: 'Couronne VIP',
    summary: 'Couronne dorée descendant sur son socle tandis que trois joyaux apparaissent en ordre.',
    prompt: 'Modifiez crown-vip.svg pour poser la couronne en 450 ms et faire apparaître les trois joyaux à 100 ms d’intervalle. Jouez une fois et maintenez la couronne dorée complète.',
  },
  'slider-adjust': {
    name: 'Curseur de plage',
    summary: 'Curseur actif et bulle de valeur glissant en aller-retour le long d’un rail.',
    prompt: 'Réglez slider-adjust.svg pour glisser sur la piste selon un cycle alternate ease-in-out de 1,2 seconde. Gardez le curseur et la bulle alignés et vérifiez 144 images à 60 fps.',
  },
  'checkbox-tick': {
    name: 'Case cochée',
    summary: 'Case arrondie apparaissant avec un léger rebond suivi d’une coche tracée.',
    prompt: 'Modifiez checkbox-tick.svg pour une case vert émeraude, un rebond en 300 ms et le tracé de la coche blanche en 280 ms. Jouez une fois et maintenez l’état coché.',
  },
  'radio-select': {
    name: 'Bouton radio sélectionné',
    summary: 'Anneau radio externe pulsant discrètement pendant que le point interne jaillit.',
    prompt: 'Modifiez radio-select.svg pour faire passer le point interne de 0.2x à 1.0x en 350 ms avec une légère pulsation de l’anneau. Jouez une fois et maintenez le bouton sélectionné.',
  },
  'dropdown-open': {
    name: 'Menu déroulant ouvert',
    summary: 'Chevron pivotant de 180 degrés pendant qu’un panneau de menu à trois lignes se déploie.',
    prompt: 'Dans dropdown-open.svg, faites pivoter le chevron en 300 ms et décalez les trois lignes du menu de 80 ms chacune. Jouez une fois en mode forwards et maintenez le menu ouvert.',
  },
  'swipe-gesture': {
    name: 'Geste de balayage',
    summary: 'Repère tactile glissant fluidement sur une piste avec une traînée qui s’efface.',
    prompt: 'Mettez à jour swipe-gesture.svg pour balayer de gauche à droite sur une boucle ease-in-out de 1,5 seconde. Gardez le point tactile centré verticalement et vérifiez 90 images à 60 fps.',
  },
  'mic-record': {
    name: 'Enregistrement vocal',
    summary: 'Icône de microphone entourée de deux anneaux pulsants signalant une capture en direct.',
    prompt: 'Modifiez mic-record.svg pour faire pulser les anneaux d’enregistrement en rouge corail sur une boucle alternate de 1 seconde. Gardez le micro centré et vérifiez 120 images à 60 fps.',
  },
};
