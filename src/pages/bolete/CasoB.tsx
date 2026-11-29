import { AlertTriangle, ArrowLeft, Calendar, Check, CheckCircle2, FileText, Gavel, PenLine, Scale, Stamp } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { FuenteChip } from '@/components/mycelium/FuenteChip'
import { HonguitoAvatar } from '@/components/mycelium/HonguitoAvatar'
import { casoB, resumenOrdenCompra, usuario } from '@/data/andina'
import { cn } from '@/lib/utils'
import { useMyceliumStore } from '@/store/mycelium'

type IdRegla = keyof typeof casoB.reglas

export function CasoB() {
  const regla = useMyceliumStore((s) => s.reglaOrdenCompra)
  const firmada = useMyceliumStore((s) => s.ordenCompraFirmada)
  const elegir = useMyceliumStore((s) => s.elegirReglaOrdenCompra)
  const firmar = useMyceliumStore((s) => s.firmarOrdenCompra)

  const opcion = casoB.opciones.find((o) => o.id === regla) ?? null
  const ganadora: IdRegla | null = opcion?.gana ?? null

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-3">
        <Link to="/bolete" className="inline-flex w-fit items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="size-4" aria-hidden /> Bolete
        </Link>
        <p className="eyebrow">Caso B · Operaciones, Finanzas y Legal</p>
        <h1 className="text-4xl leading-tight">Orden de reposición de café verde</h1>
      </header>

      {/* Conversación */}
      <section aria-label="Pedido de Diego" className="flex flex-col gap-3">
        <div className="flex items-end justify-end gap-2.5">
          <p className="max-w-xl rounded-2xl rounded-br-sm bg-moss-wash px-4 py-3 text-[15px] leading-relaxed">“{casoB.pedido}”</p>
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-surface-2 text-xs font-medium">
            {usuario.inicial}
          </span>
        </div>
        <div className="flex items-end gap-2.5">
          <HonguitoAvatar id="bolete" size="md" />
          <p className="max-w-xl rounded-2xl rounded-bl-sm border bg-card px-4 py-3 font-serif text-xl leading-snug">{casoB.respuesta}</p>
        </div>
      </section>

      {/* Las dos reglas */}
      <section aria-labelledby="reglas" className="flex flex-col gap-3">
        <h2 id="reglas" className="flex items-center gap-2 font-sans text-sm font-medium text-muted-foreground">
          <Scale className="size-4" aria-hidden /> Dos reglas que se contradicen
        </h2>
        <div className="relative grid gap-4 md:grid-cols-2">
          <TarjetaRegla id="comite" icono={<Gavel className="size-4" aria-hidden />} ganadora={ganadora} />
          <TarjetaRegla id="contrato" icono={<FileText className="size-4" aria-hidden />} ganadora={ganadora} />
          <span
            className="absolute top-1/2 left-1/2 hidden size-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border-strong bg-background font-mono text-[11px] text-muted-foreground md:flex"
            aria-hidden
          >
            vs
          </span>
        </div>
      </section>

      {/* Opciones */}
      <section aria-labelledby="opciones" className="flex flex-col gap-3">
        <h2 id="opciones" className="text-2xl">
          ¿Cuál regla gana en esta orden?
        </h2>
        <div className="grid gap-3 md:grid-cols-3" role="radiogroup" aria-labelledby="opciones">
          {casoB.opciones.map((o, i) => {
            const activa = regla === o.id
            return (
              <button
                key={o.id}
                type="button"
                role="radio"
                aria-checked={activa}
                disabled={firmada && !activa}
                onClick={() => !activa && elegir(o.id)}
                className={cn(
                  'flex flex-col gap-3 rounded-xl border-2 bg-card/80 p-4 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-50',
                  activa ? 'border-primary bg-moss-wash/40' : 'border-border hover:border-border-strong',
                )}
              >
                <span className="flex items-center justify-between">
                  <span
                    className={cn(
                      'flex size-7 items-center justify-center rounded-full font-mono text-xs',
                      activa ? 'bg-primary text-primary-foreground' : 'bg-surface-2 text-muted-foreground',
                    )}
                  >
                    {activa ? <Check className="size-4" /> : String.fromCharCode(65 + i)}
                  </span>
                  <HonguitoAvatar id={o.honguito} size="sm" />
                </span>
                <span className="font-medium">{o.titulo}</span>
                <span className="text-xs text-muted-foreground">{o.apoyo}</span>
              </button>
            )
          })}
        </div>
        {opcion && (
          <p key={opcion.id} className="flex items-start gap-2.5 rounded-lg bg-surface-2/60 px-4 py-3 text-sm animate-in fade-in">
            <HonguitoAvatar id={opcion.honguito} size="sm" />
            <span className="pt-1">{opcion.nota}</span>
          </p>
        )}
      </section>

      {/* Borrador de la orden */}
      <section aria-labelledby="orden" className="rounded-xl border bg-card/80">
        <div className="flex flex-wrap items-center gap-3 border-b px-5 py-3.5">
          <HonguitoAvatar id="bolete" size="sm" />
          <h2 id="orden" className="font-sans text-sm font-medium">
            Borrador de la orden de compra
          </h2>
          <span className="ml-auto">
            {firmada ? (
              <Estado tono="ok">Firmada</Estado>
            ) : opcion ? (
              <Estado tono="ok">En Espera tu sí</Estado>
            ) : (
              <Estado tono="riesgo">Sin condición de pago</Estado>
            )}
          </span>
        </div>
        <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2.5 px-5 py-4 text-sm">
          {resumenOrdenCompra.filas
            .filter(([k]) => k !== 'Venció')
            .map(([k, v]) => (
              <div key={k} className="contents">
                <dt className="text-faint">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          <dt className="text-faint">Condición de pago</dt>
          <dd
            className={cn(
              'rounded-md px-2 py-1.5 -mx-2 transition-colors duration-500',
              opcion ? 'bg-moss-wash/50' : 'bg-warning-wash/50 text-warning',
            )}
            aria-live="polite"
          >
            {opcion ? (
              <TextoEnVivo texto={opcion.condicion} />
            ) : (
              <span className="flex items-center gap-1.5">
                <AlertTriangle className="size-3.5 shrink-0" aria-hidden /> Por definir: hay dos reglas que se contradicen.
              </span>
            )}
          </dd>
          {opcion && (
            <>
              <dt className="text-faint">Regla aplicada</dt>
              <dd>{casoB.reglas[opcion.gana].etiqueta}</dd>
            </>
          )}
        </dl>

        {firmada && !opcion && (
          <p className="mx-5 mb-4 rounded-lg bg-warning-wash/50 px-3 py-2 text-xs text-warning">
            La orden se firmó desde el caso A con la condición de pago por definir. Elige una opción para completarla.
          </p>
        )}

        {opcion && (
          <div className="flex flex-col gap-3 border-t px-5 py-4 sm:flex-row sm:items-center">
            <p className="flex flex-1 items-center gap-2 text-sm text-muted-foreground">
              <CheckCircle2 className="size-4 text-success" aria-hidden />
              {firmada ? (
                'Orden firmada. Amanita lo dejó en el registro.'
              ) : (
                <>
                  La orden quedó en{' '}
                  <Link to="/bolete" className="text-foreground underline underline-offset-4 hover:text-primary">
                    Espera tu sí
                  </Link>
                </>
              )}
            </p>
            {!firmada &&
              (opcion.id === 'c' ? (
                <p className="text-xs text-faint">Se firma cuando Huila confirme el plazo.</p>
              ) : (
                <Button onClick={firmar}>
                  <PenLine aria-hidden /> Aprobar y firmar
                </Button>
              ))}
          </div>
        )}
      </section>
    </div>
  )
}

function TarjetaRegla({ id, icono, ganadora }: { id: IdRegla; icono: React.ReactNode; ganadora: IdRegla | null }) {
  const r = casoB.reglas[id]
  const gana = ganadora === id
  const pierde = ganadora !== null && !gana

  return (
    <article
      className={cn(
        'relative flex flex-col gap-3 rounded-xl border-2 bg-card/80 p-5 transition-all duration-500',
        gana ? 'border-primary' : 'border-border',
        pierde && 'opacity-55',
      )}
    >
      {gana && (
        <span
          className="absolute -top-3 right-4 inline-flex rotate-[-4deg] items-center gap-1.5 rounded-md border-2 border-primary bg-background px-2.5 py-1 font-mono text-[11px] tracking-widest text-primary uppercase shadow-lg animate-in zoom-in-75 fade-in duration-300"
          role="status"
        >
          <Stamp className="size-3.5" aria-hidden /> Regla aplicada
        </span>
      )}
      <p className="flex items-center gap-2 text-xs text-muted-foreground">
        {icono} {r.etiqueta}
      </p>
      <h3 className="text-xl leading-snug">{r.titulo}</h3>
      <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-faint">
        {r.fechas.map((f) => (
          <li key={f} className="flex items-center gap-1.5">
            <Calendar className="size-3" aria-hidden /> {f}
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-col gap-1.5">
        <FuenteChip id={r.fuente} className="self-start" />
        <p className="text-[11px] text-faint">Fuente: {r.rutaFuente}</p>
      </div>
      {pierde && <p className="text-xs text-muted-foreground">No aplica en esta orden.</p>}
    </article>
  )
}

/** Reescribe el texto letra por letra cuando cambia. */
function TextoEnVivo({ texto }: { texto: string }) {
  const [visible, setVisible] = useState(0)

  useEffect(() => {
    setVisible(0)
    const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducido) {
      setVisible(texto.length)
      return
    }
    const t = setInterval(() => {
      setVisible((v) => {
        if (v >= texto.length) {
          clearInterval(t)
          return v
        }
        return v + 2
      })
    }, 18)
    return () => clearInterval(t)
  }, [texto])

  return (
    <span>
      {texto.slice(0, visible)}
      {visible < texto.length && <span className="ml-0.5 inline-block h-4 w-px translate-y-0.5 bg-foreground" />}
    </span>
  )
}

function Estado({ tono, children }: { tono: 'ok' | 'riesgo'; children: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-xs font-medium',
        tono === 'ok' ? 'bg-success-wash text-success' : 'bg-warning-wash text-warning',
      )}
    >
      <span className="size-1.5 rounded-full bg-current" aria-hidden />
      {children}
    </span>
  )
}

