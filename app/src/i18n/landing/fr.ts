import type { LandingCopy } from '../types';

export const frLanding: LandingCopy = {
  comparisonHeading: 'Pourquoi SVG + keyframes CSS au lieu d’éditer du Lottie JSON à la main ?',
  comparisonLead: 'Gardez vos animations vectorielles dans des fichiers SVG lisibles que développeurs et agents IA modifient proprement, puis compilez un JSON Lottie v5 déterministe en local avec Rust et WebAssembly.',
  columns: ['Critère', 'svg2lottie (SVG + CSS)', 'Lottie JSON brut', 'After Effects + Bodymovin'],
  rows: [
    {
      topic: 'Édition par agents IA',
      svg2lottie: 'Fiable : les agents éditent des formes SVG et @keyframes CSS propres puis recompilent de façon déterministe.',
      rawJson: 'Fragile : les tableaux numériques imbriqués et tangentes de Bézier sont faciles à corrompre.',
      afterEffects: 'Les fichiers binaires .aep ne peuvent pas être édités directement par des agents textuels.',
    },
    {
      topic: 'Diffs Git & revues',
      svg2lottie: 'Diffs minuscules et lisibles (ex. passer 650ms à 900ms en CSS).',
      rawJson: 'Gros diffs JSON numériques difficiles à relire ou ajuster manuellement.',
      afterEffects: 'Fichiers projet opaques accompagnés d’exports JSON régénérés en bloc.',
    },
    {
      topic: 'Build & confidentialité',
      svg2lottie: 'Rust + WebAssembly en local dans Node.js 22+ ou Web Worker navigateur. Aucun envoi serveur.',
      rawJson: 'Pas de compilateur, mais chaque changement de rythme exige un recalcul manuel des images et courbes.',
      afterEffects: 'Nécessite une licence Creative Cloud bureau et un export manuel via plugin.',
    },
    {
      topic: 'Lecteurs cibles',
      svg2lottie: 'JSON Lottie v5 standard pour lottie-web, lottie-react-native, Expo, lottie-android et lottie-ios (sans WASM dans l’app).',
      rawJson: 'Lottie JSON standard s’il est écrit à la main en respectant chaque lecteur.',
      afterEffects: 'Large couverture Lottie incluant des effets avancés hors animations CSS.',
    },
    {
      topic: 'Meilleur usage',
      svg2lottie: 'Chargeurs, coches, impulsions de statut, icônes et micro-interactions dans le sous-ensemble documenté.',
      rawJson: 'Correctifs ponctuels quand les fichiers sources d’origine manquent.',
      afterEffects: 'Rigs de personnages complexes, morphing de tracés, masques, dégradés et scènes vidéo.',
    },
  ],
  workflowHeading: 'Pensé pour les workflows d’animation avec agents IA',
  workflowLead: 'Associez Claude, Codex, Cursor ou tout autre agent de code à des sources SVG + CSS éditables plutôt que de leur faire écrire du Lottie JSON brut.',
  steps: [
    {
      title: '1. Éditez SVG & @keyframes CSS',
      body: 'Conservez formes, couleurs, durées, délais et courbes cubic-bezier dans un fichier .svg standard avec un bloc <style> intégré.',
    },
    {
      title: '2. Compilez de manière déterministe',
      body: 'Lancez svg2lottie en local via ce convertisseur navigateur, npx svg2lottie en CLI (0.3.0+), ou l’API ESM Node.js 22+ et Vite.',
    },
    {
      title: '3. Livrez du Lottie JSON statique',
      body: 'Transmettez le JSON généré directement à lottie-web, lottie-react-native, lottie-android ou lottie-ios. Sur mobile, aucun WebAssembly n’est embarqué.',
    },
  ],
  skillLabel: 'Skill d’agent optionnelle',
  readSkill: 'Lire SKILL.md',
  supportMatrix: 'Matrice de compatibilité',
  faqHeading: 'Questions fréquentes',
  faq: [
    {
      q: 'Comment svg2lottie convertit-il les @keyframes CSS en Lottie JSON ?',
      a: 'svg2lottie compile un sous-ensemble documenté de géométrie SVG et de @keyframes CSS intégrés en Rust (compilé en WebAssembly). Il résout styles et transformations dans une timeline, projette transform, opacity et stroke-dashoffset à la cadence choisie et émet un Lottie v5 JSON compact localement.',
    },
    {
      q: 'Pourquoi faire éditer SVG + CSS aux agents IA plutôt que du Lottie JSON brut ?',
      a: 'Le Lottie JSON brut encode tracés, images-clés et poignées d’interpolation dans des objets numériques denses où les LLM hallucinent souvent des durées ou un ordre de clés invalide. SVG + CSS garde les diff courts et vérifiables pendant que svg2lottie produit les images-clés exactes.',
    },
    {
      q: 'Comment utiliser svg2lottie avec React Native et Expo ?',
      a: 'Installez svg2lottie comme devDependency Node.js 22+, compilez vos SVG en Lottie JSON avant le bundle Metro et chargez le JSON statique avec lottie-react-native. WebAssembly ne tourne jamais dans l’app mobile. Depuis 0.1.x, recompilez avec 0.2.0+ en préservant l’ordre des champs pour Android.',
    },
    {
      q: 'Existe-t-il une interface en ligne de commande (CLI) ?',
      a: 'Oui. svg2lottie (0.3.0 et ultérieur) inclut une CLI Node.js 22+ sans dépendance avec l’API ESM Node.js et Vite. Exécutez npx svg2lottie <input.svg|-> [-o output.json] [--fps 60] [--diagnostics] [--strict] pour compiler des fichiers ou stdin, avec avertissements sur stderr.',
    },
    {
      q: 'Quelles fonctionnalités SVG et CSS sont prises en charge ou ignorées ?',
      a: 'Sont pris en charge : tracés, formes simples (rect, circle, ellipse, line, polyline, polygon), aplats et contours unis, transformations, opacité et keyframes stroke-dashoffset. Texte, références <use>, dégradés, filtres, masques, SMIL et morphing ne sont pas convertis. Utilisez compileWithDiagnostics(svg, fps) pour lister jusqu’à 32 éléments ignorés avec ligne et colonne (base 1).',
    },
    {
      q: 'Pourquoi une animation CSS infinite produit-elle un nombre fini d’images ?',
      a: 'Les compositions Lottie JSON exigent des bornes finies (ip et op). svg2lottie projette donc une animation infinite sur un cycle borné (max 120 000 images et 20 000 clés par piste). Activez loop dans votre lecteur Lottie pour boucler.',
    },
    {
      q: 'svg2lottie exporte-t-il des archives .lottie (DotLottie) ?',
      a: 'Non. svg2lottie produit uniquement des chaînes JSON Lottie v5 compactes. Ce dépôt ne contient ni packager DotLottie ni moteur DOM ; emballez le JSON séparément si nécessaire.',
    },
    {
      q: 'Mes fichiers SVG sont-ils envoyés à un serveur ?',
      a: 'Non. Le convertisseur en ligne exécute le compilateur Rust + WebAssembly en local dans un Web Worker sous CSP stricte de même origine (entrée 1 MiB, aperçu 8 MiB, délai 15 s). Vos sources et JSON restent sur votre appareil.',
    },
  ],
};
