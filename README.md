# METABOLIC LAB

Laboratorio interactivo de metabolismo energético humano, en español, para estudiantes desde
secundaria hasta la universidad. Gratuito, sin cuentas, sin APIs de pago y funcionando sin conexión
como PWA.

> **Uso exclusivamente educativo.** No realiza diagnósticos ni recomienda tratamientos. Las
> simulaciones son aproximaciones didácticas documentadas, no predicciones clínicas validadas.

URL prevista de publicación: `https://mateojacomeadmision2026-ai.github.io/metabolic-lab/`
(se activa cuando el código llega a `main` y GitHub Pages está configurado; ver «Despliegue»).

## Módulos

| Módulo | Ruta | Qué ofrece |
|---|---|---|
| Dashboard | `#/` | Progreso, accesos y leyenda de colores |
| Academia | `#/academia` | 48 lecciones en 4 niveles con teoría, visualizaciones, ejemplos resueltos y preguntas |
| Atlas metabólico | `#/atlas` | Mapa SVG con zoom/pan, filtros por ruta, búsqueda, seguimiento del carbono, modo principiante/universitario y comparación de rutas |
| Motor de ATP | `#/atp` | Balance por etapas con supuestos modificables y ejercicios con solución paso a paso |
| Simulador | `#/simulador` | Modelo temporal determinista de homeostasis con variables A/B/C y panel de ecuaciones |
| Laboratorio mitocondrial | `#/laboratorio` | Escena 3D (React Three Fiber) con animación conceptual en 6 pasos y alternativa 2D |
| Endocrino | `#/endocrino` | 9 hormonas: fichas, red hormona → receptor → tejido → respuesta y comparación de estados |
| Órganos | `#/organos` | Diagrama corporal interactivo y fichas de 8 órganos |
| Nutrición | `#/nutricion` | Constructor de comidas, balance energético, diagrama de digestión, conversor de unidades |
| Deporte | `#/deporte` | Predominio cualitativo de sistemas energéticos por intensidad y duración |
| Estados | `#/estados` | Línea temporal de 7 estados fisiológicos |
| Patologías | `#/patologias` | 9 fichas educativas |
| Casos clínicos | `#/casos` | 12 casos ficticios (básico, intermedio, avanzado) |
| Exámenes | `#/examenes` | 5 tipos de pregunta, modos por tema/nivel/acumulativo, sin repeticiones innecesarias |
| Perfil | `#/perfil` | Historial, dominio por tema, logros, recomendaciones y preferencias |
| Tutor local | `#/tutor` | Búsqueda TF-IDF sobre el contenido (no es IA generativa) |
| Biblioteca | `#/biblioteca` | Enzimas, hormonas, metabolitos, orgánulos, rutas, conceptos, fórmulas y referencias |

## Tecnología

React 19 · TypeScript estricto · Vite · Tailwind CSS 4 · React Router (HashRouter) · Zustand
(persistencia en `localStorage`) · React Three Fiber + Drei · Recharts · Motion · Lucide ·
Vitest · Playwright · GitHub Actions.

## Desarrollo

```bash
npm ci
npm run dev        # servidor de desarrollo
npm run typecheck  # TypeScript
npm run lint       # ESLint
npm test           # pruebas unitarias (Vitest)
npm run build      # compilación de producción en dist/
npm run test:e2e   # pruebas end-to-end (Playwright; requiere build previo)
npm run check      # typecheck + lint + test + build
```

## Estructura

```
src/
  types/domain.ts      Interfaces: Metabolite, Enzyme, Reaction, Pathway, Organ, Hormone,
                       SimulationInput/Result, ClinicalCase, QuizQuestion, Lesson…
  engine/              Cálculos puros (ATP, homeostasis, atlas, nutrición, ejercicio, quiz,
                       búsqueda, tutor, validación de datos) + pruebas
  data/                Contenido científico tipado (reacciones, rutas, hormonas, lecciones…)
  store/               Progreso y preferencias (Zustand + localStorage, claves versionadas)
  components/          Interfaz común, layout y visualizaciones de lecciones
  three/               Escena 3D de la mitocondria (carga diferida)
  pages/               Una página por módulo (carga diferida por ruta)
  pwa/                 Plantilla del service worker y registro con actualización controlada
docs/MODELOS.md        Ecuaciones, supuestos y limitaciones de cada modelo
e2e/                   Pruebas Playwright (escritorio y móvil)
```

## Añadir contenido

- **Reacciones/metabolitos**: `src/data/reactions.ts` y `metabolites.ts`. Las pruebas de
  `src/data/__tests__/data.test.ts` validan identificadores, rutas y balances.
- **Lecciones**: `src/data/lessons/levelN.ts` siguiendo la interfaz `Lesson`.
- **Preguntas**: `src/data/quiz.ts` (tipos `opcion`, `grafico`, `emparejar`, `ordenar`, `numerica`).
- **Casos**: `src/data/cases.ts` (deben ser ficticios y marcar valores de referencia orientativos).

## Despliegue en GitHub Pages

El flujo `.github/workflows/deploy.yml` se ejecuta al hacer push a `main`: instala con `npm ci`,
ejecuta typecheck, lint y pruebas, compila y publica `dist/` con las acciones oficiales de Pages.

1. Fusiona la rama de trabajo en `main`.
2. En GitHub: *Settings → Pages → Build and deployment → Source: GitHub Actions*.
3. Espera a que termine el workflow «Deploy to GitHub Pages»; la URL aparece en el resumen.

`vite.config.ts` usa `base: '/metabolic-lab/'` y la app usa `HashRouter`, por lo que las rutas
funcionan bajo el subdirectorio sin configuración adicional. El service worker se genera en la
compilación con la lista de recursos y se actualiza solo cuando la persona acepta el aviso.

## Privacidad

Solo se guarda progreso de aprendizaje en el navegador (`localStorage`). No hay analítica, cookies
de terceros ni envío de datos.

## Referencias

La biblioteca incluye la bibliografía completa (Lehninger, Berg/Stryer, Frayn, Guyton, Cahill,
Romijn, Gastin, Compendio de Actividades Físicas, KEGG, Reactome, entre otras).
