import { Sprout } from 'lucide-react'
import type { ReactNode } from 'react'

type Props = {
  titulo: string
  subtitulo?: string
  eyebrow?: string
  icono?: ReactNode
  children?: ReactNode
}

/** Pantalla base mientras llega el prompt de cada vista. */
export function Proximamente({ titulo, subtitulo, eyebrow, icono, children }: Props) {
  return (
    <div className="flex flex-col gap-6">
      <header className="flex items-center gap-4">
        {icono}
        <div>
          {eyebrow && <p className="eyebrow mb-1">{eyebrow}</p>}
          <h1 className="text-4xl leading-tight">{titulo}</h1>
          {subtitulo && <p className="mt-1 text-sm text-muted-foreground">{subtitulo}</p>}
        </div>
      </header>
      <section className="flex min-h-64 flex-col items-center justify-center gap-3 rounded-xl border bg-card/80 p-10 text-center">
        <Sprout className="size-6 text-moss" aria-hidden />
        <p className="font-serif text-2xl">Próximamente</p>
        <p className="max-w-sm text-sm text-muted-foreground">Esta vista está en construcción. El cerebro ya tiene los datos listos.</p>
        {children}
      </section>
    </div>
  )
}
