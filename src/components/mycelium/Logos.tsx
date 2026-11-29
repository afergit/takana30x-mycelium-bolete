import { cn } from '@/lib/utils'

/** Logotipo del cliente Andina (marca de terceros, conserva su propio color). */
export function AndinaLogo({ className }: { className?: string }) {
  return (
    <span className={cn('font-serif text-xl leading-none tracking-tight', className)}>
      <span className="text-[#E0927A]">an</span>
      <span className="text-foreground">dina</span>
    </span>
  )
}

/** Marca Mycelium en musgo claro, para fondos oscuros. */
export function MyceliumMark({ className }: { className?: string }) {
  return <img src="/brand/logo/mycelium-mark-moss-light.svg" alt="Mycelium" className={cn('size-6', className)} />
}

/** Ícono del espacio de trabajo "Andina" (anillo). */
export function EspacioIcono({ className }: { className?: string }) {
  return (
    <span
      className={cn('inline-block size-4 rounded-full', className)}
      style={{
        background: 'conic-gradient(#B9CF8E, #E6D18A, #E0927A, #B9CF8E)',
        WebkitMask: 'radial-gradient(circle, transparent 38%, #000 40%)',
        mask: 'radial-gradient(circle, transparent 38%, #000 40%)',
      }}
      aria-hidden
    />
  )
}
