/**
 * Datos del caso Andina Alimentos (caso oficial de Mycelium, todo ficticio).
 * Todo lo que no es parte del caso oficial va marcado con `simulado: true`.
 * Fecha del demo: lunes 23 de noviembre.
 */

export const DEMO_FECHA = {
  iso: '2026-11-23',
  larga: 'Lunes 23 de noviembre',
} as const

/* ───────────────────────── Empresa y personas ───────────────────────── */

export const empresa = {
  nombre: 'Andina Alimentos',
  espacio: 'Andina',
  descripcion:
    'Distribuidora de café de origen y harinas que vende a hoteles, restaurantes, panaderías y mercados.',
  personas: 28,
  dolor:
    'Las respuestas viven en la cabeza de Laura. Si ella no está, todo se frena.',
  simulado: false,
} as const

export type Persona = {
  id: string
  nombre: string
  rol: string
  inicial: string
  edad?: number
  nota?: string
}

export const laura: Persona = {
  id: 'laura',
  nombre: 'Laura',
  rol: 'Fundadora',
  inicial: 'L',
  edad: 42,
  nota: 'Vende, cobra, contrata y apaga incendios. Todo pasa por su WhatsApp.',
}

export const equipo: Persona[] = [
  { id: 'martin', nombre: 'Martín', rol: 'Finanzas', inicial: 'M' },
  { id: 'sofia', nombre: 'Sofía', rol: 'Ventas', inicial: 'S' },
  { id: 'diego', nombre: 'Diego', rol: 'Operaciones', inicial: 'D' },
]

/** El usuario del prototipo: Diego, en su primer día con Mycelium. */
export const usuario = equipo[2]

/* ───────────────────────── Honguitos ───────────────────────── */

export type HonguitoId =
  | 'truffle'
  | 'reishi'
  | 'spore'
  | 'muscaria'
  | 'bolete'
  | 'celia'
  | 'mane'
  | 'amanita'
  | 'myko'

export type Honguito = {
  id: HonguitoId
  nombre: string
  puesto: string
  imagen: string
  nuevo?: boolean
}

const img = (slug: string) => `/brand/characters/mycelium-${slug}.jpg`

export const honguitos: Record<HonguitoId, Honguito> = {
  truffle: { id: 'truffle', nombre: 'Truffle', puesto: 'Ventas', imagen: img('truffle') },
  reishi: { id: 'reishi', nombre: 'Reishi', puesto: 'Finanzas', imagen: img('reishi') },
  spore: { id: 'spore', nombre: 'Spore', puesto: 'Marketing', imagen: img('spore') },
  muscaria: { id: 'muscaria', nombre: 'Muscaria', puesto: 'Legal', imagen: img('muscaria') },
  bolete: { id: 'bolete', nombre: 'Bolete', puesto: 'Operaciones', imagen: img('bolete'), nuevo: true },
  celia: { id: 'celia', nombre: 'Celia', puesto: 'Jefa de gabinete', imagen: img('celia') },
  mane: { id: 'mane', nombre: 'Mane', puesto: 'Datos', imagen: img('mane') },
  amanita: { id: 'amanita', nombre: 'Amanita', puesto: 'Seguridad y gobierno', imagen: img('amanita') },
  myko: { id: 'myko', nombre: 'Myko', puesto: 'La voz de Mycelium', imagen: img('myko') },
}

/** Orden de la sección "Tu equipo" en la barra lateral. */
export const tuEquipo: HonguitoId[] = ['truffle', 'reishi', 'spore', 'muscaria', 'bolete']

/* ───────────────────────── Clientes (oficial) ───────────────────────── */

export type Cliente = {
  id: string
  nombre: string
  estado: string
  valorAnual?: number
  saldoAbierto?: number
  contacto?: { nombre: string; cargo: string }
  notas: string[]
  simulado: boolean
}

export const clientes: Cliente[] = [
  {
    id: 'casa-verde',
    nombre: 'Hotel Casa Verde',
    estado: 'Negociación',
    valorAnual: 24_000_000,
    contacto: { nombre: 'Paula Ríos', cargo: 'Compras' },
    notas: [
      'Pidió precio por volumen para 120 kg al mes.',
      'Compara con su proveedor actual hasta el 4 de diciembre.',
    ],
    simulado: false,
  },
  {
    id: 'brasa',
    nombre: 'Restaurante Brasa',
    estado: 'Cliente nuevo',
    notas: ['Propuesta aceptada.'],
    simulado: false,
  },
  {
    id: 'cafe-altura',
    nombre: 'Café Altura',
    estado: 'Cliente desde 2024',
    saldoAbierto: 18_400_000,
    contacto: { nombre: 'Martín Rey', cargo: 'Gerente' },
    notas: ['La FAC-1019 por $7.900.000 venció el 10 de noviembre.'],
    simulado: false,
  },
]

export const facturas = [
  {
    id: 'FAC-1019',
    cliente: 'cafe-altura',
    valor: 7_900_000,
    vencio: '10 de noviembre',
    estado: 'Vencida' as const,
    simulado: false,
  },
]

/* ───────────────────────── Borrador de Truffle (oficial) ───────────────────────── */

