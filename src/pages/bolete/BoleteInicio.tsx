import { ArrowRight, BellRing, ChartLine, Check, FileText, Flame, MessageCircle, Mic, Search, X } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { EstadoChip } from '@/components/mycelium/EstadoChip'
import { HonguitoAvatar } from '@/components/mycelium/HonguitoAvatar'
import {
  avisoMañana,
  casoB,
  DEMO_FECHA,
  honguitos,
  kpisBolete,
  preguntasPorTema,
  preguntasSinRespuesta,
  primerIncendio,
  tarjetasEsperaTuSi,
  usuario,
  type TarjetaEsperaTuSi,
} from '@/data/andina'
import { cn } from '@/lib/utils'
import { useMyceliumStore } from '@/store/mycelium'
import { Aprendiendo } from './Aprendiendo'

const rutaPregunta = (q: string) => `/pregunta?q=${encodeURIComponent(q)}`

export function BoleteInicio() {
  const preguntasResueltas = useMyceliumStore((s) => s.preguntasResueltas)
  const procedimientoAprobado = useMyceliumStore((s) => s.procedimientoRutasNorteAprobado)
  const [params, setParams] = useSearchParams()
  const pestaña = params.get('tab') === 'aprendiendo' ? 'aprendiendo' : 'inicio'
  const setPestaña = (p: 'inicio' | 'aprendiendo') => setParams(p === 'inicio' ? {} : { tab: p }, { replace: true })
  const porAprender = preguntasSinRespuesta.filter((p) => !(p.id === 'autoriza-flete' && procedimientoAprobado)).length

  return (
    <div className="flex flex-col gap-6">
      {/* Encabezado */}
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-center gap-4">
          <HonguitoAvatar id="bolete" size="lg" />
          <div>
            <h1 className="text-4xl leading-tight">Buenos días, {usuario.nombre}</h1>
            <p className="text-sm text-muted-foreground">{DEMO_FECHA.larga}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-xl border bg-card/80 px-4 py-2.5 sm:max-w-60">
          <span className="font-serif text-3xl leading-none text-primary tabular-nums">{preguntasResueltas}</span>
          <span className="text-xs leading-snug text-muted-foreground">Preguntas resueltas sin interrumpir a Laura</span>
        </div>
      </header>
      <p className="-mt-3 text-sm">Soy Bolete, tu honguito de Operaciones</p>

      {/* Pestañas */}
      <div role="tablist" aria-label="Secciones de Bolete" className="flex gap-6 border-b">
        {(
          [
            { id: 'inicio', etiqueta: 'Inicio' },
            { id: 'aprendiendo', etiqueta: 'Lo que Bolete está aprendiendo' },
          ] as const
        ).map((p) => (
          <button
            key={p.id}
            type="button"
            role="tab"
            aria-selected={pestaña === p.id}
            onClick={() => setPestaña(p.id)}
            className={cn(
              '-mb-px flex items-center gap-2 border-b-2 pb-2.5 text-sm transition-colors',
              pestaña === p.id
                ? 'border-foreground font-medium text-foreground'
                : 'border-transparent text-muted-foreground hover:text-foreground',
            )}
          >
            {p.etiqueta}
            {p.id === 'aprendiendo' && porAprender > 0 && (
              <span className="rounded-md bg-warning-wash px-1.5 py-0.5 text-[10px] text-warning">{porAprender}</span>
            )}
          </button>
        ))}
      </div>

      {pestaña === 'aprendiendo' ? (
        <Aprendiendo />
      ) : (
        <>
          <PrimerIncendio />

          <div className="grid gap-4 lg:grid-cols-[300px_minmax(0,1fr)]">
            <AvisoMañana />
            <Kpis />
          </div>

          <EsperaTuSi />

          <Preguntale />
        </>
      )}
    </div>
  )
}

/* ───────────── Primer incendio ───────────── */

function PrimerIncendio() {
  const firmada = useMyceliumStore((s) => s.ordenCompraFirmada)

  if (firmada) {
    return (
      <section className="flex items-center gap-4 rounded-xl border border-moss-deep/60 bg-card/80 p-5">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-success-wash text-success">
          <Check className="size-5" aria-hidden />
        </span>
        <div className="flex-1">
          <h2 className="text-2xl">Primer incendio apagado</h2>
          <p className="text-sm text-muted-foreground">La orden de compra de café verde quedó firmada. Bodega alcanza para diciembre.</p>
        </div>
        <Button asChild variant="outline" className="border-border-strong bg-transparent">
          <Link to="/bolete/caso-b">Ver la orden</Link>
        </Button>
      </section>
    )
  }

  return (
    <section
      aria-labelledby="incendio"
      className="relative overflow-hidden rounded-xl border-2 border-warning/60 bg-card/90 p-5 sm:p-6"
      style={{ backgroundImage: 'linear-gradient(90deg, rgb(64 57 33 / 0.55), transparent 55%)' }}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-warning-wash text-warning">
          <Flame className="size-5" aria-hidden />
        </span>
        <div className="min-w-0 flex-1">
          <h2 id="incendio" className="text-2xl text-warning">{primerIncendio.titulo}</h2>
          <p className="mt-1 text-[15px] leading-relaxed">{primerIncendio.texto}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {primerIncendio.fuentes.map((f) => (
              <span key={f} className="inline-flex items-center gap-1.5 rounded-md bg-surface-2 px-2 py-0.5 text-xs text-muted-foreground">
                <FileText className="size-3" aria-hidden /> {f}
              </span>
            ))}
          </div>
        </div>
        <Button asChild className="self-start sm:self-center">
          <Link to="/bolete/caso-b">
            Ver borrador de la orden <ArrowRight />
          </Link>
        </Button>
      </div>
    </section>
  )
}

