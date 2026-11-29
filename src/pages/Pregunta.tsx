import { ArrowUp, BookmarkPlus, CheckCircle2, CircleHelp, Mic, Send, Square } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { FuenteChip } from '@/components/mycelium/FuenteChip'
import { MyceliumMark } from '@/components/mycelium/Logos'
import { SolicitudVozDialog } from '@/components/mycelium/SolicitudVozDialog'
import type { PreguntaSinRespuesta } from '@/data/andina'
import { useEscuchar } from '@/hooks/useVoz'
import { responderPregunta, sugerencias, type Respuesta } from '@/lib/cerebro'
import { cn } from '@/lib/utils'
import { nombreMotor, useMyceliumStore, type MotorIA } from '@/store/mycelium'

type Turno = { id: number; pregunta: string; respuesta: Respuesta | null; paso: number; motor: MotorIA }

const lineasBusqueda = [
  'Buscando en decisiones, procedimientos y documentos...',
  'Revisando WhatsApp de bodega, correos y reuniones...',
  'Cruzando fuentes...',
]

export function Pregunta() {
  const [params, setParams] = useSearchParams()
  const preguntasResueltas = useMyceliumStore((s) => s.preguntasResueltas)
  const [texto, setTexto] = useState('')
  const [turnos, setTurnos] = useState<Turno[]>([])
  const [dialogo, setDialogo] = useState<PreguntaSinRespuesta | null>(null)
  const [resaltarMic, setResaltarMic] = useState(false)
  const idTurno = useRef(1)
  const procesado = useRef(false)

  const preguntar = (p: string) => {
    const pregunta = p.trim()
    if (!pregunta) return
    const id = idTurno.current++
    setTexto('')
    setTurnos((t) => [{ id, pregunta, respuesta: null, paso: 0, motor: useMyceliumStore.getState().motorIA }, ...t])

    // Búsqueda narrada y luego la respuesta.
    lineasBusqueda.forEach((_, i) =>
      setTimeout(() => setTurnos((t) => t.map((x) => (x.id === id ? { ...x, paso: i + 1 } : x))), 450 * (i + 1)),
    )
    setTimeout(() => {
      const s = useMyceliumStore.getState()
      const r = responderPregunta(pregunta, {
        procedimientoAprobado: s.procedimientoRutasNorteAprobado,
        casoAResuelto: s.casos.a === 'resuelto',
        casoCResuelto: s.casos.c === 'resuelto',
      })
      if (r.encontrada) s.contarPreguntaResuelta(r.id)
      if (r.pendiente) s.marcarPendienteDocumentar(r.pendiente.id)
      setTurnos((t) => t.map((x) => (x.id === id ? { ...x, respuesta: r } : x)))
    }, 450 * (lineasBusqueda.length + 1))
  }

  const { empezar, detener, escuchando, parcial, disponible } = useEscuchar(preguntar)

  // Llega desde /bolete con ?q= (pregunta) o ?voz=1 (micrófono).
  useEffect(() => {
    if (procesado.current) return
    procesado.current = true
    const q = params.get('q')
    if (q) preguntar(q)
    if (params.get('voz')) setResaltarMic(true)
    if (q || params.get('voz')) setParams({}, { replace: true })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const enviar = (e: FormEvent) => {
    e.preventDefault()
    preguntar(texto)
  }

  const microfono = () => {
    setResaltarMic(false)
    if (escuchando) detener()
    else empezar()
  }

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-4xl leading-tight">Pregúntale a tu cerebro</h1>
          <p className="mt-1 text-sm text-muted-foreground">Lo que sabe Andina Alimentos, con su fuente. Si no está, no lo invento.</p>
        </div>
        <div className="flex items-center gap-3 rounded-xl border bg-card/80 px-4 py-2.5 sm:max-w-60">
          <span className="font-serif text-3xl leading-none text-primary tabular-nums">{preguntasResueltas}</span>
          <span className="text-xs leading-snug text-muted-foreground">Preguntas resueltas sin interrumpir a Laura</span>
        </div>
      </header>

      {/* Caja de pregunta */}
      <section className="rounded-xl border bg-card/80 p-4">
        <form onSubmit={enviar} className="flex items-center gap-2">
          <label className="flex-1">
            <span className="sr-only">Tu pregunta</span>
            <input
              value={escuchando ? parcial : texto}
              onChange={(e) => setTexto(e.target.value)}
              placeholder={escuchando ? 'Te escucho...' : resaltarMic ? 'Toca el micrófono y pregunta' : 'Pregunta lo que sea de Andina'}
              className="h-12 w-full rounded-xl border bg-background/60 px-4 text-[15px] placeholder:text-faint focus:border-border-strong focus:outline-none"
              readOnly={escuchando}
            />
          </label>
          {disponible && (
            <button
              type="button"
              onClick={microfono}
              className={cn(
                'relative flex size-12 shrink-0 items-center justify-center rounded-full transition-colors',
                escuchando ? 'bg-primary text-primary-foreground' : 'bg-moss-wash text-moss-hover hover:bg-moss-deep/60',
              )}
              aria-label={escuchando ? 'Dejar de escuchar' : 'Preguntar por voz'}
            >
              {(escuchando || resaltarMic) && (
                <span className="absolute inset-0 rounded-full bg-primary/30 motion-safe:animate-ping" aria-hidden />
              )}
              {escuchando ? <Square className="size-5" /> : <Mic className="size-5" />}
            </button>
          )}
          <Button type="submit" size="icon-lg" className="size-12 rounded-full" disabled={!texto.trim()} aria-label="Preguntar">
            <ArrowUp />
          </Button>
        </form>
        <div className="mt-3 flex flex-wrap gap-2">
          {sugerencias.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => preguntar(s)}
              className="rounded-full border border-border-strong px-3 py-1 text-sm text-muted-foreground hover:border-moss hover:bg-moss-wash hover:text-foreground"
            >
              {s}
            </button>
          ))}
        </div>
      </section>

      {/* Conversación (lo más nuevo arriba) */}
      <section aria-live="polite" className="flex flex-col gap-4">
        {turnos.length === 0 && (
          <p className="py-10 text-center text-sm text-faint">Pregunta algo o toca una de las sugerencias.</p>
        )}
        {turnos.map((t) => (
          <TurnoPregunta key={t.id} turno={t} onPedir={setDialogo} />
        ))}
      </section>

      <SolicitudVozDialog pregunta={dialogo} onCerrar={() => setDialogo(null)} />
    </div>
  )
}