export const borradorTruffle = {
  autor: 'truffle' as HonguitoId,
  para: 'Paula Ríos · Hotel Casa Verde',
  texto:
    'Para 120 kg al mes de café de origen te podemos dejar el kilo en $46.000, con entrega semanal los martes.',
  fuentes: [
    'Llamada con Paula, 23 de noviembre (minuto 14)',
    'Lista de precios 2026, Drive › Ventas',
  ],
  simulado: false,
}

/* ───────────────────────── Pendientes y decisiones (oficial) ───────────────────────── */

export const pendientes = [
  {
    id: 'oc-cafe-verde',
    titulo: 'Firmar la orden de compra de café verde',
    vencio: 'viernes 20 de noviembre',
    estado: 'Vencido' as const,
    simulado: false,
  },
]

export const decisiones = [
  { id: 'pago-45', titulo: 'Pagar a proveedores a 45 días', origen: 'Comité', fecha: '2 de noviembre', simulado: false },
  { id: 'conductor-norte', titulo: 'Contratar un conductor para las rutas del norte', origen: 'Comité', fecha: '16 de noviembre', simulado: false },
  { id: 'precio-cafe', titulo: 'Subir 6 % el precio del café desde enero', origen: 'Comité', fecha: '16 de noviembre', simulado: false },
]

/* ───────────────────────── Documentos ───────────────────────── */

export const documentos = [
  {
    id: 'huila',
    titulo: 'Suministro café verde · Cooperativa Huila',
    ruta: 'Drive › Legal',
    detalle: 'vence el 30 de marzo',
    cuida: 'muscaria' as HonguitoId,
    simulado: false,
  },
  {
    id: 'arriendo',
    titulo: 'Contrato de arriendo bodega calle 13',
    ruta: 'Drive › Legal',
    detalle: 'se renueva solo el 15 de diciembre',
    cuida: 'muscaria' as HonguitoId,
    simulado: false,
  },
]

/** Cláusula del contrato Huila (simulada para el demo). */
export const clausulaHuila = {
  documento: 'huila',
  clausula: '6.4',
  texto: 'Pago máximo a 15 días para mantener la tarifa.',
  simulado: true,
}

/* ───────────────────────── KPIs y agenda (oficial) ───────────────────────── */

export const kpis = [
  {
    id: 'pedidos-a-tiempo',
    nombre: 'Pedidos a tiempo',
    valor: '96 %',
    meta: '95 %',
    estado: 'En camino' as const,
    fuente: 'mane' as HonguitoId,
    simulado: false,
  },
]

export const comiteHoy = {
  titulo: 'Comité semanal',
  hora: '4:00 p. m.',
  asistentes: ['Martín', 'Sofía', 'Diego'],
  simulado: false,
}

/* ───────────────────────── Fuentes conectadas por Laura (oficial) ───────────────────────── */

export type Fuente = {
  id: string
  nombre: string
  detalle: string
  conectada: boolean
  simulado: boolean
}

export const fuentes: Fuente[] = [
  { id: 'gmail', nombre: 'Gmail', detalle: '12.480 correos', conectada: true, simulado: false },
  { id: 'drive', nombre: 'Google Drive', detalle: 'Ventas, Finanzas, Legal y Personas · 1.204 archivos', conectada: true, simulado: false },
  { id: 'whatsapp', nombre: 'WhatsApp', detalle: 'Grupos de clientes y de bodega', conectada: true, simulado: false },
  { id: 'slack', nombre: 'Slack', detalle: '#ventas, #bodega y #general', conectada: true, simulado: false },
  { id: 'calendar', nombre: 'Google Calendar', detalle: '186 reuniones', conectada: true, simulado: false },
]

export const totalReuniones = 186

/* ───────────────────────── Operaciones (simulado) ───────────────────────── */

export const inventarioBodega = {
  producto: 'Café tostado',
  cantidadKg: 85,
  simulado: true,
}

export const fletesRutaNorte = {
  cantidad: 4,
  periodo: '3 semanas',
  total: 2_800_000,
  fuente: 'Grupo de WhatsApp de bodega',
  simulado: true,
}

export type ArchivoBodega = {
  id: string
  nombre: string
  tipo: 'audio' | 'imagen'
  duracion?: string
  simulado: boolean
}

export const archivosBodega: ArchivoBodega[] = [
  { id: 'audio-ruta-norte', nombre: 'Audio WhatsApp bodega - despacho ruta norte.ogg', tipo: 'audio', duracion: '2:40', simulado: true },
  { id: 'remision-4521', nombre: 'Foto remisión 4521.jpg', tipo: 'imagen', simulado: true },
  { id: 'inventario-frio', nombre: 'Foto inventario cuarto frío.jpg', tipo: 'imagen', simulado: true },
]

export const procedimientoRutasNorte = {
  id: 'rutas-norte',
  titulo: 'Cómo se asignan las rutas del norte',
  documentado: false,
  responsable: 'Laura',
  nota: 'No está documentado. Solo lo sabe Laura.',
  simulado: true,
}

export type PreguntaSinRespuesta = {
  id: string
  texto: string
  /** Veces que el equipo ya la hizo sin respuesta. */
  veces: number
  /** Quién probablemente sabe la respuesta. */
  quienSabe: { nombre: string; inicial: string; porque: string }
  /** Mensaje que Bolete le manda para que lo explique por voz. */
  mensaje: string
  simulado: boolean
}

