/**
 * Simulador de homeostasis energética — MODELO EDUCATIVO DISCRETO.
 *
 * NO es un modelo clínico validado. Es un sistema de ecuaciones en diferencias (Euler, dt = 1 min)
 * cuyos parámetros se eligieron para reproducir tendencias cualitativas descritas en textos de
 * fisiología (respuesta posprandial, transición al ayuno, cruce de combustibles en el ejercicio).
 *
 * Clasificación de variables:
 *  A. Físicas del modelo (con unidades): glucógeno hepático y muscular (g), contenido intestinal (g),
 *     tasas de oxidación (g/min), gasto energético (kcal/min) y acumulados.
 *  B. Relativas/normalizadas (adimensionales): índice de glucosa (pool/pool basal), índices
 *     hormonales 0–1, activación relativa de rutas 0–1.
 *  C. Cualitativa: fase metabólica.
 *
 * Determinismo: no se emplean números aleatorios; la misma entrada produce la misma salida.
 * Conservación: los carbohidratos se contabilizan en un balance de masa explícito (ver `balance`).
 */
import type { ActivityIntensity, SimulationInput, SimulationPoint, SimulationResult } from '@/types/domain';

export const KCAL_PER_G = { carb: 4, fat: 9, protein: 4 } as const;

/** Parámetros del modelo. Se exportan para mostrarlos en el panel «Cómo funciona esta simulación». */
export const MODEL_PARAMS = {
  dtMin: 1,
  sampleEveryMin: 5,
  glucosePoolGPerKg: 0.18, // pool extracelular de glucosa de referencia (g/kg)
  liverGlycogenMaxGPerKg: 1.6, // ≈ 110 g en 70 kg
  muscleGlycogenMaxGPerKg: 6, // ≈ 420 g en 70 kg
  restingKcalPerKgDay: 22,
  brainGlucoseGMin: 0.085, // ≈ 120 g/día
  carbAbsVmaxGMin: 1.0,
  carbAbsKmG: 40,
  fatAbsK: 0.006, // 1/min
  proteinAbsK: 0.012, // 1/min
  tauInsulinMin: 10,
  tauGlucagonMin: 12,
  tauCatecholMin: 3,
  tauKetoneMin: 240,
  maxGlycogenolysisGMin: 0.3, // componente hormonal (glucagón − insulina)
  catecholGlycogenolysisGMin: 0.6, // componente adrenérgico (ejercicio/estrés)
  baseGluconeogenesisGMin: 0.06,
  maxMuscleStorageGMin: 0.9,
  renalThresholdIndex: 1.8,
  renalClearancePerMin: 0.04,
  proteinEnergyFraction: 0.12,
} as const;

export const INTENSITY: Record<ActivityIntensity, { met: number; crossover: number; glycogenShare: number; catechol: number; label: string }> = {
  reposo: { met: 1, crossover: 0, glycogenShare: 0.05, catechol: 0.05, label: 'Reposo' },
  ligera: { met: 3, crossover: 0.15, glycogenShare: 0.35, catechol: 0.2, label: 'Ligera (≈3 MET)' },
  moderada: { met: 6, crossover: 0.45, glycogenShare: 0.6, catechol: 0.45, label: 'Moderada (≈6 MET)' },
  vigorosa: { met: 10, crossover: 0.8, glycogenShare: 0.8, catechol: 0.8, label: 'Vigorosa (≈10 MET)' },
};

export const DEFAULT_INPUT: SimulationInput = {
  fed: true,
  carbsG: 75,
  fatG: 20,
  proteinG: 25,
  fiberG: 5,
  intensity: 'reposo',
  activityStartMin: 120,
  activityDurationMin: 60,
  initialLiverGlycogen: 0.5,
  initialMuscleGlycogen: 0.7,
  insulinSensitivity: 1,
  insulinSecretionGain: 1,
  glucagonGain: 1,
  bodyMassKg: 70,
  durationH: 8,
};

