import { AlertTriangle, ArrowLeft, CalendarDays, Check, CheckCircle2, ShieldCheck, Undo2, Users } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Aviso } from '@/components/mycelium/Aviso'
import { FuenteChip } from '@/components/mycelium/FuenteChip'
import { HonguitoAvatar } from '@/components/mycelium/HonguitoAvatar'
import { agendaComite, casoC, usuario, type ItemPlanC } from '@/data/andina'
import { cn } from '@/lib/utils'
import { useMyceliumStore } from '@/store/mycelium'

const SEGUNDOS_DESHACER = 5

export function CasoC() {
  const procedimientoAprobado = useMyceliumStore((s) => s.procedimientoRutasNorteAprobado)
  const resuelto = useMyceliumStore((s) => s.casos.c === 'resuelto')
  const planAprobado = useMyceliumStore((s) => s.planRutaNorte)

  const [marcados, setMarcados] = useState<ItemPlanC[]>(casoC.plan.map((p) => p.id))
  const [cuenta, setCuenta] = useState<number | null>(null)
  const [recienAprobado, setRecienAprobado] = useState(false)

  const hallazgos = procedimientoAprobado ? [...casoC.hallazgos, casoC.hallazgoProcedimiento] : casoC.hallazgos

  /* ───── Aprobar con "Deshacer" ───── */
  const pendiente = useRef<ItemPlanC[] | null>(null)

  const confirmar = () => {
    if (!pendiente.current) return
    const items = pendiente.current
    pendiente.current = null
    useMyceliumStore.getState().aprobarPlanRutaNorte(items)
    setCuenta(null)
    setRecienAprobado(true)
  }

  useEffect(() => {
    if (cuenta === null) return
    if (cuenta === 0) return confirmar()
    const t = setTimeout(() => setCuenta((c) => (c === null ? null : c - 1)), 1000)
    return () => clearTimeout(t)
  }, [cuenta])

  // Si Diego sale de la pantalla durante la cuenta, el plan queda aprobado.
  useEffect(() => () => confirmar(), [])

  const aprobar = () => {
    pendiente.current = [...marcados]
    setCuenta(SEGUNDOS_DESHACER)
  }
  const deshacer = () => {
    pendiente.current = null
    setCuenta(null)
  }

  const alternar = (id: ItemPlanC) =>
    setMarcados((m) => (m.includes(id) ? m.filter((x) => x !== id) : [...m, id]))

  const enCuenta = cuenta !== null

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-3">
        <Link to="/bolete" className="inline-flex w-fit items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="size-4" aria-hidden /> Bolete
        </Link>
        <p className="eyebrow">Caso C · Rutas del norte</p>
        <h1 className="text-4xl leading-tight">Otro flete externo para la ruta norte</h1>
      </header>

      {/* Conversación */}
      <section aria-label="Pedido de Diego" className="flex flex-col gap-3">
        <div className="flex items-end justify-end gap-2.5">
          <p className="max-w-xl rounded-2xl rounded-br-sm bg-moss-wash px-4 py-3 text-[15px] leading-relaxed">“{casoC.pedido}”</p>
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-surface-2 text-xs font-medium">
            {usuario.inicial}
          </span>
        </div>
        <div className="flex items-end gap-2.5">
          <HonguitoAvatar id="bolete" size="md" />
          <p className="max-w-xl rounded-2xl rounded-bl-sm border bg-card px-4 py-3 font-serif text-xl leading-snug">
            Puedo pedirlo, pero antes mira esto. Hay {hallazgos.length} cosas que cambian la decisión.
          </p>
        </div>
      </section>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
        {/* Antes de pedirlo */}
        <section aria-labelledby="antes" className="flex flex-col gap-3 rounded-xl border-2 border-warning/40 bg-card/80 p-5">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="size-5 text-warning" aria-hidden />
            <h2 id="antes" className="text-2xl">
              Antes de pedirlo
            </h2>
          </div>
          <ul className="flex flex-col gap-3">
            {hallazgos.map((h) => (
              <li
                key={h.id}
                className={cn(
                  'flex gap-3 rounded-lg border p-3 animate-in fade-in',
                  h.tono === 'mal' ? 'border-danger/30 bg-danger-wash/40' : 'border-warning/30 bg-warning-wash/30',
                )}
              >
                <AlertTriangle className={cn('mt-0.5 size-4 shrink-0', h.tono === 'mal' ? 'text-danger' : 'text-warning')} aria-hidden />
                <div className="flex min-w-0 flex-col gap-2">
                  <p className="text-sm leading-snug">{h.texto}</p>
                  <FuenteChip id={h.fuente} className="self-start" />
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Plan en Espera tu sí */}
        <section aria-labelledby="plan" className="flex flex-col gap-4 rounded-xl border bg-card/80 p-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <HonguitoAvatar id="bolete" size="sm" />
            <h2 id="plan" className="text-2xl">
              Plan de Bolete
            </h2>
            <span className="ml-auto rounded-md bg-moss-wash px-2 py-0.5 text-[11px] text-moss-hover">
              {resuelto ? 'Aprobado' : 'Espera tu sí'}
            </span>
          </div>

          {resuelto ? (
            <ul className="flex flex-col gap-3">
              {casoC.plan.map((p) => {
                const hecho = planAprobado.includes(p.id)
                return (
                  <li key={p.id} className={cn('flex gap-3', !hecho && 'opacity-50')}>
                    <span
                      className={cn(
                        'mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md',
                        hecho ? 'bg-success text-[#14130F]' : 'border border-border-strong',
                      )}
                    >
                      {hecho && <Check className="size-3.5" aria-hidden />}
                    </span>
                    <div className="text-sm">
                      <p className="font-medium">{p.texto}</p>
                      <p className="text-muted-foreground">{hecho ? p.resultado : 'No se incluyó en el plan.'}</p>
                    </div>
                  </li>
                )
              })}
            </ul>
          ) : (
            <>
              <fieldset className="flex flex-col gap-2" disabled={enCuenta}>
                <legend className="sr-only">Pasos del plan</legend>
                {casoC.plan.map((p, i) => {
                  const activo = marcados.includes(p.id)
                  return (
                    <label
                      key={p.id}
                      className={cn(
                        'flex cursor-pointer items-start gap-3 rounded-lg border p-3 text-sm transition-colors',
                        activo ? 'border-moss-deep/70 bg-moss-wash/30' : 'border-border hover:border-border-strong',
                      )}
                    >
                      <input
                        type="checkbox"
                        checked={activo}
                        onChange={() => alternar(p.id)}
                        className="mt-0.5 size-4 shrink-0 accent-[#B9CF8E]"
                      />
                      <span className="flex-1">
                        <span className="mr-1.5 font-mono text-[11px] text-faint">{i + 1}.</span>
                        {p.texto}
                      </span>
                      <HonguitoAvatar id={p.honguito} size="sm" />
                    </label>
                  )
                })}
              </fieldset>
              <p className="text-xs text-faint">No pido el flete externo. Si algo de esto no te sirve, desmárcalo.</p>
              <Button onClick={aprobar} disabled={marcados.length === 0 || enCuenta} className="self-start">
                <Check aria-hidden /> Aprobar plan
              </Button>
            </>
          )}
        </section>
      </div>

      {/* Agenda de Celia */}
      {resuelto && <AgendaCelia enfocar={recienAprobado} />}

      {enCuenta && (
        <Aviso>
          <CheckCircle2 className="size-4 text-primary" aria-hidden />
          <span>Aplicando el plan en {cuenta} s</span>
          <Button size="sm" variant="outline" className="border-border-strong bg-transparent" onClick={deshacer}>
            <Undo2 aria-hidden /> Deshacer
          </Button>
        </Aviso>
      )}
    </div>
  )
}

function AgendaCelia({ enfocar }: { enfocar: boolean }) {
  const agregados = useMyceliumStore((s) => s.puntosComiteAgregados)
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    if (enfocar) ref.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }, [enfocar])

  return (
    <section ref={ref} aria-labelledby="agenda" className="rounded-xl border bg-card/80 p-5 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <HonguitoAvatar id="celia" size="md" />
        <div>
          <h2 id="agenda" className="text-xl">
            Agenda del {agendaComite.titulo.toLowerCase()}
          </h2>
          <p className="text-xs text-muted-foreground">La lleva Celia, tu jefa de gabinete</p>
        </div>
        <div className="ml-auto flex flex-wrap gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <CalendarDays className="size-3.5" aria-hidden /> {agendaComite.cuando}
          </span>
          <span className="flex items-center gap-1.5">
            <Users className="size-3.5" aria-hidden /> {agendaComite.asistentes.join(', ')}
          </span>
        </div>
      </div>
      <ol className="flex flex-col gap-2">
        {agendaComite.puntos.map((p, i) => (
          <li key={p.titulo} className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm">
            <span className="font-mono text-[11px] text-faint">{i + 1}</span>
            <span className="flex-1">{p.titulo}</span>
            <span className="text-xs text-faint">{p.quien}</span>
          </li>
        ))}
        {agregados.map((p, i) => (
          <li
            key={p}
            className="flex items-center gap-3 rounded-lg border border-primary/60 bg-moss-wash/50 px-3 py-2 text-sm animate-in fade-in zoom-in-95 duration-500"
          >
            <span className="font-mono text-[11px] text-primary">{agendaComite.puntos.length + i + 1}</span>
            <span className="flex-1 font-medium">{p}</span>
            <span className="rounded-md bg-primary px-1.5 py-0.5 text-[10px] font-medium text-primary-foreground">Nuevo</span>
            <span className="text-xs text-muted-foreground">Diego</span>
          </li>
        ))}
      </ol>
      {agregados.length === 0 && (
        <p className="mt-2 text-xs text-faint">No se agregó ningún punto nuevo a la agenda.</p>
      )}
    </section>
  )
}
