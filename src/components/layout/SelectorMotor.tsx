import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import { nombreMotor, useMyceliumStore, type MotorIA } from '@/store/mycelium'

const motores: MotorIA[] = ['claude', 'gpt', 'gemini']

/** Selector de motor de IA. Cambia el motor con un pulso breve; la memoria de Andina es la misma. */
export function SelectorMotor() {
  const motor = useMyceliumStore((s) => s.motorIA)
  const setMotor = useMyceliumStore((s) => s.setMotorIA)
  const [pulso, setPulso] = useState(0)

  useEffect(() => {
    if (!pulso) return
    const t = setTimeout(() => setPulso(0), 2600)
    return () => clearTimeout(t)
  }, [pulso])

  return (
    <div className="relative hidden md:block">
      <div
        role="radiogroup"
        aria-label="Motor de IA"
        className={cn(
          'flex items-center rounded-lg border bg-card/60 p-0.5 transition-shadow duration-500',
          pulso && 'shadow-[0_0_0_3px_rgb(94_234_212/0.25)]',
        )}
      >
        {motores.map((m) => (
          <button
            key={m}
            type="button"
            role="radio"
            aria-checked={motor === m}
            onClick={() => {
              if (m === motor) return
              setMotor(m)
              setPulso(Date.now())
            }}
            className={cn(
              'rounded-md px-2.5 py-1 text-xs transition-colors',
              motor === m ? 'bg-surface-2 font-medium text-foreground' : 'text-muted-foreground hover:text-foreground',
            )}
          >
            {nombreMotor[m]}
          </button>
        ))}
      </div>
      {pulso > 0 && (
        <span
          role="status"
          className="absolute top-full left-1/2 z-30 mt-2 -translate-x-1/2 rounded-md border bg-card px-2.5 py-1 text-[11px] whitespace-nowrap text-muted-foreground shadow-lg animate-in fade-in slide-in-from-top-1"
        >
          <span className="mr-1.5 inline-block size-1.5 rounded-full bg-bio-teal motion-safe:animate-ping" aria-hidden />
          Misma memoria de Andina
        </span>
      )}
    </div>
  )
}
