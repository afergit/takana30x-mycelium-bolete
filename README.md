# Mycelium · Andina (prototipo de Bolete)

Prototipo navegable, solo frontend, de **Mycelium, el segundo cerebro de tu empresa**, con Bolete, el honguito de Operaciones. Caso: Andina Alimentos (ficticio).

## Stack
Vite + React 19 + TypeScript, Tailwind CSS v4, shadcn/ui, lucide-react, zustand y React Router. Es una SPA estática que se publica gratis en Firebase Hosting.

## Correr en local
```bash
npm install
npm run dev        # http://localhost:5173
```

## Estructura
- `src/index.css`: tokens de marca (Forest Floor oscuro, musgo como acción y chips de estado)
- `src/data/andina.ts`: datos del caso. Lo que no es oficial lleva `simulado: true`
- `src/store/mycelium.ts`: estado global del demo (zustand, guardado en localStorage). El ícono ↺ de la barra superior reinicia el demo
- `src/components/layout`: `AppLayout` (barra lateral y superior), `OnboardingLayout` (Día 1, Paso N de 4) y `PhoneLayout` (celular de Laura)
- `public/brand`: logos y honguitos del kit de marca

## Rutas
`/` → `/dia1/fuentes` · `/dia1/{fuentes,entrevista,mapa,listo}` · `/laura` · `/bolete` · `/bolete/caso-{a,b,c}` · `/pregunta` · `/mapa`

## Publicar en Firebase Hosting
1. `npm i -g firebase-tools` y luego `firebase login`
2. Reemplaza el ID del proyecto en `.firebaserc`
3. `npm run deploy`. Compila a `dist/` y publica. Las rutas de la SPA se reescriben a `index.html`
