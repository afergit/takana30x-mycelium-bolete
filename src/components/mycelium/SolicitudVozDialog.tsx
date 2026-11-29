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
import type { PreguntaSinRespuesta } from '@/data/andina'
import { cn } from '@/lib/utils'
import { useMyceliumStore } from '@/store/mycelium'

type Props = {
  pregunta: PreguntaSinRespuesta | null
  onCerrar: () => void
  onEnviado?: () => void
}

/** Pedirle a quien sabe que explique por voz una pregunta sin respuesta. */
export function SolicitudVozDialog({ pregunta, onCerrar, onEnviado }: Props) {
  const [canal, setCanal] = useState<'whatsapp' | 'correo'>('whatsapp')
  const pedir = useMyceliumStore((s) => s.pedirExplicacion)
  if (!pregunta) return null
  const quien = pregunta.quienSabe

  return (
    <Dialog open onOpenChange={(v) => !v && onCerrar()}>
      <DialogContent className="border-border-strong bg-card sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl font-normal">Pedirle a {quien.nombre} que lo explique</DialogTitle>
          <DialogDescription>
            {quien.porque}. Bolete lo escribe y {quien.nombre} solo lo aprueba.
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Canal">
          {(
            [
              { id: 'whatsapp', etiqueta: 'WhatsApp', icono: MessageCircle },
              { id: 'correo', etiqueta: 'Correo', icono: Mail },
            ] as const
          ).map(({ id, etiqueta, icono: Icono }) => (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={canal === id}
              onClick={() => setCanal(id)}
              className={cn(
                'flex items-center gap-2 rounded-lg border p-3 text-sm',
                canal === id ? 'border-moss bg-moss-wash/50' : 'hover:border-border-strong',
              )}
            >
              <Icono className="size-4" aria-hidden /> {etiqueta}
            </button>
          ))}
        </div>

        <div>
          <p className="mb-2 text-xs text-faint">Vista previa</p>
          <div className="flex gap-3 rounded-xl bg-surface-2/70 p-4">
            <HonguitoAvatar id="bolete" size="sm" />
            <p className="text-sm leading-relaxed">{pregunta.mensaje}</p>
          </div>
        </div>

        <DialogFooter>
          <Button variant="ghost" onClick={onCerrar}>
            Cancelar
          </Button>
          <Button
            onClick={() => {
              pedir(pregunta.id)
              onEnviado?.()
              onCerrar()
            }}
          >
            <Send aria-hidden /> Enviar a {quien.nombre}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