export const preguntasSinRespuesta: PreguntaSinRespuesta[] = [
  {
    id: 'autoriza-flete',
    texto: '¿Quién autoriza un flete externo?',
    veces: 2,
    quienSabe: { nombre: 'Laura', inicial: 'L', porque: 'Lleva las rutas del norte de memoria' },
    mensaje:
      'Hola, Laura. Soy Bolete. Diego va a llevar las rutas del norte y hoy eso solo lo sabes tú. ¿Me lo explicas por voz en 5 minutos? Yo lo escribo y tú solo lo apruebas.',
    simulado: true,
  },
  {
    id: 'hora-casa-verde',
    texto: '¿A qué hora recibe mercancía Hotel Casa Verde?',
    veces: 3,
    quienSabe: { nombre: 'Sofía', inicial: 'S', porque: 'Habla con Paula Ríos, de compras del hotel' },
    mensaje:
      'Hola, Sofía. Soy Bolete. En bodega han preguntado 3 veces a qué hora recibe mercancía Hotel Casa Verde. ¿Me lo cuentas por voz en 2 minutos? Yo lo dejo escrito en el cerebro.',
    simulado: true,
  },
]

/* ───────────────────────── Utilidades ───────────────────────── */

export const formatoCOP = (valor: number) =>
  '$' + valor.toLocaleString('es-CO', { maximumFractionDigits: 0 })

/* ───────────────────────── Espera tu sí (semilla del demo) ───────────────────────── */

export type TarjetaEsperaTuSi = {
  id: string
  honguito: HonguitoId
  titulo: string
  detalle: string
  /** Ruta a la que lleva "Ver". Si no tiene, "Ver" abre el detalle en un modal. */
  destino?: string
  /** Texto extra para el modal de detalle. */
  contexto?: string
  simulado: boolean
}

/** Tarjetas que esperan el sí de Diego. Su estado (pendiente, aprobada, descartada) vive en el store. */
export const tarjetasEsperaTuSi: TarjetaEsperaTuSi[] = [
  {
    id: 'truffle-casa-verde',
    honguito: 'truffle',
    titulo: 'Truffle quiere confirmar 120 kg al mes a Hotel Casa Verde',
    detalle: 'Bolete lo está revisando',
    destino: '/bolete/caso-a',
    simulado: false,
  },
  {
    id: 'oc-cafe-verde',
    honguito: 'bolete',
    titulo: 'Orden de compra de café verde',
    detalle: 'Cooperativa Huila',
    destino: '/bolete/caso-b',
    simulado: false,
  },
  {
    id: 'arriendo-bodega',
    honguito: 'muscaria',
    titulo: 'El arriendo de la bodega vence el 15 de diciembre',
    detalle: 'Muscaria propone renovar',
    contexto:
      'Contrato de arriendo bodega calle 13 (Drive › Legal). Se renueva solo el 15 de diciembre. Si no se avisa antes, queda renovado en las mismas condiciones por un año más.',
    simulado: true,
  },
]

/* ───────────────────────── Día 1 · Fuentes (simulado) ───────────────────────── */

/** Lo que Amanita no deja ver a Bolete. */
export const bloqueadoPorAmanita = ['Drive › Finanzas › Nómina', 'Espacio personal de Laura']

export const compromisosConfianza = [
  'Tus archivos siguen en Drive, Gmail y WhatsApp',
  'Nunca se usan para entrenar modelos',
  'Puedes pausar la sincronización con un clic',
  'Amanita registra todo lo que hace cada honguito',
]

/** Espera narrada mientras Bolete lee lo que está en bodega. Una línea por segundo. */
export const lecturaBodega = {
  lineas: [
    'Leyendo el grupo de WhatsApp de bodega...',
    'Audio de bodega (2:40) → transcrito → despacho a ruta norte con camión externo',
    'Foto de la remisión 4521 → 40 kg de harina recibidos, vinculada a compras',
    'Foto del cuarto frío → 85 kg de café tostado en inventario',
    'Cruzando con Drive y las decisiones del comité...',
  ],
  cierre:
    'Listo. Ya conozco 4 procesos de Operaciones, 12 proveedores y tus clientes activos. Solo necesito confirmar unas cosas contigo.',
  simulado: true,
}

/* ───────────────────────── Día 1 · Entrevista con Myko ───────────────────────── */

export type DatoPerfil = {
  id: string
  etiqueta: string
  valor: string
  fuente: string
  simulado: boolean
}

/** Lo que Mycelium ya sabe de Diego antes de la entrevista. */
export const perfilDiego: DatoPerfil[] = [
  { id: 'rol', etiqueta: 'Rol', valor: 'Jefe de operaciones', fuente: 'invitación de Laura', simulado: false },
  { id: 'reporta', etiqueta: 'Reporta a', valor: 'Laura', fuente: 'comité semanal', simulado: false },
  { id: 'comites', etiqueta: 'Comités', valor: 'Semanal, lunes 4:00 p. m.', fuente: 'Google Calendar', simulado: false },
  {
    id: 'temas',
    etiqueta: 'Temas tuyos abiertos',
    valor: 'Contratar conductor para rutas del norte',
    fuente: 'acta del 16 de noviembre',
    simulado: false,
  },
  { id: 'canales', etiqueta: 'Canales', valor: 'WhatsApp de bodega, Slack #bodega', fuente: 'grupos y canales donde participas', simulado: true },
]

