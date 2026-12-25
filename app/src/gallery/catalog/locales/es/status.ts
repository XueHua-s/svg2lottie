import type { CategoryCopy } from '../../specs';

export const status_es: CategoryCopy<'status'> = {
  equalizer: {
    name: 'Onda de audio',
    summary: 'Once barras verticales que pulsan con retardos negativos escalonados.',
    prompt: 'Edita equalizer.svg para que las once barras pulsen el doble de lento. Duplica la duración y cada retardo negativo. Mantén fijos los centros verticales y verifica un bucle de 144 fotogramas a 60 fps.',
  },
  reconnect: {
    name: 'Conexión restablecida',
    summary: 'Tres arcos de señal escalonados seguidos de una insignia de confirmación.',
    prompt: 'En reconnect.svg, retrasa la insignia de confirmación de 700 ms a 900 ms. Mantén escalonados los tres arcos de señal y comprueba que la marca permanece en el último de los 73 fotogramas a 60 fps.',
  },
  pulse: {
    name: 'Pulso de estado',
    summary: 'Punto de estado centrado que alterna escala y opacidad para indicadores en vivo.',
    prompt: 'Ralentiza pulse.svg a 900 ms por dirección. Conserva el centro y el rango de opacidad. Compila a 60 fps y comprueba un bucle de 108 fotogramas.',
  },
  radar: {
    name: 'Barrido de radar',
    summary: 'Escáner de radar giratorio acompañado de señales pulsantes escalonadas.',
    prompt: 'Edita radar.svg para completar un barrido horario cada 2 segundos con puntos objetivo en esmeralda. Mantén centrado el barrido y verifica un bucle de 120 fotogramas a 60 fps.',
  },
  charging: {
    name: 'Batería cargando',
    summary: 'Marco de batería con barras que se llenan en secuencia y un rayo pulsante.',
    prompt: 'Actualiza charging.svg para que las barras de carga avancen en un bucle de 1.5 segundos mientras el rayo pulsa suavemente. Mantén fijo el contorno de la batería y verifica 90 fotogramas a 60 fps.',
  },
  alert: {
    name: 'Alerta de advertencia',
    summary: 'Triángulo de aviso con sacudida amortiguada y signo de exclamación trazado.',
    prompt: 'Reduce la amplitud de sacudida en alert.svg en un tercio y traza el signo de exclamación en 300 ms. Reproduce una vez y mantén vertical el icono de advertencia.',
  },
  'heart-beat': {
    name: 'Monitor de latido',
    summary: 'Corazón de salud que late con un nítido ritmo de doble pulso por ciclo.',
    prompt: 'Ajusta heart-beat.svg a un ciclo de doble latido de 1.2 segundos con relleno rojo rosado. Mantén centrada la escala y verifica un bucle de 72 fotogramas a 60 fps.',
  },
  'shield-check': {
    name: 'Seguridad verificada',
    summary: 'Contorno de escudo que se traza por su perímetro seguido de un visto centrado.',
    prompt: 'En shield-check.svg, traza el contorno del escudo en 550 ms y revela el visto en 300 ms empezando en 500 ms. Reproduce una vez y mantén ambos trazos.',
  },
  'cloud-done': {
    name: 'Nube sincronizada',
    summary: 'Contorno de nube que se asienta suavemente mientras brota una insignia verde con visto.',
    prompt: 'Edita cloud-done.svg para que la nube se asiente en 350 ms, la insignia brote a los 350 ms y el visto se trace en 300 ms. Reproduce una vez y mantén el estado sincronizado.',
  },
  'wifi-scan': {
    name: 'Escaneo Wi-Fi',
    summary: 'Tres arcos concéntricos de señal que se iluminan hacia arriba en una onda continua.',
    prompt: 'Haz que wifi-scan.svg ilumine secuencialmente los tres arcos de señal en un bucle de 1.2 segundos con retardos negativos escalonados. Verifica un bucle fluido de 72 fotogramas a 60 fps.',
  },
  'server-ping': {
    name: 'Latido de servidor',
    summary: 'Unidades de rack apiladas con ledes parpadeantes escalonados y barras de actividad.',
    prompt: 'Edita server-ping.svg para ejecutar los ledes de estado en un bucle de 1.2 segundos y tiñe de cian los indicadores activos. Mantén fijos ambos marcos de rack y verifica 72 fotogramas a 60 fps.',
  },
  'cpu-active': {
    name: 'CPU procesando',
    summary: 'Núcleo de microchip que pulsa de forma constante mientras los pines brillan por pares.',
    prompt: 'Actualiza cpu-active.svg para que el núcleo interior y los grupos alternos de pines pulsen en un ciclo alternate de 1 segundo. Verifica un bucle limpio de 120 fotogramas a 60 fps.',
  },
  'database-sync': {
    name: 'Sincronización de base de datos',
    summary: 'Tres niveles de cilindro apilados con puntos de estado pulsando de arriba abajo.',
    prompt: 'Ajusta database-sync.svg para encadenar los tres puntos de estado en un bucle de 1.5 segundos con retardos negativos uniformes. Verifica un bucle de 90 fotogramas a 60 fps.',
  },
  'git-merge': {
    name: 'Fusión Git',
    summary: 'Curva de rama que se traza hacia la rama principal mientras brota el nodo verde de fusión.',
    prompt: 'En git-merge.svg, traza la curva de la rama en 500 ms y haz brotar el nodo verde del commit de fusión a los 480 ms. Reproduce una vez con relleno forwards y mantén el grafo fusionado.',
  },
  'build-pass': {
    name: 'Compilación CI aprobada',
    summary: 'Etapas de pipeline llenándose de izquierda a derecha hasta una insignia verde de aprobado.',
    prompt: 'Edita build-pass.svg para que el pipeline se llene en 650 ms antes de mostrar la insignia verde de confirmación. Reproduce una vez y mantén el estado aprobado en el último fotograma.',
  },
  'error-cross': {
    name: 'Alerta de error',
    summary: 'Círculo rojo de alerta con sacudida horizontal amortiguada mientras se trazan dos aspas.',
    prompt: 'Modifica error-cross.svg para reducir a la mitad la sacudida horizontal y trazar las dos líneas del aspa con 120 ms de separación. Reproduce una vez y mantén completo el icono de error.',
  },
  'info-badge': {
    name: 'Aviso informativo',
    summary: 'Insignia circular azul que escala mientras se traza el asta y brota el punto superior.',
    prompt: 'En info-badge.svg, escala el círculo azul en 350 ms, traza el asta en 250 ms y haz brotar limpiamente el punto superior. Reproduce una vez y mantén el icono informativo.',
  },
  'sun-rays': {
    name: 'Tiempo soleado',
    summary: 'Núcleo solar cálido con ocho rayos periféricos que giran suavemente 360 grados.',
    prompt: 'Ralentiza sun-rays.svg a una rotación linear de 2.4 segundos alrededor del centro del sol. Mantén estable el núcleo y verifica un bucle fluido de 144 fotogramas a 60 fps.',
  },
  'moon-stars': {
    name: 'Modo nocturno',
    summary: 'Luna creciente que se balancea suavemente junto a dos estrellas en centelleo desfasado.',
    prompt: 'Edita moon-stars.svg para que la luna se balancee más o menos 5 grados en un bucle alternate de 1.2 segundos mientras ambas estrellas centellean desfasadas. Verifica 144 fotogramas a 60 fps.',
  },
  'rain-cloud': {
    name: 'Chubasco de lluvia',
    summary: 'Nube suave sobre tres gotas inclinadas que caen y se desvanecen en bucle escalonado.',
    prompt: 'Cambia rain-cloud.svg para que las tres gotas caigan en un bucle de 1.2 segundos con retardos negativos escalonados. Mantén estática la nube y verifica 72 fotogramas a 60 fps.',
  },
  'flame-hot': {
    name: 'Llama en tendencia',
    summary: 'Llamas exterior e interior en capas que pulsan con naturalidad desde su pivote inferior.',
    prompt: 'Ajusta flame-hot.svg para parpadear suavemente en un ciclo alternate ease-in-out de 600 ms anclado en la base. Verifica un bucle de 72 fotogramas a 60 fps.',
  },
  'bluetooth-pair': {
    name: 'Bluetooth emparejado',
    summary: 'Insignia central de Bluetooth que se asienta mientras se iluminan los arcos laterales.',
    prompt: 'En bluetooth-pair.svg, ilumina los arcos interior y exterior con 180 ms de diferencia tras asentarse la insignia. Reproduce una vez con relleno forwards y mantén encendidos todos los arcos.',
  },
  'gps-lock': {
    name: 'GPS fijado',
    summary: 'Retícula exterior que rota 90 grados y se contrae con precisión sobre el punto central.',
    prompt: 'Edita gps-lock.svg para rotar y contraer la retícula en 550 ms con curva ease-out alrededor del centro. Reproduce una vez y mantén fijado el objetivo.',
  },
  'volume-wave': {
    name: 'Sonido activo',
    summary: 'Icono de altavoz que emite tres arcos curvos de onda sonora en bucle escalonado.',
    prompt: 'Actualiza volume-wave.svg para que los tres arcos sonoros pulsen hacia fuera en un bucle de 1.2 segundos con retardos negativos uniformes. Verifica un bucle de 72 fotogramas a 60 fps.',
  },
  'live-beacon': {
    name: 'Emisión en directo',
    summary: 'Antena de transmisión que emite ondas de radio alternadas a izquierda y derecha.',
    prompt: 'Ajusta live-beacon.svg para pulsar sus ondas de radio duales en rojo carmesí en un bucle alternate de 1 segundo. Mantén nítida la antena central y verifica 120 fotogramas a 60 fps.',
  },
};
