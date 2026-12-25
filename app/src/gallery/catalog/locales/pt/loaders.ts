import type { CategoryCopy } from '../../specs';

export const loaders_pt: CategoryCopy<'loaders'> = {
  spinner: {
    name: 'Spinner de carregamento',
    summary: 'Anel em rotação contínua com arco de traço arredondado em movimento.',
    prompt: 'Faça spinner.svg usar um ciclo de 1 segundo tanto para a rotação quanto para o deslocamento do traço. Mantenha as pontas arredondadas e verifique se o loop não salta no quadro 60.',
  },
  orbit: {
    name: 'Carregador orbital',
    summary: 'Anéis orbitais concêntricos com um ponto satélite deslizando em rotação contínua.',
    prompt: 'Atualize orbit.svg para rodar em um loop linear de 1,5 segundo e mude o ponto satélite para verde-petróleo. Mantenha ambos os anéis centralizados e verifique um loop contínuo de 90 quadros a 60 fps.',
  },
  hourglass: {
    name: 'Ampulheta giratória',
    summary: 'Estrutura de ampulheta girando 180 graus enquanto a areia escoa e enche novamente.',
    prompt: 'Reduza hourglass.svg para um loop de 2 segundos e ajuste a areia para âmbar quente. Mantenha a rotação de 180 graus centralizada e verifique um ciclo limpo de 120 quadros a 60 fps.',
  },
  'dots-wave': {
    name: 'Onda de pontos',
    summary: 'Três pontos horizontais saltando em onda escalonada com atrasos negativos.',
    prompt: 'Edite dots-wave.svg para que os três pontos saltem 20 por cento mais alto em um ciclo de 1,2 segundo. Mantenha os atrasos negativos uniformes e verifique um loop de 72 quadros a 60 fps.',
  },
  'ring-chase': {
    name: 'Anéis em perseguição',
    summary: 'Dois arcos concêntricos girando em velocidades harmônicas de 1x e 2x.',
    prompt: 'Altere ring-chase.svg para que o arco externo complete uma volta a cada 1,6 segundo e o interno complete duas voltas. Verifique um loop de 96 quadros a 60 fps sem salto.',
  },
  pendulum: {
    name: 'Pêndulo de esferas',
    summary: 'Pêndulo de três esferas balançando suavemente para a esquerda e para a direita pelo pivô superior.',
    prompt: 'Reduza o ângulo de balanço em pendulum.svg em um terço mantendo o pivô superior fixo. Use um ciclo alternate com ease-in-out de 1,2 segundo e verifique 144 quadros a 60 fps.',
  },
  ripple: {
    name: 'Onda concêntrica',
    summary: 'Dois anéis expandindo-se a partir de um ponto central com desvanecimento escalonado.',
    prompt: 'Ajuste ripple.svg para expandir em um ciclo de 1,5 segundo com deslocamento de -0,75 segundo no segundo anel. Mantenha o ponto central nítido e verifique um loop de 90 quadros a 60 fps.',
  },
  'grid-pulse': {
    name: 'Pulso em grade',
    summary: 'Grade 3x3 de quadrados arredondados pulsando escala e opacidade em onda diagonal.',
    prompt: 'Reajuste a cor de grid-pulse.svg para violeta e execute a onda diagonal em um loop de 1,2 segundo. Preserve o centro de cada bloco e verifique um loop de 72 quadros a 60 fps.',
  },
  'infinity-loop': {
    name: 'Loop em pista oval',
    summary: 'Trilha arredondada estilo cápsula com um segmento de traço contínuo percorrendo o contorno.',
    prompt: 'Edite infinity-loop.svg para que o segmento luminoso complete uma volta a cada 1,5 segundo com easing linear. Mantenha as pontas arredondadas e verifique um loop de 90 quadros a 60 fps.',
  },
  'clock-sweep': {
    name: 'Varredura de relógio',
    summary: 'Mostrador minimalista com ponteiro de minutos em rotação contínua e marcador de hora.',
    prompt: 'Faça clock-sweep.svg completar uma volta inteira do ponteiro de minutos em 1,5 segundo mantendo o centro fixo. Verifique um loop de 90 quadros a 60 fps.',
  },
  'bars-scale': {
    name: 'Barras simétricas',
    summary: 'Cinco barras verticais arredondadas escalando simetricamente do centro para fora.',
    prompt: 'Altere bars-scale.svg para um loop de 1 segundo com barras verde-esmeralda. Mantenha os atrasos escalonados espelhados na barra central e verifique um loop de 60 quadros a 60 fps.',
  },
  'cube-shift': {
    name: 'Blocos em ritmo',
    summary: 'Quatro blocos 2x2 arredondados escalando e se deslocando ritmicamente em sequência.',
    prompt: 'Edite cube-shift.svg para encurtar o deslocamento dos blocos em um loop de 1,6 segundo. Mantenha todos os quatro cantos arredondados uniformes e verifique um ciclo de 96 quadros a 60 fps.',
  },
  'compass-spin': {
    name: 'Agulha de bússola',
    summary: 'Anel de bússola com agulha em losango oscilando suavemente em torno do centro.',
    prompt: 'Ajuste compass-spin.svg para oscilar suavemente entre -35 e +35 graus ao redor do centro em um ciclo alternate de 1 segundo. Verifique um loop de 120 quadros a 60 fps.',
  },
  'dna-helix': {
    name: 'Hélice de DNA',
    summary: 'Quatro pares opostos de pontos cruzando verticalmente com escala e opacidade de profundidade.',
    prompt: 'Atualize dna-helix.svg para usar fitas ciano e índigo em um loop de 1,6 segundo. Preserve os deslocamentos de fase escalonados e verifique um loop de 96 quadros a 60 fps.',
  },
  metronome: {
    name: 'Batida de metrônomo',
    summary: 'Corpo de metrônomo com haste contrabalançada marcando o ritmo de um lado ao outro.',
    prompt: 'Configure metronome.svg para bater a 120 BPM usando um movimento alternate com ease-in-out de 500 ms ao redor do pivô inferior. Verifique um loop completo de 60 quadros a 60 fps.',
  },
  windmill: {
    name: 'Catavento de carga',
    summary: 'Catavento geométrico de quatro pás girando suavemente ao redor do eixo central.',
    prompt: 'Edite windmill.svg para girar no sentido anti-horário em um loop linear de 1,2 segundo. Mantenha o ponto central fixo e verifique um loop de 72 quadros a 60 fps.',
  },
  'typing-dots-circle': {
    name: 'Anel de pontos',
    summary: 'Oito pontos dispostos em círculo alternando opacidade e escala ao redor do anel.',
    prompt: 'Altere typing-dots-circle.svg para usar pontos azul-ardósia em um loop de 1,2 segundo com atrasos negativos uniformes. Verifique um ciclo contínuo de 72 quadros a 60 fps.',
  },
  'flip-card': {
    name: 'Cartão giratório',
    summary: 'Cartão arredondado virando horizontalmente em torno do eixo central com selo pulsante.',
    prompt: 'Ajuste flip-card.svg para virar de forma limpa em 1,5 segundo usando scaleX pelo centro do cartão. Mantenha o contorno visível no meio do giro e verifique 90 quadros a 60 fps.',
  },
  'progress-fill': {
    name: 'Barra de progresso',
    summary: 'Trilha horizontal arredondada preenchendo da esquerda para a direita com ponto final em destaque.',
    prompt: 'Edite progress-fill.svg para que a barra preencha em 900 ms e o ponto de conclusão apareça aos 850 ms. Reproduza uma vez com fill forwards e mantenha a barra concluída.',
  },
  'skeleton-shimmer': {
    name: 'Esqueleto cintilante',
    summary: 'Espaço reservado de cartão com avatar circular e linhas de texto pulsando em opacidade escalonada.',
    prompt: 'Adapte skeleton-shimmer.svg para fundo escuro usando barras ardósia suaves em um loop de 1,5 segundo. Mantenha a onda cintilante escalonada e verifique 90 quadros a 60 fps.',
  },
  eclipse: {
    name: 'Eclipse solar',
    summary: 'Arco crescente orbitando suavemente em torno de um núcleo solar em pulso leve.',
    prompt: 'Altere eclipse.svg para um núcleo dourado com crescente índigo orbitando em um loop de 2 segundos. Mantenha ambas as formas centralizadas e verifique um loop de 120 quadros a 60 fps.',
  },
  'gears-turn': {
    name: 'Engrenagens acopladas',
    summary: 'Duas engrenagens entrelaçadas girando em sentidos opostos com sincronia.',
    prompt: 'Atualize gears-turn.svg para que ambas as engrenagens completem uma volta em sentido oposto a cada 2 segundos com easing linear. Mantenha cada pivô centralizado e verifique 120 quadros a 60 fps.',
  },
  'step-loader': {
    name: 'Progresso em etapas',
    summary: 'Três nós de etapas e conexões acendendo sequencialmente da esquerda para a direita.',
    prompt: 'Em step-loader.svg, acenda cada uma das três etapas com 300 ms de intervalo e desenhe cada conector em 250 ms. Reproduza uma vez e mantenha os três nós ativos no final.',
  },
  'gauge-sweep': {
    name: 'Varredura de medidor',
    summary: 'Arco medidor semicircular com ponteiro subindo e estabilizando na meta.',
    prompt: 'Edite gauge-sweep.svg para que o ponteiro vá de -75 graus a +60 graus em 800 ms com curva ease-out suave. Reproduza uma vez e mantenha a leitura final.',
  },
  'bullseye-load': {
    name: 'Alvo concêntrico',
    summary: 'Três anéis concêntricos desenhados em sequência antes de o ponto central surgir.',
    prompt: 'Ajuste bullseye-load.svg para revelar os anéis externo, intermediário e interno com 150 ms de diferença e depois destacar o ponto central. Reproduza uma vez e mantenha todos visíveis.',
  },
};