function TurnoPregunta({ turno, onPedir }: { turno: Turno; onPedir: (p: PreguntaSinRespuesta) => void }) {
  const solicitudes = useMyceliumStore((s) => s.solicitudesAprendizaje)
  const solicitudRutas = useMyceliumStore((s) => s.solicitudRutasNorte)
  const r = turno.respuesta

  return (
    <article className="rounded-xl border bg-card/80 animate-in fade-in slide-in-from-top-1 duration-300">
      <p className="border-b px-5 py-3.5 text-[15px] font-medium">{turno.pregunta}</p>
      <div className="flex gap-4 px-5 py-4">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-surface-2">
          <MyceliumMark className="size-5" />
        </span>
        <div className="flex min-w-0 flex-1 flex-col gap-3">
          {!r ? (
            <ol className="flex flex-col gap-1.5 text-sm" role="status">
              {lineasBusqueda.slice(0, Math.max(1, turno.paso)).map((l, i) => {
                const activa = i === Math.max(1, turno.paso) - 1
                return (
                  <li key={l} className="flex items-center gap-2.5 animate-in fade-in">
                    <span className="relative flex size-2 shrink-0">
                      {activa && <span className="absolute inset-0 rounded-full bg-bio-teal/60 motion-safe:animate-ping" />}
                      <span className={cn('relative size-2 rounded-full', activa ? 'bg-bio-teal' : 'bg-moss-deep')} />
                    </span>
                    <span className={activa ? 'text-foreground' : 'text-muted-foreground'}>{l}</span>
                  </li>
                )
              })}
            </ol>
          ) : (
            <>
              <p className={cn('leading-snug animate-in fade-in', r.encontrada ? 'font-serif text-2xl' : 'text-[15px]')}>
                {!r.encontrada && <CircleHelp className="mr-1.5 inline size-4 -translate-y-0.5 text-warning" aria-hidden />}
                {r.texto}
              </p>
              {r.detalle && <p className="text-sm text-muted-foreground">{r.detalle}</p>}

              {r.fuentes.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-xs text-faint">Fuente:</span>
                  {r.fuentes.map((f) => (
                    <FuenteChip key={f} id={f} />
                  ))}
                </div>
              )}

              {r.pendiente && (
                <div className="flex flex-col gap-2 rounded-lg border border-warning/30 bg-warning-wash/30 p-3 sm:flex-row sm:items-center">
                  <p className="flex flex-1 items-center gap-2 text-xs text-warning">
                    <BookmarkPlus className="size-4 shrink-0" aria-hidden />
                    Pendiente de documentar · preguntada {r.pendiente.veces} veces
                  </p>
                  {solicitudes.includes(r.pendiente.id) || (r.pendiente.id === 'autoriza-flete' && solicitudRutas) ? (
                    <p className="flex items-center gap-2 text-xs text-success">
                      <CheckCircle2 className="size-3.5" aria-hidden /> Enviado a {r.pendiente.quienSabe.nombre} (simulado)
                      {r.pendiente.quienSabe.nombre === 'Laura' && (
                        <Link to="/laura" className="text-foreground underline underline-offset-4">
                          Ver lo que recibe Laura
                        </Link>
                      )}
                    </p>
                  ) : (
                    <Button size="sm" onClick={() => onPedir(r.pendiente!)}>
                      <Send aria-hidden /> Pedírselo a {r.pendiente.quienSabe.nombre} ({r.pendiente.quienSabe.nombre === 'Laura' ? 5 : 2} min)
                    </Button>
                  )}
                </div>
              )}

              <p className="font-mono text-[10px] tracking-wide text-faint">
                Respondió {nombreMotor[turno.motor]} · misma memoria de Andina
              </p>
            </>
          )}
        </div>
      </div>
    </article>
  )
}
