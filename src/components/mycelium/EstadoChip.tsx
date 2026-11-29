import { cn } from '@/lib/utils'

export type Tono = 'ok' | 'riesgo' | 'mal' | 'neutro'

const estilos: Record<Tono, string> = {
  ok: 'bg-success-wash text-success',
  riesgo: 'bg-warning-wash text-warning',
  mal: 'bg-danger-wash text-danger',
  neutro: 'bg-surface-2 text-muted-foreground',
}

/** Mapea los textos de estado del producto a su tono. */
export const tonoDeEstado = (estado: string): Tono => {
  const e = estado.toLowerCase()
  if (e.includes('camino') || e.includes('al día') || e.includes('conectad') || e.includes('aprobad')) return 'ok'
  if (e.includes('riesgo') || e.includes('atención') || e.includes('revisar')) return 'riesgo'
  if (e.includes('atrasad') || e.includes('vencid') || e.includes('lejos')) return 'mal'
  return 'neutro'
}

/** Chip de estado: verde "En camino", ámbar "En riesgo", rojo apagado "Atrasado" o "Vencido". */
export function EstadoChip({ children, tono, className }: { children: string; tono?: Tono; className?: string }) {
  const t = tono ?? tonoDeEstado(children)
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-xs font-medium whitespace-nowrap',
        estilos[t],
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-current" aria-hidden />
      {children}
    </span>
  )
}
