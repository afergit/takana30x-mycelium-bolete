import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { HonguitoAvatar } from '@/components/mycelium/HonguitoAvatar'

const ESPERA_MS = 2600

/** Transición breve "Bolete está listo" y entrada a /bolete. */
export function Listo() {
  const navigate = useNavigate()

  useEffect(() => {
    const t = setTimeout(() => navigate('/bolete', { replace: true }), ESPERA_MS)
    return () => clearTimeout(t)
  }, [navigate])

  return (
    <div className="flex min-h-[55svh] flex-col items-center justify-center gap-6 text-center" role="status">
      <span className="relative animate-in fade-in zoom-in-90 duration-700">
        <span className="absolute -inset-3 rounded-full bg-primary/20 motion-safe:animate-ping" aria-hidden />
        <HonguitoAvatar id="bolete" className="relative size-28" />
      </span>
      <div className="animate-in fade-in slide-in-from-bottom-2 duration-700">
        <h1 className="text-5xl">Bolete está listo</h1>
        <p className="mt-3 text-muted-foreground">Tu honguito de Operaciones ya está en su puesto.</p>
      </div>
      <div className="h-1 w-48 overflow-hidden rounded-full bg-surface-2" aria-hidden>
        <div className="h-full rounded-full bg-primary" style={{ animation: `llenar ${ESPERA_MS}ms linear forwards` }} />
      </div>
      <Link to="/bolete" replace className="text-sm text-faint underline-offset-4 hover:text-foreground hover:underline">
        Entrar ahora
      </Link>
    </div>
  )
}