export const INPUT_LIMITS: { [K in keyof SimulationInput]?: [number, number] } = {
  carbsG: [0, 250],
  fatG: [0, 120],
  proteinG: [0, 120],
  fiberG: [0, 40],
  activityStartMin: [0, 1440],
  activityDurationMin: [0, 240],
  initialLiverGlycogen: [0, 1],
  initialMuscleGlycogen: [0.05, 1],
  insulinSensitivity: [0.2, 1.5],
  insulinSecretionGain: [0, 1.5],
  glucagonGain: [0.3, 1.5],
  bodyMassKg: [40, 120],
  durationH: [1, 24],
};

export function clamp(x: number, lo: number, hi: number): number {
  return Math.min(hi, Math.max(lo, x));
}
const clamp01 = (x: number) => clamp(x, 0, 1);
const logistic = (x: number) => 1 / (1 + Math.exp(-x));

/** Normaliza y valida la entrada dentro de los límites del modelo. */
export function sanitizeInput(input: SimulationInput): SimulationInput {
  const out = { ...input };
  for (const [k, lim] of Object.entries(INPUT_LIMITS) as [keyof SimulationInput, [number, number]][]) {
    const v = out[k];
    if (typeof v === 'number') {
      const safe = Number.isFinite(v) ? v : lim[0];
      (out as Record<string, unknown>)[k] = clamp(safe, lim[0], lim[1]);
    }
  }
  if (!out.fed) {
    out.carbsG = 0;
    out.fatG = 0;
    out.proteinG = 0;
    out.fiberG = 0;
  }
  return out;
}

function relax(current: number, target: number, tau: number, dt: number): number {
  return current + (target - current) * (1 - Math.exp(-dt / tau));
}

