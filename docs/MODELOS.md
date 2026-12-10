# Modelos científicos de METABOLIC LAB

Todos los cálculos son **funciones puras** en `src/engine/`, independientes de React y cubiertos por
pruebas en `src/engine/__tests__/`. Ningún resultado científico usa números aleatorios: la misma
entrada produce siempre la misma salida. La única aleatoriedad aparente (orden de opciones en
exámenes y casos) es una permutación determinista con semilla (`src/engine/quiz.ts`, FNV-1a + mulberry32)
y solo afecta a la presentación.

> **Aviso.** Los modelos son aproximaciones educativas. No son modelos clínicos validados ni deben
> usarse para tomar decisiones de salud.

---

## 1. Motor de ATP (`src/engine/atp.ts`)

Cálculo estequiométrico por etapas. Para cada etapa se registran ATP/GTP directos, NADH, FADH2,
consumo previo de ATP y el ATP equivalente estimado por fosforilación oxidativa.

### Supuestos modificables

| Supuesto | Valor por defecto | Alternativa «clásica» |
|---|---|---|
| P/O del NADH | 2,5 | 3 |
| P/O del FADH2 (vía ubiquinona) | 1,5 | 2 |
| Lanzadera de NADH citosólico | malato-aspartato (NADH → 2,5) | glicerol-3-fosfato (→ FADH2, 1,5) |
| GTP del ciclo de Krebs como ATP | sí | — |

### Resultados de referencia (verificados en pruebas)

| Sustrato | Supuestos actuales | Clásicos |
|---|---|---|
| Glucosa (malato-aspartato) | 32 | 38 |
| Glucosa (glicerol-fosfato) | 30 | 36 |
| Glucosa → lactato | 2 | 2 |
| Glucosilo del glucógeno → lactato | 3 | 3 |
| Palmitato (C16:0) | 106 | 129 |
| Estearato (C18:0) | 120 | — |
| Oleato (C18:1) | 118,5 | — |
| β-hidroxibutirato | 21,5 | — |

**¿Por qué 30–32 y no 38?** Las cifras clásicas suponen cocientes P/O enteros (3 y 2). Las medidas
actuales indican que la ATP sintasa humana (anillo c8) necesita ≈ 8 H⁺ por 3 ATP y que exportar el ATP
e importar el fosfato consume ≈ 1 H⁺ adicional por ATP: ≈ 4 H⁺/ATP. Con 10 H⁺ por NADH y 6 por FADH2
resultan 2,5 y 1,5. Además, la lanzadera usada para el NADH citosólico cambia el resultado en 2 ATP.
Los valores reales in vivo son menores por la fuga de protones y varían entre tejidos.

### Ácidos grasos

- Activación: −2 ATP (ATP → AMP + 2 Pi).
- Cada ciclo de β-oxidación: 1 FADH2 + 1 NADH. Ciclos = n/2 − 1; acetil-CoA = n/2.
- Cada doble enlace (simplificación): se omite un FADH2 (−1,5 ATP).
- Validación: cadenas pares de 4 a 26 C; dobles enlaces ≤ min(6, ciclos).

### Ejercicios generados

`generateExercise(i)` crea ejercicios de forma determinista a partir del índice (cuatro familias:
glucosa con distintos supuestos, ácidos grasos, fermentación y coenzimas). Cada ejercicio incluye
su solución paso a paso.

---

## 2. Simulador de homeostasis (`src/engine/homeostasis.ts`)

Sistema de ecuaciones en diferencias integrado con el método de Euler (Δt = 1 min), muestreado cada
5 min. Parámetros en `MODEL_PARAMS` (mostrados también en la app, panel «Cómo funciona esta simulación»).

### Clasificación de variables

- **A. Físicas del modelo** (unidades explícitas): glucógeno hepático y muscular (g), contenido
  intestinal (g), tasas de oxidación (g/min), gasto energético (kcal/min), acumulados.
- **B. Relativas** (adimensionales): índice de glucosa = pool/pool basal; insulina, glucagón y
  catecolaminas como índices 0–1; activación relativa de rutas 0–1.
- **C. Cualitativa**: fase metabólica (absortivo, postabsortivo, ejercicio, déficit de insulina…).

El índice de glucosa **no es una glucemia** en mg/dL y no debe interpretarse como tal.

