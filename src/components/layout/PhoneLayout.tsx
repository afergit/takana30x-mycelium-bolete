import { BatteryFull, Signal, Wifi } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Props = {
  children: ReactNode
  /** Texto al lado del teléfono (solo en escritorio). */
  lateral?: ReactNode
  hora?: string
}

/** Marco de teléfono (~390x780) centrado. Todo pasa adentro. Sin barra lateral de la app. */
export function PhoneLayout({ children, lateral, hora = '10:24' }: Props) {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-12 p-6 lg:flex-row lg:gap-20">
      <div className="relative h-[780px] max-h-[calc(100svh-3rem)] w-[390px] max-w-full shrink-0 rounded-[52px] border-[11px] border-[#0B0A07] bg-[#100F0C] shadow-[0_30px_80px_rgb(0_0_0/0.55)] ring-1 ring-border-strong">
        {/* Isla */}
        <div className="absolute top-2.5 left-1/2 z-20 h-7 w-28 -translate-x-1/2 rounded-full bg-[#0B0A07]" aria-hidden />
        <div className="flex h-full flex-col overflow-hidden rounded-[41px]">
          {/* Barra de estado */}
          <div className="flex h-12 shrink-0 items-center justify-between px-7 pt-1 text-xs font-medium" aria-hidden>
            <span>{hora}</span>
            <span className="flex items-center gap-1.5">
              <Signal className="size-3.5" />
              <Wifi className="size-3.5" />
              <BatteryFull className="size-4" />
            </span>
          </div>
          <div className="relative flex min-h-0 flex-1 flex-col">{children}</div>
          <div className="flex h-6 shrink-0 items-center justify-center" aria-hidden>
            <span className="h-1 w-32 rounded-full bg-foreground/60" />
          </div>
        </div>
      </div>

      <aside className="hidden max-w-sm flex-col gap-6 lg:flex">
        {lateral}
        <Link to="/bolete" className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">
          Volver a la vista de Diego
        </Link>
      </aside>
    </div>
  )
}