export function simulate(rawInput: SimulationInput): SimulationResult {
  const input = sanitizeInput(rawInput);
  const P = MODEL_PARAMS;
  const M = input.bodyMassKg;
  const G0 = P.glucosePoolGPerKg * M;
  const LGmax = P.liverGlycogenMaxGPerKg * M;
  const MGmax = P.muscleGlycogenMaxGPerKg * M;
  const ree = (P.restingKcalPerKgDay * M) / 1440;
  const S = input.insulinSensitivity;
  const fiberFactor = 1 + input.fiberG / 20;

  // Estado inicial
  let G = G0;
  let LG = input.initialLiverGlycogen * LGmax;
  let MG = input.initialMuscleGlycogen * MGmax;
  let gutC = input.fed ? input.carbsG : 0;
  let gutF = input.fed ? input.fatG : 0;
  let gutP = input.fed ? input.proteinG : 0;
  let I = 0.3 * input.insulinSecretionGain;
  let Gn = 0.3 * input.glucagonGain;
  let C = INTENSITY.reposo.catechol;
  let K = clamp01(1 - input.initialLiverGlycogen) * 0.15;

  const initialCarbStoreG = G + LG + MG + gutC;
  let carbsOxidized = 0;
  let gngTotal = 0;
  let dnlTotal = 0;
  let glucosuriaTotal = 0;
  let cumFat = 0;
  let cumEnergy = 0;
  const warnings: string[] = [];
  let poolDepleted = false;

  const points: SimulationPoint[] = [];
  const totalMin = Math.round(input.durationH * 60);
  const dt = P.dtMin;

  for (let t = 0; t <= totalMin; t += dt) {
    const exercising = input.intensity !== 'reposo' && t >= input.activityStartMin && t < input.activityStartMin + input.activityDurationMin;
    const act = INTENSITY[exercising ? input.intensity : 'reposo'];
    const d = G / G0 - 1;

    // --- Absorción intestinal (g/min) ---
    const raCarb = Math.min(gutC, ((P.carbAbsVmaxGMin * gutC) / (P.carbAbsKmG + gutC)) / fiberFactor);
    const raFat = Math.min(gutF, P.fatAbsK * gutF);
    const raProt = Math.min(gutP, P.proteinAbsK * gutP);

    // --- Hormonas (índices 0–1, respuesta de primer orden) ---
    const incretin = 0.25 * clamp01(raCarb / 0.6);
    const aminoStim = 0.1 * clamp01(raProt / 0.4);
    const insTarget = clamp01(input.insulinSecretionGain * (0.12 + 0.88 * logistic((d - 0.15) / 0.12) + incretin + aminoStim) * (1 - 0.5 * C));
    // Sin insulina intraislote, la célula α pierde su freno (glucagón «paradójico» en el déficit de insulina).
    const alphaDisinhibition = 0.5 * clamp01((0.15 - I) / 0.15);
    const glucTarget = clamp01(input.glucagonGain * ((0.15 + 0.85 * logistic((-d - 0.1) / 0.08)) * (1 - 0.6 * I) + 0.15 * clamp01(raProt / 0.4) + alphaDisinhibition) + 0.3 * C);
    const counter = 0.5 * clamp01((-d - 0.2) / 0.2);
    const catTarget = clamp01(act.catechol + counter);
    I = relax(I, insTarget, P.tauInsulinMin, dt);
    Gn = relax(Gn, glucTarget, P.tauGlucagonMin, dt);
    C = relax(C, catTarget, P.tauCatecholMin, dt);

    const liverSat = 1 - LG / LGmax;
    const muscleSat = 1 - MG / MGmax;
    const glucagonDrive = clamp01(Gn - 0.4 * I * Math.min(1, S));
    const insulinLack = clamp01((0.12 - I) / 0.1);
    const ketTarget = clamp01(0.9 * Math.max(0, Gn - I) * (1 - LG / LGmax) + insulinLack);
    K = relax(K, ketTarget, P.tauKetoneMin, dt);

    // --- Hígado ---
    const glycogenolysisL = Math.min(LG, (P.maxGlycogenolysisGMin * glucagonDrive + P.catecholGlycogenolysisGMin * C) * (LG / (LG + 15)));
    const gng = P.baseGluconeogenesisGMin * Math.max(0, 0.4 + Gn + 0.5 * C - 0.5 * I * Math.min(1, S)) * (1 + 1.2 * (1 - LG / LGmax));
    const liverUptakeRaw = clamp01(liverSat * 4) * I * Math.min(1, S + 0.2) * (0.3 * raCarb + 0.05 * Math.max(0, d) * G0);
    const dnlFrac = clamp01((LG / LGmax - 0.85) / 0.15) * I;
    const dnlRaw = 0.25 * dnlFrac * (0.3 * raCarb);

    // --- Gasto energético (kcal/min) ---
    const tef = 0.08 * raCarb * KCAL_PER_G.carb + 0.03 * raFat * KCAL_PER_G.fat + 0.25 * raProt * KCAL_PER_G.protein;
    const ee = ree * act.met + tef;
    const brainRaw = P.brainGlucoseGMin * (1 - 0.3 * K) * (G / (G + 0.5));
    const periph = Math.max(0, ee - brainRaw * KCAL_PER_G.carb);
    const proteinOx = (periph * P.proteinEnergyFraction) / KCAL_PER_G.protein;

    // Fracción de carbohidratos en la energía periférica
    const mgAvail = MG / (MG + 0.15 * MGmax);
    let fc = 0.1 + 0.6 * clamp01((I - 0.15) / 0.6) * Math.min(1, S) - 0.08 * K;
    fc = fc + (0.92 - fc) * act.crossover * clamp01(mgAvail * 1.15);
    fc = clamp(fc, 0.1, 0.95);
    const carbDemand = (periph * fc) / KCAL_PER_G.carb;
    const fromGlycogen = Math.min(MG, carbDemand * act.glycogenShare * mgAvail);
    // Si el pool de glucosa cae, el músculo reduce su captación (y la energía restante procede de lípidos).
    const gRel = G / G0;
    const bloodOxRaw = (carbDemand - fromGlycogen) * Math.min(1, (1.25 * gRel) / (gRel + 0.25));

    // Captación muscular no oxidativa (almacenamiento) dependiente de insulina y contracción
    const contraction = exercising ? 0.3 * act.crossover : 0;
    const storageRaw = P.maxMuscleStorageGMin * clamp01(muscleSat * 3) * (Math.max(0, I - 0.3) * S + contraction * 0.3) * (G / G0) * 0.6;

    // --- Riñón: glucosuria si el índice supera el umbral del modelo ---
    const glucosuria = Math.max(0, G - P.renalThresholdIndex * G0) * P.renalClearancePerMin;

    // --- Limitación por disponibilidad del pool (evita valores negativos) ---
    const sources = raCarb + glycogenolysisL + gng;
    const sinks = brainRaw + bloodOxRaw + storageRaw + liverUptakeRaw + dnlRaw + glucosuria;
    const available = G + sources * dt;
    const scale = sinks * dt > available * 0.98 ? (available * 0.98) / (sinks * dt) : 1;
    if (scale < 1 && !poolDepleted) {
      poolDepleted = true;
      warnings.push(`Minuto ${t}: la demanda de glucosa supera la disponibilidad del modelo; se limita la captación periférica.`);
    }
    const brain = brainRaw * scale;
    const bloodOx = bloodOxRaw * scale;
    const storage = storageRaw * scale;
    const liverUptake = liverUptakeRaw * scale;
    const dnl = dnlRaw * scale;
    const glucosuriaS = glucosuria * scale;

    const carbOx = brain + bloodOx + fromGlycogen;
    const fatKcal = Math.max(0, ee - carbOx * KCAL_PER_G.carb - proteinOx * KCAL_PER_G.protein);
    const fatOx = fatKcal / KCAL_PER_G.fat;

    // --- Muestreo ---
    if (t % P.sampleEveryMin === 0) {
      const phase = describePhase({ exercising, intensity: input.intensity, raCarb, LG, LGmax, I, d, K });
      points.push({
        t,
        liverGlycogenG: LG,
        muscleGlycogenG: MG,
        gutCarbsG: gutC,
        gutFatG: gutF,
        gutProteinG: gutP,
        carbOxRateGmin: carbOx,
        fatOxRateGmin: fatOx,
        proteinOxRateGmin: proteinOx,
        energyExpenditureKcalMin: ee,
        cumulativeCarbOxG: carbsOxidized,
        cumulativeFatOxG: cumFat,
        cumulativeEnergyKcal: cumEnergy,
        glucoseIndex: G / G0,
        insulinIndex: I,
        glucagonIndex: Gn,
        catecholIndex: C,
        carbFraction: fc,
        pathways: {
          glucolisis: clamp01(carbOx / 2.5),
          glucogenogenesis: clamp01((liverUptake + storage) / 0.8),
          glucogenolisis: clamp01((glycogenolysisL + fromGlycogen) / 2),
          gluconeogenesis: clamp01(gng / 0.25),
          lipolisis: clamp01(0.5 * Gn + 0.6 * C + 0.4 * (1 - I) - 0.2),
          lipogenesis: clamp01(dnl / 0.08),
          cetogenesis: K,
        },
        phase,
      });
    }
    if (t === totalMin) break;

    // --- Actualización de estado (Euler) ---
    gutC -= raCarb * dt;
    gutF -= raFat * dt;
    gutP -= raProt * dt;
    LG = clamp(LG + (liverUptake - glycogenolysisL) * dt, 0, LGmax);
    MG = clamp(MG + (storage - fromGlycogen) * dt, 0, MGmax);
    G = Math.max(0, G + (sources - brain - bloodOx - storage - liverUptake - dnl - glucosuriaS) * dt);

    carbsOxidized += carbOx * dt;
    gngTotal += gng * dt;
    dnlTotal += dnl * dt;
    glucosuriaTotal += glucosuriaS * dt;
    cumFat += fatOx * dt;
    cumEnergy += ee * dt;
  }

  const finalCarbStoreG = G + LG + MG + gutC;
  const residualG = initialCarbStoreG + gngTotal - carbsOxidized - dnlTotal - glucosuriaTotal - finalCarbStoreG;
  if (glucosuriaTotal > 0.5) warnings.push(`El índice de glucosa superó el umbral renal del modelo: ${glucosuriaTotal.toFixed(1)} g eliminados por orina (glucosuria).`);
  if (Math.abs(residualG) > 1)
    warnings.push(`Residuo del balance de carbohidratos: ${residualG.toFixed(2)} g (limitación por saturación de reservas).`);

  return {
    input,
    points,
    balance: {
      carbsInG: input.fed ? input.carbsG : 0,
      carbsOxidizedG: carbsOxidized,
      gluconeogenesisG: gngTotal,
      lipogenesisCarbG: dnlTotal,
      initialCarbStoreG,
      finalCarbStoreG,
      residualG,
    },
    warnings,
  };
}

