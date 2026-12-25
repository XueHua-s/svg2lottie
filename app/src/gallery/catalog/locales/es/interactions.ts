import type { CategoryCopy } from '../../specs';

export const interactions_es: CategoryCopy<'interactions'> = {
  payment: {
    name: 'Pago completado',
    summary: 'La tarjeta se eleva, aparece la insignia de confirmación y se traza la marca de verificación.',
    prompt: 'En payment.svg, cambia la tarjeta a índigo y mantén la insignia verde. Traza la marca de verificación durante 400 ms empezando en 500 ms. Reproduce una sola vez y mantén la marca completa.',
  },
  like: {
    name: 'Botón de me gusta',
    summary: 'Corazón con rebote y destello radial que mantiene el estado activo.',
    prompt: 'Adapta like.svg para una respuesta táctil más sutil. Reduce la escala máxima a 1.06 y acorta ambas pistas a 500 ms. Mantén visible el corazón cuando se desvanezcan los destellos.',
  },
  typing: {
    name: 'Indicador de escritura',
    summary: 'Tres puntos de chat escalonados que suben y se atenúan en bucle continuo.',
    prompt: 'Edita typing.svg para una burbuja de chat oscura. Usa tres puntos color menta e invierte el orden de sus retardos para que la onda viaje de derecha a izquierda. Mantén el ciclo de 1.2 segundos.',
  },
  sparkles: {
    name: 'Destellos de IA',
    summary: 'Tres estrellas de cuatro puntas que centellean con retardos negativos escalonados.',
    prompt: 'Recolorea sparkles.svg en dorado cálido y violeta y ejecuta el centelleo en 1.5 segundos. Mantén escalonados los retardos negativos y verifica un bucle de 90 fotogramas a 60 fps.',
  },
  bookmark: {
    name: 'Marcador guardado',
    summary: 'Cinta que encaja en estado activo con rebote elástico y aparición de estrella.',
    prompt: 'Edita bookmark.svg para usar una cinta ámbar, rebotar hasta escala 1.12x en 450 ms y mostrar limpiamente la estrella superior. Reproduce una vez y mantén guardado el marcador.',
  },
  toggle: {
    name: 'Interruptor deslizante',
    summary: 'Botón de interruptor en cápsula que se desliza de izquierda a derecha seguido de un visto.',
    prompt: 'En toggle.svg, desliza el botón en 350 ms con una curva cubic-bezier suave y luego traza la marca de verificación en 250 ms. Reproduce una vez y mantén activo el interruptor.',
  },
  trophy: {
    name: 'Trofeo desbloqueado',
    summary: 'Copa de logro que aparece con destellos festivos y trazado de pedestal.',
    prompt: 'Ajusta trophy.svg para que la copa escale en 500 ms, los destellos alcancen su pico a los 550 ms y la línea del pedestal se trace con limpieza. Reproduce una vez y mantén el trofeo desbloqueado.',
  },
  'thumbs-up': {
    name: 'Pulgar arriba',
    summary: 'Insignia de aprobación que se inclina atrás antes de brotar con tres puntos de acento.',
    prompt: 'Edita thumbs-up.svg para inclinar -10 grados y luego brotar a escala 1.1x en 550 ms mientras aparecen los tres puntos. Reproduce una vez con relleno forwards y mantén la insignia asentada.',
  },
  'star-rating': {
    name: 'Estrella favorita',
    summary: 'Estrella dorada de cinco puntas que entra con rebote junto a cinco chispas radiales.',
    prompt: 'Cambia star-rating.svg para que la estrella rebote de 0.5x a 1.12x y a 1.0x en 500 ms mientras las chispas se desvanecen limpiamente. Reproduce una vez y mantén visible la estrella.',
  },
  'copy-success': {
    name: 'Copiado al portapapeles',
    summary: 'Hoja frontal que se desplaza ligeramente arriba a la derecha mientras se traza un visto verde.',
    prompt: 'En copy-success.svg, desplaza la hoja frontal 4 px arriba a la derecha en 350 ms y traza el visto verde en 300 ms empezando en 300 ms. Reproduce una vez y mantén el resultado.',
  },
  'share-nodes': {
    name: 'Nodos de compartir',
    summary: 'Dos conectores que se trazan desde un nodo central hacia nodos destino emergentes.',
    prompt: 'Edita share-nodes.svg para trazar ambas ramas en 400 ms y hacer brotar los dos nodos exteriores a los 350 ms. Reproduce una vez con relleno forwards y mantén el grafo conectado.',
  },
  'filter-sliders': {
    name: 'Deslizadores de filtro',
    summary: 'Tres rieles horizontales de control cuyos mandos se deslizan a posiciones ajustadas.',
    prompt: 'Actualiza filter-sliders.svg para que los tres mandos terminen su recorrido en 600 ms con retardos escalonados de 80 ms. Reproduce una vez y mantén el estado ajustado.',
  },
  'menu-close': {
    name: 'Menú a cerrar',
    summary: 'Barras de menú hamburguesa que colapsan y giran 45 grados formando un aspa nítida.',
    prompt: 'Ajusta menu-close.svg para que las barras superior e inferior se crucen en 400 ms mientras la barra central se desvanece en 200 ms. Reproduce una vez y mantén el icono de cierre.',
  },
  'plus-expand': {
    name: 'Acción expandir',
    summary: 'Botón flotante con signo más que gira 90 grados con un anillo exterior en expansión.',
    prompt: 'En plus-expand.svg, rota el signo más 90 grados en 450 ms y expande suavemente el anillo de acento alrededor del centro. Reproduce una vez y mantén el botón nítido.',
  },
  'cart-add': {
    name: 'Añadido al carrito',
    summary: 'Carrito de compra que avanza mientras cae un paquete y brota la insignia de conteo.',
    prompt: 'Edita cart-add.svg para que el paquete caiga a los 400 ms y la insignia superior derecha brote a 1.15x antes de asentarse en 1.0x. Reproduce una vez y mantén el carrito lleno.',
  },
  'gift-unbox': {
    name: 'Abrir regalo',
    summary: 'Tapa de regalo que se levanta e inclina mientras flotan hacia arriba tres puntos festivos.',
    prompt: 'Modifica gift-unbox.svg para elevar la tapa 10 px con una inclinación de 8 grados en 550 ms mientras suben limpiamente los tres puntos. Reproduce una vez y mantén abierto el regalo.',
  },
  'confetti-pop': {
    name: 'Explosión de confeti',
    summary: 'Medallón festivo central que escala mientras ocho piezas de confeti estallan hacia fuera.',
    prompt: 'Adapta confetti-pop.svg para asentar la insignia central en 450 ms y abrir las ocho piezas de confeti un 20 por ciento más. Reproduce una vez y mantén el estado festivo.',
  },
  'clap-applause': {
    name: 'Reacción de aplauso',
    summary: 'Insignia de reacción con doble pulso y tres rayos festivos en abanico superior.',
    prompt: 'En clap-applause.svg, haz que la insignia pulse dos veces en 650 ms y revele limpiamente los tres rayos superiores. Reproduce una vez con relleno forwards y mantén activa la insignia.',
  },
  'crown-vip': {
    name: 'Corona VIP',
    summary: 'Corona dorada que cae sobre su base mientras brotan en orden tres joyas en las puntas.',
    prompt: 'Edita crown-vip.svg para que la corona se asiente en 450 ms y las tres joyas aparezcan con 100 ms de separación. Reproduce una vez y mantén la corona dorada completa.',
  },
  'slider-adjust': {
    name: 'Control deslizante',
    summary: 'Mando activo y burbuja de valor que se deslizan de ida y vuelta sobre un riel.',
    prompt: 'Configura slider-adjust.svg para deslizarse por el riel en un ciclo alternate ease-in-out de 1.2 segundos. Mantén alineados el mando y la burbuja y verifica 144 fotogramas a 60 fps.',
  },
  'checkbox-tick': {
    name: 'Casilla marcada',
    summary: 'Casilla redondeada que brota con leve rebote seguida de un visto trazado.',
    prompt: 'Cambia checkbox-tick.svg a una casilla esmeralda, hazla rebotar en 300 ms y traza el visto blanco en 280 ms. Reproduce una vez y mantén el estado marcado.',
  },
  'radio-select': {
    name: 'Opción seleccionada',
    summary: 'Anillo exterior de radio que pulsa suavemente mientras el punto interior entra con rebote.',
    prompt: 'Edita radio-select.svg para que el punto interior escale de 0.2x a 1.0x en 350 ms con un pulso suave del anillo. Reproduce una vez y mantén seleccionado el botón de opción.',
  },
  'dropdown-open': {
    name: 'Desplegable abierto',
    summary: 'Flecha selectora que gira 180 grados mientras se despliega un panel de tres filas.',
    prompt: 'En dropdown-open.svg, rota la flecha en 300 ms y escalona las tres filas del menú con 80 ms cada una. Reproduce una vez con relleno forwards y mantén abierto el menú.',
  },
  'swipe-gesture': {
    name: 'Gesto de deslizar',
    summary: 'Indicador táctil que recorre una pista suavemente dejando una estela que se desvanece.',
    prompt: 'Actualiza swipe-gesture.svg para barrer de izquierda a derecha en un bucle ease-in-out de 1.5 segundos. Mantén centrado verticalmente el punto táctil y verifica 90 fotogramas a 60 fps.',
  },
  'mic-record': {
    name: 'Grabación de voz',
    summary: 'Icono de micrófono rodeado por dos anillos concéntricos pulsantes de captura en vivo.',
    prompt: 'Cambia mic-record.svg para pulsar sus anillos de grabación en rojo coral en un bucle alternate de 1 segundo. Mantén centrado el micrófono y verifica 120 fotogramas a 60 fps.',
  },
};