/* ───────────── Aviso de las 7:00 a. m. ───────────── */

function AvisoMañana() {
  return (
    <section aria-labelledby="aviso" className="flex flex-col gap-2">
      <h2 id="aviso" className="flex items-center gap-2 font-sans text-sm font-medium text-muted-foreground">
        <BellRing className="size-4" aria-hidden /> Aviso de las {avisoMañana.hora}
      </h2>
      {/* Notificación genérica de mensajería */}
      <div className="rounded-2xl border border-border-strong bg-[#24221C]/90 p-3.5 shadow-lg backdrop-blur">
        <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
          <span className="flex size-5 items-center justify-center rounded-md bg-success text-[#14130F]">
            <MessageCircle className="size-3" aria-hidden />
          </span>
          <span className="font-medium tracking-wide uppercase">Mensajes</span>
          <span className="ml-auto">{avisoMañana.hora}</span>
        </div>
        <div className="mt-2.5 flex gap-3">
          <HonguitoAvatar id="bolete" size="md" />
          <div className="min-w-0">
            <p className="text-sm font-semibold">Bolete · Andina</p>
            <p className="text-sm leading-snug text-foreground/90">{avisoMañana.texto}</p>
          </div>
        </div>
      </div>
      <Button asChild variant="outline" className="self-start border-border-strong bg-transparent">
        <Link to="/bolete/caso-c">
          Revisar <ArrowRight />
        </Link>
      </Button>
    </section>
  )
}

/* ───────────── KPIs ───────────── */

