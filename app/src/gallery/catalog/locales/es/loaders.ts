import type { CategoryCopy } from '../../specs';

export const loaders_es: CategoryCopy<'loaders'> = {
  spinner: {
    name: 'Indicador de carga',
    summary: 'Anillo en rotación continua con arco de trazo redondeado en movimiento.',
    prompt: 'Haz que spinner.svg use un ciclo de 1 segundo tanto para la rotación como para el recorrido del trazo. Mantén los extremos redondeados y comprueba que el bucle no salte en el fotograma 60.',
  },
  orbit: {
    name: 'Cargador orbital',
    summary: 'Anillos orbitales concéntricos con un punto satélite en rotación continua.',
    prompt: 'Actualiza orbit.svg para ejecutar un bucle linear de 1.5 segundos y cambia el punto satélite a verde azulado. Mantén ambos anillos centrados y verifica un bucle fluido de 90 fotogramas a 60 fps.',
  },
  hourglass: {
    name: 'Reloj de arena giratorio',
    summary: 'Reloj de arena que gira 180 grados mientras la arena se vacía y se llena.',
    prompt: 'Ralentiza hourglass.svg a un bucle de 2 segundos y tiñe la arena de ámbar cálido. Mantén centrada la rotación de 180 grados y verifica un ciclo limpio de 120 fotogramas a 60 fps.',
  },
  'dots-wave': {
    name: 'Onda de puntos',
    summary: 'Tres puntos horizontales que rebotan en una onda escalonada con retardos negativos.',
    prompt: 'Edita dots-wave.svg para que los tres puntos reboten un 20 por ciento más alto en un ciclo de 1.2 segundos. Mantén espaciados de forma uniforme los retardos negativos y verifica un bucle de 72 fotogramas a 60 fps.',
  },
  'ring-chase': {
    name: 'Persecución de anillos',
    summary: 'Dos arcos concéntricos que giran en armonía a velocidades 1x y 2x.',
    prompt: 'Cambia ring-chase.svg para que el arco exterior complete una vuelta cada 1.6 segundos y el interior complete dos vueltas. Verifica un bucle de 96 fotogramas a 60 fps sin cortes.',
  },
  pendulum: {
    name: 'Péndulo de esferas',
    summary: 'Péndulo de tres esferas que oscila suavemente de izquierda a derecha desde su pivote superior.',
    prompt: 'Reduce el ángulo de oscilación en pendulum.svg en un tercio manteniendo fijo el pivote superior. Usa un ciclo alternate ease-in-out de 1.2 segundos y verifica 144 fotogramas a 60 fps.',
  },
  ripple: {
    name: 'Onda concéntrica',
    summary: 'Dos anillos expansivos que irradian desde un punto central con desvanecimiento escalonado.',
    prompt: 'Ajusta ripple.svg para expandirse en un ciclo de 1.5 segundos con un desfase de -0.75 segundos en el segundo anillo. Mantén nítido el punto central y verifica un bucle de 90 fotogramas a 60 fps.',
  },
  'grid-pulse': {
    name: 'Pulso en cuadrícula',
    summary: 'Cuadrícula 3x3 de cuadrados redondeados que pulsan escala y opacidad en onda diagonal.',
    prompt: 'Cambia el color de grid-pulse.svg a violeta y ejecuta la onda diagonal en un bucle de 1.2 segundos. Conserva el centro de cada casilla y verifica un bucle de 72 fotogramas a 60 fps.',
  },
  'infinity-loop': {
    name: 'Pista ovalada continua',
    summary: 'Pista con bordes redondeados recorrida de forma fluida por un segmento de trazo.',
    prompt: 'Edita infinity-loop.svg para que el segmento luminoso complete una vuelta cada 1.5 segundos con aceleración linear. Mantén extremos redondeados y verifica un bucle de 90 fotogramas a 60 fps.',
  },
  'clock-sweep': {
    name: 'Barrido de reloj',
    summary: 'Esfera de reloj minimalista con minutero en barrido continuo y marca de hora.',
    prompt: 'Haz que clock-sweep.svg complete una vuelta entera del minutero en 1.5 segundos manteniendo fijo el centro de la esfera. Verifica un bucle de 90 fotogramas a 60 fps.',
  },
  'bars-scale': {
    name: 'Barras simétricas',
    summary: 'Cinco barras verticales redondeadas que escalan simétricamente desde el centro.',
    prompt: 'Cambia bars-scale.svg a un bucle de 1 segundo con barras color esmeralda. Mantén los retardos escalonados en espejo respecto a la barra central y verifica un bucle de 60 fotogramas a 60 fps.',
  },
  'cube-shift': {
    name: 'Desplazamiento de cubos',
    summary: 'Cuatro fichas redondeadas en 2x2 que escalan y se desplazan rítmicamente en secuencia.',
    prompt: 'Edita cube-shift.svg para acortar la distancia de recorrido de las fichas y ejecutar un bucle de 1.6 segundos. Mantén uniformes las cuatro esquinas redondeadas y verifica un ciclo de 96 fotogramas a 60 fps.',
  },
  'compass-spin': {
    name: 'Aguja de brújula',
    summary: 'Anillo de brújula con aguja de rombo que oscila suavemente alrededor del centro.',
    prompt: 'Ajusta compass-spin.svg para oscilar suavemente entre -35 y +35 grados alrededor del centro de la esfera en un ciclo alternate de 1 segundo. Verifica un bucle de 120 fotogramas a 60 fps.',
  },
  'dna-helix': {
    name: 'Hélice de ADN',
    summary: 'Cuatro pares de puntos opuestos que se cruzan verticalmente con escala y opacidad de profundidad.',
    prompt: 'Actualiza dna-helix.svg para usar hebras cian e índigo en un bucle de 1.6 segundos. Conserva los desfases escalonados y verifica un bucle de 96 fotogramas a 60 fps.',
  },
  metronome: {
    name: 'Pulso de metrónomo',
    summary: 'Cuerpo de metrónomo con brazo contrapesado que marca el compás de lado a lado.',
    prompt: 'Configura metronome.svg a 120 BPM con un barrido alternate ease-in-out de 500 ms alrededor del pivote inferior. Verifica un bucle completo izquierda-derecha-izquierda de 60 fotogramas a 60 fps.',
  },
  windmill: {
    name: 'Molinete de carga',
    summary: 'Molinete geométrico de cuatro aspas que gira suavemente sobre su eje central.',
    prompt: 'Edita windmill.svg para girar en sentido antihorario en un bucle linear de 1.2 segundos. Mantén fijo el punto central y verifica un bucle de 72 fotogramas a 60 fps.',
  },
  'typing-dots-circle': {
    name: 'Anillo circular de puntos',
    summary: 'Ocho puntos dispuestos en círculo que encadenan opacidad y escala alrededor del aro.',
    prompt: 'Cambia typing-dots-circle.svg a puntos azul pizarra en un bucle de 1.2 segundos con retardos negativos uniformes. Verifica un ciclo fluido de 72 fotogramas a 60 fps.',
  },
  'flip-card': {
    name: 'Tarjeta giratoria',
    summary: 'Tarjeta redondeada que voltea horizontalmente sobre su eje central con insignia pulsante.',
    prompt: 'Ajusta flip-card.svg para voltear con limpieza en 1.5 segundos usando scaleX alrededor del centro de la tarjeta. Mantén visible el trazo en el punto medio y verifica 90 fotogramas a 60 fps.',
  },
  'progress-fill': {
    name: 'Relleno de progreso',
    summary: 'Barra horizontal redondeada que se llena de izquierda a derecha y remata con un punto.',
    prompt: 'Edita progress-fill.svg para que la barra se llene en 900 ms y el punto final aparezca a los 850 ms. Reproduce una vez con relleno forwards y mantén la barra completa.',
  },
  'skeleton-shimmer': {
    name: 'Brillo de esqueleto',
    summary: 'Tarjeta de marcador con avatar circular y líneas de texto de opacidad escalonada.',
    prompt: 'Adapta skeleton-shimmer.svg a un fondo oscuro usando barras pizarra suaves en un bucle de 1.5 segundos. Conserva la onda de brillo escalonada y verifica 90 fotogramas a 60 fps.',
  },
  eclipse: {
    name: 'Eclipse solar',
    summary: 'Arco creciente que orbita suavemente alrededor de un núcleo solar pulsante.',
    prompt: 'Cambia eclipse.svg a un núcleo dorado con una luna creciente índigo orbitando en un bucle de 2 segundos. Mantén ambas formas centradas y verifica un bucle de 120 fotogramas a 60 fps.',
  },
  'gears-turn': {
    name: 'Engranajes sincronizados',
    summary: 'Dos ruedas dentadas engranadas que giran en sentidos opuestos de forma sincronizada.',
    prompt: 'Actualiza gears-turn.svg para que ambos engranajes completen una contrarrotación entera cada 2 segundos con aceleración linear. Mantén cada pivote centrado y verifica 120 fotogramas a 60 fps.',
  },
  'step-loader': {
    name: 'Progreso por pasos',
    summary: 'Tres nodos de pasos y sus conectores que se iluminan secuencialmente de izquierda a derecha.',
    prompt: 'En step-loader.svg, ilumina los tres pasos con 300 ms de separación y traza cada conector en 250 ms. Reproduce una vez y mantén activos los tres nodos al final.',
  },
  'gauge-sweep': {
    name: 'Barrido de medidor',
    summary: 'Arco semicircular de medidor cuya aguja sube y se estabiliza en el objetivo.',
    prompt: 'Edita gauge-sweep.svg para que la aguja barra de -75 grados a +60 grados en 800 ms con una curva ease-out suave. Reproduce una vez y mantén la lectura final.',
  },
  'bullseye-load': {
    name: 'Diana de carga',
    summary: 'Tres anillos concéntricos que se trazan en secuencia antes de brotar el punto central.',
    prompt: 'Ajusta bullseye-load.svg para revelar los anillos exterior, medio e interior con 150 ms de separación y luego hacer brotar el punto central. Reproduce una vez y mantén visibles todos los anillos.',
  },
};
