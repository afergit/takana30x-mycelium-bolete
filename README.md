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
=======
# Bolete · Segundo Cerebro Operativo para Mycelium

**Equipo:** TAKANA 30X (Alexaneer Colque & Joinner Ovalle)  
**Evento:** 30X × Makers Hackathon · Reto Mycelium (No-code)  
**Caso base:** Andina Alimentos (Operaciones · Diego y Laura)

---

## El Problema

En las PyMEs de Latinoamérica, la operación diaria vive fragmentada entre grupos de WhatsApp de bodega, correos, hojas de cálculo y la cabeza de quien fundó la empresa. En **Andina Alimentos** (el caso oficial de Mycelium), Laura ya cuenta con honguitos para ventas (**Truffle**), finanzas (**Reishi**) y legal (**Muscaria**), pero **Operaciones** no tiene ninguno.

Cuando Laura no está disponible, nadie sabe con certeza cómo se asignan las rutas del norte, cuál es el stock real tostado en bodega ni qué promesas comerciales chocan con la capacidad operativa.

## La Solución

Diseñamos el **onboarding de Día 1** y el **espacio de trabajo diario de Bolete**, el honguito de Operaciones de Mycelium, protagonizado por **Diego** (Jefe de Operaciones de Andina Alimentos).

El sistema transforma el conocimiento tácito de bodega y de Laura en memoria operativa verificable, midiendo su impacto con una métrica clara: **preguntas resueltas sin interrumpir a Laura**.

---

## Flujo de Usuario (Recorrido Completo)

### Fase 1 · Onboarding Día 1 de Diego (< 3 minutos)
1. **Fuentes heredadas y nueva fuente de bodega (`/dia1/fuentes`):** Diego hereda las conexiones que Laura ya activó en Mycelium Teams (Gmail, Drive, WhatsApp, Slack y Calendar) bajo los candados de **Amanita** (bloqueando Nómina y el espacio personal de Laura), y carga audios y fotos del WhatsApp de bodega mediante una espera narrada.
2. **Entrevista por voz prellenada con Myko (`/dia1/entrevista`):** Myko presenta el perfil ya detectado a partir de las fuentes existentes. Diego confirma por voz en menos de un minuto, agrega las rutas del norte y prioriza el abastecimiento de café verde.
3. **Mapa de Operaciones y captura de conocimiento tácito (`/dia1/mapa` y `/laura`):** El mapa visual identifica que las rutas del norte solo viven en la cabeza de Laura. Bolete le envía un mensaje por WhatsApp, la entrevista por voz en 5 minutos, redacta el procedimiento estándar y deja el flujo listo con su aprobación en un clic.
4. **Primer incendio antes de escribir un prompt (`/bolete`):** Al abrir su espacio diario, Bolete revela de inmediato el problema más urgente: una orden de compra de café verde vencida desde el 20 de noviembre que compromete las entregas de diciembre.

### Fase 2 · Tres Casos de Uso Diarios de Bolete
* **Caso A · Guarda determinística que frena promesas imposibles (`/bolete/caso-a`):** Truffle prepara un correo confirmando 120 kg mensuales de café a Hotel Casa Verde. Antes de enviarlo, un **Pre-Write Hook** de Bolete cruza el inventario real de bodega (85 kg), la orden de compra sin firmar y la ausencia de ventana de recepción, bloqueando el envío para evitar compromisos incumplibles y proponiendo dividir la entrega bajo el principio *Espera tu sí*.
* **Caso B · Resolutor bi-temporal de conflictos de reglas (`/bolete/caso-b`):** Al generar la orden de reposición de 600 kg de café verde con Cooperativa Huila, Bolete detecta una contradicción entre la decisión del comité del 2 de noviembre (pago a 45 días) y la cláusula 6.4 del contrato revisado por Muscaria (pago a 15 días para mantener tarifa). Expone ambas reglas con sus fechas para que Diego decida con respaldo de caja de Reishi.
* **Caso C · Accountability anti-complaciente y cascada de cierre (`/bolete/caso-c`):** Cuando Diego solicita un cuarto flete externo en tres semanas para la ruta norte, Bolete confronta el patrón ($2,8M gastados mientras lleva 7 días detenida la contratación de conductor aprobada el 16 de noviembre) y advierte sobre una factura vencida de Café Altura. Con un clic despacha a Restaurante Brasa, escala el cobro a Finanzas y actualiza el *Decision Log* y la agenda del comité semanal de **Celia**.

---

## Arquitectura y Alineación con Mycelium

El prototipo está construido como una aplicación web interactiva de estado reactivo compartido (`MyceliumStore` con Zustand) y traduce a interfaz humana las piezas reales de **AI Brain Starter** y **Mycelium Teams**:

* **Vault como fuente única de verdad y cero alucinaciones:** Cada borrador y respuesta incluye citas verificables en el panel *De dónde salió* y admite explícitamente cuando un dato no existe en el cerebro de Andina Alimentos.
* **Guardas determinísticas (Pre-Write Hooks):** Validaciones previas a escritura que impiden enviar promesas sin respaldo operativo, mitigando la degradación documental de los LLMs.
* **Detección bi-temporal de conflictos:** Comparación explícita entre políticas internas recientes y cláusulas contractuales vigentes.
* **Gobernanza y trazabilidad con Amanita:** Aislamiento de carpetas por rol (RBAC), separación estricta entre el cerebro empresarial y el espacio personal (*Human OS*), y registro de auditoría de cada aprobación o bloqueo.
* **Sin encierro de proveedor (BYO Inference):** Compatible con distintos modelos de IA sobre la misma memoria privada de la empresa.

---

## Stack Técnico

* **Frontend:** React + TypeScript + Vite + Tailwind CSS
* **Estado Global:** Zustand (`MyceliumStore`)
* **Visualización e Interacción:** Lucide Icons + Web Speech API (con simulación determinística de respaldo para demostración en vivo)
* **Despliegue:** Vercel / Lovable

---

## Cómo ejecutar localmente

```bash
# 1. Clonar el repositorio
git clone [https://github.com/afergit/takana30x-mycelium-bolete.git](https://github.com/afergit/takana30x-mycelium-bolete.git)

# 2. Instalar dependencias
npm install

# 3. Iniciar entorno de desarrollo
npm run dev
