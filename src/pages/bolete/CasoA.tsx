import { AlertTriangle, ArrowLeft, Check, CheckCircle2, PenLine, Send, ShieldCheck, Undo2 } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Aviso } from '@/components/mycelium/Aviso'
import { FuenteChip } from '@/components/mycelium/FuenteChip'
import { HonguitoAvatar } from '@/components/mycelium/HonguitoAvatar'
import { casoA, casoB, resumenOrdenCompra } from '@/data/andina'
import { cn } from '@/lib/utils'
import { useMyceliumStore } from '@/store/mycelium'

type IdChequeo = (typeof casoA.chequeos)[number]['id']
const SEGUNDOS_DESHACER = 5

export function CasoA() {
  const ocFirmada = useMyceliumStore((s) => s.ordenCompraFirmada)
  const regla = useMyceliumStore((s) => s.reglaOrdenCompra)
  const condicionPago = casoB.opciones.find((o) => o.id === regla)?.corto
  const estadoCaso = useMyceliumStore((s) => s.casos.a)
  const firmarOrdenCompra = useMyceliumStore((s) => s.firmarOrdenCompra)
  const setEstadoCaso = useMyceliumStore((s) => s.setEstadoCaso)

  const enviado = estadoCaso === 'resuelto'
  const [entregaAgregada, setEntregaAgregada] = useState(enviado)
  const [horarioPreguntado, setHorarioPreguntado] = useState(enviado)
  const [dialogoOC, setDialogoOC] = useState(false)
  const [intentoBloqueado, setIntentoBloqueado] = useState(false)
  const [cuentaRegresiva, setCuentaRegresiva] = useState<number | null>(null)
  const [avisoFinal, setAvisoFinal] = useState<number | null>(null)

  const verde: Record<IdChequeo, boolean> = {
    oc: ocFirmada,
    inventario: entregaAgregada,
    horario: horarioPreguntado,
  }
  const pendientes = casoA.chequeos.filter((c) => !verde[c.id])
  const listoParaEnviar = pendientes.length === 0

  const marcarEnCurso = () => {
    if (estadoCaso === 'sin-empezar') setEstadoCaso('a', 'en-curso')
  }

  /* ───── Envío con "Deshacer" ───── */
  const envioPendiente = useRef(false)

  const confirmarEnvio = () => {
    if (!envioPendiente.current) return
    envioPendiente.current = false
    const s = useMyceliumStore.getState()
    s.aprobarTarjeta('truffle-casa-verde')
    s.registrarAmanita({ honguito: 'truffle', accion: casoA.amanita })
    s.sumarPreguntaResuelta()
    s.setEstadoCaso('a', 'resuelto')
    setCuentaRegresiva(null)
    setAvisoFinal(useMyceliumStore.getState().preguntasResueltas)
  }

  useEffect(() => {
    if (cuentaRegresiva === null) return
    if (cuentaRegresiva === 0) {
      confirmarEnvio()
      return
    }
    const t = setTimeout(() => setCuentaRegresiva((c) => (c === null ? null : c - 1)), 1000)
    return () => clearTimeout(t)
  }, [cuentaRegresiva])

  // Si Diego sale de la pantalla durante los 5 segundos, el envío se confirma.
  useEffect(() => () => confirmarEnvio(), [])

  useEffect(() => {
    if (avisoFinal === null) return
    const t = setTimeout(() => setAvisoFinal(null), 7000)
    return () => clearTimeout(t)
  }, [avisoFinal])

  const aprobarYEnviar = () => {
    envioPendiente.current = true
    setIntentoBloqueado(false)
    setCuentaRegresiva(SEGUNDOS_DESHACER)
  }

  const deshacer = () => {
    envioPendiente.current = false
    setCuentaRegresiva(null)
  }

  const enviando = cuentaRegresiva !== null

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-3">
        <Link to="/bolete" className="inline-flex w-fit items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="size-4" aria-hidden /> Bolete
        </Link>
        <p className="eyebrow">Caso A · Ventas y Operaciones</p>
        <h1 className="text-4xl leading-tight">{casoA.titulo}</h1>
      </header>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        {/* ───── Borrador de Truffle ───── */}
        <section aria-labelledby="borrador" className="flex flex-col rounded-xl border bg-card/80">
          <div className="flex items-center gap-2.5 border-b px-5 py-3.5">
            <HonguitoAvatar id="truffle" size="sm" />
            <h2 id="borrador" className="font-sans text-sm font-medium">
              Borrador de Truffle
            </h2>
            {enviado && (
              <span className="ml-auto inline-flex items-center gap-1 rounded-md bg-success-wash px-2 py-0.5 text-xs text-success">
                <Check className="size-3" aria-hidden /> Enviado
              </span>
            )}
          </div>

          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 border-b px-5 py-3 text-sm">
            <dt className="text-faint">Para</dt>
            <dd className="min-w-0 truncate">{casoA.correo.para}</dd>
            <dt className="text-faint">Asunto</dt>
            <dd className="font-medium">{casoA.correo.asunto}</dd>
          </dl>

          <div className="flex flex-1 flex-col gap-3 px-5 py-4 text-[15px] leading-relaxed">
            <p>{casoA.correo.saludo}</p>
            <p>
              {casoA.correo.cuerpo}
              {entregaAgregada && <LineaAgregada>{casoA.correo.lineaEntrega}</LineaAgregada>}
            </p>
            {horarioPreguntado && (
              <p>
                <LineaAgregada>{casoA.correo.lineaHorario}</LineaAgregada>
              </p>
            )}
            <p>{casoA.correo.cierre}</p>
            <p className="text-muted-foreground">{casoA.correo.firma}</p>
          </div>

          <div className="flex flex-wrap gap-2 px-5 pb-4">
            {casoA.correo.fuentes.map((f) => (
              <FuenteChip key={f} id={f} />
            ))}
          </div>

          {/* Pie de envío */}
          <div className="flex flex-col gap-3 border-t px-5 py-4">
            {enviado ? (
              <p className="flex items-center gap-2 text-sm text-success">
                <CheckCircle2 className="size-4" aria-hidden /> Enviado a Paula · revisado por Bolete · aprobado por Diego
              </p>
            ) : listoParaEnviar ? (
              <Button onClick={aprobarYEnviar} disabled={enviando} className="self-start">
                <Send aria-hidden /> Aprobar y enviar
              </Button>
            ) : (
              <>
                <div className="flex flex-wrap items-center gap-3">
                  <Button disabled>
                    <Send aria-hidden /> Enviar
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-muted-foreground"
                    onClick={() => setIntentoBloqueado(true)}
                  >
                    Intentar enviar igual
                  </Button>
                </div>
                <p className="flex items-center gap-2 text-sm text-warning">
                  <ShieldCheck className="size-4" aria-hidden />
                  Bolete frenó el envío: hay {pendientes.length} {pendientes.length === 1 ? 'cosa' : 'cosas'} por resolver
                </p>
                {intentoBloqueado && (
                  <div role="alert" className="rounded-lg border border-warning/40 bg-warning-wash/60 p-3 text-sm animate-in fade-in">
                    <p className="font-medium text-warning">No envié nada. Antes de que salga, falta resolver:</p>
                    <ul className="mt-2 flex list-disc flex-col gap-1 pl-5 text-foreground/90">
                      {pendientes.map((c) => (
                        <li key={c.id}>{c.pendiente}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            )}
          </div>
        </section>

        {/* ───── Bolete revisó si se puede cumplir ───── */}
        <section aria-labelledby="revision" className="flex flex-col gap-4 rounded-xl border bg-card/80 p-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <HonguitoAvatar id="bolete" size="sm" />
            <h2 id="revision" className="text-xl">
              Bolete revisó si se puede cumplir
            </h2>
          </div>
          <span className="inline-flex w-fit items-center gap-1.5 rounded-md border border-moss-deep/60 bg-moss-wash/60 px-2 py-1 font-mono text-[10px] tracking-widest text-moss-hover uppercase">
            <ShieldCheck className="size-3.5" aria-hidden /> Guarda de Operaciones
          </span>
          <ol className="flex flex-col gap-3">
            {casoA.chequeos.map((c) => {
              const ok = verde[c.id]
              const tono = ok ? 'ok' : c.tonoInicial
              return (
                <li
                  key={c.id}
                  className={cn(
                    'flex gap-3 rounded-lg border p-3 transition-colors duration-500',
                    tono === 'ok' && 'border-success/30 bg-success-wash/40',
                    tono === 'riesgo' && 'border-warning/30 bg-warning-wash/30',
                    tono === 'mal' && 'border-danger/30 bg-danger-wash/40',
                  )}
                >
                  <Semaforo tono={tono} />
                  <div className="flex min-w-0 flex-col gap-2">
                    <p className="text-sm leading-snug">{ok ? c.resuelto : c.pendiente}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {c.fuentes.map((f) => (
                        <FuenteChip key={f} id={f} />
                      ))}
                    </div>
                  </div>
                </li>
              )
            })}
          </ol>
        </section>
      </div>

      {/* ───── Plan de Bolete ───── */}
      {!enviado && (
        <section aria-labelledby="plan" className="rounded-xl border bg-card/80 p-5">
          <h2 id="plan" className="mb-3 text-2xl">
            Plan de Bolete
          </h2>
          <ol className="divide-y">
            {casoA.plan.map((p, i) => {
              const hecho = verde[p.chequeo]
              return (
                <li key={p.chequeo} className="flex flex-col gap-3 py-3 sm:flex-row sm:items-center">
                  <span
                    className={cn(
                      'flex size-6 shrink-0 items-center justify-center rounded-full font-mono text-[11px]',
                      hecho ? 'bg-success-wash text-success' : 'bg-surface-2 text-muted-foreground',
                    )}
                  >
                    {hecho ? <Check className="size-3.5" aria-hidden /> : i + 1}
                  </span>
                  <p className={cn('flex-1 text-sm', hecho && 'text-muted-foreground line-through decoration-moss-deep')}>{p.accion}</p>
                  {hecho ? (
                    <span className="text-xs text-success">Hecho</span>
                  ) : p.chequeo === 'oc' ? (
                    <Button size="sm" onClick={() => setDialogoOC(true)}>
                      <PenLine aria-hidden /> Revisar y firmar
                    </Button>
                  ) : p.chequeo === 'inventario' ? (
                    <Button
                      size="sm"
                      onClick={() => {
                        setEntregaAgregada(true)
                        marcarEnCurso()
                      }}
                    >
                      Agregar al correo
                    </Button>
                  ) : (
                    <Button
                      size="sm"
                      onClick={() => {
                        setHorarioPreguntado(true)
                        marcarEnCurso()
                      }}
                    >
                      Agregar la pregunta
                    </Button>
                  )}
                </li>
              )
            })}
          </ol>
        </section>
      )}

      {/* Firmar la orden de compra */}
      <Dialog open={dialogoOC} onOpenChange={setDialogoOC}>
        <DialogContent className="border-border-strong bg-card sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-serif text-2xl font-normal">{resumenOrdenCompra.titulo}</DialogTitle>
            <DialogDescription>Resumen para firmar. Venció el viernes 20 de noviembre.</DialogDescription>
          </DialogHeader>
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 rounded-lg bg-surface-2/60 p-4 text-sm">
            {resumenOrdenCompra.filas.map(([k, v]) => (
              <div key={k} className="contents">
                <dt className="text-faint">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
            <dt className="text-faint">Pago</dt>
            <dd className={condicionPago ? undefined : 'text-warning'}>
              {condicionPago ?? (
                <>
                  Por definir: hay dos reglas que se contradicen.{' '}
                  <Link to="/bolete/caso-b" className="underline underline-offset-4">
                    Resolver en el caso B
                  </Link>
                </>
              )}
            </dd>
          </dl>
          <p className="text-xs text-faint">
            {resumenOrdenCompra.fuente} ·{' '}
            <Link to="/bolete/caso-b" className="underline underline-offset-4 hover:text-foreground">
              ver el borrador completo
            </Link>
          </p>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setDialogoOC(false)}>
              Cancelar
            </Button>
            <Button
              onClick={() => {
                firmarOrdenCompra()
                marcarEnCurso()
                setDialogoOC(false)
              }}
            >
              <PenLine aria-hidden /> Aprobar y firmar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Deshacer durante 5 segundos */}
      {enviando && (
        <Aviso>
          <Send className="size-4 text-primary" aria-hidden />
          <span>Enviando a Paula en {cuentaRegresiva} s</span>
          <Button size="sm" variant="outline" className="border-border-strong bg-transparent" onClick={deshacer}>
            <Undo2 aria-hidden /> Deshacer
          </Button>
        </Aviso>
      )}

      {/* Lo resolviste sin llamar a Laura */}
      {avisoFinal !== null && (
        <Aviso onCerrar={() => setAvisoFinal(null)}>
          <CheckCircle2 className="size-5 shrink-0 text-success" aria-hidden />
          <span className="flex flex-col">
            <span className="font-medium">Lo resolviste sin llamar a Laura</span>
            <span className="text-xs text-muted-foreground">
              Preguntas resueltas sin interrumpir a Laura: {avisoFinal}
            </span>
          </span>
          <Link to="/bolete" className="ml-2 text-sm font-medium text-primary underline-offset-4 hover:underline">
            Volver a Bolete
          </Link>
        </Aviso>
      )}
    </div>
  )
}

function LineaAgregada({ children }: { children: string }) {
  return (
    <span className="ml-1 rounded bg-moss-wash/70 px-1 py-0.5 text-moss-hover animate-in fade-in duration-500" title="Agregado por Bolete">
      {children}
    </span>
  )
}

function Semaforo({ tono }: { tono: 'ok' | 'riesgo' | 'mal' }) {
  const etiqueta = tono === 'ok' ? 'En verde' : tono === 'riesgo' ? 'En ámbar' : 'En rojo'
  return (
    <span
      className={cn(
        'mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full transition-colors duration-500',
        tono === 'ok' && 'bg-success text-[#14130F]',
        tono === 'riesgo' && 'bg-warning text-[#14130F]',
        tono === 'mal' && 'bg-danger text-[#14130F]',
      )}
      aria-label={etiqueta}
      title={etiqueta}
    >
      {tono === 'ok' ? <Check className="size-3.5" /> : <AlertTriangle className="size-3.5" />}
    </span>
  )
}
