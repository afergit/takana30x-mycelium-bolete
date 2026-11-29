import { FileText, Quote } from 'lucide-react'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { fragmentosFuente } from '@/data/andina'
import { cn } from '@/lib/utils'

/** Resalta una frase dentro de una línea del fragmento. */
function conResaltado(linea: string, resaltado?: string) {
  if (!resaltado || !linea.includes(resaltado)) return linea
  const [antes, despues] = linea.split(resaltado)
  return (
    <>
      {antes}
      <mark className="rounded bg-moss-wash px-0.5 text-moss-hover">{resaltado}</mark>
      {despues}
    </>
  )
}

/** Chip de fuente: al tocarlo abre el panel lateral "De dónde salió" con un fragmento. */
export function FuenteChip({ id, className }: { id: string; className?: string }) {
  const f = fragmentosFuente[id]
  if (!f) return null

  return (
    <Sheet>
      <SheetTrigger asChild>
        <button
          type="button"
          className={cn(
            'inline-flex items-center gap-1.5 rounded-md bg-surface-2 px-2 py-0.5 text-left text-xs text-muted-foreground transition-colors hover:bg-moss-wash hover:text-moss-hover',
            className,
          )}
        >
          <FileText className="size-3 shrink-0" aria-hidden />
          {f.titulo}
        </button>
      </SheetTrigger>
      <SheetContent className="w-full border-border-strong bg-card sm:max-w-md">
        <SheetHeader>
          <p className="eyebrow">De dónde salió</p>
          <SheetTitle className="font-serif text-2xl font-normal">{f.titulo}</SheetTitle>
          <SheetDescription>
            {f.ruta} · {f.fecha}
          </SheetDescription>
        </SheetHeader>
        <div className="flex flex-col gap-4 px-4">
          <figure className="rounded-xl border bg-background/50 p-4">
            <Quote className="mb-2 size-4 text-moss" aria-hidden />
            <ul className="flex flex-col gap-2.5 text-sm leading-relaxed">
              {f.lineas.map((l) => {
                const m = l.match(/^([A-ZÁÉÍÓÚÑ][\wáéíóúñ]+):\s(.*)$/)
                return (
                  <li key={l}>
                    {m ? (
                      <>
                        <span className="mr-1.5 font-medium text-foreground">{m[1]}:</span>
                        <span className="text-muted-foreground">{conResaltado(m[2], f.resaltado)}</span>
                      </>
                    ) : (
                      <span className="text-muted-foreground">{conResaltado(l, f.resaltado)}</span>
                    )}
                  </li>
                )
              })}
            </ul>
          </figure>
          <p className="text-xs text-faint">
            {f.simulado ? 'Fragmento simulado para el demo. ' : ''}El archivo original sigue en su lugar; el cerebro solo guarda la referencia.
          </p>
        </div>
      </SheetContent>
    </Sheet>
  )
}
