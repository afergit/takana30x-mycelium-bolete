import { Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from '@/components/layout/AppLayout'
import { OnboardingLayout } from '@/components/layout/OnboardingLayout'
import { Proximamente } from '@/pages/Proximamente'
import { Fuentes } from '@/pages/dia1/Fuentes'
import { Entrevista } from '@/pages/dia1/Entrevista'
import { Mapa } from '@/pages/dia1/Mapa'
import { Listo } from '@/pages/dia1/Listo'
import { Laura } from '@/pages/Laura'
import { BoleteInicio } from '@/pages/bolete/BoleteInicio'
import { CasoA } from '@/pages/bolete/CasoA'
import { CasoB } from '@/pages/bolete/CasoB'
import { CasoC } from '@/pages/bolete/CasoC'
import { Pregunta } from '@/pages/Pregunta'
import { MapaOperaciones } from '@/components/mycelium/mapa/MapaOperaciones'


export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dia1/fuentes" replace />} />

      {/* Onboarding Día 1 (sin barra lateral) */}
      <Route path="/dia1" element={<OnboardingLayout />}>
        <Route index element={<Navigate to="fuentes" replace />} />
        <Route path="fuentes" element={<Fuentes />} />
        <Route path="entrevista" element={<Entrevista />} />
        <Route path="mapa" element={<Mapa />} />
        <Route path="listo" element={<Listo />} />
      </Route>

      {/* Celular de Laura (sin barra lateral) */}
      <Route path="/laura" element={<Laura />} />

      {/* App */}
      <Route element={<AppLayout />}>
        <Route path="/bolete" element={<BoleteInicio />} />
        <Route path="/bolete/caso-a" element={<CasoA />} />
        <Route path="/bolete/caso-b" element={<CasoB />} />
        <Route path="/bolete/caso-c" element={<CasoC />} />
        <Route path="/pregunta" element={<Pregunta />} />
        <Route path="/mapa" element={<MapaOperaciones />} />
        <Route path="/coaching" element={<Proximamente titulo="Coaching" />} />
        <Route path="/documentos" element={<Proximamente titulo="Documentos" subtitulo="Lo que el cerebro leyó de tu Drive, y qué honguito lo cuida." />} />
        <Route path="/conexiones" element={<Proximamente titulo="Conexiones" subtitulo="De dónde aprende el cerebro de Andina Alimentos." />} />
        <Route path="/academia" element={<Proximamente titulo="Academia" />} />
      </Route>

      <Route path="*" element={<Navigate to="/dia1/fuentes" replace />} />
    </Routes>
  )
}
