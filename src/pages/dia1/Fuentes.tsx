import { ArrowRight, Check, ChevronDown, FileAudio, FileImage, Lock, ShieldCheck, Upload } from 'lucide-react'
import { useEffect, useRef, useState, type DragEvent } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { FuenteMark } from '@/components/mycelium/FuenteMark'
import { HonguitoAvatar } from '@/components/mycelium/HonguitoAvatar'
import {
  archivosBodega,
  bloqueadoPorAmanita,
  compromisosConfianza,
  fuentes,
  laura,
  lecturaBodega,
  usuario,
} from '@/data/andina'
import { cn } from '@/lib/utils'
import { useMyceliumStore } from '@/store/mycelium'

type Fase = 'inicio' | 'leyendo' | 'listo'

const PREFIJO_LOCAL = 'local:'

/** Nombre e ícono de un archivo cargado (de ejemplo o subido por Diego). */
function describirArchivo(id: string) {
  const ejemplo = archivosBodega.find((a) => a.id === id)
  if (ejemplo) return { nombre: ejemplo.nombre, tipo: ejemplo.tipo, duracion: ejemplo.duracion }
  const nombre = id.startsWith(PREFIJO_LOCAL) ? id.slice(PREFIJO_LOCAL.length) : id
  const tipo = /\.(ogg|mp3|m4a|wav|opus|mp4|mov|webm)$/i.test(nombre) ? 'audio' : 'imagen'
  return { nombre, tipo, duracion: undefined }
}

