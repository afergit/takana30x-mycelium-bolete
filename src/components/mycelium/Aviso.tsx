import { X } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

/** Aviso flotante abajo a la derecha (tipo toast). */
export function Aviso({ children, onCerrar, className }: { children: ReactNode; onCerrar?: () => void; className?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        'fixed right-6 bottom-6 z-50 flex max-w-md items-center gap-3 rounded-xl border border-moss-deep bg-card px-4 py-3 text-sm shadow-xl animate-in fade-in slide-in-from-bottom-2',
        className,
      )}
    >
      {children}
      {onCerrar && (
        <button type="button" onClick={onCerrar} className="text-faint hover:text-foreground" aria-label="Cerrar aviso">
          <X className="size-4" />
        </button>
      )}
    </div>
  )
}
