import { preguntasSinRespuesta, type PreguntaSinRespuesta } from '@/data/andina'

/**
 * Motor de respuestas simulado de "Pregúntale a tu cerebro".
 * Responde solo con lo que está en el cerebro de Andina; si no lo encuentra, no inventa.
 * El resultado depende del estado del demo (procedimiento aprobado, casos resueltos).
 */

export type Respuesta = {
  /** Identificador estable de la pregunta (para contarla una sola vez). */
  id: string
  encontrada: boolean
  texto: string
  detalle?: string
  /** Ids de fragmentos de fuente (ver fragmentosFuente). */
  fuentes: string[]
  /** Si no se encontró y hay alguien que lo sabe. */
  pendiente?: PreguntaSinRespuesta
}

type Contexto = {
  procedimientoAprobado: boolean
  casoAResuelto: boolean
  casoCResuelto: boolean
}

const normalizar = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')

const tiene = (t: string, ...palabras: string[]) => palabras.some((p) => t.includes(p))

const sinRespuesta = (id: string) => preguntasSinRespuesta.find((p) => p.id === id)!

export function responderPregunta(pregunta: string, ctx: Contexto): Respuesta {
  const t = normalizar(pregunta)

  // ¿Quién autoriza un flete externo?
  if (tiene(t, 'flete') && tiene(t, 'autoriza', 'quien', 'aprueba', 'permiso')) {
    if (ctx.procedimientoAprobado) {
      return {
        id: 'autoriza-flete',
        encontrada: true,
        texto: 'Laura, hasta $700.000.',
        detalle: 'Si el flete cuesta más, hay que llamarla antes de cerrar con el transportador.',
        fuentes: ['entrevista-laura'],
      }
    }
    return {
      id: 'autoriza-flete',
      encontrada: false,
      texto:
        'No encuentro eso en el cerebro de Andina, así que no voy a inventar una respuesta. Ya lo preguntaron 2 veces: lo marqué como pendiente y se lo puedo preguntar a Laura.',
      fuentes: [],
      pendiente: sinRespuesta('autoriza-flete'),
    }
  }

  // ¿A qué hora recibe mercancía Hotel Casa Verde?
  if (tiene(t, 'casa verde') && tiene(t, 'hora', 'recibe', 'recibo', 'horario')) {
    return {
      id: 'hora-casa-verde',
      encontrada: false,
      texto:
        'No encuentro a qué hora recibe mercancía Hotel Casa Verde en el cerebro de Andina, y no lo voy a inventar. Ya van 3 preguntas sobre esto: lo marqué como pendiente de documentar.',
      detalle: ctx.casoAResuelto
        ? 'Truffle ya se lo preguntó a Paula Ríos en el correo de hoy. Apenas responda, lo guardo.'
        : undefined,
      fuentes: ['cerebro-casa-verde'],
      pendiente: sinRespuesta('hora-casa-verde'),
    }
  }

  // ¿Qué sale hoy en la ruta norte?
  if (tiene(t, 'ruta norte', 'ruta del norte', 'rutas del norte') && tiene(t, 'sale', 'hoy', 'despach', 'va ')) {
    if (ctx.casoCResuelto) {
      return {
        id: 'ruta-hoy',
        encontrada: true,
        texto: 'Hoy sale solo Restaurante Brasa, en el camión propio.',
        detalle: 'Café Altura queda en espera mientras Martín gestiona el cobro de la FAC-1019. Así lo aprobó Diego hoy.',
        fuentes: ['cartera-reishi', ...(ctx.procedimientoAprobado ? ['procedimiento-rutas'] : [])],
      }
    }
    if (ctx.procedimientoAprobado) {
      return {
        id: 'ruta-hoy',
        encontrada: true,
        texto: 'Hoy no sale. La ruta norte va los martes y jueves: mañana salen Restaurante Brasa y Café Altura.',
        detalle: 'El camión sale de la bodega de la calle 13 antes de las 6:00 a. m.',
        fuentes: ['procedimiento-rutas'],
      }
    }
    return {
      id: 'ruta-hoy',
      encontrada: false,
      texto:
        'No hay nada escrito sobre la ruta norte en el cerebro de Andina; hoy eso lo sabe solo Laura. No voy a inventar los despachos.',
      fuentes: ['whatsapp-fletes'],
      pendiente: sinRespuesta('autoriza-flete'),
    }
  }

  // ¿Cuándo vence el contrato con Huila?
  if (tiene(t, 'huila') && tiene(t, 'vence', 'contrato', 'vigencia', 'hasta')) {
    return {
      id: 'vence-huila',
      encontrada: true,
      texto: 'El contrato de suministro con Cooperativa Huila vence el 30 de marzo.',
      detalle: 'Ojo: la cláusula 6.4 pide pagar a 15 días para mantener la tarifa.',
      fuentes: ['clausula-huila'],
    }
  }

  return {
    id: `otra:${t}`,
    encontrada: false,
    texto: 'No encuentro eso en el cerebro de Andina, así que no voy a inventar una respuesta.',
    detalle: 'Prueba con otra forma de preguntarlo, o pregúntale a quien lo sepa.',
    fuentes: [],
  }
}

/** Preguntas sugeridas en /pregunta. */
export const sugerencias = [
  '¿Quién autoriza un flete externo?',
  '¿A qué hora recibe mercancía Hotel Casa Verde?',
  '¿Qué sale hoy en la ruta norte?',
  '¿Cuándo vence el contrato con Huila?',
]
