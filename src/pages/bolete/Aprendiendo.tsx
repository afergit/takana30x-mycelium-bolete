import { CheckCircle2, MessageCircleQuestion, Mic } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { FuenteChip } from '@/components/mycelium/FuenteChip'
import { SolicitudVozDialog } from '@/components/mycelium/SolicitudVozDialog'
import { preguntasSinRespuesta, type PreguntaSinRespuesta } from '@/data/andina'
import { cn } from '@/lib/utils'
import { useMyceliumStore } from '@/store/mycelium'

/** Pestaña "Lo que Bolete está aprendiendo": preguntas sin respuesta y quién las sabe. */
export function Aprendiendo() {
  const procedimientoAprobado = useMyceliumStore((s) => s.procedimientoRutasNorteAprobado)
  const casoAResuelto = useMyceliumStore((s) => s.casos.a === 'resuelto')
  const solicitudes = useMyceliumStore((s) => s.solicitudesAprendizaje)
  const solicitudRutas = useMyceliumStore((s) => s.solicitudRutasNorte)
  const pendientes = useMyceliumStore((s) => s.pendientesDocumentar)
  const [dialogo, setDialogo] = useState<PreguntaSinRespuesta | null>(null)

  return (
    <section aria-labelledby="aprendiendo" className="flex flex-col gap-4">
      <div>
        <h2 id="aprendiendo" className="text-2xl">
          Lo que Bolete está aprendiendo
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Preguntas que el equipo hizo y el cerebro no supo responder. Bolete no inventa: busca a quien sabe.
        </p>
      </div>

      <ul className="flex flex-col gap-3">
        {preguntasSinRespuesta.map((p) => {
          const aprendida = p.id === 'autoriza-flete' && procedimientoAprobado
          const enviada = solicitudes.includes(p.id) || (p.id === 'autoriza-flete' && !!solicitudRutas)
          return (
            <li
              key={p.id}
              className={cn(
                'flex flex-col gap-4 rounded-xl border bg-card/80 p-5 lg:flex-row lg:items-center',
                aprendida && 'border-moss-deep/60',
              )}
            >
              <div className="flex min-w-0 flex-1 gap-3">
                <span
                  className={cn(
                    'flex size-9 shrink-0 items-center justify-center rounded-full',
                    aprendida ? 'bg-success-wash text-success' : 'bg-warning-wash text-warning',
                  )}
                >
                  {aprendida ? <CheckCircle2 className="size-4" aria-hidden /> : <MessageCircleQuestion className="size-4" aria-hidden />}
                </span>
                <div className="flex min-w-0 flex-col gap-2">
                  <p className="font-medium">{p.texto}</p>
                  <div className="flex flex-wrap gap-2 text-xs">
                    <span className="rounded-md bg-surface-2 px-2 py-0.5 text-muted-foreground">Preguntada {p.veces} veces</span>
                    {aprendida ? (
                      <span className="rounded-md bg-success-wash px-2 py-0.5 text-success">Aprendida</span>
                    ) : (
                      pendientes.includes(p.id) && (
                        <span className="rounded-md bg-warning-wash px-2 py-0.5 text-warning">Pendiente de documentar</span>
                      )
                    )}
                  </div>
                  {aprendida && (
                    <div className="flex flex-wrap items-center gap-2 text-sm">
                      <span>Laura, hasta $700.000.</span>
                      <FuenteChip id="entrevista-laura" />
                    </div>
                  )}
                  {!aprendida && p.id === 'hora-casa-verde' && casoAResuelto && (
                    <p className="text-xs text-muted-foreground">Truffle se lo preguntó a Paula Ríos en el correo de hoy.</p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2.5 lg:w-56">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-moss-wash font-serif text-moss-hover">
                  {p.quienSabe.inicial}
                </span>
                <div className="min-w-0 text-xs leading-snug">
                  <p className="text-faint">Probablemente sabe</p>
                  <p className="font-medium text-foreground">{p.quienSabe.nombre}</p>
                  <p className="text-muted-foreground">{p.quienSabe.porque}</p>
                </div>
              </div>

              <div className="lg:w-60 lg:text-right">
                {aprendida ? (
                  <span className="text-xs text-success">Ya está en el cerebro</span>
                ) : enviada ? (
                  <span className="inline-flex flex-col items-start gap-1 text-xs lg:items-end">
                    <span className="flex items-center gap-1.5 text-success">
                      <CheckCircle2 className="size-3.5" aria-hidden /> Enviado a {p.quienSabe.nombre} (simulado)
                    </span>
                    {p.quienSabe.nombre === 'Laura' && (
                      <Link to="/laura" className="underline underline-offset-4 hover:text-primary">
                        Ver lo que recibe Laura
                      </Link>
                    )}
                  </span>
                ) : (
                  <Button size="sm" onClick={() => setDialogo(p)}>
                    <Mic aria-hidden /> Pedirle que lo explique por voz
                  </Button>
                )}
              </div>
            </li>
          )
        })}
      </ul>

      <SolicitudVozDialog pregunta={dialogo} onCerrar={() => setDialogo(null)} />
    </section>
  )
}
