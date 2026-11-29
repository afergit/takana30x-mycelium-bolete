import { cn } from '@/lib/utils'
import { honguitos, type HonguitoId } from '@/data/andina'

type Props = {
  id: HonguitoId
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const tamaños = { sm: 'size-7', md: 'size-9', lg: 'size-14' }

/** Avatar redondo de un honguito. Recorta el retrato hacia la cara; si la imagen falla, muestra la inicial. */
export function HonguitoAvatar({ id, size = 'md', className }: Props) {
  const h = honguitos[id]
  return (
    <span
      className={cn(
        'relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-surface-2 ring-1 ring-border-strong',
        tamaños[size],
        className,
      )}
      aria-label={h.nombre}
      title={`${h.nombre} · ${h.puesto}`}
    >
      <span className="font-serif text-sm text-muted-foreground" aria-hidden>
        {h.nombre[0]}
      </span>
      <img
        src={h.imagen}
        alt=""
        loading="lazy"
        className="absolute inset-0 size-full scale-[1.7] object-cover object-[50%_30%]"
        style={{ transformOrigin: '50% 40%' }}
        onError={(e) => (e.currentTarget.style.display = 'none')}
      />
    </span>
  )
}

/** Avatar de persona (inicial en un círculo). */
export function PersonaAvatar({ inicial, className }: { inicial: string; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-moss-wash text-xs font-medium text-moss-hover',
        className,
      )}
    >
      {inicial}
    </span>
  )
}
