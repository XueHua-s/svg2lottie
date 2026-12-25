import type { CategoryCopy } from '../../specs';

export const icons_pt: CategoryCopy<'icons'> = {
  rocket: {
    name: 'Lançamento de foguete',
    summary: 'Foguete flutuante com quatro pulsos de chama por ciclo.',
    prompt: 'Edite rocket.svg para uma tela de boas-vindas. Dobre a distância vertical de flutuação, mantenha as estrelas fixas e preserve quatro pulsos de chama por ciclo de 2,4 segundos.',
  },
  bell: {
    name: 'Sino de notificação',
    summary: 'Sino com balanço amortecido e selo vermelho de alerta.',
    prompt: 'Reduza pela metade os ângulos de balanço em bell.svg mantendo o pivô fixo em (64, 23). Toque uma vez, estabilize na vertical e mantenha visível o selo vermelho de notificação.',
  },
  checkmark: {
    name: 'Desenhar marca de visto',
    summary: 'Revelação sequencial de traços desenhando o círculo externo e depois o visto.',
    prompt: 'Altere checkmark.svg para desenhar o anel em 500 ms e depois revelar o visto em 300 ms. Iguale o atraso à duração do anel e mantenha ambos os traços no final.',
  },
  sync: {
    name: 'Setas de sincronização',
    summary: 'Duas setas circulares de atualização girando continuamente em loop perfeito.',
    prompt: 'Faça sync.svg girar em 1,2 segundo com easing linear e mude os arcos para azul-celeste. Mantenha a rotação centralizada e verifique um loop de 72 quadros a 60 fps.',
  },
  upload: {
    name: 'Envio para a nuvem',
    summary: 'Contorno de nuvem com seta subindo repetidamente e desaparecendo de forma limpa.',
    prompt: 'Edite upload.svg para que a seta suba suavemente em um loop ease-in-out de 1,2 segundo enquanto a nuvem permanece fixa. Verifique um loop de 72 quadros a 60 fps.',
  },
  download: {
    name: 'Download concluído',
    summary: 'Seta descendo para a bandeja seguida pela revelação do traço de progresso.',
    prompt: 'Em download.svg, faça a seta descer em 450 ms e depois desenhe a linha de progresso da bandeja em 350 ms. Reproduza uma vez com fill forwards e mantenha o estado concluído.',
  },
  lock: {
    name: 'Cadeado de segurança',
    summary: 'Alça do cadeado deslizando para baixo e travando com leve rebote tátil.',
    prompt: 'Edite lock.svg para que a alça feche em 400 ms seguida de um ajuste sutil de 1.05x no corpo. Reproduza uma vez e mantenha o cadeado fechado no quadro final.',
  },
  send: {
    name: 'Mensagem enviada',
    summary: 'Avião de papel deslizando na diagonal com rastro desenhado e visto de confirmação.',
    prompt: 'Ajuste send.svg para que o avião deslize em 500 ms enquanto o rastro é desenhado atrás dele, destacando depois o visto verde. Reproduza uma vez e mantenha o quadro final.',
  },
  'mail-open': {
    name: 'E-mail aberto',
    summary: 'Envelope abrindo enquanto a carta interna sobe com um selo de destaque.',
    prompt: 'Em mail-open.svg, eleve a carta em 14 px durante 500 ms e destaque o selo aos 450 ms. Reproduza uma vez e mantenha o envelope aberto.',
  },
  'search-zoom': {
    name: 'Varredura de busca',
    summary: 'Lupa deslizando em varredura suave enquanto seu anel interno pulsa.',
    prompt: 'Atualize search-zoom.svg para fazer a varredura em um loop de 1,8 segundo com pulso índigo suave na lente. Mantenha a lupa dentro do viewBox e verifique um loop de 108 quadros a 60 fps.',
  },
  'calendar-check': {
    name: 'Evento agendado',
    summary: 'Cartão de calendário acomodando-se em cena seguido por um visto nítido desenhado.',
    prompt: 'Altere calendar-check.svg para usar vermelho-coral na barra superior e desenhar o visto em 350 ms começando aos 400 ms. Reproduza uma vez e mantenha o visto concluído.',
  },
  'folder-open': {
    name: 'Pasta aberta',
    summary: 'Folha de documento emergindo da pasta enquanto a aba frontal se acomoda.',
    prompt: 'Edite folder-open.svg para elevar a folha interna em 10 px durante 450 ms com easing ease-out. Reproduza uma vez com fill forwards e mantenha a pasta aberta visível.',
  },
  'clipboard-check': {
    name: 'Tarefa concluída',
    summary: 'Prancheta com linhas de lista e revelação sequencial do traço de visto.',
    prompt: 'Em clipboard-check.svg, escalone as duas barras da lista em 120 ms e depois desenhe o visto em 350 ms. Reproduza uma vez e mantenha a lista concluída.',
  },
  'trash-bin': {
    name: 'Descartar na lixeira',
    summary: 'Tampa da lixeira abrindo em inclinação e fechando com leve acomodação do corpo.',
    prompt: 'Ajuste trash-bin.svg para inclinar a tampa em 22 graus pela dobradiça, fechar suavemente em 700 ms e dar um leve ajuste ao corpo. Reproduza uma vez e mantenha fechada.',
  },
  'edit-pen': {
    name: 'Editar assinatura',
    summary: 'Caneta inclinada deslizando da esquerda para a direita enquanto desenha um traço limpo.',
    prompt: 'Faça edit-pen.svg deslizar pela linha em 650 ms sincronizada com a revelação via stroke-dashoffset. Reproduza uma vez e mantenha caneta e linha desenhada no final.',
  },
  'link-chain': {
    name: 'Link conectado',
    summary: 'Dois elos arredondados deslizando um em direção ao outro para se conectar com um pulso.',
    prompt: 'Edite link-chain.svg para que ambos os elos deslizem para dentro em 450 ms e acionem um pulso rápido no centro. Reproduza uma vez e mantenha o estado conectado.',
  },
  'scissors-cut': {
    name: 'Corte de tesoura',
    summary: 'Lâminas pareadas abrindo e fechando ao longo de uma linha pontilhada guia.',
    prompt: 'Configure scissors-cut.svg para cortar suavemente em um ciclo alternate com ease-in-out de 1 segundo em torno do pino central. Verifique um loop limpo de 120 quadros a 60 fps.',
  },
  unlock: {
    name: 'Desbloqueio seguro',
    summary: 'Alça do cadeado levantando para abrir com selo verde de confirmação.',
    prompt: 'Em unlock.svg, levante a alça em 12 px durante 450 ms e destaque o ponto verde-esmeralda aos 400 ms. Reproduza uma vez com fill forwards e mantenha o cadeado aberto.',
  },
  'eye-blink': {
    name: 'Piscar de visibilidade',
    summary: 'Ícone de olho piscando suavemente por escala vertical uma vez por ciclo contínuo.',
    prompt: 'Edite eye-blink.svg para que o olho permaneça aberto na maior parte de um loop de 2 segundos e pisque nitidamente na metade. Mantenha o centro vertical fixo e verifique 120 quadros a 60 fps.',
  },
  'camera-shutter': {
    name: 'Captura de câmera',
    summary: 'Lente da câmera contraindo em disparo rápido com faísca de flash no topo.',
    prompt: 'Ajuste camera-shutter.svg para fechar o anel da lente em 350 ms e acender a faísca superior aos 200 ms. Reproduza uma vez e mantenha a câmera nítida no quadro final.',
  },
  'printer-sheet': {
    name: 'Imprimir documento',
    summary: 'Impressora alimentando uma folha para baixo com linhas de texto suavizando.',
    prompt: 'Altere printer-sheet.svg para avançar uma folha a cada 1,6 segundo com movimento ease-in-out suave. Mantenha o corpo da impressora estático e verifique um loop de 96 quadros a 60 fps.',
  },
  'location-pin': {
    name: 'Pino no mapa',
    summary: 'Pino de localização flutuando verticalmente enquanto sua sombra elíptica escala no sentido inverso.',
    prompt: 'Edite location-pin.svg para flutuar 8 px para cima em um loop de 1,2 segundo enquanto a sombra no chão reduz para escala 0.72. Verifique um loop de 72 quadros a 60 fps.',
  },
  'code-brackets': {
    name: 'Colchetes de código',
    summary: 'Sinais de menor e maior expandindo simetricamente enquanto a barra central se inclina.',
    prompt: 'Atualize code-brackets.svg para expandir os sinais em 6 px para fora em um ciclo alternate de 1 segundo e mude a barra para violeta. Verifique um loop de 120 quadros a 60 fps.',
  },
  'terminal-cursor': {
    name: 'Cursor de terminal',
    summary: 'Janela minimalista de linha de comando com barra de cursor pulsando suavemente.',
    prompt: 'Configure terminal-cursor.svg para piscar em um loop ease-in-out de 1 segundo com seta de prompt verde. Verifique um ciclo fluido de 60 quadros a 60 fps.',
  },
  'globe-meridian': {
    name: 'Rede global',
    summary: 'Globo em linhas de meridiano com ponto satélite em órbita e nós pulsando suavemente.',
    prompt: 'Faça globe-meridian.svg orbitar o satélite ao redor do centro do globo a cada 2 segundos com rotação linear. Mantenha todos os meridianos nítidos e verifique 120 quadros a 60 fps.',
  },
};
