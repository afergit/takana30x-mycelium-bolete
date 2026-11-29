import {
  Background,
  BackgroundVariant,
  MarkerType,
  ReactFlow,
  ReactFlowProvider,
  useNodesState,
  useReactFlow,
  type Edge,
  type Node,
} from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import { AlertTriangle, CheckCircle2, Maximize, Minus, Plus, Send, X } from 'lucide-react'
import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { HonguitoAvatar } from '@/components/mycelium/HonguitoAvatar'
import { hallazgosBolete, mapaOperaciones, type NodoMapa } from '@/data/andina'
import { cn } from '@/lib/utils'
import { useMyceliumStore } from '@/store/mycelium'
import { tiposDeNodo, type DatosNodo } from './nodos'
import { SolicitudLauraDialog } from './SolicitudLauraDialog'

const PROC = mapaOperaciones.procedimiento

/** Construye nodos y relaciones según el estado del demo. */
function construirGrafo(aprobado: boolean) {
  const nodos: NodoMapa[] = [...mapaOperaciones.nodos]
  const relaciones = mapaOperaciones.relaciones.filter((r) => !(aprobado && r.de === 'p-rutas' && r.a === 'u-laura'))
  if (aprobado) {
    nodos.push({ id: PROC.id, tipo: 'fuente', titulo: PROC.titulo, x: PROC.x, y: PROC.y })
    relaciones.push(
      { de: PROC.id, a: 'p-rutas' },
      { de: 'p-rutas', a: 'u-diego', etiqueta: 'responsable' },
      { de: 'p-rutas', a: 'u-laura', etiqueta: 'aprobó' },
    )
  }
  return { nodos, relaciones }
}

function vecinos(id: string | null, relaciones: { de: string; a: string }[]) {
  if (!id) return null
  const set = new Set([id])
  relaciones.forEach((r) => {
    if (r.de === id) set.add(r.a)
    if (r.a === id) set.add(r.de)
  })
  return set
}

type Props = {
  /** Acción al pie del mapa (p. ej. "Abrir Bolete" en el Día 1). */
  accionFinal?: ReactNode
}

/** Mapa de Operaciones de Andina: grafo + "Lo que Bolete encontró". Se usa en /dia1/mapa y /mapa. */
export function MapaOperaciones(props: Props) {
  return (
    <ReactFlowProvider>
      <MapaInterno {...props} />
    </ReactFlowProvider>
  )
}

