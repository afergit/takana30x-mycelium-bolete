import { Outlet, useLocation } from 'react-router-dom'
import { AndinaLogo, MyceliumMark } from '@/components/mycelium/Logos'

export const pasosDia1 = [
  { slug: 'fuentes', titulo: 'Fuentes' },
  { slug: 'entrevista', titulo: 'Entrevista' },
  { slug: 'mapa', titulo: 'Mapa' },
  { slug: 'listo', titulo: 'Listo' },
] as const

/**
 * Flujo de onboarding del Día 1: sin barra lateral, con indicador "Paso N de 4".
 * Cada paso trae su propio botón para avanzar.
 */
export function OnboardingLayout() {
  const { pathname } = useLocation()
  const indice = Math.max(0, pasosDia1.findIndex((p) => pathname.endsWith(`/${p.slug}`)))

  return (
    <div className="flex min-h-svh flex-col">
      <header className="flex items-center gap-3 border-b border-border/60 px-6 py-4">
        <MyceliumMark />
        <span className="text-sm font-medium">Mycelium</span>
        <span className="text-faint">·</span>
        <AndinaLogo className="text-lg" />
        <div className="ml-auto flex items-center gap-4">
          <span className="font-mono text-xs text-muted-foreground">
            Paso {indice + 1} de {pasosDia1.length}
          </span>
          <div className="flex gap-1.5" aria-hidden>
            {pasosDia1.map((p, i) => (
              <span key={p.slug} className={`h-1 w-8 rounded-full ${i <= indice ? 'bg-primary' : 'bg-surface-2'}`} />
            ))}
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-12">
        <Outlet />
      </main>
    </div>
  )
}
