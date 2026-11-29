import { ArrowRight, Check, Mic, MicOff, Square, Volume2, VolumeX, Wand2 } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { HonguitoAvatar } from '@/components/mycelium/HonguitoAvatar'
import { Onda } from '@/components/mycelium/Onda'
import {
  datoAgregadoPorVoz,
  entrevistaMyko,
  perfilDiego,
  type DatoPerfil,
  type TemaPrioridad,
} from '@/data/andina'
import { useEscuchar, useHablar } from '@/hooks/useVoz'
import { cn } from '@/lib/utils'
import { useMyceliumStore } from '@/store/mycelium'

type Paso = 'pregunta1' | 'confirmando' | 'pregunta2' | 'cierre'
type Turno = { id: number; quien: 'myko' | 'diego'; texto: string }
type EstadoDato = 'por-confirmar' | 'confirmado'

const PAUSA_PALABRA = 140

/** Busca el tema en lo que dijo Diego. */
function detectarTema(texto: string): TemaPrioridad | null {
  const t = texto.toLowerCase()
  if (t.includes('proveedor') || t.includes('café verde') || t.includes('compra')) return 'proveedores'
  if (t.includes('despacho') || t.includes('entrega')) return 'despachos'
  if (t.includes('ruta') || t.includes('conductor') || t.includes('flete')) return 'rutas'
  return null
}