/** Dato que se agrega cuando Diego lo menciona por voz. */
export const datoAgregadoPorVoz: DatoPerfil = {
  id: 'rutas-norte',
  etiqueta: 'También llevas',
  valor: 'Rutas del norte (hoy las maneja Laura de memoria)',
  fuente: 'agregado por voz',
  simulado: true,
}

export type TemaPrioridad = 'despachos' | 'proveedores' | 'rutas'

export const entrevistaMyko = {
  pregunta1: 'Hola, Diego. Revisé lo que ya existe y esto es lo que entendí. ¿Está bien o quieres corregir algo?',
  pregunta2: '¿Qué es lo primero que te quita el sueño esta semana: despachos, proveedores o rutas?',
  temas: [
    { id: 'despachos', etiqueta: 'Despachos' },
    { id: 'proveedores', etiqueta: 'Proveedores' },
    { id: 'rutas', etiqueta: 'Rutas' },
  ] as { id: TemaPrioridad; etiqueta: string }[],
  respuestaSimulada1: 'Sí, está bien. Y también llevo las rutas del norte, pero eso lo maneja Laura en su cabeza.',
  respuestaSimulada2: 'Proveedores. El café verde está quedando corto.',
  cierre: (tema: TemaPrioridad) =>
    `Entendido. Pongo ${tema} de primero. Te muestro el mapa de Operaciones.`,
  duracion: '0:58',
  simulado: true,
}

/* ───────────────────────── Mapa de Operaciones ───────────────────────── */

export type NodoMapa =
  | { id: string; tipo: 'proceso'; titulo: string; x: number; y: number; sinFuente?: boolean }
  | { id: string; tipo: 'fuente'; titulo: string; x: number; y: number }
  | { id: string; tipo: 'persona'; titulo: string; inicial: string; rol: string; x: number; y: number }

export type RelacionMapa = { de: string; a: string; etiqueta?: string }

/** Grafo base del mapa de Operaciones de Andina (relaciones simuladas a partir del caso). */
export const mapaOperaciones = {
  nodos: [
    // Fuentes (izquierda)
    { id: 'f-oc', tipo: 'fuente', titulo: 'OC café verde', x: 0, y: 0 },
    { id: 'f-huila', tipo: 'fuente', titulo: 'Contrato Huila', x: 0, y: 90 },
    { id: 'f-acta', tipo: 'fuente', titulo: 'Acta comité 16 nov', x: 0, y: 200 },
    { id: 'f-whatsapp', tipo: 'fuente', titulo: 'WhatsApp bodega', x: 0, y: 290 },
    { id: 'f-audio', tipo: 'fuente', titulo: 'Audio de bodega', x: 0, y: 380 },
    // Procesos (centro)
    { id: 'p-compras', tipo: 'proceso', titulo: 'Compras de café verde', x: 280, y: 40 },
    { id: 'p-despachos', tipo: 'proceso', titulo: 'Despachos a clientes', x: 280, y: 200 },
    { id: 'p-inventario', tipo: 'proceso', titulo: 'Inventario de bodega', x: 280, y: 340 },
    { id: 'p-rutas', tipo: 'proceso', titulo: 'Rutas del norte', x: 280, y: 490, sinFuente: true },
    // Personas (derecha)
    { id: 'u-martin', tipo: 'persona', titulo: 'Martín', inicial: 'M', rol: 'Finanzas', x: 580, y: 0 },
    { id: 'u-sofia', tipo: 'persona', titulo: 'Sofía', inicial: 'S', rol: 'Ventas', x: 580, y: 130 },
    { id: 'u-diego', tipo: 'persona', titulo: 'Diego', inicial: 'D', rol: 'Operaciones', x: 580, y: 270 },
    { id: 'u-laura', tipo: 'persona', titulo: 'Laura', inicial: 'L', rol: 'Fundadora', x: 580, y: 490 },
  ] as NodoMapa[],
  relaciones: [
    { de: 'f-oc', a: 'p-compras' },
    { de: 'f-huila', a: 'p-compras' },
    { de: 'f-acta', a: 'p-despachos' },
    { de: 'f-whatsapp', a: 'p-despachos' },
    { de: 'f-audio', a: 'p-despachos' },
    { de: 'f-whatsapp', a: 'p-inventario' },
    { de: 'p-compras', a: 'u-martin', etiqueta: 'paga' },
    { de: 'p-compras', a: 'u-diego', etiqueta: 'responsable' },
    { de: 'p-despachos', a: 'u-sofia', etiqueta: 'pedidos' },
    { de: 'p-despachos', a: 'u-diego', etiqueta: 'responsable' },
    { de: 'p-inventario', a: 'u-diego', etiqueta: 'responsable' },
    { de: 'p-rutas', a: 'u-laura', etiqueta: 'solo ella' },
  ] as RelacionMapa[],
  /** Aparece cuando Laura aprueba el procedimiento. */
  procedimiento: { id: 'f-procedimiento', titulo: 'Procedimiento de rutas del norte (dictado por Laura)', x: 0, y: 490 },
  simulado: true,
}

export const hallazgosBolete = {
  rutas: 'Las rutas del norte solo las conoce Laura. Si ella no está, nadie sabe cómo se asignan.',
  oc: 'La orden de compra de café verde venció el 20 de noviembre.',
  ok: 'Despachos e inventario tienen fuente y responsable.',
}

