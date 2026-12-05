# 🤖 RoboLab Academy

> **Explore. Learn. Imagine.**

Plataforma educativa para aprender Inteligencia Artificial y Robótica desde cero. Construida con **Next.js 16 (App Router)**, **React 19**, **TypeScript** y **Tailwind CSS 4**, con un enfoque de *Vibe Coding*.

🌐 **Demo en producción:** https://robolab-academy-roan.vercel.app/

## ✨ Características

- 5 rutas: `/`, `/explorar`, `/conceptos/[slug]`, `/laboratorio`, `/acerca-de` + 404 personalizada.
- 12 conceptos en 6 categorías, con explicación, utilidad, funcionamiento, ejemplo cotidiano, aplicaciones, dato curioso y conceptos relacionados.
- API interna `GET /api/concepts` (búsqueda por nombre y filtro por categoría) **consumida por la interfaz**.
- Buscador y filtros operativos, favoritos en `localStorage`, trivia interactiva de 10 preguntas.
- Mascota **Robi** en SVG, diagramas de flujo por concepto, menú móvil, estados de carga y error.
- Accesibilidad básica (enlace «saltar al contenido», `aria-*`, foco visible, `prefers-reduced-motion`).
- Sin base de datos, autenticación ni pagos: los datos viven en `src/data/*.ts`.

## 🧰 Requisitos

- Node.js **20.9 o superior**
- npm (o pnpm/yarn)

## 🚀 Instalación y ejecución

```bash
npm install
npm run dev        # http://localhost:3000
```

Otros comandos:

```bash
npm run typecheck  # verifica TypeScript
npm run build      # compila para producción
npm start          # sirve la build
```

> Las variables de entorno son opcionales. Si quieres, copia `.env.example` a `.env.local`.

## 🧪 Cómo probar

1. Abre `/` y pulsa **Comenzar a explorar**.
2. En `/explorar` escribe «robot» en el buscador y cambia de categoría. Las tarjetas se actualizan consultando `/api/concepts`.
3. Marca una estrella ⭐, recarga la página y activa «Solo mis favoritos».
4. Abre un concepto y revisa sus secciones y los conceptos relacionados.
5. En `/laboratorio` completa la trivia y usa **Volver a intentarlo**.
6. Visita una ruta inexistente (por ejemplo `/nada`) para ver la 404.
7. Prueba la API directamente:
   - `/api/concepts`
   - `/api/concepts?q=arduino`
   - `/api/concepts?categoria=robotica`
   - `/api/concepts?q=sensor&categoria=robotica`

## 📁 Estructura

```
src/
├── app/
│   ├── api/concepts/route.ts      # Route Handler (API interna)
│   ├── conceptos/[slug]/          # Detalle dinámico (+ not-found)
│   ├── explorar/                  # Catálogo + loading
│   ├── laboratorio/               # Trivia
│   ├── acerca-de/
│   ├── layout.tsx · page.tsx · loading.tsx · error.tsx · not-found.tsx
│   └── globals.css                # Tema Tailwind (paleta Future World)
├── components/                    # Header, Footer, Mascot, ConceptCard, ConceptExplorer, Quiz…
├── data/                          # categories.ts, concepts.ts, trivia.ts
├── hooks/useFavorites.ts          # localStorage
├── lib/search.ts                  # Búsqueda sin tildes
└── types/index.ts
```

## ☁️ Despliegue en GitHub + Vercel

```bash
git init
git add .
git commit -m "feat: RoboLab Academy v1.0"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/robolab-academy.git
git push -u origin main
```

1. Entra a [vercel.com](https://vercel.com) → **Add New… → Project**.
2. Importa el repositorio `robolab-academy`.
3. Vercel detecta Next.js automáticamente: deja los valores por defecto y pulsa **Deploy**.
4. (Opcional) Define `NEXT_PUBLIC_SITE_URL` con tu dominio para los metadatos.

## 🎨 Paleta

| Color | Hex |
|-------|-----|
| Azul profundo | `#28205F` |
| Violeta | `#6555D9` |
| Azul eléctrico | `#398FEA` |
| Turquesa | `#23C7CF` |
| Naranja | `#F5A641` |
