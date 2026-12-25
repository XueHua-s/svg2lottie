import type { LandingCopy } from '../types';

export const esLanding: LandingCopy = {
  comparisonHeading: '¿Por qué SVG + CSS keyframes en lugar de editar Lottie JSON a mano?',
  comparisonLead: 'Mantén tus animaciones vectoriales en archivos SVG legibles que desarrolladores y agentes IA pueden editar limpiamente, y compila Lottie v5 JSON determinista en local con Rust y WebAssembly.',
  columns: ['Criterio', 'svg2lottie (SVG + CSS)', 'Lottie JSON en crudo', 'After Effects + Bodymovin'],
  rows: [
    {
      topic: 'Edición con agentes IA',
      svg2lottie: 'Fiable: los agentes editan formas SVG y CSS @keyframes claros y recompilan de forma determinista.',
      rawJson: 'Frágil: matrices numéricas anidadas y tangentes Bézier fáciles de corromper o alucinar.',
      afterEffects: 'Los proyectos binarios .aep no pueden ser editados directamente por agentes de texto.',
    },
    {
      topic: 'Diffs y revisión en Git',
      svg2lottie: 'Diffs pequeños y legibles (por ejemplo, cambiar 650ms a 900ms en CSS).',
      rawJson: 'Grandes diffs de JSON numérico difíciles de revisar o ajustar manualmente.',
      afterEffects: 'Archivos de proyecto opacos más exportaciones JSON regeneradas por completo.',
    },
    {
      topic: 'Compilación y privacidad',
      svg2lottie: 'Rust + WebAssembly en local con Node.js 22+ o Web Worker del navegador. Sin subidas.',
      rawJson: 'Sin compilador, pero cada ajuste de tiempo exige recalcular fotogramas y curvas a mano.',
      afterEffects: 'Requiere licencia de Creative Cloud en escritorio y exportación manual con plugin.',
    },
    {
      topic: 'Reproductores destino',
      svg2lottie: 'Lottie v5 JSON estándar para lottie-web, lottie-react-native, Expo, lottie-android y lottie-ios (sin WASM en la app).',
      rawJson: 'Lottie JSON estándar cuando se redacta a mano cuidando la compatibilidad de cada reproductor.',
      afterEffects: 'Amplio conjunto de funciones Lottie, incluida animación avanzada fuera de CSS.',
    },
    {
      topic: 'Mejor ajuste',
      svg2lottie: 'Cargadores, checks, pulsos de estado, iconos y microinteracciones dentro del subconjunto documentado.',
      rawJson: 'Parches puntuales cuando no existen archivos fuente originales.',
      afterEffects: 'Rigs complejos de personajes, morphing de trazados, máscaras, degradados y vídeo.',
    },
  ],
  workflowHeading: 'Diseñado para flujos de animación con agentes de IA',
  workflowLead: 'Combina Claude, Codex, Cursor o cualquier agente con fuentes SVG + CSS editables en lugar de pedir a los modelos que escriban Lottie JSON desde cero.',
  steps: [
    {
      title: '1. Edita SVG y CSS @keyframes',
      body: 'Mantén formas, colores, duraciones, retrasos y curvas cubic-bezier en un archivo .svg común con un bloque <style> embebido.',
    },
    {
      title: '2. Compila de forma determinista',
      body: 'Ejecuta svg2lottie localmente en este conversor web, mediante npx svg2lottie en terminal (0.3.0+) o con la API ESM para Node.js 22+ y Vite.',
    },
    {
      title: '3. Distribuye Lottie JSON estático',
      body: 'Pasa el JSON generado directamente a lottie-web, lottie-react-native, lottie-android o lottie-ios. En móvil solo se empaqueta JSON plano sin WebAssembly.',
    },
  ],
  skillLabel: 'Skill opcional para agentes',
  readSkill: 'Leer SKILL.md',
  supportMatrix: 'Matriz de compatibilidad',
  faqHeading: 'Preguntas frecuentes',
  faq: [
    {
      q: '¿Cómo convierte svg2lottie CSS @keyframes en Lottie JSON?',
      a: 'svg2lottie compila un subconjunto documentado de geometría SVG y CSS @keyframes embebido usando Rust (compilado a WebAssembly). Resuelve estilos y transformaciones en una línea temporal, proyecta pistas de transform, opacity y stroke-dashoffset a tus FPS y emite Lottie v5 JSON compacto en local.',
    },
    {
      q: '¿Por qué los agentes de IA deberían editar SVG + CSS en vez de Lottie JSON en crudo?',
      a: 'El Lottie JSON en crudo codifica trazados, fotogramas clave y manejadores de curva en objetos numéricos densos donde los LLM suelen inventar tiempos o campos inválidos. SVG + CSS mantiene cambios pequeños y revisables mientras svg2lottie calcula los fotogramas exactos.',
    },
    {
      q: '¿Cómo uso svg2lottie con React Native y Expo?',
      a: 'Instala svg2lottie como devDependency en Node.js 22+, compila tus SVG a Lottie JSON antes de que Metro empaquete la app y carga el JSON estático con lottie-react-native. WebAssembly nunca se ejecuta en la app móvil. Al actualizar desde 0.1.x, recompila con 0.2.0 o superior conservando el orden de campos para Android.',
    },
    {
      q: '¿Existe una interfaz de línea de comandos (CLI)?',
      a: 'Sí. svg2lottie (0.3.0 y posteriores) incluye una CLI para Node.js 22+ sin dependencias junto a la API ESM para Node.js y Vite. Ejecuta npx svg2lottie <input.svg|-> [-o output.json] [--fps 60] [--diagnostics] [--strict] para compilar archivos o stdin con avisos en stderr.',
    },
    {
      q: '¿Qué funciones de SVG y CSS se admiten o se omiten?',
      a: 'Se admiten trazados, formas básicas (rect, circle, ellipse, line, polyline, polygon), rellenos y bordes sólidos, transformaciones, opacidad y keyframes de stroke-dashoffset. Texto, referencias <use>, degradados, filtros, máscaras, SMIL y morphing de trazados no se convierten. Usa compileWithDiagnostics(svg, fps) para listar hasta 32 elementos omitidos con línea y columna basadas en 1.',
    },
    {
      q: '¿Por qué una animación CSS infinite produce un número finito de fotogramas?',
      a: 'Las composiciones Lottie JSON requieren fotogramas de inicio y fin finitos (ip y op), por lo que svg2lottie proyecta animaciones infinite en un ciclo acotado (límite de 120.000 fotogramas y 20.000 claves por pista). Activa loop en tu reproductor Lottie para repetir la animación.',
    },
    {
      q: '¿svg2lottie exporta archivos .lottie (DotLottie)?',
      a: 'No. svg2lottie emite únicamente cadenas compactas de Lottie v5 JSON. No incluye empaquetador DotLottie ni renderizador DOM; empaqueta el JSON por separado si tu flujo lo necesita.',
    },
    {
      q: '¿Se suben mis archivos SVG a algún servidor?',
      a: 'No. El conversor online ejecuta el compilador Rust + WebAssembly localmente dentro de un Web Worker del navegador bajo una política CSP estricta del mismo origen (entrada de 1 MiB, vista previa de 8 MiB, tiempo límite de 15 s). Tus archivos permanecen en tu dispositivo.',
    },
  ],
};
