import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { casoB, casoC, tarjetasEsperaTuSi, type HonguitoId, type ItemPlanC, type OpcionCasoB, type TemaPrioridad } from '@/data/andina'

/**
 * MyceliumStore: todo lo que cambia durante el demo.
 * Se guarda en localStorage para que la demo sobreviva a una recarga.
 * `reiniciarDemo()` vuelve todo al estado inicial.
 */

export type EstadoTarjeta = 'pendiente' | 'aprobada' | 'descartada'
export type CanalSolicitud = 'whatsapp' | 'correo'
export type MotorIA = 'claude' | 'gpt' | 'gemini'
export const nombreMotor: Record<MotorIA, string> = { claude: 'Claude', gpt: 'GPT', gemini: 'Gemini' }
export type CasoId = 'a' | 'b' | 'c'
export type EstadoCaso = 'sin-empezar' | 'en-curso' | 'resuelto'

export type EntradaAmanita = {
  id: string
  hora: string
  honguito: HonguitoId
  accion: string
  detalle?: string
}

type Estado = {
  /** Ids de archivos de bodega cargados en /dia1/fuentes. */
  fuentesBodegaCargadas: string[]
  /** Diego confirmó su perfil en la entrevista del Día 1. */
  perfilConfirmado: boolean
  /** Lo primero que le quita el sueño a Diego (entrevista del Día 1). */
  prioridadOperaciones: TemaPrioridad | null
  /** Laura aprobó desde su celular el procedimiento de rutas del norte. */
  procedimientoRutasNorteAprobado: boolean
  /** La orden de compra de café verde quedó firmada (caso A o caso B). */
  ordenCompraFirmada: boolean
  /** Opción que eligió Diego en el caso B para el conflicto de reglas de pago. */
  reglaOrdenCompra: OpcionCasoB | null
  /** Ítems del plan de la ruta norte que Diego aprobó (caso C). */
  planRutaNorte: ItemPlanC[]
  /** Puntos que se agregaron a la agenda del comité de hoy. */
  puntosComiteAgregados: string[]
  /** Bolete le pidió a Laura que explique las rutas del norte. */
  solicitudRutasNorte: { canal: CanalSolicitud } | null
  /** Estado de cada tarjeta en "Espera tu sí". */
  tarjetas: Record<string, EstadoTarjeta>
  /** Estado de cada caso de Bolete. */
  casos: Record<CasoId, EstadoCaso>
  /** Registro de auditoría de Amanita. */
  registroAmanita: EntradaAmanita[]
  /** Contador "Preguntas resueltas sin interrumpir a Laura". */
  preguntasResueltas: number
  /** Ids de preguntas ya contadas en el contador (cada una cuenta una vez). */
  preguntasContadas: string[]
  /** Preguntas sin respuesta marcadas como pendientes de documentar. */
  pendientesDocumentar: string[]
  /** Preguntas sin respuesta para las que Bolete ya pidió una explicación por voz. */
  solicitudesAprendizaje: string[]
  /** Motor de IA elegido en la barra superior. La memoria es la misma. */
  motorIA: MotorIA
}

type Acciones = {
  cargarFuenteBodega: (id: string) => void
  quitarFuenteBodega: (id: string) => void
  confirmarPerfil: () => void
  setPrioridadOperaciones: (tema: TemaPrioridad) => void
  aprobarProcedimientoRutasNorte: () => void
  firmarOrdenCompra: () => void
  elegirReglaOrdenCompra: (opcion: OpcionCasoB) => void
  aprobarPlanRutaNorte: (items: ItemPlanC[]) => void
  enviarSolicitudRutasNorte: (canal: CanalSolicitud) => void
  aprobarTarjeta: (id: string) => void
  descartarTarjeta: (id: string) => void
  setEstadoCaso: (caso: CasoId, estado: EstadoCaso) => void
  registrarAmanita: (entrada: Omit<EntradaAmanita, 'id' | 'hora'>) => void
  sumarPreguntaResuelta: () => void
  contarPreguntaResuelta: (id: string) => void
  marcarPendienteDocumentar: (id: string) => void
  pedirExplicacion: (id: string) => void
  setMotorIA: (motor: MotorIA) => void
  reiniciarDemo: () => void
}

export type MyceliumStore = Estado & Acciones

const estadoInicial = (): Estado => ({
  fuentesBodegaCargadas: [],
  perfilConfirmado: false,
  prioridadOperaciones: null,
  procedimientoRutasNorteAprobado: false,
  ordenCompraFirmada: false,
  reglaOrdenCompra: null,
  planRutaNorte: [],
  puntosComiteAgregados: [],
  solicitudRutasNorte: null,
  tarjetas: Object.fromEntries(tarjetasEsperaTuSi.map((t) => [t.id, 'pendiente' as EstadoTarjeta])),
  casos: { a: 'sin-empezar', b: 'sin-empezar', c: 'sin-empezar' },
  registroAmanita: [],
  preguntasResueltas: 0,
  preguntasContadas: [],
  pendientesDocumentar: [],
  solicitudesAprendizaje: [],
  motorIA: 'claude',
})

const horaActual = () =>
  new Date().toLocaleTimeString('es-CO', { hour: 'numeric', minute: '2-digit' })