function MapaInterno({ accionFinal }: Props) {
  const aprobado = useMyceliumStore((s) => s.procedimientoRutasNorteAprobado)
  const solicitud = useMyceliumStore((s) => s.solicitudRutasNorte)
  const { fitView } = useReactFlow()

  const [seleccion, setSeleccion] = useState<string | null>(null)
  const [dialogo, setDialogo] = useState(false)
  const [aviso, setAviso] = useState(false)

  const { nodos, relaciones } = useMemo(() => construirGrafo(aprobado), [aprobado])
  const conectados = useMemo(() => vecinos(seleccion, relaciones), [seleccion, relaciones])

  const datosDe = (n: NodoMapa): DatosNodo => ({
    titulo: n.titulo,
    inicial: n.tipo === 'persona' ? n.inicial : undefined,
    rol: n.tipo === 'persona' ? n.rol : undefined,
    alerta: n.tipo === 'proceso' && n.sinFuente && !aprobado,
    nuevo: n.id === PROC.id,
    atenuado: conectados ? !conectados.has(n.id) : false,
    resaltado: conectados ? conectados.has(n.id) : false,
  })

  const [nodes, setNodes, onNodesChange] = useNodesState<Node<DatosNodo>>(
    nodos.map((n) => ({ id: n.id, type: n.tipo, position: { x: n.x, y: n.y }, data: datosDe(n) })),
  )

  // Actualiza datos y agrega/quita nodos sin perder las posiciones que Diego movió.
  useEffect(() => {
    setNodes((actuales) =>
      nodos.map((n) => {
        const previo = actuales.find((a) => a.id === n.id)
        return { id: n.id, type: n.tipo, position: previo?.position ?? { x: n.x, y: n.y }, data: datosDe(n) }
      }),
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nodos, conectados, aprobado])

  // Encuadra de nuevo cuando aparece el procedimiento.
  useEffect(() => {
    const t = setTimeout(() => fitView({ duration: 500, padding: 0.2 }), 50)
    return () => clearTimeout(t)
  }, [aprobado, fitView])

  const edges: Edge[] = relaciones.map((r) => {
    const alerta = !aprobado && r.de === 'p-rutas' && r.a === 'u-laura'
    const activo = conectados ? conectados.has(r.de) && conectados.has(r.a) : false
    const color = alerta ? 'var(--warning)' : activo ? 'var(--primary)' : 'var(--border-strong)'
    return {
      id: `${r.de}-${r.a}`,
      source: r.de,
      target: r.a,
      label: r.etiqueta,
      animated: activo || r.de === PROC.id,
      style: {
        stroke: color,
        strokeWidth: activo || alerta ? 2 : 1.5,
        strokeDasharray: alerta ? '6 4' : undefined,
        opacity: conectados && !activo ? 0.25 : 1,
      },
      markerEnd: { type: MarkerType.ArrowClosed, color, width: 14, height: 14 },
      labelStyle: { fill: alerta ? 'var(--warning)' : 'var(--faint)', fontSize: 10 },
      labelBgStyle: { fill: 'var(--background)' },
      labelBgPadding: [4, 2] as [number, number],
    }
  })

  const verOrdenDeCompra = () => {
    setSeleccion('f-oc')
    setTimeout(
      () => fitView({ nodes: [{ id: 'f-oc' }, { id: 'p-compras' }], duration: 600, padding: 0.6, maxZoom: 1.3 }),
      50,
    )
  }

  const alEnviar = () => {
    setDialogo(false)
    setAviso(true)
  }

  useEffect(() => {
    if (!aviso) return
    const t = setTimeout(() => setAviso(false), 9000)
    return () => clearTimeout(t)
  }, [aviso])

  return (
    <div className="flex flex-col gap-6">
      <header>
        <p className="eyebrow mb-2">Cerebro · Operaciones</p>
        <h1 className="text-4xl leading-tight">El mapa de Operaciones de Andina</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Toca un nodo para ver con qué se conecta. Puedes mover, acercar y alejar.
        </p>
      </header>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_300px]">
        {/* Grafo */}
        <div className="flex flex-col gap-2">
        <div className="relative h-[560px] overflow-hidden rounded-xl border bg-card/50">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            nodeTypes={tiposDeNodo}
            onNodeClick={(_, n) => setSeleccion((s) => (s === n.id ? null : n.id))}
            onPaneClick={() => setSeleccion(null)}
            forceColorMode="dark"
            fitView
            fitViewOptions={{ padding: 0.2 }}
            minZoom={0.4}
            maxZoom={1.8}
            proOptions={{ hideAttribution: true }}
            nodesConnectable={false}
          >
            <Background variant={BackgroundVariant.Dots} gap={22} size={1} color="#3E3B34" />
          </ReactFlow>
        </div>
        <div className="flex items-center justify-between gap-3">
          <Leyenda />
          <ControlesZoom />
        </div>
        </div>

        {/* Lo que Bolete encontró */}
        <aside aria-labelledby="hallazgos" className="flex flex-col gap-3">
          <div className="flex items-center gap-2.5">
            <HonguitoAvatar id="bolete" size="sm" />
            <h2 id="hallazgos" className="text-xl">Lo que Bolete encontró</h2>
          </div>

          {aprobado ? (
            <Hallazgo tono="ok">Las rutas del norte ya tienen procedimiento escrito, dictado por Laura.</Hallazgo>
          ) : (
            <Hallazgo tono="riesgo">
              {hallazgosBolete.rutas}
              {solicitud ? (
                <span className="mt-3 flex flex-col gap-1 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5 text-success">
                    <CheckCircle2 className="size-3.5" aria-hidden /> Enviado a Laura (simulado)
                  </span>
                  <Link to="/laura" className="text-foreground underline underline-offset-4 hover:text-primary">
                    Ver lo que recibe Laura
                  </Link>
                </span>
              ) : (
                <Button size="sm" className="mt-3 h-auto py-2 whitespace-normal" onClick={() => setDialogo(true)}>
                  <Send aria-hidden /> Pedirle a Laura que lo explique (5 min)
                </Button>
              )}
            </Hallazgo>
          )}

          <Hallazgo tono="riesgo">
            {hallazgosBolete.oc}
            <Button
              size="sm"
              variant="outline"
              className="mt-3 border-border-strong bg-transparent"
              onClick={verOrdenDeCompra}
            >
              Ver
            </Button>
          </Hallazgo>

          <Hallazgo tono="ok">{hallazgosBolete.ok}</Hallazgo>

          {accionFinal && <div className="mt-auto pt-2">{accionFinal}</div>}
        </aside>
      </div>

      <SolicitudLauraDialog abierto={dialogo} onAbiertoChange={setDialogo} onEnviado={alEnviar} />

      {/* Aviso de envío */}
      {aviso && (
        <div
          role="status"
          className="fixed right-6 bottom-6 z-50 flex items-center gap-3 rounded-xl border border-moss-deep bg-card px-4 py-3 text-sm shadow-xl animate-in fade-in slide-in-from-bottom-2"
        >
          <CheckCircle2 className="size-4 text-success" aria-hidden />
          <span>Enviado a Laura (simulado)</span>
          <Link to="/laura" className="font-medium text-primary underline-offset-4 hover:underline">
            Ver lo que recibe Laura
          </Link>
          <button type="button" onClick={() => setAviso(false)} className="text-faint hover:text-foreground" aria-label="Cerrar aviso">
            <X className="size-4" />
          </button>
        </div>
      )}
    </div>
  )
}

