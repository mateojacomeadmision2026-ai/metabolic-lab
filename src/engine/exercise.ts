/**
 * Modelo CUALITATIVO de sistemas energéticos en el ejercicio.
 *
 * No calcula porcentajes: asigna niveles ordinales (0 = mínimo, 3 = predominante) con reglas
 * explícitas basadas en descripciones de la literatura (Gastin 2001; Romijn 1993). Los tres
 * sistemas funcionan siempre simultáneamente; el modelo indica cuál predomina.
 */

export type Level = 0 | 1 | 2 | 3;
export type Intensity = 1 | 2 | 3 | 4 | 5;

export const INTENSITY_LABEL: Record<Intensity, string> = {
  1: 'Muy baja (paseo)',
  2: 'Baja',
  3: 'Moderada',
  4: 'Alta',
  5: 'Máxima (todo o nada)',
};

export interface EnergyProfile {
  phosphocreatine: Level;
  glycolysis: Level;
  oxidative: Level;
  fuel: { carbohydrate: Level; fat: Level };
  lactate: Level;
  notes: string[];
}

export function energyProfile(intensity: Intensity, durationS: number): EnergyProfile {
  if (!Number.isFinite(durationS) || durationS <= 0) throw new RangeError('La duración debe ser positiva.');
  if (![1, 2, 3, 4, 5].includes(intensity)) throw new RangeError('Intensidad fuera de escala (1–5).');
  const notes: string[] = [];

  // Fosfocreatina: alta potencia, muy baja capacidad.
  let pcr: Level;
  if (intensity >= 4 && durationS <= 10) pcr = 3;
  else if (intensity >= 4 && durationS <= 30) pcr = 2;
  else if (intensity >= 3 && durationS <= 60) pcr = 1;
  else pcr = durationS <= 30 ? 1 : 0;

  // Glucólisis: predomina en esfuerzos máximos de ≈10 s a ≈1–2 min.
  let gly: Level;
  if (intensity >= 4 && durationS > 10 && durationS <= 90) gly = 3;
  else if (intensity >= 4 && durationS <= 240) gly = 2;
  else if (intensity >= 4) gly = 1;
  else if (intensity === 3) gly = 1;
  else gly = 0;
  if (intensity === 5 && durationS > 240) {
    notes.push('Una intensidad «máxima» no puede mantenerse tanto tiempo: el ritmo real disminuirá.');
  }

  // Oxidativo: domina a partir de ≈ 1–2 min de esfuerzo máximo y siempre en esfuerzos submáximos largos.
  let ox: Level;
  if (durationS > 180) ox = 3;
  else if (durationS > 75) ox = intensity >= 4 ? 2 : 3;
  else if (durationS > 20) ox = intensity >= 4 ? 1 : 2;
  else ox = intensity <= 2 ? 2 : 1;

  // Combustible del sistema oxidativo (concepto de cruce).
  let cho: Level;
  let fat: Level;
  if (intensity <= 2) { cho = 1; fat = 3; }
  else if (intensity === 3) { cho = 2; fat = 2; }
  else { cho = 3; fat = 1; }
  if (durationS > 5400 && intensity <= 3) {
    fat = Math.min(3, fat + 1) as Level;
    cho = Math.max(1, cho - 1) as Level;
    notes.push('En esfuerzos de muchas horas aumenta progresivamente el uso de grasas al disminuir el glucógeno.');
  }

  const lactate: Level = intensity >= 5 && durationS > 15 ? 3 : intensity >= 4 && durationS > 20 ? 2 : intensity === 3 ? 1 : 0;
  if (intensity >= 4 && durationS > 20) notes.push('El lactato producido se exporta a otros tejidos y puede oxidarse o convertirse en glucosa (ciclo de Cori).');
  notes.push('Los tres sistemas actúan simultáneamente; los niveles indican predominio relativo, no porcentajes.');

  return { phosphocreatine: pcr, glycolysis: gly, oxidative: ox, fuel: { carbohydrate: cho, fat }, lactate, notes };
}

export interface ActivityPreset {
  id: string;
  name: string;
  intensity: Intensity;
  durationS: number;
  met: number;
  description: string;
}

/** MET orientativos del Compendio de Actividades Físicas (2024). */
export const ACTIVITIES: ActivityPreset[] = [
  { id: 'caminar', name: 'Caminar', intensity: 2, durationS: 2700, met: 3.5, description: 'Paseo a paso ligero, 45 min.' },
  { id: 'correr', name: 'Correr', intensity: 3, durationS: 2400, met: 9.8, description: 'Carrera continua a ritmo cómodo, 40 min.' },
  { id: 'ciclismo', name: 'Ciclismo de fondo', intensity: 3, durationS: 7200, met: 8, description: 'Salida en bicicleta de 2 h a ritmo moderado.' },
  { id: 'pesas', name: 'Levantamiento de pesas', intensity: 4, durationS: 30, met: 6, description: 'Serie de 8–10 repeticiones intensas (≈ 30 s).' },
  { id: 'futbol', name: 'Fútbol', intensity: 4, durationS: 6, met: 7, description: 'Esfuerzo intermitente: sprints de pocos segundos dentro de 90 min de actividad aeróbica.' },
  { id: 'hiit', name: 'Esfuerzo de alta intensidad', intensity: 5, durationS: 60, met: 12, description: 'Intervalo máximo de 60 s.' },
  { id: 'sprint', name: 'Sprint de 100 m', intensity: 5, durationS: 11, met: 23, description: 'Esfuerzo máximo de ≈ 10–12 s.' },
];

/** Gasto energético aproximado: kcal = MET × masa (kg) × horas. */
export function activityKcal(met: number, massKg: number, durationS: number): number {
  return met * massKg * (durationS / 3600);
}
