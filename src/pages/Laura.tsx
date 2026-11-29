import {
  ArrowLeft,
  Check,
  CheckCheck,
  FileText,
  Mic,
  MicOff,
  Pencil,
  Phone,
  Square,
  Video,
  Volume2,
  VolumeX,
  Wand2,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { PhoneLayout } from '@/components/layout/PhoneLayout'
import { Button } from '@/components/ui/button'
import { HonguitoAvatar } from '@/components/mycelium/HonguitoAvatar'
import { Onda } from '@/components/mycelium/Onda'
import { entrevistaLaura, mensajeSolicitudLaura, procedimientoRutasNorteDoc } from '@/data/andina'
import { useEscuchar, useHablar } from '@/hooks/useVoz'
import { cn } from '@/lib/utils'
import { useMyceliumStore } from '@/store/mycelium'

type Escena = 'chat' | 'voz' | 'escribiendo' | 'documento' | 'aprobado'

const PAUSA_PALABRA = 75
const preguntas = entrevistaLaura.preguntas

const lineasEscribiendo = [
  'Ordenando lo que me contaste...',
  'Separando pasos y responsables...',
  'Marcando la regla del flete externo...',
]

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

export function Laura() {
  const aprobado = useMyceliumStore((s) => s.procedimientoRutasNorteAprobado)
  const [escena, setEscena] = useState<Escena>(aprobado ? 'aprobado' : 'chat')

  const etapa = escena === 'chat' ? 0 : escena === 'voz' ? 1 : 2

  return (
    <PhoneLayout
      lateral={
        <>
          <p className="eyebrow">El celular de Laura</p>
          <p className="font-serif text-4xl leading-tight">
            Así lo vive Laura: 5 minutos hablando, cero minutos escribiendo.
          </p>
          <ol className="flex flex-col gap-3 text-sm">
            {['Le llega un mensaje de Bolete', 'Explica por voz, como en una llamada', 'Revisa lo que Bolete escribió y aprueba'].map(
              (t, i) => (
                <li key={t} className={cn('flex items-center gap-3 transition-colors', i === etapa ? 'text-foreground' : 'text-faint')}>
                  <span
                    className={cn(
                      'flex size-6 items-center justify-center rounded-full border font-mono text-[11px]',
                      i < etapa || escena === 'aprobado'
                        ? 'border-moss-deep bg-moss-wash text-primary'
                        : i === etapa
                          ? 'border-primary text-primary'
                          : 'border-border-strong',
                    )}
                  >
                    {i < etapa || escena === 'aprobado' ? <Check className="size-3" /> : i + 1}
                  </span>
                  {t}
                </li>
              ),
            )}
          </ol>
        </>
      }
    >
      {escena === 'chat' && <EscenaChat onExplicar={() => setEscena('voz')} />}
      {escena === 'voz' && <EscenaVoz onTerminar={() => setEscena('escribiendo')} />}
      {escena === 'escribiendo' && <EscenaEscribiendo onListo={() => setEscena('documento')} />}
      {escena === 'documento' && <EscenaDocumento onAprobado={() => setEscena('aprobado')} />}
      {escena === 'aprobado' && <EscenaAprobado />}
    </PhoneLayout>
  )
}

/* ───────────── Escena 1: mensajería ───────────── */

function CabeceraChat({ subtitulo = 'en línea' }: { subtitulo?: string }) {
  return (
    <div className="flex shrink-0 items-center gap-3 border-b border-border/70 bg-card/60 px-3 py-2.5">
      <ArrowLeft className="size-5 text-muted-foreground" aria-hidden />
      <HonguitoAvatar id="bolete" size="md" />
      <div className="min-w-0 flex-1 leading-tight">
        <p className="text-sm font-medium">{entrevistaLaura.contacto}</p>
        <p className="text-[11px] text-faint">{subtitulo}</p>
      </div>
      <Video className="size-5 text-muted-foreground" aria-hidden />
      <Phone className="ml-3 size-4 text-muted-foreground" aria-hidden />
    </div>
  )
}

function EscenaChat({ onExplicar }: { onExplicar: () => void }) {
  return (
    <>
      <CabeceraChat />
      <div className="telefono-scroll flex flex-1 flex-col gap-3 overflow-y-auto px-3 py-4">
        <span className="mx-auto rounded-md bg-surface-2 px-2 py-0.5 text-[11px] text-muted-foreground">Hoy</span>
        <div className="max-w-[85%] self-start rounded-2xl rounded-tl-sm bg-card px-3.5 py-2.5 text-sm leading-relaxed shadow-sm animate-in fade-in slide-in-from-bottom-2 duration-500">
          <p>{mensajeSolicitudLaura}</p>
          <p className="mt-1 text-right text-[10px] text-faint">{entrevistaLaura.horaMensaje}</p>
          <Button onClick={onExplicar} className="mt-2 w-full">
            <Mic aria-hidden /> Explicar ahora
          </Button>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-2 px-3 py-2" aria-hidden>
        <div className="flex-1 rounded-full bg-card px-4 py-2 text-sm text-faint">Mensaje</div>
        <span className="flex size-9 items-center justify-center rounded-full bg-moss-wash text-primary">
          <Mic className="size-4" />
        </span>
      </div>
    </>
  )
}

/* ───────────── Escena 2: entrevista por voz ───────────── */

function EscenaVoz({ onTerminar }: { onTerminar: () => void }) {
  const [indice, setIndice] = useState(0)
  const [escribiendo, setEscribiendo] = useState<string | null>(null)
  const [ultimaRespuesta, setUltimaRespuesta] = useState<string | null>(null)
  const [segundos, setSegundos] = useState(0)
  const { hablar, hablando, silenciado, alternarSilencio } = useHablar()

  const timers = useRef<number[]>([])
  const despues = (ms: number, fn: () => void) => timers.current.push(window.setTimeout(fn, ms))
  useEffect(
    () => () => {
      timers.current.forEach(clearTimeout)
      timers.current = []
    },
    [],
  )

  // Contador de tiempo.
  useEffect(() => {
    const t = setInterval(() => setSegundos((s) => s + 1), 1000)
    return () => clearInterval(t)
  }, [])

  // Bolete hace cada pregunta en voz alta.
  useEffect(() => {
    const t = setTimeout(() => hablar(preguntas[indice].pregunta), 400)
    return () => clearTimeout(t)
  }, [indice, hablar])

  const enTransicion = ultimaRespuesta !== null

  const responder = (texto: string) => {
    if (enTransicion) return
    setUltimaRespuesta(texto)
    despues(1600, () => {
      setUltimaRespuesta(null)
      if (indice < preguntas.length - 1) setIndice((i) => i + 1)
      else onTerminar()
    })
  }

  const { empezar, detener, escuchando, parcial, error, disponible } = useEscuchar(responder)
  const puedeResponder = !enTransicion && escribiendo === null && !escuchando
  const ondaActiva = escuchando || escribiendo !== null

  const simular = () => {
    if (!puedeResponder) return
    window.speechSynthesis?.cancel()
    const texto = preguntas[indice].respuestaSimulada
    const palabras = texto.split(' ')
    setEscribiendo('')
    palabras.forEach((_, i) => despues(i * PAUSA_PALABRA, () => setEscribiendo(palabras.slice(0, i + 1).join(' '))))
    despues(palabras.length * PAUSA_PALABRA + 400, () => {
      setEscribiendo(null)
      responder(texto)
    })
  }

  const microfono = () => {
    if (escuchando) return detener()
    if (!puedeResponder) return
    window.speechSynthesis?.cancel()
    empezar()
  }

  const enVivo = escribiendo ?? (escuchando ? parcial : ultimaRespuesta ?? '')

  return (
    <>
      <CabeceraChat subtitulo="Entrevista por voz" />
      <div className="telefono-scroll flex flex-1 flex-col overflow-y-auto px-5 py-4">
        <div className="flex items-center justify-between font-mono text-[11px] text-muted-foreground">
          <span>
            Pregunta {indice + 1} de {preguntas.length}
          </span>
          <span className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-danger motion-safe:animate-pulse" aria-hidden />
            {mmss(segundos)}
            <button
              type="button"
              onClick={alternarSilencio}
              className="ml-1 rounded p-1 hover:bg-accent"
              aria-label={silenciado ? 'Activar la voz de Bolete' : 'Silenciar la voz de Bolete'}
            >
              {silenciado ? <VolumeX className="size-3.5" /> : <Volume2 className="size-3.5" />}
            </button>
          </span>
        </div>
        <div className="mt-2 flex gap-1" aria-hidden>
          {preguntas.map((_, i) => (
            <span key={i} className={cn('h-1 flex-1 rounded-full', i <= indice ? 'bg-primary' : 'bg-surface-2')} />
          ))}
        </div>

        <div className="mt-6 flex items-start gap-3">
          <span className="relative shrink-0">
            <HonguitoAvatar id="bolete" size="lg" />
            {hablando && <span className="absolute -inset-1 rounded-full ring-2 ring-primary/60 motion-safe:animate-pulse" aria-hidden />}
          </span>
          <p key={indice} className="font-serif text-2xl leading-snug animate-in fade-in duration-500" aria-live="polite">
            {preguntas[indice].pregunta}
          </p>
        </div>

        <div className="mt-5 min-h-24 rounded-xl bg-surface-2/60 px-4 py-3 text-sm leading-relaxed" aria-live="polite">
          {enVivo ? (
            <>
              <span className="mr-1.5 font-mono text-[10px] tracking-widest text-moss uppercase">Laura</span>
              {enVivo}
              {!enTransicion && <span className="ml-0.5 inline-block h-4 w-px translate-y-0.5 bg-foreground motion-safe:animate-pulse" />}
            </>
          ) : (
            <span className="text-faint">Tu respuesta aparece aquí mientras hablas.</span>
          )}
        </div>
        {enTransicion && (
          <p className="mt-2 flex items-center gap-1.5 text-xs text-success animate-in fade-in">
            <Check className="size-3.5" aria-hidden /> Entendido
          </p>
        )}
        {error && <p className="mt-2 text-xs text-warning">{error}</p>}

        <div className="mt-auto flex flex-col items-center gap-3 pt-6">
          <Onda activa={ondaActiva} />
          <button
            type="button"
            onClick={microfono}
            disabled={!disponible || (!puedeResponder && !escuchando)}
            className={cn(
              'relative flex size-20 items-center justify-center rounded-full transition-colors disabled:cursor-not-allowed',
              escuchando ? 'bg-primary text-primary-foreground' : 'bg-moss-wash text-moss-hover hover:bg-moss-deep/60 disabled:opacity-50',
            )}
            aria-label={escuchando ? 'Dejar de escuchar' : 'Responder por voz'}
          >
            {ondaActiva && <span className="absolute inset-0 rounded-full bg-primary/30 motion-safe:animate-ping" aria-hidden />}
            {escuchando ? <Square className="size-6" /> : disponible ? <Mic className="size-7" /> : <MicOff className="size-7" />}
          </button>
          <p className="text-xs text-muted-foreground">
            {escuchando ? 'Te escucho...' : escribiendo !== null ? 'Simulando tu respuesta...' : 'Toca y habla'}
          </p>
          <button
            type="button"
            onClick={simular}
            disabled={!puedeResponder}
            className="inline-flex items-center gap-1.5 text-xs text-faint underline-offset-4 hover:text-foreground hover:underline disabled:pointer-events-none disabled:opacity-40"
          >
            <Wand2 className="size-3.5" aria-hidden /> Simular respuesta
          </button>
        </div>
      </div>
    </>
  )
}

/* ───────────── Transición: Bolete escribe ───────────── */

function EscenaEscribiendo({ onListo }: { onListo: () => void }) {
  const [visibles, setVisibles] = useState(0)
  useEffect(() => {
    const t =
      visibles >= lineasEscribiendo.length ? setTimeout(onListo, 700) : setTimeout(() => setVisibles((v) => v + 1), 700)
    return () => clearTimeout(t)
  }, [visibles, onListo])

  return (
    <>
      <CabeceraChat subtitulo="escribiendo..." />
      <div className="flex flex-1 flex-col justify-center gap-3 px-6" role="status" aria-live="polite">
        {lineasEscribiendo.slice(0, visibles).map((l, i) => {
          const activa = i === visibles - 1
          return (
            <p key={l} className="flex items-center gap-3 text-sm animate-in fade-in slide-in-from-bottom-1 duration-500">
              <span className="relative flex size-2 shrink-0">
                {activa && <span className="absolute inset-0 rounded-full bg-success/60 motion-safe:animate-ping" />}
                <span className={cn('relative size-2 rounded-full', activa ? 'bg-success' : 'bg-moss-deep')} />
              </span>
              <span className={activa ? 'text-foreground' : 'text-muted-foreground'}>{l}</span>
            </p>
          )
        })}
      </div>
    </>
  )
}

/* ───────────── Escena 3: documento para aprobar ───────────── */

function EscenaDocumento({ onAprobado }: { onAprobado: () => void }) {
  const aprobar = useMyceliumStore((s) => s.aprobarProcedimientoRutasNorte)
  const [corrigiendo, setCorrigiendo] = useState(false)
  const [borrador, setBorrador] = useState('')
  const [notas, setNotas] = useState<string[]>([])
  const doc = procedimientoRutasNorteDoc

  return (
    <>
      <CabeceraChat />
      <div className="telefono-scroll flex flex-1 flex-col gap-3 overflow-y-auto px-3 py-4">
        <div className="max-w-[85%] self-start rounded-2xl rounded-tl-sm bg-card px-3.5 py-2.5 text-sm animate-in fade-in">
          Listo, Laura. Escribí esto con lo que me contaste:
        </div>

        <article className="rounded-2xl border border-border-strong bg-card p-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
          <p className="flex items-center gap-1.5 font-mono text-[10px] tracking-widest text-moss uppercase">
            <FileText className="size-3" aria-hidden /> Procedimiento
          </p>
          <h2 className="mt-1 text-xl leading-tight">{doc.titulo}</h2>
          <ol className="mt-3 flex flex-col gap-3">
            {doc.pasos.map((p, i) => (
              <li key={i} className="flex gap-2.5 text-[13px] leading-snug">
                <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-moss-wash font-mono text-[10px] text-primary">
                  {i + 1}
                </span>
                <span className="flex-1">
                  {p.texto}
                  <span className="mt-1 block text-[11px] text-faint">Responsable: {p.responsable}</span>
                </span>
              </li>
            ))}
          </ol>
          <div className="mt-3 flex flex-col gap-2">
            <p className="rounded-lg bg-warning-wash px-3 py-2 text-[12px] text-warning">{doc.reglaFlete}</p>
            <p className="rounded-lg bg-danger-wash px-3 py-2 text-[12px] text-danger">{doc.errorComun}</p>
            {notas.map((n) => (
              <p key={n} className="rounded-lg bg-moss-wash px-3 py-2 text-[12px] text-moss-hover">
                Corrección de Laura: {n}
              </p>
            ))}
          </div>
          <p className="mt-3 border-t pt-2 text-[10px] text-faint">{doc.fuente}</p>
        </article>

        {corrigiendo && (
          <form
            className="flex flex-col gap-2 animate-in fade-in"
            onSubmit={(e) => {
              e.preventDefault()
              if (!borrador.trim()) return
              setNotas((n) => [...n, borrador.trim()])
              setBorrador('')
              setCorrigiendo(false)
            }}
          >
            <label htmlFor="correccion" className="text-xs text-muted-foreground">
              ¿Qué cambio?
            </label>
            <textarea
              id="correccion"
              autoFocus
              rows={2}
              value={borrador}
              onChange={(e) => setBorrador(e.target.value)}
              placeholder="Ej.: los jueves también sale Panadería La Espiga"
              className="resize-none rounded-lg border bg-card px-3 py-2 text-sm placeholder:text-faint focus:border-border-strong focus:outline-none"
            />
            <div className="flex justify-end gap-2">
              <Button type="button" variant="ghost" size="sm" onClick={() => setCorrigiendo(false)}>
                Cancelar
              </Button>
              <Button type="submit" size="sm" variant="outline" className="border-border-strong bg-transparent">
                Agregar corrección
              </Button>
            </div>
          </form>
        )}
      </div>

      {!corrigiendo && (
        <div className="grid shrink-0 grid-cols-2 gap-2 border-t border-border/70 px-3 py-3">
          <Button variant="outline" className="border-border-strong bg-transparent" onClick={() => setCorrigiendo(true)}>
            <Pencil aria-hidden /> Corregir algo
          </Button>
          <Button
            onClick={() => {
              aprobar()
              onAprobado()
            }}
          >
            <Check aria-hidden /> Aprobar
          </Button>
        </div>
      )}
    </>
  )
}

/* ───────────── Aprobado ───────────── */

function EscenaAprobado() {
  return (
    <>
      <CabeceraChat />
      <div className="flex flex-1 flex-col items-center justify-center gap-5 px-6 text-center" role="status">
        <span className="relative flex size-20 items-center justify-center rounded-full bg-primary text-primary-foreground animate-in zoom-in-50 fade-in duration-500">
          <span className="absolute inset-0 rounded-full bg-primary/30 motion-safe:animate-ping [animation-iteration-count:2]" aria-hidden />
          <CheckCheck className="size-9" />
        </span>
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-700">
          <p className="font-serif text-2xl">Procedimiento aprobado</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Bolete lo guardó en el cerebro de Andina. Diego ya puede llevar las rutas del norte sin preguntarte.
          </p>
        </div>
        <p className="text-[11px] text-faint">Amanita lo dejó en el registro.</p>
        <Button asChild size="lg" className="w-full">
          <Link to="/mapa">
            <ArrowLeft aria-hidden /> Volver a Diego
          </Link>
        </Button>
      </div>
    </>
  )
}