export const useMyceliumStore = create<MyceliumStore>()(
  persist(
    (set, get) => ({
      ...estadoInicial(),

      cargarFuenteBodega: (id) =>
        set((s) =>
          s.fuentesBodegaCargadas.includes(id)
            ? s
            : { fuentesBodegaCargadas: [...s.fuentesBodegaCargadas, id] },
        ),
      quitarFuenteBodega: (id) =>
        set((s) => ({ fuentesBodegaCargadas: s.fuentesBodegaCargadas.filter((f) => f !== id) })),

      confirmarPerfil: () => set({ perfilConfirmado: true }),
      setPrioridadOperaciones: (tema) => set({ prioridadOperaciones: tema }),

      aprobarProcedimientoRutasNorte: () => {
        set({ procedimientoRutasNorteAprobado: true })
        get().registrarAmanita({
          honguito: 'bolete',
          accion: 'Bolete guardó un procedimiento · aprobado por Laura',
          detalle: 'Cómo se asignan las rutas del norte',
        })
      },

      firmarOrdenCompra: () => {
        if (get().ordenCompraFirmada) return
        set((s) => ({ ordenCompraFirmada: true, tarjetas: { ...s.tarjetas, 'oc-cafe-verde': 'aprobada' } }))
        get().registrarAmanita({
          honguito: 'bolete',
          accion: 'Diego firmó la orden de compra de café verde',
          detalle: 'Cooperativa Huila',
        })
      },

      elegirReglaOrdenCompra: (opcion) => {
        const op = casoB.opciones.find((o) => o.id === opcion)
        set((s) => ({
          reglaOrdenCompra: opcion,
          casos: { ...s.casos, b: 'resuelto' },
          // La orden queda esperando el sí de Diego, salvo que ya esté firmada.
          tarjetas: s.ordenCompraFirmada ? s.tarjetas : { ...s.tarjetas, 'oc-cafe-verde': 'pendiente' },
        }))
        get().registrarAmanita({ honguito: 'bolete', accion: casoB.amanita, detalle: op?.titulo })
      },

      aprobarPlanRutaNorte: (items) => {
        const puntos = items.includes('conductor') ? [casoC.puntoComite] : []
        set((s) => ({
          planRutaNorte: items,
          casos: { ...s.casos, c: 'resuelto' },
          puntosComiteAgregados: [...new Set([...s.puntosComiteAgregados, ...puntos])],
        }))
        get().registrarAmanita({
          honguito: 'bolete',
          accion: casoC.amanita,
          detalle: casoC.plan.filter((p) => items.includes(p.id)).map((p) => p.texto).join(' · '),
        })
      },

      enviarSolicitudRutasNorte: (canal) => {
        set({ solicitudRutasNorte: { canal } })
        get().registrarAmanita({
          honguito: 'bolete',
          accion: 'Bolete le pidió a Laura que explique las rutas del norte',
          detalle: canal === 'whatsapp' ? 'Por WhatsApp' : 'Por correo',
        })
      },

      aprobarTarjeta: (id) => set((s) => ({ tarjetas: { ...s.tarjetas, [id]: 'aprobada' } })),
      descartarTarjeta: (id) => set((s) => ({ tarjetas: { ...s.tarjetas, [id]: 'descartada' } })),

      setEstadoCaso: (caso, estado) => set((s) => ({ casos: { ...s.casos, [caso]: estado } })),

      registrarAmanita: (entrada) =>
        set((s) => ({
          registroAmanita: [
            { ...entrada, id: crypto.randomUUID(), hora: horaActual() },
            ...s.registroAmanita,
          ],
        })),

      sumarPreguntaResuelta: () => set((s) => ({ preguntasResueltas: s.preguntasResueltas + 1 })),

      contarPreguntaResuelta: (id) =>
        set((s) =>
          s.preguntasContadas.includes(id)
            ? s
            : { preguntasContadas: [...s.preguntasContadas, id], preguntasResueltas: s.preguntasResueltas + 1 },
        ),

      marcarPendienteDocumentar: (id) =>
        set((s) => (s.pendientesDocumentar.includes(id) ? s : { pendientesDocumentar: [...s.pendientesDocumentar, id] })),

      pedirExplicacion: (id) => {
        if (get().solicitudesAprendizaje.includes(id)) return
        set((s) => ({ solicitudesAprendizaje: [...s.solicitudesAprendizaje, id] }))
        // La pregunta del flete es la misma solicitud de las rutas del norte que recibe Laura.
        if (id === 'autoriza-flete' && !get().solicitudRutasNorte) {
          get().enviarSolicitudRutasNorte('whatsapp')
        } else {
          get().registrarAmanita({ honguito: 'bolete', accion: 'Bolete pidió una explicación por voz', detalle: id })
        }
      },

      setMotorIA: (motor) => set({ motorIA: motor }),

      reiniciarDemo: () => set({ ...estadoInicial(), motorIA: get().motorIA }),
    }),
    {
      name: 'mycelium-demo',
      version: 2,
      // Si cambia la forma del estado, la demo arranca de cero.
      migrate: () => estadoInicial() as MyceliumStore,
      storage: createJSONStorage(() => localStorage),
    },
  ),
)

/* Selectores derivados */
export const selectTarjetasPendientes = (s: MyceliumStore) =>
  Object.values(s.tarjetas).filter((e) => e === 'pendiente').length