export function Entrevista() {
  const perfilConfirmado = useMyceliumStore((s) => s.perfilConfirmado)
  const prioridadGuardada = useMyceliumStore((s) => s.prioridadOperaciones)
  const confirmarPerfil = useMyceliumStore((s) => s.confirmarPerfil)
  const setPrioridad = useMyceliumStore((s) => s.setPrioridadOperaciones)
  const registrarAmanita = useMyceliumStore((s) => s.registrarAmanita)

  const yaHecha = perfilConfirmado && prioridadGuardada !== null

  const [paso, setPaso] = useState<Paso>(yaHecha ? 'cierre' : 'pregunta1')
  const [turnos, setTurnos] = useState<Turno[]>(() =>
    yaHecha
      ? [
          { id: 1, quien: 'myko', texto: entrevistaMyko.pregunta1 },
          { id: 2, quien: 'diego', texto: entrevistaMyko.respuestaSimulada1 },
          { id: 3, quien: 'myko', texto: entrevistaMyko.pregunta2 },
          { id: 4, quien: 'diego', texto: entrevistaMyko.respuestaSimulada2 },
          { id: 5, quien: 'myko', texto: entrevistaMyko.cierre(prioridadGuardada!) },
        ]
      : [],
  )
  const [estados, setEstados] = useState<Record<string, EstadoDato>>(() =>
    Object.fromEntries(perfilDiego.map((d) => [d.id, yaHecha ? 'confirmado' : 'por-confirmar'])),
  )
  const [mostrarAgregado, setMostrarAgregado] = useState(yaHecha)
  const [escribiendo, setEscribiendo] = useState<string | null>(null)

  const { hablar, hablando, silenciado, alternarSilencio } = useHablar()

  /* Temporizadores de la secuencia; se limpian al salir. */
  const timers = useRef<number[]>([])
  const despues = (ms: number, fn: () => void) => {
    timers.current.push(window.setTimeout(fn, ms))
  }
  useEffect(
    () => () => {
      timers.current.forEach(clearTimeout)
      timers.current = []
    },
    [],
  )

  const idTurno = useRef(10)
  const agregarTurno = (quien: Turno['quien'], texto: string) =>
    setTurnos((t) => [...t, { id: idTurno.current++, quien, texto }])

  const decirMyko = useCallback(
    (texto: string) => {
      agregarTurno('myko', texto)
      hablar(texto)
    },
    [hablar],
  )

  // Myko abre la conversación.
  useEffect(() => {
    if (yaHecha) return
    const t = window.setTimeout(() => decirMyko(entrevistaMyko.pregunta1), 600)
    return () => clearTimeout(t)
    // Solo al montar.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const responder = (texto: string) => {
    if (paso === 'pregunta1') {
      agregarTurno('diego', texto)
      setPaso('confirmando')
      // Los datos se confirman uno por uno.
      perfilDiego.forEach((d, i) =>
        despues(500 + i * 450, () => setEstados((e) => ({ ...e, [d.id]: 'confirmado' }))),
      )
      const fin = 500 + perfilDiego.length * 450
      despues(fin, () => {
        setMostrarAgregado(true)
        confirmarPerfil()
        registrarAmanita({
          honguito: 'myko',
          accion: 'Diego confirmó su perfil por voz',
          detalle: 'Se agregó "Rutas del norte"',
        })
      })
      despues(fin + 1100, () => {
        setPaso('pregunta2')
        decirMyko(entrevistaMyko.pregunta2)
      })
    } else if (paso === 'pregunta2') {
      const tema = detectarTema(texto) ?? 'proveedores'
      agregarTurno('diego', texto)
      setPrioridad(tema)
      setPaso('cierre')
      despues(600, () => decirMyko(entrevistaMyko.cierre(tema)))
    }
  }

  const { empezar, detener, escuchando, parcial, error, disponible: dictadoDisponible } = useEscuchar(responder)

  const puedeResponder = (paso === 'pregunta1' || paso === 'pregunta2') && escribiendo === null && !escuchando
  const ondaActiva = escuchando || escribiendo !== null

  const simularRespuesta = () => {
    if (!puedeResponder) return
    const texto = paso === 'pregunta1' ? entrevistaMyko.respuestaSimulada1 : entrevistaMyko.respuestaSimulada2
    const palabras = texto.split(' ')
    setEscribiendo('')
    palabras.forEach((_, i) =>
      despues(i * PAUSA_PALABRA, () => setEscribiendo(palabras.slice(0, i + 1).join(' '))),
    )
    despues(palabras.length * PAUSA_PALABRA + 500, () => {
      setEscribiendo(null)
      responder(texto)
    })
  }

  const alternarMicrofono = () => {
    if (escuchando) return detener()
    if (!puedeResponder) return
    window.speechSynthesis?.cancel()
    empezar()
  }

  const ultimaDeMyko = [...turnos].reverse().find((t) => t.quien === 'myko')
  const enVivo = escribiendo ?? (escuchando ? parcial : '')
  const tituloEstado = escuchando
    ? 'Te escucho...'
    : escribiendo !== null
      ? 'Simulando tu respuesta...'
      : hablando
        ? 'Myko está hablando'
        : paso === 'confirmando'
          ? 'Actualizando lo que sé de ti...'
          : paso === 'cierre'
            ? 'Entrevista lista'
            : 'Toca el micrófono para responder'

  return (
    <div className="flex flex-col gap-8">
      <header>
        <p className="eyebrow mb-2">Día 1 · Entrevista con Myko</p>
        <h1 className="text-4xl leading-tight">Confirma lo que ya sé de ti</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          La entrevista es por voz y llega prellenada. Solo confirma o corrige.
        </p>
      </header>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        {/* Izquierda: lo que ya sé de ti */}
        <section aria-labelledby="ya-se" className="rounded-xl border bg-card/80 p-5">
          <h2 id="ya-se" className="mb-4 text-xl">Esto es lo que ya sé de ti</h2>
          <ul className="flex flex-col divide-y">
            {perfilDiego.map((d) => (
              <FilaDato key={d.id} dato={d} estado={estados[d.id]} />
            ))}
            {mostrarAgregado && <FilaDato dato={datoAgregadoPorVoz} estado="confirmado" agregadoPorVoz />}
          </ul>
        </section>

        {/* Derecha: la conversación */}
        <section aria-label="Conversación con Myko" className="flex flex-col rounded-xl border bg-card/80 p-6">
          <div className="flex items-start gap-4">
            <span className="relative">
              <HonguitoAvatar id="myko" className="size-16" />
              {hablando && (
                <span className="absolute -inset-1 rounded-full ring-2 ring-primary/60 motion-safe:animate-pulse" aria-hidden />
              )}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-medium">
                  Myko <span className="font-normal text-faint">· la voz de Mycelium</span>
                </p>
                <button
                  type="button"
                  onClick={alternarSilencio}
                  className="rounded-md p-1.5 text-faint hover:bg-accent hover:text-foreground"
                  aria-label={silenciado ? 'Activar la voz de Myko' : 'Silenciar la voz de Myko'}
                  title={silenciado ? 'Activar la voz de Myko' : 'Silenciar la voz de Myko'}
                >
                  {silenciado ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
                </button>
              </div>
              {/* Subtítulo */}
              <p
                key={ultimaDeMyko?.id}
                className="mt-1 min-h-14 font-serif text-xl leading-snug animate-in fade-in duration-500"
                aria-live="polite"
              >
                {ultimaDeMyko?.texto ?? '...'}
              </p>
            </div>
          </div>

          {/* Micrófono */}
          <div className="my-6 flex flex-col items-center gap-3">
            <button
              type="button"
              onClick={alternarMicrofono}
              disabled={!dictadoDisponible || (!puedeResponder && !escuchando)}
              className={cn(
                'relative flex size-20 items-center justify-center rounded-full transition-colors disabled:cursor-not-allowed',
                escuchando
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-moss-wash text-moss-hover hover:bg-moss-deep/60 disabled:opacity-50',
              )}
              aria-label={escuchando ? 'Dejar de escuchar' : 'Responder por voz'}
              title={dictadoDisponible ? undefined : 'Tu navegador no permite dictado. Usa "Simular respuesta".'}
            >
              {ondaActiva && (
                <span className="absolute inset-0 rounded-full bg-primary/30 motion-safe:animate-ping" aria-hidden />
              )}
              {escuchando ? <Square className="size-6" /> : dictadoDisponible ? <Mic className="size-7" /> : <MicOff className="size-7" />}
            </button>
            <Onda activa={ondaActiva} />
            <p className="text-xs text-muted-foreground">{tituloEstado}</p>
            {error && <p className="max-w-sm text-center text-xs text-warning">{error}</p>}
            {!dictadoDisponible && (
              <p className="max-w-sm text-center text-xs text-faint">
                Este navegador no permite dictado. Usa "Simular respuesta".
              </p>
            )}
          </div>

          {/* Transcripción en vivo */}
          {enVivo !== '' && (
            <p className="mb-4 rounded-lg bg-surface-2/70 px-4 py-3 text-sm" aria-live="polite">
              <span className="mr-2 font-mono text-[10px] tracking-widest text-moss uppercase">Diego</span>
              {enVivo}
              <span className="ml-0.5 inline-block h-4 w-px translate-y-0.5 bg-foreground motion-safe:animate-pulse" />
            </p>
          )}

          {/* Chips de la pregunta 2 */}
          {paso === 'pregunta2' && puedeResponder && (
            <div className="mb-4 flex flex-wrap justify-center gap-2 animate-in fade-in duration-500">
              {entrevistaMyko.temas.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => responder(t.etiqueta)}
                  className="rounded-full border border-border-strong px-4 py-1.5 text-sm hover:border-moss hover:bg-moss-wash"
                >
                  {t.etiqueta}
                </button>
              ))}
            </div>
          )}

          {/* Historial */}
          <ol className="mt-auto flex flex-col gap-2 border-t pt-4 text-sm">
            {turnos.map((t) => (
              <li key={t.id} className="flex gap-3 animate-in fade-in duration-300">
                <span
                  className={cn(
                    'w-12 shrink-0 pt-0.5 font-mono text-[10px] tracking-widest uppercase',
                    t.quien === 'myko' ? 'text-faint' : 'text-moss',
                  )}
                >
                  {t.quien === 'myko' ? 'Myko' : 'Diego'}
                </span>
                <span className={t.quien === 'myko' ? 'text-muted-foreground' : 'text-foreground'}>{t.texto}</span>
              </li>
            ))}
          </ol>

          <div className="mt-4 flex items-center justify-between gap-3">
            {paso !== 'cierre' ? (
              <button
                type="button"
                onClick={simularRespuesta}
                disabled={!puedeResponder}
                className="inline-flex items-center gap-1.5 text-xs text-faint underline-offset-4 hover:text-foreground hover:underline disabled:pointer-events-none disabled:opacity-40"
              >
                <Wand2 className="size-3.5" aria-hidden />
                Simular respuesta
              </button>
            ) : (
              <span />
            )}
            {paso === 'cierre' && (
              <Button asChild className="animate-in fade-in duration-500">
                <Link to="/dia1/mapa">
                  Ver mi mapa <ArrowRight />
                </Link>
              </Button>
            )}
          </div>
        </section>
      </div>

      <p className="text-center font-mono text-xs text-faint">Duración: {entrevistaMyko.duracion}</p>
    </div>
  )
}

