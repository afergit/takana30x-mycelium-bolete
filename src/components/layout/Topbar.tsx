import { Bell, CircleHelp, Menu, RotateCcw, Search, Sparkles } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { AndinaLogo } from '@/components/mycelium/Logos'
import { usuario } from '@/data/andina'
import { SelectorMotor } from './SelectorMotor'
import { useMyceliumStore } from '@/store/mycelium'

export function Topbar({ onAbrirMenu }: { onAbrirMenu: () => void }) {
  const navigate = useNavigate()
  const buscador = useRef<HTMLInputElement>(null)
  const reiniciarDemo = useMyceliumStore((s) => s.reiniciarDemo)

  // ⌘K / Ctrl+K enfoca el buscador
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        buscador.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header className="flex items-center gap-3">
      <button
        type="button"
        onClick={onAbrirMenu}
        className="rounded-md p-2 text-muted-foreground hover:bg-accent lg:hidden"
        aria-label="Abrir menú"
      >
        <Menu className="size-5" />
      </button>

      <label className="relative flex w-full max-w-xs items-center">
        <Search className="pointer-events-none absolute left-3 size-4 text-faint" aria-hidden />
        <input
          ref={buscador}
          type="search"
          placeholder="Busca lo que sea"
          className="h-9 w-full rounded-lg border bg-card/70 pr-12 pl-9 text-sm placeholder:text-faint focus:border-border-strong focus:outline-none"
        />
        <kbd className="pointer-events-none absolute right-2 rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
          ⌘K
        </kbd>
      </label>

      <div className="ml-auto flex items-center gap-1.5">
        <SelectorMotor />
        <Button
          variant="outline"
          size="sm"
          className="hidden h-9 border-border-strong bg-card/60 sm:inline-flex"
          onClick={() => navigate('/pregunta')}
        >
          <Sparkles className="size-3.5" aria-hidden />
          Pregúntale
        </Button>
        <button type="button" className="relative rounded-md p-2 text-muted-foreground hover:bg-accent" aria-label="Notificaciones">
          <Bell className="size-4" />
          <span className="absolute top-1.5 right-1.5 size-1.5 rounded-full bg-primary" />
        </button>
        <button type="button" className="hidden rounded-md p-2 text-muted-foreground hover:bg-accent sm:block" aria-label="Ayuda">
          <CircleHelp className="size-4" />
        </button>
        <button
          type="button"
          onClick={() => {
            reiniciarDemo()
            navigate('/dia1/fuentes')
          }}
          className="rounded-md p-2 text-muted-foreground hover:bg-accent"
          aria-label="Reiniciar demo"
          title="Reiniciar demo"
        >
          <RotateCcw className="size-4" />
        </button>
        <div className="ml-1 flex items-center gap-3 rounded-xl border bg-card/80 py-1.5 pr-1.5 pl-4">
          <AndinaLogo />
          <span
            className="inline-flex size-7 items-center justify-center rounded-lg bg-surface-2 text-xs font-medium"
            title={`${usuario.nombre} · ${usuario.rol}`}
          >
            {usuario.inicial}
          </span>
        </div>
      </div>
    </header>
  )
}
