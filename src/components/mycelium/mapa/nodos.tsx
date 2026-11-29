import { Handle, Position, type Node, type NodeProps } from '@xyflow/react'
import { AlertTriangle, Cog, FileText } from 'lucide-react'
import { cn } from '@/lib/utils'

export type DatosNodo = {
  titulo: string
  inicial?: string
  rol?: string
  alerta?: boolean
  nuevo?: boolean
  atenuado?: boolean
  resaltado?: boolean
}

export type NodoProceso = Node<DatosNodo, 'proceso'>
export type NodoFuente = Node<DatosNodo, 'fuente'>
export type NodoPersona = Node<DatosNodo, 'persona'>

const handle = '!size-2 !border-0 !bg-border-strong'

const envoltura = (d: DatosNodo) =>
  cn('transition-opacity duration-300', d.atenuado && 'opacity-30', d.resaltado && 'drop-shadow-[0_0_10px_rgb(185_207_142/0.25)]')

/** Proceso: verde. Si no tiene fuente escrita, borde ámbar e ícono de alerta. */
export function Proceso({ data }: NodeProps<NodoProceso>) {
  return (
    <div
      className={cn(
        envoltura(data),
        'flex w-52 items-center gap-2.5 rounded-xl border-2 bg-card px-3.5 py-3',
        data.alerta ? 'border-warning/80' : 'border-moss-deep',
      )}
    >
      <Handle type="target" position={Position.Left} className={handle} />
      <span
        className={cn(
          'flex size-7 shrink-0 items-center justify-center rounded-lg',
          data.alerta ? 'bg-warning-wash text-warning' : 'bg-moss-wash text-primary',
        )}
      >
        {data.alerta ? <AlertTriangle className="size-4" aria-label="Sin fuente escrita" /> : <Cog className="size-4" aria-hidden />}
      </span>
      <div className="min-w-0">
        <p className="text-sm leading-tight font-medium">{data.titulo}</p>
        <p className={cn('text-[11px]', data.alerta ? 'text-warning' : 'text-faint')}>
          {data.alerta ? 'Sin fuente escrita' : 'Proceso'}
        </p>
      </div>
      <Handle type="source" position={Position.Right} className={handle} />
    </div>
  )
}

/** Fuente: gris. */
export function Fuente({ data }: NodeProps<NodoFuente>) {
  return (
    <div
      className={cn(
        envoltura(data),
        'flex max-w-56 items-center gap-2 rounded-lg border bg-surface-2 px-3 py-2 text-xs text-muted-foreground',
        data.nuevo && 'border-moss-deep text-foreground animate-in fade-in zoom-in-95 duration-700',
      )}
    >
      <FileText className="size-3.5 shrink-0" aria-hidden />
      <span className="leading-snug">{data.titulo}</span>
      <Handle type="source" position={Position.Right} className={handle} />
    </div>
  )
}

/** Persona: avatar con inicial. */
export function Persona({ data }: NodeProps<NodoPersona>) {
  return (
    <div className={cn(envoltura(data), 'flex items-center gap-2.5')}>
      <Handle type="target" position={Position.Left} className={handle} />
      <span className="flex size-10 items-center justify-center rounded-full border border-border-strong bg-moss-wash font-serif text-lg text-moss-hover">
        {data.inicial}
      </span>
      <div className="leading-tight">
        <p className="text-sm font-medium">{data.titulo}</p>
        <p className="text-[11px] text-faint">{data.rol}</p>
      </div>
    </div>
  )
}

export const tiposDeNodo = { proceso: Proceso, fuente: Fuente, persona: Persona }