function describePhase(s: { exercising: boolean; intensity: ActivityIntensity; raCarb: number; LG: number; LGmax: number; I: number; d: number; K: number }): string {
  if (s.I < 0.06 && s.d > 0.8) return 'Déficit de insulina: hiperglucemia y catabolismo en el modelo';
  if (s.exercising) return `Ejercicio ${INTENSITY[s.intensity].label.toLowerCase()}`;
  if (s.raCarb > 0.05) return 'Absortivo (posprandial)';
  if (s.LG / s.LGmax > 0.2) return 'Postabsortivo: glucogenólisis + gluconeogénesis';
  if (s.K > 0.3) return 'Ayuno: gluconeogénesis, lipólisis y cetogénesis';
  return 'Ayuno temprano: predominio de gluconeogénesis y lipólisis';
}

/** Resumen numérico para mostrar en la interfaz y probar. */
export function summarizeSimulation(r: SimulationResult) {
  const last = r.points[r.points.length - 1];
  const first = r.points[0];
  const maxGlucose = Math.max(...r.points.map((p) => p.glucoseIndex));
  const minGlucose = Math.min(...r.points.map((p) => p.glucoseIndex));
  const totalCarbKcal = last.cumulativeCarbOxG * KCAL_PER_G.carb;
  const totalFatKcal = last.cumulativeFatOxG * KCAL_PER_G.fat;
  return {
    durationMin: last.t,
    energyKcal: last.cumulativeEnergyKcal,
    carbOxG: last.cumulativeCarbOxG,
    fatOxG: last.cumulativeFatOxG,
    carbShare: totalCarbKcal / Math.max(1e-9, totalCarbKcal + totalFatKcal),
    liverGlycogenChangeG: last.liverGlycogenG - first.liverGlycogenG,
    muscleGlycogenChangeG: last.muscleGlycogenG - first.muscleGlycogenG,
    maxGlucoseIndex: maxGlucose,
    minGlucoseIndex: minGlucose,
  };
}