function Kpis() {
  const firmada = useMyceliumStore((s) => s.ordenCompraFirmada)
  return (
    <section aria-labelledby="kpis" className="rounded-xl border bg-card/80 p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 id="kpis" className="flex items-center gap-2 text-2xl">
          <ChartLine className="size-5 text-muted-foreground" aria-hidden /> KPIs
        </h2>
        <p className="text-xs text-faint">{kpisBolete.fuente}</p>
      </div>
      <div className="grid gap-5 sm:grid-cols-3">
        {kpisBolete.items.map((k) => (
          <div key={k.id} className="flex flex-col gap-2">
            <p className="text-xs text-muted-foreground">{k.nombre}</p>
            <p className="font-serif text-4xl leading-none">{k.valor}</p>
            <EstadoChip tono={k.tono} className="self-start">
              {k.estado}
            </EstadoChip>
            <p className="text-xs text-faint">
              {k.id === 'inventario' && firmada ? 'Con la orden de compra firmada, alcanza para diciembre' : k.nota}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ───────────── Espera tu sí ───────────── */

function EsperaTuSi() {
  const estados = useMyceliumStore((s) => s.tarjetas)
  const regla = useMyceliumStore((s) => s.reglaOrdenCompra)
  const condicionOC = casoB.opciones.find((o) => o.id === regla)?.corto
  const [detalle, setDetalle] = useState<TarjetaEsperaTuSi | null>(null)
  // Las tarjetas aprobadas o descartadas salen de la lista.
  const pendientes = tarjetasEsperaTuSi.filter((t) => (estados[t.id] ?? 'pendiente') === 'pendiente')
  const resueltas = tarjetasEsperaTuSi.length - pendientes.length

  return (
    <section aria-labelledby="espera" className="rounded-xl border bg-card/80 p-5">
      <div className="mb-3 flex items-center gap-3">
        <h2 id="espera" className="text-2xl">Espera tu sí</h2>
        {pendientes.length > 0 && (
          <span className="rounded-md bg-moss-wash px-2 py-0.5 text-[11px] text-moss-hover">{pendientes.length} {pendientes.length === 1 ? 'pendiente' : 'pendientes'}</span>
        )}
        {resueltas > 0 && (
          <span className="ml-auto inline-flex items-center gap-1 text-xs text-faint">
            <Check className="size-3.5 text-success" aria-hidden /> {resueltas} {resueltas === 1 ? 'resuelta' : 'resueltas'} hoy
          </span>
        )}
      </div>
      {pendientes.length === 0 && (
        <p className="py-4 text-sm text-muted-foreground">Nada espera tu sí por ahora.</p>
      )}
      <ul className="divide-y">
        {pendientes.map((t) => {
          const h = honguitos[t.honguito]
          return (
            <li key={t.id} className="flex items-center gap-3 py-3 animate-in fade-in">
              <HonguitoAvatar id={t.honguito} size="md" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium">{t.titulo}</p>
                <p className="text-xs text-muted-foreground">
                  {h.nombre} · {t.detalle}
                  {t.id === 'oc-cafe-verde' && condicionOC && ` · ${condicionOC}`}
                </p>
              </div>
              {t.destino ? (
                  <Button asChild size="sm" variant="outline" className="border-border-strong bg-transparent">
                    <Link to={t.destino}>Ver</Link>
                  </Button>
                ) : (
                  <Button size="sm" variant="outline" className="border-border-strong bg-transparent" onClick={() => setDetalle(t)}>
                    Ver
                  </Button>
                )}
            </li>
          )
        })}
      </ul>
      <DetalleTarjeta tarjeta={detalle} onCerrar={() => setDetalle(null)} />
    </section>
  )
}

function DetalleTarjeta({ tarjeta, onCerrar }: { tarjeta: TarjetaEsperaTuSi | null; onCerrar: () => void }) {
  const aprobar = useMyceliumStore((s) => s.aprobarTarjeta)
  const descartar = useMyceliumStore((s) => s.descartarTarjeta)
  const registrar = useMyceliumStore((s) => s.registrarAmanita)
  if (!tarjeta) return null
  const h = honguitos[tarjeta.honguito]

  return (
    <Dialog open onOpenChange={(v) => !v && onCerrar()}>
      <DialogContent className="border-border-strong bg-card sm:max-w-md">
        <DialogHeader>
          <div className="mb-1 flex items-center gap-2.5">
            <HonguitoAvatar id={tarjeta.honguito} size="sm" />
            <span className="text-xs text-muted-foreground">
              {h.nombre} · {h.puesto}
            </span>
          </div>
          <DialogTitle className="font-serif text-2xl font-normal">{tarjeta.titulo}</DialogTitle>
          <DialogDescription>{tarjeta.detalle}</DialogDescription>
        </DialogHeader>
        {tarjeta.contexto && <p className="rounded-lg bg-surface-2/70 p-3 text-sm leading-relaxed">{tarjeta.contexto}</p>}
        <DialogFooter>
          <Button
            variant="ghost"
            onClick={() => {
              descartar(tarjeta.id)
              registrar({ honguito: tarjeta.honguito, accion: `Diego descartó: ${tarjeta.titulo}` })
              onCerrar()
            }}
          >
            <X aria-hidden /> Descartar
          </Button>
          <Button
            onClick={() => {
              aprobar(tarjeta.id)
              registrar({ honguito: tarjeta.honguito, accion: `Diego aprobó: ${tarjeta.titulo}` })
              onCerrar()
            }}
          >
            <Check aria-hidden /> Sí, adelante
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

/* ───────────── Pregúntale a tu cerebro ───────────── */

function Preguntale() {
  const navigate = useNavigate()
  const [texto, setTexto] = useState('')

  const enviar = (e: FormEvent) => {
    e.preventDefault()
    if (texto.trim()) navigate(rutaPregunta(texto.trim()))
  }

  return (
    <section aria-labelledby="preguntale" className="rounded-xl border bg-card/80 p-5">
      <h2 id="preguntale" className="text-2xl">Pregúntale a tu cerebro</h2>
      <p className="mt-1 text-sm text-muted-foreground">Lo que sabe Andina, con su fuente. Sin escribirle a Laura.</p>

      <form onSubmit={enviar} className="mt-4 flex items-center gap-2">
        <label className="relative flex-1">
          <span className="sr-only">Escribe tu pregunta</span>
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-faint" aria-hidden />
          <input
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            placeholder="Pregunta lo que sea de Operaciones"
            className="h-11 w-full rounded-xl border bg-background/60 pr-3 pl-10 text-sm placeholder:text-faint focus:border-border-strong focus:outline-none"
          />
        </label>
        <button
          type="button"
          onClick={() => navigate('/pregunta?voz=1')}
          className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground hover:bg-moss-hover"
          aria-label="Preguntar por voz"
        >
          <Mic className="size-5" />
        </button>
      </form>

      <div className="mt-4 flex flex-wrap gap-2">
        {preguntasPorTema.map((p) => (
          <Link
            key={p.tema}
            to={rutaPregunta(p.pregunta)}
            className="group inline-flex items-center gap-2 rounded-full border border-border-strong px-3.5 py-1.5 text-sm hover:border-moss hover:bg-moss-wash"
          >
            <span className="font-mono text-[10px] tracking-widest text-moss uppercase">{p.tema}</span>
            <span>{p.pregunta}</span>
          </Link>
        ))}
      </div>
    </section>
  )
}
