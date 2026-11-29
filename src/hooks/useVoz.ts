import { useCallback, useEffect, useRef, useState } from 'react'

/* ───────────── Síntesis de voz (Myko habla) ───────────── */

/** Elige la mejor voz en español disponible, prefiriendo Colombia y Latinoamérica. */
function elegirVoz(voces: SpeechSynthesisVoice[]) {
  const es = voces.filter((v) => v.lang.toLowerCase().startsWith('es'))
  const orden = ['es-co', 'es-419', 'es-us', 'es-mx', 'es-es']
  for (const lang of orden) {
    const v = es.find((x) => x.lang.toLowerCase() === lang)
    if (v) return v
  }
  return es[0] ?? null
}

export function useHablar() {
  const disponible = typeof window !== 'undefined' && 'speechSynthesis' in window
  const [hablando, setHablando] = useState(false)
  const [silenciado, setSilenciado] = useState(false)
  const voz = useRef<SpeechSynthesisVoice | null>(null)

  useEffect(() => {
    if (!disponible) return
    const cargar = () => (voz.current = elegirVoz(window.speechSynthesis.getVoices()))
    cargar()
    window.speechSynthesis.addEventListener('voiceschanged', cargar)
    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', cargar)
      window.speechSynthesis.cancel()
    }
  }, [disponible])

  const hablar = useCallback(
    (texto: string) => {
      if (!disponible || silenciado) return
      window.speechSynthesis.cancel()
      const u = new SpeechSynthesisUtterance(texto)
      u.lang = voz.current?.lang ?? 'es-CO'
      if (voz.current) u.voice = voz.current
      u.rate = 1
      u.pitch = 1.05
      u.onstart = () => setHablando(true)
      u.onend = () => setHablando(false)
      u.onerror = () => setHablando(false)
      window.speechSynthesis.speak(u)
    },
    [disponible, silenciado],
  )

  const alternarSilencio = useCallback(() => {
    setSilenciado((s) => {
      if (!s && disponible) {
        window.speechSynthesis.cancel()
        setHablando(false)
      }
      return !s
    })
  }, [disponible])

  return { hablar, hablando, silenciado, alternarSilencio, disponible }
}

/* ───────────── Reconocimiento de voz (Diego habla) ───────────── */

type ResultadoReconocimiento = { isFinal: boolean; 0: { transcript: string } }
type EventoReconocimiento = { resultIndex: number; results: ArrayLike<ResultadoReconocimiento> }
type Reconocedor = {
  lang: string
  interimResults: boolean
  continuous: boolean
  onresult: ((e: EventoReconocimiento) => void) | null
  onend: (() => void) | null
  onerror: ((e: { error: string }) => void) | null
  start: () => void
  stop: () => void
  abort: () => void
}

function crearReconocedor(): Reconocedor | null {
  const w = window as unknown as Record<string, new () => Reconocedor>
  const Ctor = w.SpeechRecognition ?? w.webkitSpeechRecognition
  return Ctor ? new Ctor() : null
}

/**
 * Dictado en vivo con la Web Speech API (lang es-CO).
 * `alTerminar` recibe la frase final cuando Diego deja de hablar.
 */
export function useEscuchar(alTerminar: (texto: string) => void) {
  const disponible =
    typeof window !== 'undefined' && ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)
  const [escuchando, setEscuchando] = useState(false)
  const [parcial, setParcial] = useState('')
  const [error, setError] = useState<string | null>(null)
  const rec = useRef<Reconocedor | null>(null)
  const final = useRef('')
  const callback = useRef(alTerminar)
  callback.current = alTerminar

  useEffect(() => () => rec.current?.abort(), [])

  const empezar = useCallback(() => {
    if (!disponible || escuchando) return
    const r = crearReconocedor()
    if (!r) return
    rec.current = r
    final.current = ''
    setParcial('')
    setError(null)
    r.lang = 'es-CO'
    r.interimResults = true
    r.continuous = false
    r.onresult = (e) => {
      let interino = ''
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const res = e.results[i]
        if (res.isFinal) final.current += res[0].transcript
        else interino += res[0].transcript
      }
      setParcial((final.current + ' ' + interino).trim())
    }
    r.onerror = (e) => {
      setError(
        e.error === 'not-allowed'
          ? 'No tengo permiso para usar el micrófono. Puedes usar "Simular respuesta".'
          : e.error === 'no-speech'
            ? 'No te escuché. Intenta de nuevo o usa "Simular respuesta".'
            : 'El dictado no está disponible ahora. Usa "Simular respuesta".',
      )
    }
    r.onend = () => {
      setEscuchando(false)
      const texto = final.current.trim()
      setParcial('')
      if (texto) callback.current(texto)
    }
    r.start()
    setEscuchando(true)
  }, [disponible, escuchando])

  const detener = useCallback(() => rec.current?.stop(), [])

  return { empezar, detener, escuchando, parcial, error, disponible }
}
