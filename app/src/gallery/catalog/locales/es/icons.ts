import type { CategoryCopy } from '../../specs';

export const icons_es: CategoryCopy<'icons'> = {
  rocket: {
    name: 'Lanzamiento de cohete',
    summary: 'Cohete flotante con cuatro pulsos de llama por ciclo.',
    prompt: 'Edita rocket.svg para una pantalla de bienvenida. Duplica la distancia vertical de flotación, mantén fijas las estrellas y conserva cuatro pulsos de llama por ciclo de 2.4 segundos.',
  },
  bell: {
    name: 'Campana de notificación',
    summary: 'Campana con balanceo amortiguado e insignia roja de alerta.',
    prompt: 'Reduce a la mitad los ángulos de balanceo en bell.svg manteniendo el pivote fijo en (64, 23). Que suene una vez, quede vertical y mantenga visible la insignia roja de notificación.',
  },
  checkmark: {
    name: 'Trazar marca de verificación',
    summary: 'Revelado secuencial de trazos: primero dibuja el círculo exterior y luego el visto.',
    prompt: 'Cambia checkmark.svg para dibujar el anillo en 500 ms y luego revelar el visto en 300 ms. Iguala el retardo a la duración del anillo y mantén ambos trazos al final.',
  },
  sync: {
    name: 'Flechas de sincronización',
    summary: 'Doble flecha circular de actualización que rota continuamente en bucle fluido.',
    prompt: 'Haz que sync.svg gire en 1.2 segundos con aceleración linear y cambia los arcos a azul cielo. Mantén centrada la rotación y verifica un bucle de 72 fotogramas a 60 fps.',
  },
  upload: {
    name: 'Subida a la nube',
    summary: 'Contorno de nube con una flecha que sube repetidamente y se desvanece con limpieza.',
    prompt: 'Edita upload.svg para que la flecha ascienda suavemente en un bucle ease-in-out de 1.2 segundos mientras la nube permanece anclada. Verifica un bucle de 72 fotogramas a 60 fps.',
  },
  download: {
    name: 'Descarga completada',
    summary: 'Flecha que desciende a la bandeja seguida de un trazado de progreso.',
    prompt: 'En download.svg, haz descender la flecha en 450 ms y luego traza la línea de progreso de la bandeja en 350 ms. Reproduce una vez con relleno forwards y mantén el estado completado.',
  },
  lock: {
    name: 'Candado de seguridad',
    summary: 'Arco del candado que baja a su sitio con un ligero rebote de asentamiento.',
    prompt: 'Edita lock.svg para que el arco se cierre en 400 ms seguido de un sutil asentamiento del cuerpo a 1.05x. Reproduce una vez y mantén el candado cerrado en el último fotograma.',
  },
  send: {
    name: 'Mensaje enviado',
    summary: 'Avión de papel que planea en diagonal con estela trazada y visto de confirmación.',
    prompt: 'Ajusta send.svg para que el avión de papel planee en 500 ms mientras se dibuja su estela y luego aparezca el visto verde. Reproduce una vez y mantén el fotograma final.',
  },
  'mail-open': {
    name: 'Correo abierto',
    summary: 'Sobre que se abre mientras la carta interior asciende con una insignia de acento.',
    prompt: 'En mail-open.svg, eleva la tarjeta de la carta 14 px durante 500 ms y haz aparecer la insignia de acento a los 450 ms. Reproduce una vez y mantén abierto el sobre.',
  },
  'search-zoom': {
    name: 'Escaneo de búsqueda',
    summary: 'Lupa que se desliza en un barrido suave mientras su anillo interior pulsa.',
    prompt: 'Actualiza search-zoom.svg para escanear en un bucle de 1.8 segundos con un pulso índigo suave en la lente. Mantén la lupa dentro del viewBox y verifica un bucle de 108 fotogramas a 60 fps.',
  },
  'calendar-check': {
    name: 'Evento programado',
    summary: 'Tarjeta de calendario que se asienta en vista seguida de un visto trazado con nitidez.',
    prompt: 'Cambia calendar-check.svg para que la barra superior use rojo coral y la marca de verificación se trace en 350 ms empezando en 400 ms. Reproduce una vez y mantén el visto completo.',
  },
  'folder-open': {
    name: 'Carpeta abierta',
    summary: 'Hoja de documento que emerge de la carpeta mientras la solapa frontal se asienta.',
    prompt: 'Edita folder-open.svg para elevar la hoja interior 10 px en 450 ms con curva ease-out. Reproduce una vez con relleno forwards y mantén visible la carpeta abierta.',
  },
  'clipboard-check': {
    name: 'Tarea verificada',
    summary: 'Portapapeles con líneas de lista y revelado secuencial de marca de verificación.',
    prompt: 'En clipboard-check.svg, escalona las dos barras de la lista con 120 ms de diferencia y luego traza el visto en 350 ms. Reproduce una vez y mantén completa la lista.',
  },
  'trash-bin': {
    name: 'Descartar en papelera',
    summary: 'Tapa de papelera que se inclina al abrirse y cierra suavemente con un ligero rebote.',
    prompt: 'Ajusta trash-bin.svg para inclinar la tapa 22 grados sobre su bisagra, cerrarla suavemente en 700 ms y dar un leve asentamiento al cuerpo. Reproduce una vez y mantén cerrada la tapa.',
  },
  'edit-pen': {
    name: 'Firma de edición',
    summary: 'Pluma inclinada que se desliza de izquierda a derecha mientras traza una línea limpia.',
    prompt: 'Haz que edit-pen.svg recorra la línea en 650 ms sincronizada con el revelado mediante stroke-dashoffset. Reproduce una vez y mantén la pluma y la línea trazada al final.',
  },
  'link-chain': {
    name: 'Enlace conectado',
    summary: 'Dos eslabones redondeados que se deslizan juntos para entrelazarse con un destello.',
    prompt: 'Edita link-chain.svg para que ambos eslabones se deslicen hacia dentro en 450 ms y disparen un breve pulso central de resaltado. Reproduce una vez y mantén el estado enlazado.',
  },
  'scissors-cut': {
    name: 'Corte de tijeras',
    summary: 'Hojas de tijera emparejadas que abren y cierran sobre una guía discontinua.',
    prompt: 'Configura scissors-cut.svg para cortar suavemente en un ciclo alternate ease-in-out de 1 segundo alrededor del tornillo central. Verifica un bucle limpio de 120 fotogramas a 60 fps.',
  },
  unlock: {
    name: 'Desbloqueo de seguridad',
    summary: 'Arco del candado que se eleva al abrirse con insignia verde de confirmación.',
    prompt: 'En unlock.svg, eleva el arco 12 px en 450 ms y haz aparecer el punto de estado esmeralda a los 400 ms. Reproduce una vez con relleno forwards y mantén el candado abierto.',
  },
  'eye-blink': {
    name: 'Parpadeo de visibilidad',
    summary: 'Icono de ojo que parpadea suavemente mediante escala vertical una vez por ciclo.',
    prompt: 'Edita eye-blink.svg para que el ojo permanezca abierto la mayor parte de un bucle de 2 segundos y parpadee con nitidez en el punto medio. Mantén fijo el centro vertical y verifica 120 fotogramas a 60 fps.',
  },
  'camera-shutter': {
    name: 'Captura de cámara',
    summary: 'Objetivo de cámara que se contrae en un disparo rápido con destello de flash superior.',
    prompt: 'Ajusta camera-shutter.svg para contraer el anillo del objetivo en 350 ms y activar el destello superior a los 200 ms. Reproduce una vez y mantén la cámara nítida en el fotograma final.',
  },
  'printer-sheet': {
    name: 'Imprimir documento',
    summary: 'Impresora que expulsa una hoja hacia abajo con líneas de texto que se atenúan.',
    prompt: 'Cambia printer-sheet.svg para expulsar una hoja cada 1.6 segundos con movimiento suave ease-in-out. Mantén fijo el cuerpo de la impresora y verifica un bucle de 96 fotogramas a 60 fps.',
  },
  'location-pin': {
    name: 'Marcador de mapa flotante',
    summary: 'Pin de ubicación que flota verticalmente mientras su sombra elíptica escala a la inversa.',
    prompt: 'Edita location-pin.svg para elevarse 8 px en un bucle de 1.2 segundos mientras la sombra del suelo se estrecha a escala 0.72. Verifica un bucle de 72 fotogramas a 60 fps.',
  },
  'code-brackets': {
    name: 'Corchetes de código',
    summary: 'Corchetes angulares que respiran simétricamente hacia fuera mientras la barra central se inclina.',
    prompt: 'Actualiza code-brackets.svg para que los corchetes se expandan 6 px hacia fuera en un ciclo alternate de 1 segundo y tiñe la barra de violeta. Verifica un bucle de 120 fotogramas a 60 fps.',
  },
  'terminal-cursor': {
    name: 'Cursor de terminal',
    summary: 'Ventana minimalista de consola con barra de cursor en pulso suave.',
    prompt: 'Configura terminal-cursor.svg para parpadear en un bucle ease-in-out de 1 segundo con un indicador de comando verde. Verifica un ciclo fluido de 60 fotogramas a 60 fps.',
  },
  'globe-meridian': {
    name: 'Red global',
    summary: 'Globo en malla de meridianos con satélite en órbita y nodos en pulso suave.',
    prompt: 'Haz que globe-meridian.svg orbite el satélite alrededor del centro del globo cada 2 segundos con rotación linear. Mantén nítidos los meridianos y verifica 120 fotogramas a 60 fps.',
  },
};
