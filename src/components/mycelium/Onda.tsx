import { cn } from '@/lib/utils'

/** Onda de audio animada mientras alguien habla. */
export function Onda({ activa, className }: { activa: boolean; className?: string }) {
  const barras = [0.4, 0.7, 1, 0.6, 0.9, 0.5, 0.8, 0.45, 0.75]
  return (
    <span className={cn('flex h-6 items-center gap-1', className)} aria-hidden>
      {barras.map((h, i) => (
        <span
          key={i}
          className={cn('w-1 rounded-full bg-primary transition-all', activa ? 'onda-barra' : 'opacity-25')}
          style={{ height: activa ? `${h * 100}%` : '20%', animationDelay: `${i * 90}ms` }}
        />
      ))}
    </span>
  )
}
