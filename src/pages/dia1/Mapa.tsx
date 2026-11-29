import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { MapaOperaciones } from '@/components/mycelium/mapa/MapaOperaciones'

export function Mapa() {
  return (
    <MapaOperaciones
      accionFinal={
        <Button asChild size="lg" className="w-full">
          <Link to="/dia1/listo">
            Abrir Bolete <ArrowRight />
          </Link>
        </Button>
      }
    />
  )
}
