import type { CategoryCopy } from '../../specs';

export const interactions_pt: CategoryCopy<'interactions'> = {
  payment: {
    name: 'Pagamento aprovado',
    summary: 'O cartão sobe, o selo de confirmação aparece e o visto é desenhado.',
    prompt: 'Em payment.svg, mude o cartão para índigo e mantenha o selo verde. Desenhe o visto em 400 ms começando em 500 ms. Reproduza uma vez e mantenha o visto completo.',
  },
  like: {
    name: 'Botão curtir',
    summary: 'Coração elástico com faíscas radiais que mantém o estado ativo.',
    prompt: 'Adapte like.svg para um toque mais sutil. Reduza a escala máxima para 1.06 e encurte ambas as trilhas para 500 ms. Mantenha o coração visível após as faíscas desaparecerem.',
  },
  typing: {
    name: 'Indicador de digitação',
    summary: 'Três pontos de chat escalonados subindo e suavizando em loop contínuo.',
    prompt: 'Edite typing.svg para um balão de chat escuro. Use três pontos verde-menta e inverta a ordem dos atrasos para a onda viajar da direita para a esquerda. Preserve o ciclo de 1,2 segundo.',
  },
  sparkles: {
    name: 'Brilhos de IA',
    summary: 'Três estrelas de quatro pontas cintilando com atrasos negativos escalonados.',
    prompt: 'Recolorize sparkles.svg em dourado quente e violeta e execute o ciclo de cintilação em 1,5 segundo. Mantenha os atrasos negativos escalonados e verifique um loop de 90 quadros a 60 fps.',
  },
  bookmark: {
    name: 'Favorito salvo',
    summary: 'Fita encaixando no estado ativo com rebote elástico e destaque de estrela.',
    prompt: 'Edite bookmark.svg para usar uma fita âmbar, saltar para escala 1.12x em 450 ms e destacar a estrela superior com clareza. Reproduza uma vez e mantenha o favorito salvo.',
  },
  toggle: {
    name: 'Botão alternador',
    summary: 'Botão em cápsula deslizando da esquerda para a direita seguido por um visto desenhado.',
    prompt: 'Em toggle.svg, deslize o botão em 350 ms com uma curva cubic-bezier suave e depois desenhe o visto em 250 ms. Reproduza uma vez e mantenha o alternador ativo.',
  },
  trophy: {
    name: 'Troféu desbloqueado',
    summary: 'Taça de conquista surgindo com brilhos comemorativos e traço desenhado na base.',
    prompt: 'Ajuste trophy.svg para que a taça apareça em escala por 500 ms, os brilhos atinjam o pico aos 550 ms e a linha da base seja desenhada com clareza. Reproduza uma vez e mantenha o troféu.',
  },
  'thumbs-up': {
    name: 'Curtida positiva',
    summary: 'Selo de aprovação inclinando para trás antes de saltar à frente com três pontos de destaque.',
    prompt: 'Edite thumbs-up.svg para inclinar -10 graus e depois saltar para escala 1.1x em 550 ms enquanto os três pontos aparecem. Reproduza uma vez com fill forwards e mantenha o selo.',
  },
  'star-rating': {
    name: 'Estrela favorita',
    summary: 'Estrela dourada de cinco pontas entrando com efeito mola e cinco faíscas radiais.',
    prompt: 'Altere star-rating.svg para que a estrela salte de 0.5x para 1.12x e 1.0x em 500 ms enquanto as faíscas desaparecem suavemente. Reproduza uma vez e mantenha a estrela visível.',
  },
  'copy-success': {
    name: 'Copiado para área de transferência',
    summary: 'Folha frontal deslocando levemente para cima e à direita enquanto um visto verde é desenhado.',
    prompt: 'Em copy-success.svg, desloque a página frontal 4 px para cima e à direita em 350 ms e desenhe o visto verde em 300 ms começando aos 300 ms. Reproduza uma vez e mantenha.',
  },
  'share-nodes': {
    name: 'Compartilhar nós',
    summary: 'Duas linhas conectoras desenhadas a partir de um nó central até os nós de destino.',
    prompt: 'Edite share-nodes.svg para desenhar ambos os ramos em 400 ms e destacar os dois nós externos aos 350 ms. Reproduza uma vez com fill forwards e mantenha o grafo conectado.',
  },
  'filter-sliders': {
    name: 'Controles de filtro',
    summary: 'Três trilhas horizontais cujos botões deslizam até posições ajustadas.',
    prompt: 'Atualize filter-sliders.svg para que os três botões terminem o movimento em 600 ms com atrasos escalonados de 80 ms. Reproduza uma vez e mantenha o estado ajustado.',
  },
  'menu-close': {
    name: 'Menu para fechar',
    summary: 'Barras do menu recolhendo e girando 45 graus até formar um X nítido de fechar.',
    prompt: 'Ajuste menu-close.svg para que as barras superior e inferior se cruzem em 400 ms enquanto a barra central desaparece em 200 ms. Reproduza uma vez e mantenha o ícone de fechar.',
  },
  'plus-expand': {
    name: 'Expandir ação',
    summary: 'Botão flutuante de mais girando 90 graus com anel externo de destaque em expansão.',
    prompt: 'Em plus-expand.svg, gire o sinal de mais 90 graus em 450 ms e expanda suavemente o anel de destaque pelo centro. Reproduza uma vez e mantenha o botão nítido.',
  },
  'cart-add': {
    name: 'Adicionado ao carrinho',
    summary: 'Carrinho avançando enquanto um pacote cai dentro dele e o selo contador aparece.',
    prompt: 'Edite cart-add.svg para que o pacote chegue aos 400 ms e o selo superior direito salte para 1.15x antes de estabilizar em 1.0x. Reproduza uma vez e mantenha o carrinho cheio.',
  },
  'gift-unbox': {
    name: 'Abrir presente',
    summary: 'Tampa do presente erguendo e inclinando enquanto três pontos festivos sobem.',
    prompt: 'Modifique gift-unbox.svg para elevar a tampa em 10 px com inclinação de 8 graus durante 550 ms enquanto os três pontos sobem suavemente. Reproduza uma vez e mantenha o presente aberto.',
  },
  'confetti-pop': {
    name: 'Explosão de confete',
    summary: 'Medalhão comemorativo central surgindo enquanto oito confetes se espalham para fora.',
    prompt: 'Adapte confetti-pop.svg para estabilizar o selo central em 450 ms e espalhar os oito confetes 20 por cento mais longe. Reproduza uma vez e mantenha o estado festivo.',
  },
  'clap-applause': {
    name: 'Reação de aplauso',
    summary: 'Selo de reação pulsando duas vezes com três raios comemorativos acima.',
    prompt: 'Em clap-applause.svg, faça o selo pulsar duas vezes em 650 ms e revele os três raios superiores com nitidez. Reproduza uma vez com fill forwards e mantenha o selo ativo.',
  },
  'crown-vip': {
    name: 'Coroa VIP',
    summary: 'Coroa dourada descendo sobre a base enquanto três joias nas pontas surgem em ordem.',
    prompt: 'Edite crown-vip.svg para que a coroa se acomode em 450 ms e as três joias surjam com 100 ms de intervalo. Reproduza uma vez e mantenha a coroa dourada completa.',
  },
  'slider-adjust': {
    name: 'Controle deslizante',
    summary: 'Botão ativo e bolha de valor deslizando de um lado a outro ao longo da trilha.',
    prompt: 'Configure slider-adjust.svg para deslizar pela trilha em um ciclo alternate com ease-in-out de 1,2 segundo. Mantenha botão e bolha alinhados e verifique 144 quadros a 60 fps.',
  },
  'checkbox-tick': {
    name: 'Caixa marcada',
    summary: 'Caixa de seleção arredondada com leve rebote seguida por um visto desenhado.',
    prompt: 'Altere checkbox-tick.svg para usar caixa verde-esmeralda com rebote de 300 ms e desenhar o visto branco em 280 ms. Reproduza uma vez e mantenha o estado marcado.',
  },
  'radio-select': {
    name: 'Opção selecionada',
    summary: 'Anel externo pulsando sutilmente enquanto o ponto interno entra com efeito mola.',
    prompt: 'Edite radio-select.svg para que o ponto interno escale de 0.2x para 1.0x em 350 ms com pulso suave no anel. Reproduza uma vez e mantenha a opção selecionada.',
  },
  'dropdown-open': {
    name: 'Menu suspenso aberto',
    summary: 'Seta de seleção girando 180 graus enquanto um painel de três linhas desliza aberto.',
    prompt: 'Em dropdown-open.svg, gire a seta em 300 ms e escalone as três linhas do menu em 80 ms cada. Reproduza uma vez com fill forwards e mantenha o menu aberto.',
  },
  'swipe-gesture': {
    name: 'Dica de deslize',
    summary: 'Indicador de toque deslizando por uma trilha com rastro de movimento suave.',
    prompt: 'Atualize swipe-gesture.svg para varrer da esquerda para a direita em um loop ease-in-out de 1,5 segundo. Mantenha o ponto centralizado na vertical e verifique 90 quadros a 60 fps.',
  },
  'mic-record': {
    name: 'Gravação de voz',
    summary: 'Ícone de microfone cercado por dois anéis concêntricos pulsantes indicando captura ao vivo.',
    prompt: 'Altere mic-record.svg para pulsar os anéis de gravação em vermelho-coral em um loop alternate de 1 segundo. Mantenha o microfone centralizado e verifique 120 quadros a 60 fps.',
  },
};