export const SIMULATION_PRESETS: { id: string; name: string; description: string; input: Partial<SimulationInput> }[] = [
  { id: 'desayuno', name: 'Desayuno mixto', description: 'Comida mixta en reposo: fase absortiva y vuelta al estado postabsortivo.', input: { fed: true, carbsG: 75, fatG: 20, proteinG: 25, fiberG: 5, intensity: 'reposo', durationH: 8 } },
  { id: 'ayuno', name: 'Ayuno nocturno prolongado', description: 'Sin ingesta, reservas hepáticas a la mitad, 24 h.', input: { fed: false, intensity: 'reposo', initialLiverGlycogen: 0.5, durationH: 24 } },
  { id: 'carrera', name: 'Comida + carrera', description: 'Comida y, 2 h después, 60 min de ejercicio moderado.', input: { fed: true, carbsG: 90, fatG: 15, proteinG: 20, intensity: 'moderada', activityStartMin: 120, activityDurationMin: 60, durationH: 6 } },
  { id: 'vigoroso-ayunas', name: 'Ejercicio vigoroso en ayunas', description: 'Sin comida, 90 min de ejercicio vigoroso con glucógeno muscular moderado.', input: { fed: false, intensity: 'vigorosa', activityStartMin: 30, activityDurationMin: 90, initialMuscleGlycogen: 0.6, durationH: 4 } },
  { id: 'resistencia', name: 'Resistencia a la insulina', description: 'Misma comida con sensibilidad a insulina reducida (0,4).', input: { fed: true, carbsG: 75, fatG: 20, proteinG: 25, insulinSensitivity: 0.4, durationH: 8 } },
  { id: 'deficit', name: 'Déficit de insulina (didáctico)', description: 'Secreción de insulina casi nula: hiperglucemia, glucosuria y cetogénesis en el modelo.', input: { fed: true, carbsG: 75, fatG: 20, proteinG: 25, insulinSecretionGain: 0.05, durationH: 12 } },
];
