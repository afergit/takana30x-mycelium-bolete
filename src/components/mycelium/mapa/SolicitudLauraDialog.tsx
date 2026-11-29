import { Mail, MessageCircle, Send } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { HonguitoAvatar } from '@/components/mycelium/HonguitoAvatar'
import { mensajeSolicitudLaura } from '@/data/andina'
import { cn } from '@/lib/utils'
import { useMyceliumStore, type CanalSolicitud } from '@/store/mycelium'

const canales: { id: CanalSolicitud; etiqueta: string; detalle: string; icono: typeof Mail }[] = [
  { id: 'whatsapp', etiqueta: 'WhatsApp', detalle: 'Donde Laura responde más rápido', icono: MessageCircle },
  { id: 'correo', etiqueta: 'Correo', detalle: 'laura@andina.co', icono: Mail },
]

type Props = {
  abierto: boolean
  onAbiertoChange: (v: boolean) => void
  onEnviado: () => void
}

/** Modal "Pedirle a Laura que lo explique": canal + vista previa del mensaje. */
export function SolicitudLauraDialog({ abierto, onAbiertoChange, onEnviado }: Props) {
  const [canal, setCanal] = useState<CanalSolicitud>('whatsapp')
  const enviar = useMyceliumStore((s) => s.enviarSolicitudRutasNorte)

  return (
    <Dialog open={abierto} onOpenChange={onAbiertoChange}>
      <DialogContent className="border-border-strong bg-card sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl font-normal">Pedirle a Laura que lo explique</DialogTitle>
          <DialogDescription>Le toma 5 minutos por voz. Bolete lo escribe y ella solo lo aprueba.</DialogDescription>
        </DialogHeader>

        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 text-xs text-faint">Canal</legend>
          <div className="grid grid-cols-2 gap-2" role="radiogroup">
            {canales.map(({ id, etiqueta, detalle, icono: Icono }) => {
              const activo = canal === id
              return (
                <button
                  key={id}
                  type="button"
                  role="radio"
                  aria-checked={activo}
                  onClick={() => setCanal(id)}
                  className={cn(
                    'flex items-start gap-2.5 rounded-lg border p-3 text-left transition-colors',
                    activo ? 'border-moss bg-moss-wash/50' : 'border-border hover:border-border-strong',
                  )}
                >
                  <Icono className={cn('mt-0.5 size-4', activo ? 'text-primary' : 'text-muted-foreground')} aria-hidden />
                  <span>
                    <span className="block text-sm font-medium">{etiqueta}</span>
                    <span className="block text-xs text-faint">{detalle}</span>
                  </span>
                </button>
              )
            })}
          </div>
        </fieldset>

        <div>
          <p className="mb-2 text-xs text-faint">Vista previa</p>
          <div className="flex gap-3 rounded-xl bg-surface-2/70 p-4">
            <HonguitoAvatar id="bolete" size="sm" />
            <p className="text-sm leading-relaxed">{mensajeSolicitudLaura}</p>
          </div>
        </div>

        <DialogFooter>
          <Button variant="ghost" onClick={() => onAbiertoChange(false)}>
            Cancelar
          </Button>
          <Button
            onClick={() => {
              enviar(canal)
              onEnviado()
            }}
          >
            <Send aria-hidden /> Enviar a Laura
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