export const mensajeSolicitudLaura =
  'Hola, Laura. Soy Bolete. Diego va a llevar las rutas del norte y hoy eso solo lo sabes tú. ¿Me lo explicas por voz en 5 minutos? Yo lo escribo y tú solo lo apruebas.'

/* ───────────────────────── /laura · Entrevista de rutas del norte (simulado) ───────────────────────── */

export const entrevistaLaura = {
  contacto: 'Bolete · Andina',
  horaMensaje: '10:24 a. m.',
  preguntas: [
    {
      pregunta: '¿Qué clientes van en la ruta del norte y qué días?',
      respuestaSimulada:
        'Van Restaurante Brasa y Café Altura los martes y jueves, saliendo de la bodega de la calle 13 antes de las 6. Si cerramos lo de Hotel Casa Verde, también entra los martes.',
    },
    {
      pregunta: '¿Cuándo usas camión propio y cuándo uno externo?',
      respuestaSimulada:
        'Si son menos de 300 kilos va en el camión nuestro. Si pasa de eso, o si el camión está en el taller, toca pedir uno externo. Este mes ya nos tocó como cuatro veces.',
    },
    {
      pregunta: '¿Quién puede autorizar un flete externo y hasta qué valor?',
      respuestaSimulada:
        'Solo yo, y hasta 700 mil por viaje. Si cuesta más, que me llamen antes de cerrar con el transportador.',
    },
    {
      pregunta: '¿Qué es lo que más sale mal en esa ruta?',
      respuestaSimulada:
        'Que salen tarde. Brasa recibe hasta las 9 y si llegamos después toca volver al otro día. Y que nadie le confirma al cliente la víspera.',
    },
  ],
  simulado: true,
}

export const procedimientoRutasNorteDoc = {
  titulo: 'Cómo se asignan las rutas del norte',
  pasos: [
    { texto: 'Los lunes y miércoles en la tarde se arma la lista de pedidos de la ruta norte: Restaurante Brasa, Café Altura y Hotel Casa Verde si se cierra.', responsable: 'Diego' },
    { texto: 'La víspera se confirma con cada cliente la cantidad y la hora de recibo.', responsable: 'Sofía' },
    { texto: 'Bodega pesa el despacho. Hasta 300 kg va en el camión propio; si pasa de 300 kg o el camión está en taller, se pide flete externo.', responsable: 'Diego' },
    { texto: 'El flete externo se cotiza y se manda a autorizar antes de cerrar con el transportador.', responsable: 'Laura' },
    { texto: 'El camión sale de la bodega de la calle 13 antes de las 6:00 a. m., martes y jueves.', responsable: 'Diego' },
  ],
  reglaFlete: 'Flete externo: solo con autorización de Laura y hasta $700.000',
  errorComun: 'Error común: salir tarde y perder la ventana de recibo',
  fuente: 'Fuente: entrevista por voz con Laura · 23 nov · 4:41 min',
  simulado: true,
}

/* ───────────────────────── /bolete · Inicio de Bolete ───────────────────────── */

export const primerIncendio = {
  titulo: 'Primer incendio',
  texto:
    'La orden de compra de café verde venció el viernes 20 de noviembre. Sin ella, bodega no alcanza para los pedidos de diciembre.',
  fuentes: ['Pendientes de Laura', 'Inventario de bodega'],
  simulado: false,
}

export const avisoMañana = {
  hora: '7:00 a. m.',
  texto: 'Diego, piden otro flete externo para la ruta norte. Sería el cuarto en 3 semanas.',
  simulado: true,
}

export type KpiBolete = {
  id: string
  nombre: string
  valor: string
  estado: string
  tono: 'ok' | 'riesgo' | 'mal'
  nota: string
  simulado: boolean
}

export const kpisBolete = {
  fuente: 'Mane · actualizado hoy, 6:00',
  items: [
    { id: 'pedidos', nombre: 'Pedidos a tiempo', valor: '96 %', estado: 'En buen camino', tono: 'ok', nota: 'Meta 95 %', simulado: false },
    { id: 'inventario', nombre: 'Inventario de café tostado', valor: '85 kg', estado: 'Requiere atención', tono: 'riesgo', nota: 'No alcanza para diciembre sin la orden de compra', simulado: true },
    { id: 'fletes', nombre: 'Fletes externos este mes', valor: '$2,8M', estado: 'Lejos de la meta', tono: 'mal', nota: '4 fletes en 3 semanas · ruta norte', simulado: true },
  ] as KpiBolete[],
}

export const preguntasPorTema = [
  { tema: 'Despachos', pregunta: '¿Qué sale hoy en la ruta norte?' },
  { tema: 'Proveedores', pregunta: '¿Cuándo vence el contrato con Huila?' },
  { tema: 'Rutas', pregunta: '¿Quién autoriza un flete externo?' },
]

/* ───────────────────────── Fuentes: "De dónde salió" ───────────────────────── */

export type FragmentoFuente = {
  id: string
  titulo: string
  ruta: string
  fecha: string
  /** Líneas del fragmento. Si traen "Nombre:", se muestran como diálogo. */
  lineas: string[]
  resaltado?: string
  simulado: boolean
}