function FilaDato({ dato, estado, agregadoPorVoz }: { dato: DatoPerfil; estado: EstadoDato; agregadoPorVoz?: boolean }) {
  const confirmado = estado === 'confirmado'
  return (
    <li className={cn('flex items-start gap-3 py-3', agregadoPorVoz && 'animate-in fade-in slide-in-from-bottom-1 duration-500')}>
      <div className="min-w-0 flex-1">
        <p className="text-xs text-faint">{dato.etiqueta}</p>
        <p className="text-sm font-medium">{dato.valor}</p>
        {agregadoPorVoz ? (
          <span className="mt-1 inline-flex items-center gap-1 rounded-md bg-moss-wash px-1.5 py-0.5 text-[11px] text-moss-hover">
            <Mic className="size-3" aria-hidden />
            agregado por voz
          </span>
        ) : (
          <p className="mt-0.5 text-xs text-faint">fuente: {dato.fuente}</p>
        )}
      </div>
      <span
        className={cn(
          'mt-0.5 inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-medium transition-colors duration-500',
          confirmado ? 'bg-success-wash text-success' : 'bg-surface-2 text-muted-foreground',
        )}
      >
        {confirmado ? <Check className="size-3" aria-hidden /> : <span className="size-1.5 rounded-full bg-current" aria-hidden />}
        {confirmado ? 'confirmado' : 'por confirmar'}
      </span>
    </li>
  )
}
