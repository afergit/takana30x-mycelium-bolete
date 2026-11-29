import { X } from 'lucide-react'
import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { Topbar } from './Topbar'

/** Layout de la app: barra lateral + barra superior + contenido. */
export function AppLayout() {
  const [menuAbierto, setMenuAbierto] = useState(false)

  return (
    <div className="flex min-h-svh gap-4 p-3 lg:p-4">
      {/* Barra lateral fija en escritorio */}
      <aside className="sticky top-4 hidden h-[calc(100svh-2rem)] w-64 shrink-0 rounded-2xl border bg-sidebar/90 lg:block">
        <Sidebar />
      </aside>

      {/* Barra lateral en móvil */}
      {menuAbierto && (
        <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true">
          <button
            type="button"
            className="absolute inset-0 bg-black/60"
            aria-label="Cerrar menú"
            onClick={() => setMenuAbierto(false)}
          />
          <aside className="relative h-full w-72 border-r bg-sidebar">
            <button
              type="button"
              className="absolute top-3 -right-11 rounded-md bg-card p-2"
              onClick={() => setMenuAbierto(false)}
              aria-label="Cerrar menú"
            >
              <X className="size-4" />
            </button>
            <Sidebar onNavigate={() => setMenuAbierto(false)} />
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col gap-6">
        <Topbar onAbrirMenu={() => setMenuAbierto(true)} />
        <main className="mx-auto w-full max-w-5xl pb-10">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