export const fragmentosFuente: Record<string, FragmentoFuente> = {
  'entrevista-laura': {
    id: 'entrevista-laura',
    titulo: 'Entrevista por voz con Laura, 23 nov',
    ruta: 'Cerebro › Procedimientos › Cómo se asignan las rutas del norte',
    fecha: '23 nov · 4:41 min · aprobado por Laura',
    lineas: [
      'Bolete: ¿Quién puede autorizar un flete externo y hasta qué valor?',
      'Laura: Solo yo, y hasta 700 mil por viaje. Si cuesta más, que me llamen antes de cerrar con el transportador.',
    ],
    resaltado: 'Solo yo, y hasta 700 mil por viaje',
    simulado: true,
  },
  'whatsapp-fletes': {
    id: 'whatsapp-fletes',
    titulo: 'WhatsApp de bodega · fletes externos',
    ruta: 'WhatsApp › Grupo de bodega',
    fecha: 'del 2 al 20 de noviembre',
    lineas: [
      'Bodega: Laura, no alcanza el camión para el norte. ¿Pido externo? (2 nov · $650.000)',
      'Bodega: Otra vez externo para Brasa y Altura. (9 nov · $700.000)',
      'Bodega: El camión sigue en taller, toca externo. (13 nov · $750.000)',
      'Bodega: Externo para el jueves, mismo de la otra vez. (20 nov · $700.000)',
      'Total en 3 semanas: $2.800.000',
    ],
    resaltado: '$2.800.000',
    simulado: true,
  },
  'acta-16-nov': {
    id: 'acta-16-nov',
    titulo: 'Acta comité 16 nov',
    ruta: 'Cerebro › Decisiones',
    fecha: 'escrita el 16 de noviembre',
    lineas: [
      'Decisión: contratar un conductor para las rutas del norte.',
      'Decisión: subir 6 % el precio del café desde enero.',
      'Responsable de la contratación: sin asignar.',
      'Avance desde entonces: ninguno registrado.',
    ],
    resaltado: 'sin asignar',
    simulado: false,
  },
  'cartera-reishi': {
    id: 'cartera-reishi',
    titulo: 'Hoja de cartera · Café Altura',
    ruta: 'Drive › Finanzas · revisada por Reishi',
    fecha: 'actualizada hoy, 6:00',
    lineas: [
      'Café Altura · cliente desde 2024 · gerente: Martín Rey',
      'Saldo abierto: $18.400.000',
      'FAC-1019 · $7.900.000 · vencida desde el 10 de noviembre',
    ],
    resaltado: 'vencida desde el 10 de noviembre',
    simulado: false,
  },
  'procedimiento-rutas': {
    id: 'procedimiento-rutas',
    titulo: 'Cómo se asignan las rutas del norte',
    ruta: 'Cerebro › Procedimientos · dictado por Laura',
    fecha: 'aprobado por Laura el 23 de noviembre',
    lineas: [
      '4. El flete externo se cotiza y se manda a autorizar antes de cerrar con el transportador. Responsable: Laura.',
      'Flete externo: solo con autorización de Laura y hasta $700.000.',
    ],
    resaltado: 'solo con autorización de Laura',
    simulado: true,
  },
  'decision-pago-45': {
    id: 'decision-pago-45',
    titulo: 'Decisión del comité · Pagar a proveedores a 45 días',
    ruta: 'Cerebro › Decisiones',
    fecha: 'escrita el 2 de noviembre · verificada el 23 de noviembre',
    lineas: [
      'Laura: Desde ya, a todos los proveedores les pagamos a 45 días. Necesitamos aire en la caja para diciembre.',
      'Martín: Listo, lo aplico en las órdenes nuevas.',
      'Acta del comité semanal, 2 de noviembre.',
    ],
    resaltado: '45 días',
    simulado: false,
  },
  'clausula-huila': {
    id: 'clausula-huila',
    titulo: 'Contrato con Cooperativa Huila · Cláusula 6.4',
    ruta: 'Drive › Legal · revisado por Muscaria',
    fecha: 'vigente hasta el 30 de marzo',
    lineas: [
      '6.4 Plazo de pago. EL COMPRADOR pagará cada orden en un plazo máximo de 15 días calendario desde la entrega.',
      'Si el pago supera ese plazo, la tarifa pactada se ajusta a la lista general vigente del PROVEEDOR.',
    ],
    resaltado: '15 días calendario',
    simulado: true,
  },
  'llamada-paula': {
    id: 'llamada-paula',
    titulo: 'Llamada con Paula, 23 de noviembre (minuto 14)',
    ruta: 'Google Calendar › Llamada Hotel Casa Verde · transcripción',
    fecha: '23 nov · 9:30 a. m.',
    lineas: [
      'Paula: Si nos dejan un buen precio por volumen, serían unos 120 kilos al mes.',
      'Sofía: Te puedo mandar hoy la propuesta, con entrega semanal.',
      'Paula: Perfecto. Los martes nos sirve. Estoy comparando con el proveedor actual hasta el 4 de diciembre.',
    ],
    resaltado: '120 kilos al mes',
    simulado: true,
  },
  'lista-precios': {
    id: 'lista-precios',
    titulo: 'Lista de precios 2026',
    ruta: 'Drive › Ventas',
    fecha: 'actualizada el 2 de noviembre',
    lineas: [
      'Café de origen · 1 a 50 kg/mes: $52.000 el kilo',
      'Café de origen · 51 a 100 kg/mes: $49.000 el kilo',
      'Café de origen · más de 100 kg/mes: $46.000 el kilo, entrega semanal incluida',
    ],
    resaltado: '$46.000 el kilo',
    simulado: true,
  },
  'pendientes-laura': {
    id: 'pendientes-laura',
    titulo: 'Pendientes de Laura',
    ruta: 'Cerebro › Pendientes',
    fecha: 'venció el viernes 20 de noviembre',
    lineas: ['Firmar la orden de compra de café verde', 'Proveedor: Cooperativa Huila', 'Estado: vencido, sin firma'],
    resaltado: 'vencido, sin firma',
    simulado: false,
  },
  'inventario-bodega': {
    id: 'inventario-bodega',
    titulo: 'Inventario de bodega',
    ruta: 'WhatsApp › Grupo de bodega › Foto inventario cuarto frío.jpg',
    fecha: '23 nov · 6:10 a. m.',
    lineas: ['Café tostado en cuarto frío: 85 kg', 'Pedidos fijos de la semana: 60 kg', 'Queda libre para clientes nuevos: 25 kg'],
    resaltado: '85 kg',
    simulado: true,
  },
  'cerebro-casa-verde': {
    id: 'cerebro-casa-verde',
    titulo: 'Ficha de Hotel Casa Verde',
    ruta: 'Cerebro › Clientes',
    fecha: 'consultada hoy',
    lineas: [
      'Contacto: Paula Ríos, compras',
      'Estado: negociación · $24.000.000 al año',
      'Horario de recibo de mercancía: sin dato',
      'Preguntado 3 veces en el grupo de bodega, sin respuesta',
    ],
    resaltado: 'sin dato',
    simulado: true,
  },
}

