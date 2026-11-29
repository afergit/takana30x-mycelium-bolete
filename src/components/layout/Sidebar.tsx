import {
  BookOpen,
  Brain,
  ChevronsLeft,
  ChevronsUpDown,
  FileText,
  Gift,
  LayoutPanelLeft,
  MessageCircle,
  Plug,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { honguitos, tuEquipo } from '@/data/andina'
import { HonguitoAvatar } from '@/components/mycelium/HonguitoAvatar'
import { EspacioIcono } from '@/components/mycelium/Logos'

const navegacion = [
  { to: '/pregunta', label: 'Pregúntale a tu cerebro', icono: LayoutPanelLeft },
  { to: '/coaching', label: 'Coaching', icono: MessageCircle },
  { to: '/mapa', label: 'Cerebro', icono: Brain },
  { to: '/documentos', label: 'Documentos', icono: FileText },
  { to: '/conexiones', label: 'Conexiones', icono: Plug },
  { to: '/academia', label: 'Academia', icono: BookOpen },
]

/** Solo Bolete tiene vista en este prototipo. */
const rutasHonguito: Partial<Record<string, string>> = { bolete: '/bolete' }

const itemBase =
  'flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-foreground/90 transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-2'

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav aria-label="Navegación principal" className="flex h-full flex-col gap-1 p-3">
      {/* Selector de espacio */}
      <div className="mb-3 flex items-center gap-2">
        <button
          type="button"
          className="flex flex-1 items-center gap-2.5 rounded-lg bg-surface-2/70 px-3 py-2 text-sm font-medium hover:bg-surface-2"
        >
          <EspacioIcono />
          Andina
          <ChevronsUpDown className="ml-auto size-3.5 text-faint" aria-hidden />
        </button>
        <button
          type="button"
          className="rounded-md p-1.5 text-faint hover:bg-accent hover:text-foreground"
          aria-label="Contraer barra lateral"
        >
          <ChevronsLeft className="size-4" />
        </button>
      </div>

      <div className="mb-2 h-px bg-border" />

      {navegacion.map(({ to, label, icono: Icono }) => (
        <NavLink
          key={to}
          to={to}
          onClick={onNavigate}
          className={({ isActive }) => cn(itemBase, isActive && 'bg-accent text-foreground')}
        >
          <Icono className="size-4 text-muted-foreground" aria-hidden />
          {label}
        </NavLink>
      ))}

      <p className="mt-5 mb-1 px-3 text-xs text-faint">Tu equipo</p>

      {tuEquipo.map((id) => {
        const h = honguitos[id]
        const ruta = rutasHonguito[id]
        const contenido = (
          <>
            <HonguitoAvatar id={id} size="md" />
            <span className="flex flex-col leading-tight">
              <span className="font-medium">{h.nombre}</span>
              <span className="text-xs text-muted-foreground">{h.puesto}</span>
            </span>
            {id === 'truffle' && (
              <span className="ml-auto rounded-md bg-moss-wash px-2 py-0.5 text-[11px] text-moss-hover">4 abiertas</span>
            )}
            {h.nuevo && (
              <span className="ml-auto rounded-md bg-primary px-2 py-0.5 text-[11px] font-medium text-primary-foreground">
                Nuevo
              </span>
            )}
          </>
        )
        return ruta ? (
          <NavLink
            key={id}
            to={ruta}
            onClick={onNavigate}
            className={({ isActive }) => cn(itemBase, 'py-1.5', isActive && 'bg-accent')}
          >
            {contenido}
          </NavLink>
        ) : (
          <div key={id} className={cn(itemBase, 'cursor-default py-1.5 hover:bg-transparent')}>
            {contenido}
          </div>
        )
      })}

      <div className="mt-auto pt-4">
        <button
          type="button"
          className="flex w-full items-center gap-3 rounded-lg bg-surface-2/60 px-3 py-2.5 text-sm hover:bg-surface-2"
        >
          <Gift className="size-4 text-muted-foreground" aria-hidden />
          Regala un mes gratis
        </button>
      </div>
    </nav>
  )
}
