import type { CategoryCopy } from '../../specs';

export const status_pt: CategoryCopy<'status'> = {
  equalizer: {
    name: 'Forma de onda de áudio',
    summary: 'Onze barras verticais pulsando com atrasos negativos escalonados.',
    prompt: 'Edite equalizer.svg para que as onze barras pulsem duas vezes mais devagar. Dobre a duração e cada atraso negativo. Mantenha os centros verticais fixos e verifique um loop de 144 quadros a 60 fps.',
  },
  reconnect: {
    name: 'Conexão restabelecida',
    summary: 'Três arcos de sinal escalonados seguidos por um selo de confirmação com visto.',
    prompt: 'Em reconnect.svg, atrase o selo de confirmação de 700 ms para 900 ms. Mantenha os três arcos de sinal escalonados e verifique se o visto permanece no último dos 73 quadros a 60 fps.',
  },
  pulse: {
    name: 'Pulso de status',
    summary: 'Ponto de status centralizado alternando escala e opacidade para indicadores ao vivo.',
    prompt: 'Reduza a velocidade de pulse.svg para 900 ms por direção. Preserve o centro e a faixa de opacidade. Compile a 60 fps e verifique um loop de 108 quadros.',
  },
  radar: {
    name: 'Varredura de radar',
    summary: 'Feixe de radar em rotação acompanhado por pontos pulsantes escalonados.',
    prompt: 'Edite radar.svg para completar uma varredura no sentido horário a cada 2 segundos com alvos verde-esmeralda. Mantenha o feixe centralizado e verifique um loop de 120 quadros a 60 fps.',
  },
  charging: {
    name: 'Bateria carregando',
    summary: 'Estrutura de bateria com barras preenchendo em sequência e raio pulsante.',
    prompt: 'Atualize charging.svg para que as barras percorram um loop de 1,5 segundo enquanto o raio pulsa suavemente. Mantenha o contorno da bateria estático e verifique 90 quadros a 60 fps.',
  },
  alert: {
    name: 'Alerta de aviso',
    summary: 'Triângulo de aviso estabilizando após tremor amortecido com exclamação desenhada.',
    prompt: 'Reduza a amplitude do tremor em alert.svg em um terço e desenhe o traço da exclamação em 300 ms. Reproduza uma vez e mantenha o ícone de aviso ereto.',
  },
  'heart-beat': {
    name: 'Monitor de batimentos',
    summary: 'Ícone de coração batendo em ritmo nítido de pulso duplo por ciclo.',
    prompt: 'Ajuste heart-beat.svg para rodar em um ciclo de batida dupla de 1,2 segundo com preenchimento vermelho-rosa. Mantenha a escala centralizada e verifique um loop de 72 quadros a 60 fps.',
  },
  'shield-check': {
    name: 'Segurança verificada',
    summary: 'Contorno de escudo desenhado ao redor do perímetro seguido por um visto central.',
    prompt: 'Em shield-check.svg, desenhe o contorno do escudo em 550 ms e revele o visto em 300 ms começando aos 500 ms. Reproduza uma vez e mantenha ambos os traços.',
  },
  'cloud-done': {
    name: 'Nuvem sincronizada',
    summary: 'Contorno de nuvem acomodando-se enquanto um selo verde surge e desenha seu visto.',
    prompt: 'Edite cloud-done.svg para que a nuvem se acomode em 350 ms, o selo apareça aos 350 ms e o visto seja desenhado em 300 ms. Reproduza uma vez e mantenha o estado sincronizado.',
  },
  'wifi-scan': {
    name: 'Busca de Wi-Fi',
    summary: 'Três arcos concêntricos de sinal acendendo de baixo para cima em onda contínua.',
    prompt: 'Faça wifi-scan.svg acender os três arcos de sinal em sequência em um loop de 1,2 segundo com atrasos negativos escalonados. Verifique um loop contínuo de 72 quadros a 60 fps.',
  },
  'server-ping': {
    name: 'Atividade de servidor',
    summary: 'Unidades de servidor empilhadas com LEDs piscando de forma escalonada e barras ativas.',
    prompt: 'Edite server-ping.svg para rodar os LEDs de status em um loop de 1,2 segundo e tingir os indicadores ativos de ciano. Mantenha ambos os racks fixos e verifique 72 quadros a 60 fps.',
  },
  'cpu-active': {
    name: 'Processamento de CPU',
    summary: 'Núcleo do microchip pulsando de forma constante enquanto os pinos externos alternam em pares.',
    prompt: 'Atualize cpu-active.svg para que o núcleo interno e os grupos alternados de pinos pulsem em um ciclo alternate de 1 segundo. Verifique um loop limpo de 120 quadros a 60 fps.',
  },
  'database-sync': {
    name: 'Sincronia de banco',
    summary: 'Três camadas cilíndricas empilhadas com pontos de status pulsando de cima para baixo.',
    prompt: 'Ajuste database-sync.svg para acionar em cascata os três pontos de status em um loop de 1,5 segundo com atrasos negativos uniformes. Verifique um loop de 90 quadros a 60 fps.',
  },
  'git-merge': {
    name: 'Merge no Git',
    summary: 'Curva da branch secundária conectando-se ao tronco principal enquanto o nó de merge fica verde.',
    prompt: 'Em git-merge.svg, desenhe a curva da branch em 500 ms e destaque o nó verde de merge aos 480 ms. Reproduza uma vez com fill forwards e mantenha o grafo mesclado.',
  },
  'build-pass': {
    name: 'Build CI aprovado',
    summary: 'Etapas da pipeline preenchendo da esquerda para a direita até o selo verde de aprovação.',
    prompt: 'Edite build-pass.svg para que a pipeline preencha em 650 ms antes de destacar o selo verde com visto. Reproduza uma vez e mantenha o status aprovado no quadro final.',
  },
  'error-cross': {
    name: 'Alerta de erro',
    summary: 'Círculo vermelho realizando tremor horizontal amortecido enquanto dois traços formam o X.',
    prompt: 'Reduza pela metade o deslocamento horizontal do tremor em error-cross.svg e desenhe os dois traços do X com 120 ms de intervalo. Reproduza uma vez e mantenha o ícone completo.',
  },
  'info-badge': {
    name: 'Aviso informativo',
    summary: 'Selo circular azul entrando em escala enquanto a haste do i é desenhada e o ponto surge.',
    prompt: 'Em info-badge.svg, escale o círculo azul em 350 ms, desenhe a haste em 250 ms e destaque o ponto superior com nitidez. Reproduza uma vez e mantenha o ícone de informação.',
  },
  'sun-rays': {
    name: 'Tempo ensolarado',
    summary: 'Núcleo solar quente com oito raios ao redor girando suavemente 360 graus.',
    prompt: 'Reduza sun-rays.svg para uma rotação linear de 2,4 segundos ao redor do centro do sol. Mantenha o núcleo estável e verifique um loop contínuo de 144 quadros a 60 fps.',
  },
  'moon-stars': {
    name: 'Modo noturno',
    summary: 'Lua crescente balançando suavemente ao lado de duas estrelas cintilando fora de fase.',
    prompt: 'Edite moon-stars.svg para que a lua balance mais ou menos 5 graus em um loop alternate de 1,2 segundo enquanto as estrelas cintilam alternadamente. Verifique 144 quadros a 60 fps.',
  },
  'rain-cloud': {
    name: 'Chuva passageira',
    summary: 'Nuvem suave acima de três gotas inclinadas caindo e suavizando em loop escalonado.',
    prompt: 'Altere rain-cloud.svg para que as três gotas caiam em um loop de 1,2 segundo com atrasos negativos escalonados. Mantenha a nuvem estática e verifique 72 quadros a 60 fps.',
  },
  'flame-hot': {
    name: 'Chama em alta',
    summary: 'Chamas externa e interna em camadas pulsando naturalmente pelo pivô inferior.',
    prompt: 'Ajuste flame-hot.svg para tremular suavemente em um ciclo alternate com ease-in-out de 600 ms ancorado na base. Verifique um loop de 72 quadros a 60 fps.',
  },
  'bluetooth-pair': {
    name: 'Bluetooth pareado',
    summary: 'Selo central do Bluetooth estabilizando enquanto os arcos laterais de pareamento acendem.',
    prompt: 'Em bluetooth-pair.svg, acenda os arcos interno e externo de pareamento com 180 ms de diferença após o selo estabilizar. Reproduza uma vez com fill forwards e mantenha acesos.',
  },
  'gps-lock': {
    name: 'GPS travado',
    summary: 'Anel de mira externo girando 90 graus e contraindo com precisão sobre o ponto central.',
    prompt: 'Edite gps-lock.svg para girar e contrair a mira em 550 ms com easing ease-out ao redor do centro. Reproduza uma vez e mantenha o alvo travado.',
  },
  'volume-wave': {
    name: 'Som ativo',
    summary: 'Ícone de alto-falante emitindo três arcos curvos de onda sonora em loop escalonado.',
    prompt: 'Atualize volume-wave.svg para que os três arcos sonoros pulsem para fora em um loop de 1,2 segundo com atrasos negativos uniformes. Verifique um loop de 72 quadros a 60 fps.',
  },
  'live-beacon': {
    name: 'Transmissão ao vivo',
    summary: 'Antena de transmissão emitindo ondas de rádio alternadas para a esquerda e para a direita.',
    prompt: 'Ajuste live-beacon.svg para pulsar as duas ondas de rádio em vermelho-carmesim em um loop alternate de 1 segundo. Mantenha o mastro central nítido e verifique 120 quadros a 60 fps.',
  },
};