/* ───────────────────────── Caso A · Hotel Casa Verde ───────────────────────── */

export const casoA = {
  titulo: 'Truffle quiere confirmar 120 kg al mes a Hotel Casa Verde',
  correo: {
    para: 'Paula Ríos <compras@hotelcasaverde.co>',
    asunto: 'Precio por volumen para Casa Verde',
    saludo: 'Hola Paula, gracias por la llamada de hoy.',
    cuerpo:
      'Como hablamos, para 120 kg al mes de café de origen te podemos dejar el kilo en $46.000, con entrega semanal los martes.',
    lineaEntrega: 'La primera entrega sería el martes 1 de diciembre y de ahí en adelante, semanal.',
    lineaHorario: '¿Nos confirmas el horario en que reciben mercancía para programar la ruta?',
    cierre: 'Quedo atenta a tus comentarios.',
    firma: 'Sofía · Ventas, Andina Alimentos',
    fuentes: ['llamada-paula', 'lista-precios'],
  },
  chequeos: [
    {
      id: 'oc',
      pendiente: 'La orden de compra de café verde no se firmó (venció el 20 de noviembre).',
      resuelto: 'La orden de compra de café verde quedó firmada.',
      tonoInicial: 'mal' as const,
      fuentes: ['pendientes-laura'],
    },
    {
      id: 'inventario',
      pendiente: 'Bodega tiene 85 kg de café tostado; el primer martes sale justo.',
      resuelto: 'La primera entrega va el martes 1 de diciembre; con eso bodega alcanza.',
      tonoInicial: 'riesgo' as const,
      fuentes: ['inventario-bodega'],
      simulado: true,
    },
    {
      id: 'horario',
      pendiente: 'No hay ventana de recibo de Casa Verde en el cerebro. No la voy a inventar.',
      resuelto: 'El correo le pregunta a Paula su horario de recibo.',
      tonoInicial: 'riesgo' as const,
      fuentes: ['cerebro-casa-verde'],
    },
  ],
  plan: [
    { chequeo: 'oc', accion: 'Firmar la orden de café verde' },
    { chequeo: 'inventario', accion: 'Agregar al correo: primera entrega el martes 1 de diciembre, de ahí en adelante semanal' },
    { chequeo: 'horario', accion: 'Preguntar a Paula su horario de recibo' },
  ],
  amanita: 'Truffle envió seguimiento a Hotel Casa Verde · revisado por Bolete · aprobado por Diego',
}

/** Resumen de la orden de compra que se firma desde el caso A (y se detalla en el caso B). */
export const resumenOrdenCompra = {
  titulo: 'Orden de compra de café verde',
  proveedor: 'Cooperativa Huila',
  filas: [
    ['Proveedor', 'Cooperativa Huila'],
    ['Producto', 'Café verde de origen'],
    ['Cantidad', '600 kg'],
    ['Entrega', 'Bodega calle 13, viernes 27 de noviembre'],
    ['Venció', 'Viernes 20 de noviembre'],
  ] as [string, string][],
  fuente: 'Contrato: Suministro café verde · Cooperativa Huila (Drive › Legal)',
  simulado: true,
}

/* ───────────────────────── Caso B · Orden de compra de café verde ───────────────────────── */

export type OpcionCasoB = 'a' | 'b' | 'c'

