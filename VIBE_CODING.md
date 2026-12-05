# VIBE_CODING.md — Cómo se construyó RoboLab Academy

## 1. Prompt principal

Se pidió a la IA actuar como desarrollador Full Stack experto en Next.js 16+, React, TypeScript, Tailwind CSS y UI/UX para construir **RoboLab Academy** (eslogan *Explore. Learn. Imagine.*), una plataforma educativa de IA y robótica con estilo «Future World». El prompt especificó:

- Paleta: `#28205F`, `#6555D9`, `#398FEA`, `#23C7CF`, `#F5A641` + fondos claros.
- Mascota original (robot blanco/azul/violeta con detalles turquesa), sin imágenes externas.
- Stack obligatorio: Next.js 16+, App Router, TypeScript, Tailwind, Route Handlers, Server/Client Components, `useState` y `useEffect`.
- 5 rutas: `/`, `/explorar`, `/conceptos/[slug]`, `/laboratorio`, `/acerca-de`.
- Mínimo 12 conceptos en 6 categorías, API `/api/concepts` realmente consumida por la UI.
- Favoritos en `localStorage`, trivia, menú móvil, estados de carga/error y 404 personalizada.
- Entregables: código, README, este archivo, `.env.example`, listo para GitHub y Vercel.
- Instrucción de ejecución: generar el proyecto completo directamente, sin preguntas de diseño.

## 2. Decisiones técnicas

| Decisión | Motivo |
|----------|--------|
| Tailwind CSS 4 con `@theme` en `globals.css` | Los colores de marca (`ink`, `iris`, `volt`, `aqua`, `sun`) quedan como utilidades (`bg-iris`, `text-aqua`) sin archivo de configuración extra. |
| Datos en `src/data/*.ts` tipados | Cumple «sin base de datos» y permite validar con TypeScript. |
| Server Components por defecto | Inicio, detalle, laboratorio y acerca de se renderizan en servidor; `generateStaticParams` pregenera los 12 detalles. |
| Client Components solo donde hay interactividad | `Header` (menú), `ConceptExplorer` (búsqueda/filtros/API), `Quiz`, `FavoriteButton`. |
| `ConceptExplorer` consume `/api/concepts` con `fetch` + `AbortController` + debounce de 250 ms | La API se usa de verdad y se evitan condiciones de carrera al escribir rápido. |
| Búsqueda sin tildes (`normalize("NFD")`) | «electronica» encuentra «Electrónica». |
| Hook `useFavorites` con `useEffect` | Lee `localStorage` tras montar (evita errores de hidratación) y guarda en cada cambio. |
| Mascota «Robi» en SVG con 4 estados de ánimo | Consistente, ligera, sin dependencias externas; reacciona en la trivia. |
| `FlowDiagram` genérico | Un solo componente produce un diagrama sencillo para cada concepto. |
| `params` y `searchParams` asincrónicos | Es el patrón de Next.js 16 (`await params`). |
| Sin fuentes externas (stack del sistema) | Rendimiento y cero dependencias de red. |

## 3. Iteraciones

1. **Estructura:** carpetas, configuración, tipos y datos tipados.
2. **API:** Route Handler con validación de categoría (400 si no existe).
3. **Identidad visual:** tema Tailwind, animaciones (flotar, brillo, parpadeo) y mascota SVG.
4. **Componentes reutilizables:** tarjetas, títulos, spinner, diagrama, botón de favoritos.
5. **Páginas:** inicio, explorar, detalle, laboratorio, acerca de, 404, loading y error.
6. **Revisión:** coherencia de importaciones y rutas, accesibilidad (aria, foco, movimiento reducido), enlaces con `next/link`.

## 4. Problemas y soluciones

- **Filtros desde el inicio:** las tarjetas de categoría enlazan a `/explorar?categoria=slug`. La página servidor lee `searchParams` y pasa la categoría inicial al componente cliente, evitando `useSearchParams` y su `Suspense`.
- **Favoritos y SSR:** `localStorage` no existe en el servidor, por lo que se lee dentro de `useEffect`.
- **Respuestas desordenadas al escribir rápido:** se cancela la petición anterior con `AbortController`.
- **Estados vacíos:** mensajes distintos para «sin resultados» y «sin favoritos», con botón para limpiar filtros.
- **Botones decorativos:** todos los botones y enlaces ejecutan una acción real.

## 5. Validación manual sugerida

Ver la sección «Cómo probar» del `README.md`.
