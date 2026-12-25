import type { LandingCopy } from '../types';

export const ptLanding: LandingCopy = {
  comparisonHeading: 'Por que SVG + CSS keyframes em vez de editar Lottie JSON manualmente?',
  comparisonLead: 'Mantenha animações vetoriais em arquivos SVG legíveis que desenvolvedores e agentes de IA editam com facilidade, e compile Lottie v5 JSON determinístico localmente com Rust e WebAssembly.',
  columns: ['Critério', 'svg2lottie (SVG + CSS)', 'Lottie JSON bruto', 'After Effects + Bodymovin'],
  rows: [
    {
      topic: 'Edição por agentes de IA',
      svg2lottie: 'Confiável: agentes editam formas SVG e CSS @keyframes limpos e recompilam de forma determinística.',
      rawJson: 'Frágil: arrays numéricos aninhados e tangentes Bézier são fáceis de alucinar ou corromper.',
      afterEffects: 'Arquivos binários .aep não podem ser editados diretamente por agentes de texto.',
    },
    {
      topic: 'Diffs no Git e revisão',
      svg2lottie: 'Diffs mínimos e legíveis (por exemplo, trocar 650ms por 900ms no CSS).',
      rawJson: 'Grandes diffs de JSON numérico difíceis de revisar ou ajustar à mão.',
      afterEffects: 'Arquivos de projeto opacos acompanhados de exportações JSON inteiras.',
    },
    {
      topic: 'Build e privacidade',
      svg2lottie: 'Rust + WebAssembly local no Node.js 22+ ou Web Worker do navegador. Zero upload.',
      rawJson: 'Sem compilador, mas cada mudança de ritmo exige recalcular quadros e curvas manualmente.',
      afterEffects: 'Exige licença Creative Cloud desktop e exportação manual via plugin.',
    },
    {
      topic: 'Players compatíveis',
      svg2lottie: 'Lottie v5 JSON padrão para lottie-web, lottie-react-native, Expo, lottie-android e lottie-ios (sem WASM no bundle do app).',
      rawJson: 'Lottie JSON padrão quando escrito à mão respeitando cada player.',
      afterEffects: 'Amplo conjunto Lottie, incluindo recursos avançados além de animações CSS.',
    },
    {
      topic: 'Melhor uso',
      svg2lottie: 'Loaders, vistos, pulsos de status, ícones e microinterações dentro do subconjunto documentado.',
      rawJson: 'Ajustes pontuais quando os arquivos-fonte originais não existem.',
      afterEffects: 'Rigs complexos de personagens, morphing de caminhos, máscaras, gradientes e cenas de vídeo.',
    },
  ],
  workflowHeading: 'Feito para fluxos de animação com agentes de IA',
  workflowLead: 'Combine Claude, Codex, Cursor ou qualquer agente de código com fontes SVG + CSS editáveis em vez de pedir aos modelos que escrevam Lottie JSON bruto do zero.',
  steps: [
    {
      title: '1. Edite SVG e CSS @keyframes',
      body: 'Mantenha formas, cores, durações, atrasos e curvas cubic-bezier em um arquivo .svg comum com um bloco <style> embutido.',
    },
    {
      title: '2. Compile de forma determinística',
      body: 'Execute o svg2lottie localmente neste conversor web, via npx svg2lottie no terminal (0.3.0+) ou pela API ESM do Node.js 22+ e Vite.',
    },
    {
      title: '3. Entregue Lottie JSON estático',
      body: 'Envie o JSON gerado diretamente para lottie-web, lottie-react-native, lottie-android ou lottie-ios. No mobile roda apenas JSON estático, sem WebAssembly.',
    },
  ],
  skillLabel: 'Skill opcional para agentes',
  readSkill: 'Ler SKILL.md',
  supportMatrix: 'Matriz de suporte',
  faqHeading: 'Perguntas frequentes',
  faq: [
    {
      q: 'Como o svg2lottie converte CSS @keyframes em Lottie JSON?',
      a: 'O svg2lottie compila um subconjunto documentado de geometria SVG e CSS @keyframes embutidos usando Rust (compilado para WebAssembly). Ele resolve estilos e transformações em uma linha do tempo, projeta faixas de transform, opacity e stroke-dashoffset no FPS escolhido e gera Lottie v5 JSON compacto localmente.',
    },
    {
      q: 'Por que agentes de IA devem editar SVG + CSS em vez de Lottie JSON bruto?',
      a: 'O Lottie JSON bruto codifica caminhos, quadros-chave e alças Bézier em objetos numéricos densos onde LLMs costumam alucinar tempos ou ordem de campos inválidos. SVG + CSS mantém mudanças curtas e revisáveis enquanto o svg2lottie gera os quadros exatos.',
    },
    {
      q: 'Como usar o svg2lottie com React Native e Expo?',
      a: 'Instale svg2lottie como devDependency no Node.js 22+, compile seus SVGs para Lottie JSON antes do Metro empacotar o app e carregue o JSON estático com lottie-react-native. WebAssembly nunca roda dentro do app mobile. Ao migrar da 0.1.x, recompile com 0.2.0+ preservando a ordem dos campos para Android.',
    },
    {
      q: 'Existe uma interface de linha de comando (CLI)?',
      a: 'Sim. O svg2lottie (0.3.0 e superior) inclui uma CLI Node.js 22+ sem dependências junto com a API ESM para Node.js e Vite. Rode npx svg2lottie <input.svg|-> [-o output.json] [--fps 60] [--diagnostics] [--strict] para compilar arquivos ou stdin, com avisos no stderr.',
    },
    {
      q: 'Quais recursos de SVG e CSS são suportados ou ignorados?',
      a: 'São suportados caminhos, formas básicas (rect, circle, ellipse, line, polyline, polygon), preenchimentos e traços sólidos, transformações, opacidade e keyframes de stroke-dashoffset. Texto, referências <use>, gradientes, filtros, máscaras, SMIL e morphing não são convertidos. Use compileWithDiagnostics(svg, fps) para listar até 32 elementos ignorados com linha e coluna baseadas em 1.',
    },
    {
      q: 'Por que uma animação CSS infinite produz uma contagem finita de quadros?',
      a: 'Composições Lottie JSON exigem quadros inicial e final finitos (ip e op), então o svg2lottie projeta animações infinite em um ciclo limitado (até 120.000 quadros e 20.000 chaves por faixa). Ative loop no player Lottie para repetir continuamente.',
    },
    {
      q: 'O svg2lottie exporta arquivos .lottie (DotLottie)?',
      a: 'Não. O svg2lottie emite apenas strings compactas de Lottie v5 JSON. Este repositório não inclui empacotador DotLottie nem renderizador DOM; empacote o JSON separadamente se precisar de DotLottie.',
    },
    {
      q: 'Meus arquivos SVG são enviados para um servidor?',
      a: 'Não. O conversor online executa o compilador Rust + WebAssembly localmente dentro de um Web Worker sob política CSP restrita de mesma origem (entrada de 1 MiB, prévia de 8 MiB, timeout de 15 s). Seu SVG e o JSON gerado ficam no seu dispositivo.',
    },
  ],
};