export const casoB = {
  pedido: 'Genera la orden de reposición de 600 kg de café verde con la Cooperativa Huila, con nuestra política de pago.',
  respuesta: 'Antes de armarla, encontré dos reglas que se contradicen. No voy a elegir por ti.',
  reglas: {
    comite: {
      etiqueta: 'Decisión del comité',
      titulo: 'Pagar a proveedores a 45 días',
      fechas: ['Escrita: 2 de noviembre', 'Verificada: 23 de noviembre'],
      fuente: 'decision-pago-45',
      rutaFuente: 'Cerebro › Decisiones',
      simulado: false,
    },
    contrato: {
      etiqueta: 'Contrato con Cooperativa Huila',
      titulo: 'Cláusula 6.4: pago máximo a 15 días para mantener la tarifa',
      fechas: ['Vigente hasta el 30 de marzo'],
      fuente: 'clausula-huila',
      rutaFuente: 'Drive › Legal, revisado por Muscaria',
      simulado: true,
    },
  },
  opciones: [
    {
      id: 'a',
      titulo: 'Pagar a 15 días esta vez',
      apoyo: 'Reishi revisa si la caja aguanta',
      honguito: 'reishi',
      gana: 'contrato',
      condicion: 'Pago a 15 días desde la entrega, como pide la cláusula 6.4 del contrato con Huila. Excepción a la política de 45 días, aprobada por Diego.',
      corto: 'pago a 15 días',
      nota: 'Reishi revisó la caja: alcanza para pagar a 15 días sin mover otros pagos de diciembre.',
      simulado: true,
    },
    {
      id: 'b',
      titulo: 'Pedir una adenda a Huila',
      apoyo: 'Muscaria prepara el borrador',
      honguito: 'muscaria',
      gana: 'comite',
      condicion: 'Pago a 45 días desde la entrega, según la política del comité, sujeto a una adenda de la cláusula 6.4 con Huila.',
      corto: 'pago a 45 días con adenda',
      nota: 'Muscaria está preparando el borrador de la adenda para que Huila mantenga la tarifa a 45 días.',
      simulado: true,
    },
    {
      id: 'c',
      titulo: 'Renegociar el plazo',
      apoyo: 'Bolete arma la propuesta para Huila',
      honguito: 'bolete',
      gana: 'comite',
      condicion: 'Plazo de pago en renegociación con Huila. Se propone pagar a 45 días, como decidió el comité; la orden se firma cuando Huila confirme.',
      corto: 'plazo en renegociación',
      nota: 'Bolete dejó lista la propuesta de plazo para que Diego la revise antes de enviarla a Huila.',
      simulado: true,
    },
  ] as {
    id: OpcionCasoB
    titulo: string
    apoyo: string
    honguito: HonguitoId
    gana: 'comite' | 'contrato'
    condicion: string
    corto: string
    nota: string
    simulado: boolean
  }[],
  amanita: 'Bolete resolvió un conflicto de reglas · decidió Diego',
}

/* ───────────────────────── Caso C · Flete externo a la ruta norte ───────────────────────── */

export type ItemPlanC = 'brasa' | 'cobro' | 'conductor'

export const casoC = {
  pedido: 'Mándame otro flete externo a la ruta norte para Restaurante Brasa y Café Altura, como la semana pasada.',
  hallazgos: [
    { id: 'fletes', texto: 'Sería el cuarto flete externo en 3 semanas: $2.800.000 en total (WhatsApp de bodega).', fuente: 'whatsapp-fletes', tono: 'mal' as const, simulado: true },
    { id: 'conductor', texto: 'El comité decidió el 16 de noviembre contratar un conductor para las rutas del norte. Lleva 7 días sin avanzar.', fuente: 'acta-16-nov', tono: 'riesgo' as const, simulado: false },
    { id: 'cartera', texto: 'Café Altura tiene la factura FAC-1019 por $7.900.000 vencida desde el 10 de noviembre (Reishi).', fuente: 'cartera-reishi', tono: 'mal' as const, simulado: false },
  ],
  hallazgoProcedimiento: {
    id: 'procedimiento',
    texto: 'Según el procedimiento que dictó Laura, un flete externo solo va con su autorización.',
    fuente: 'procedimiento-rutas',
    tono: 'riesgo' as const,
    simulado: true,
  },
  plan: [
    { id: 'brasa', texto: 'Despachar hoy solo Restaurante Brasa', resultado: 'Brasa sale hoy en el camión propio. Sin flete externo.', honguito: 'bolete' },
    { id: 'cobro', texto: 'Pasarle a Martín el cobro de Café Altura', resultado: 'Martín recibió el cobro de la FAC-1019 con la hoja de cartera.', honguito: 'reishi' },
    { id: 'conductor', texto: 'Llevar la contratación del conductor al comité de hoy, 4:00 p. m.', resultado: 'Quedó en la agenda del comité de hoy.', honguito: 'celia' },
  ] as { id: ItemPlanC; texto: string; resultado: string; honguito: HonguitoId }[],
  puntoComite: 'Contratación de conductor para rutas del norte',
  amanita: 'Bolete propuso un plan para la ruta norte · aprobado por Diego',
  simulado: true,
}

/** Agenda del comité semanal que lleva Celia (puntos base simulados). */
export const agendaComite = {
  titulo: 'Comité semanal',
  cuando: 'Hoy, 4:00 p. m.',
  asistentes: ['Martín', 'Sofía', 'Diego'],
  puntos: [
    { titulo: 'Ventas de noviembre: $412M frente a la meta de $450M', quien: 'Sofía' },
    { titulo: 'Cartera vencida: $38M', quien: 'Martín' },
    { titulo: 'Seguimiento: subir 6 % el precio del café desde enero', quien: 'Martín' },
  ],
  simulado: true,
}