### Ecuaciones principales (por minuto)

- Absorción de carbohidratos: `Ra = min(Intestino, Vmax·Intestino/(Km + Intestino)) / (1 + fibra/20)`.
- Grasas y proteínas: cinética de primer orden (k = 0,006 y 0,012 min⁻¹).
- Hormonas: relajación de primer orden hacia un objetivo, `X ← X + (X* − X)·Δt/τ`.
  - `I* = g_sec·(0,12 + 0,88·σ((d − 0,15)/0,12) + incretina + aminoácidos)·(1 − 0,5·C)`, `d = G/G₀ − 1`.
  - Glucagón: estimulado por d < 0 y por aminoácidos, frenado por la insulina; se desinhibe si I < 0,15.
  - Catecolaminas: según intensidad del ejercicio + contrarregulación si d < −0,2.
- Hígado: glucogenólisis (componente glucagón − insulina y componente adrenérgico), gluconeogénesis
  basal modulada por hormonas y por el agotamiento del glucógeno, captación posprandial dependiente
  de insulina y sensibilidad, lipogénesis de novo cuando el glucógeno supera el 85 % del máximo.
- Gasto: `REE·MET + efecto térmico de los alimentos`; el cerebro consume ≈ 0,085 g/min de glucosa
  (reducido hasta un 30 % por los cuerpos cetónicos).
- Fracción de carbohidratos en la energía periférica:
  `f_CH = 0,1 + 0,6·clamp((I − 0,15)/0,6)·min(1, S) − 0,08·K`, desplazada hacia 0,92 según el
  cruce de la intensidad y la disponibilidad de glucógeno muscular.
- Riñón: glucosuria proporcional al exceso sobre un índice de 1,8.
- Limitación por disponibilidad: si los sumideros superan las fuentes + pool, se escalan para que el
  pool no sea negativo (y se emite un aviso).

### Balance de masa

`Reserva₀ + Gluconeogénesis − Oxidados − Lipogénesis − Glucosuria = Reserva_final` con residuo
numérico ≈ 0 (verificado en pruebas para todos los escenarios predefinidos).

### Limitaciones

- Parámetros ajustados a mano para reproducir tendencias cualitativas; no ajustados a datos.
- No modela la farmacocinética de la insulina, el ciclo de Cori explícito, la oxidación de cuerpos
  cetónicos como combustible periférico, el almacenamiento de grasa, el agua corporal ni la variabilidad
  interindividual.
- No sirve para predecir glucemias individuales ni para ajustar tratamientos.

---

## 3. Modelo cualitativo del ejercicio (`src/engine/exercise.ts`)

Asigna niveles ordinales 0–3 (mínima, baja, media, alta) a fosfocreatina, glucólisis anaeróbica,
sistema oxidativo, lactato y combustible (carbohidratos/grasas) según intensidad (1–5) y duración.
Reglas explícitas basadas en Gastin (2001) y Romijn et al. (1993). **No calcula porcentajes.**
El gasto en kcal de las actividades predefinidas usa `MET × masa (kg) × horas` (Compendio de
Actividades Físicas).

## 4. Nutrición (`src/engine/nutrition.ts`)

Energía por factores generales de Atwater (4/4/9 kcal/g y 2 kcal/g para fibra). Composición de
alimentos aproximada por 100 g. La «velocidad de absorción» es una descripción cualitativa basada
en reglas (azúcares, fibra, grasa, proteína); no predice curvas glucémicas individuales.
Conversión de glucosa: mmol/L = mg/dL / 18,016 (masa molar 180,16 g/mol).

## 5. Tutor local (`src/engine/search.ts`, `src/engine/tutor.ts`)

Recuperación de información con TF-IDF sobre lecciones y biblioteca, con normalización del español
(acentos, minúsculas), palabras vacías, derivación ligera y sinónimos. Devuelve frases literales del
contenido revisado. **No es IA generativa** y no hace llamadas de red.

## 6. Atlas (`src/engine/atlas.ts`)

Grafo de metabolitos (nodos) y reacciones (aristas) con compartimentos. El seguimiento del carbono
es una búsqueda en anchura sobre las reacciones de las rutas activas. El atlas **no muestra
velocidades de reacción** porque no existe un modelo cinético.