export function Fuentes() {
  const cargadas = useMyceliumStore((s) => s.fuentesBodegaCargadas)
  const cargarFuenteBodega = useMyceliumStore((s) => s.cargarFuenteBodega)
  const registrarAmanita = useMyceliumStore((s) => s.registrarAmanita)

  // Si Diego ya cargó archivos antes, no repetimos la lectura.
  const [fase, setFase] = useState<Fase>(cargadas.length ? 'listo' : 'inicio')
  const [visibles, setVisibles] = useState(cargadas.length ? lecturaBodega.lineas.length : 0)
  const [arrastrando, setArrastrando] = useState(false)
  const inputArchivos = useRef<HTMLInputElement>(null)
  const panelLectura = useRef<HTMLDivElement>(null)

  // Espera narrada: una línea por segundo.
  useEffect(() => {
    if (fase !== 'leyendo') return
    const total = lecturaBodega.lineas.length
    const t =
      visibles >= total
        ? setTimeout(() => setFase('listo'), 1000)
        : setTimeout(() => setVisibles((v) => v + 1), visibles === 0 ? 300 : 1000)
    return () => clearTimeout(t)
  }, [fase, visibles])

  const iniciarLectura = (ids: string[]) => {
    if (!ids.length) return
    ids.forEach(cargarFuenteBodega)
    registrarAmanita({
      honguito: 'bolete',
      accion: `Bolete leyó ${ids.length} ${ids.length === 1 ? 'archivo' : 'archivos'} de bodega`,
      detalle: 'Cargados por Diego en el Día 1',
    })
    setVisibles(0)
    setFase('leyendo')
    requestAnimationFrame(() => panelLectura.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }

  const usarEjemplos = () => iniciarLectura(archivosBodega.map((a) => a.id))
  const subirArchivos = (lista: FileList | null) =>
    iniciarLectura(Array.from(lista ?? []).map((f) => PREFIJO_LOCAL + f.name))

  const onDrop = (e: DragEvent) => {
    e.preventDefault()
    setArrastrando(false)
    subirArchivos(e.dataTransfer.files)
  }

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-10">
      {/* Encabezado */}
      <header>
        <h1 className="text-4xl leading-tight sm:text-5xl">
          Bienvenido, {usuario.nombre}. {laura.nombre} te invitó a Andina.
        </h1>
        <p className="mt-3 font-mono text-xs text-muted-foreground">Configuración estimada: 4 minutos · Paso 1 de 4</p>
      </header>

      {/* Bloque 1: lo que ya está conectado */}
      <section aria-labelledby="conectado" className="flex flex-col gap-3">
        <h2 id="conectado" className="text-2xl">Lo que ya está conectado</h2>
        <div className="grid gap-4 lg:grid-cols-[1fr_240px]">
          <ul className="divide-y rounded-xl border bg-card/80 px-5">
            {fuentes.map((f) => (
              <li key={f.id} className="flex items-center gap-4 py-3.5">
                <FuenteMark id={f.id} />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">{f.nombre}</p>
                  <p className="truncate text-xs text-muted-foreground">{f.detalle}</p>
                </div>
                <span className="hidden items-center gap-1.5 rounded-md bg-success-wash px-2 py-0.5 text-xs font-medium text-success sm:inline-flex">
                  <span className="size-1.5 rounded-full bg-current" aria-hidden />
                  Conectado
                </span>
              </li>
            ))}
            <li className="py-3 text-xs text-faint">
              Conectado por Laura · Bolete solo ve lo que Operaciones necesita
            </li>
          </ul>

          <aside aria-labelledby="bloqueado" className="flex flex-col gap-3 rounded-xl border border-dashed bg-card/40 p-5">
            <div className="flex items-center gap-2.5">
              <HonguitoAvatar id="amanita" size="sm" />
              <h3 id="bloqueado" className="font-sans text-sm font-medium">Bloqueado por Amanita</h3>
            </div>
            <ul className="flex flex-col gap-2">
              {bloqueadoPorAmanita.map((b) => (
                <li key={b} className="flex items-center gap-2.5 rounded-lg bg-surface-2/60 px-3 py-2 text-sm text-muted-foreground">
                  <Lock className="size-3.5 shrink-0 text-faint" aria-hidden />
                  {b}
                </li>
              ))}
            </ul>
            <p className="mt-auto text-xs text-faint">Ningún honguito puede abrir estas carpetas.</p>
          </aside>
        </div>
      </section>

      {/* Bloque 2: compromisos de confianza */}
      <details className="group -mt-4 rounded-lg text-sm text-muted-foreground">
        <summary className="flex cursor-pointer list-none items-center gap-2 py-1 hover:text-foreground [&::-webkit-details-marker]:hidden">
          <ShieldCheck className="size-4 text-moss" aria-hidden />
          Tus archivos siguen en Drive, Gmail y WhatsApp, y nunca se usan para entrenar modelos
          <ChevronDown className="size-3.5 transition-transform group-open:rotate-180" aria-hidden />
        </summary>
        <ul className="mt-2 grid gap-2 pl-6 sm:grid-cols-2">
          {compromisosConfianza.map((c) => (
            <li key={c} className="flex items-start gap-2">
              <Check className="mt-0.5 size-3.5 shrink-0 text-moss" aria-hidden />
              {c}
            </li>
          ))}
        </ul>
      </details>

      {/* Bloque 3: lo que solo está en bodega */}
      <section aria-labelledby="bodega" className="flex flex-col gap-3" ref={panelLectura}>
        <h2 id="bodega" className="text-2xl">Lo que solo está en bodega</h2>

        {fase === 'inicio' ? (
          <div
            onDragOver={(e) => {
              e.preventDefault()
              setArrastrando(true)
            }}
            onDragLeave={() => setArrastrando(false)}
            onDrop={onDrop}
            className={cn(
              'flex flex-col items-center gap-4 rounded-xl border-2 border-dashed bg-card/40 px-6 py-12 text-center transition-colors',
              arrastrando ? 'border-moss bg-moss-wash/40' : 'border-border-strong',
            )}
          >
            <span className="flex size-11 items-center justify-center rounded-full bg-surface-2">
              <Upload className="size-5 text-moss" aria-hidden />
            </span>
            <div>
              <p className="font-medium">Arrastra aquí audios, fotos y grabaciones</p>
              <p className="mt-1 max-w-md text-sm text-muted-foreground">
                Mucho de Operaciones no está en ninguna app. Súbelo y Bolete lo organiza.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              <Button onClick={usarEjemplos}>Usar archivos de ejemplo</Button>
              <Button variant="outline" className="border-border-strong bg-transparent" onClick={() => inputArchivos.current?.click()}>
                Elegir archivos
              </Button>
              <input
                ref={inputArchivos}
                type="file"
                multiple
                accept="audio/*,image/*,video/*"
                className="hidden"
                onChange={(e) => subirArchivos(e.target.files)}
              />
            </div>
          </div>
        ) : (
          <div className="grid gap-4 lg:grid-cols-[240px_1fr]">
            <ul className="flex flex-col gap-2">
              {cargadas.map((id) => {
                const a = describirArchivo(id)
                const Icono = a.tipo === 'audio' ? FileAudio : FileImage
                return (
                  <li key={id} className="flex items-center gap-3 rounded-lg border bg-card/80 px-3 py-2.5">
                    <Icono className="size-4 shrink-0 text-muted-foreground" aria-hidden />
                    <span className="min-w-0 flex-1 truncate text-xs" title={a.nombre}>
                      {a.nombre}
                    </span>
                    {a.duracion && <span className="font-mono text-[11px] text-faint">{a.duracion}</span>}
                  </li>
                )
              })}
            </ul>

            <LecturaNarrada visibles={visibles} fase={fase} />
          </div>
        )}
      </section>

      {fase === 'listo' && (
        <section className="flex flex-col gap-5 rounded-xl border border-moss-deep/50 bg-moss-wash/30 p-6 animate-in fade-in slide-in-from-bottom-2 duration-500 sm:flex-row sm:items-center">
          <HonguitoAvatar id="bolete" size="lg" />
          <p className="flex-1 font-serif text-xl leading-snug">{lecturaBodega.cierre}</p>
          <Button asChild size="lg" className="self-start sm:self-center">
            <Link to="/dia1/entrevista">
              Seguir (1 minuto) <ArrowRight />
            </Link>
          </Button>
        </section>
      )}
    </div>
  )
}

/** Panel de espera narrada: nunca un spinner mudo. */
function LecturaNarrada({ visibles, fase }: { visibles: number; fase: Fase }) {
  return (
    <div className="rounded-xl border bg-card/80 p-5" role="status" aria-live="polite">
      <div className="mb-4 flex items-center gap-2.5">
        <HonguitoAvatar id="bolete" size="sm" />
        <p className="text-sm font-medium">{fase === 'listo' ? 'Bolete terminó de leer' : 'Bolete está leyendo'}</p>
      </div>
      <ol className="flex flex-col gap-3">
        {lecturaBodega.lineas.slice(0, visibles).map((linea, i) => {
          const activa = fase === 'leyendo' && i === visibles - 1
          return (
            <li key={linea} className="flex items-start gap-3 text-sm animate-in fade-in slide-in-from-bottom-1 duration-500">
              <span className="relative mt-1.5 flex size-2 shrink-0">
                {activa && <span className="absolute inset-0 rounded-full bg-success/60 motion-safe:animate-ping" />}
                <span className={cn('relative size-2 rounded-full', activa ? 'bg-success' : 'bg-moss-deep')} />
              </span>
              <span className={activa ? 'text-foreground' : 'text-muted-foreground'}>{linea}</span>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