function Hallazgo({ tono, children }: { tono: 'riesgo' | 'ok'; children: ReactNode }) {
  const riesgo = tono === 'riesgo'
  return (
    <div
      className={cn(
        'flex gap-3 rounded-xl border bg-card/80 p-4 text-sm leading-relaxed',
        riesgo ? 'border-warning/30' : 'border-moss-deep/40',
      )}
    >
      {riesgo ? (
        <AlertTriangle className="mt-0.5 size-4 shrink-0 text-warning" aria-label="En riesgo" />
      ) : (
        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" aria-label="En camino" />
      )}
      <div className="flex min-w-0 flex-col items-start">{children}</div>
    </div>
  )
}

function Leyenda() {
  return (
    <div className="flex gap-4 px-1 text-[11px] text-muted-foreground">
      <span className="flex items-center gap-1.5">
        <span className="size-2.5 rounded-sm border-2 border-moss-deep" /> Proceso
      </span>
      <span className="flex items-center gap-1.5">
        <span className="size-2.5 rounded-sm bg-surface-2 ring-1 ring-border-strong" /> Fuente
      </span>
      <span className="flex items-center gap-1.5">
        <span className="size-2.5 rounded-full bg-moss-wash ring-1 ring-border-strong" /> Persona
      </span>
    </div>
  )
}

function ControlesZoom() {
  const { zoomIn, zoomOut, fitView } = useReactFlow()
  const boton = 'rounded-md p-1.5 text-muted-foreground hover:bg-accent hover:text-foreground'
  return (
    <div className="flex items-center gap-0.5 rounded-lg border bg-card/80 p-0.5">
      <button type="button" className={boton} onClick={() => zoomOut({ duration: 200 })} aria-label="Alejar">
        <Minus className="size-3.5" />
      </button>
      <button type="button" className={boton} onClick={() => zoomIn({ duration: 200 })} aria-label="Acercar">
        <Plus className="size-3.5" />
      </button>
      <button type="button" className={boton} onClick={() => fitView({ duration: 400, padding: 0.2 })} aria-label="Ver todo el mapa">
        <Maximize className="size-3.5" />
      </button>
    </div>
  )
}
