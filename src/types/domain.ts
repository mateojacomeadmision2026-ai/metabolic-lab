/**
 * Tipos de dominio de METABOLIC LAB.
 * Todas las entidades científicas se describen con interfaces tipadas para
 * poder validarlas (ver src/engine/validation.ts) y relacionarlas entre módulos.
 */

export type Compartment =
  | 'citosol'
  | 'matriz mitocondrial'
  | 'membrana mitocondrial interna'
  | 'espacio intermembrana'
  | 'retículo endoplásmico'
  | 'peroxisoma'
  | 'lisosoma'
  | 'sangre'
  | 'luz intestinal';

export type PathwayId =
  | 'glucolisis'
  | 'fermentacion'
  | 'pdh'
  | 'krebs'
  | 'gluconeogenesis'
  | 'glucogenogenesis'
  | 'glucogenolisis'
  | 'pentosas'
  | 'betaoxidacion'
  | 'lipogenesis'
  | 'cetogenesis'
  | 'cetolisis'
  | 'urea'
  | 'transaminacion'
  | 'colesterol'
  | 'cadena';

/** Rol metabólico predominante: determina el color semántico. */
export type MetabolicRole = 'catabolismo' | 'anabolismo' | 'anfibolico' | 'energia';

export interface Metabolite {
  id: string;
  name: string;
  /** Fórmula molecular simplificada (forma iónica predominante a pH 7 cuando aplica). */
  formula?: string;
  /** Número de átomos de carbono: permite el seguimiento del carbono en el atlas. */
  carbons: number;
  kind: 'carbohidrato' | 'lipido' | 'aminoacido' | 'nucleotido' | 'cofactor' | 'acido organico' | 'otro';
  description: string;
  /** Posición en el lienzo del atlas (unidades SVG). */
  x?: number;
  y?: number;
}

export interface Enzyme {
  id: string;
  name: string;
  ec?: string;
  pathway: PathwayId[];
  compartment: Compartment;
  cofactors: string[];
  regulation: string;
  description: string;
  deficiency?: string;
}

export interface Reaction {
  id: string;
  pathway: PathwayId;
  step?: number;
  substrates: string[];
  products: string[];
  enzyme: string;
  cofactors: string[];
  reversible: boolean;
  compartment: Compartment;
  regulation?: string;
  /** Energía libre estándar biológica aproximada (kJ/mol) cuando existe un valor de referencia aceptado. */
  deltaG0?: number;
  /** Cambios estequiométricos en portadores de energía (positivos = producidos). */
  energy: Partial<Record<'ATP' | 'GTP' | 'NADH' | 'FADH2' | 'NADPH' | 'CO2', number>>;
  context: string;
}

export interface Pathway {
  id: PathwayId;
  name: string;
  shortName: string;
  role: MetabolicRole;
  compartments: Compartment[];
  summary: string;
  netEquation: string;
  regulation: string[];
  tissues: string[];
  physiologicalContext: string;
  color: string;
}

export interface ExchangeFlow {
  to: string;
  metabolite: string;
  context: string;
}

export interface Organ {
  id: string;
  name: string;
  tagline: string;
  role: string;
  fuels: string[];
  pathways: PathwayId[];
  stores?: string;
  exports: ExchangeFlow[];
  imports: string[];
  hormones: string[];
  fedState: string;
  fastingState: string;
  exerciseState: string;
  curiosities: string[];
}

export interface Hormone {
  id: string;
  name: string;
  chemicalClass: 'peptídica' | 'catecolamina' | 'esteroidea' | 'derivada de aminoácido';
  producer: string;
  stimuli: string[];
  inhibitors: string[];
  receptor: string;
  receptorType: 'tirosina cinasa' | 'acoplado a proteína G' | 'nuclear' | 'citocina (JAK-STAT)';
  targets: { tissue: string; effect: string }[];
  signaling: string;
  metabolicEffects: string[];
  feedback: string;
  /** Nivel cualitativo típico por estado fisiológico: -2 (muy bajo) a +2 (muy alto). */
  stateLevels: Record<PhysioStateId, -2 | -1 | 0 | 1 | 2>;
}

export type PhysioStateId = 'alimentado' | 'ayunoNocturno' | 'ayunoProlongado' | 'ejercicio' | 'estres';

export interface Reference {
  id: string;
  citation: string;
  type: 'libro' | 'artículo' | 'base de datos' | 'guía';
  url?: string;
}

// ---------- Simulador ----------

export type ActivityIntensity = 'reposo' | 'ligera' | 'moderada' | 'vigorosa';

export interface SimulationInput {
  /** true: comida al minuto 0; false: el usuario parte de ayuno nocturno. */
  fed: boolean;
  carbsG: number;
  fatG: number;
  proteinG: number;
  /** Fibra (g): enlentece el vaciamiento/absorción de carbohidratos en el modelo. */
  fiberG: number;
  intensity: ActivityIntensity;
  activityStartMin: number;
  activityDurationMin: number;
  /** Fracción del máximo del modelo (0–1). */
  initialLiverGlycogen: number;
  initialMuscleGlycogen: number;
  /** Sensibilidad relativa a la insulina (1 = referencia). */
  insulinSensitivity: number;
  /** Ganancia de secreción de insulina (1 = referencia; 0 ≈ déficit absoluto, modelo didáctico de DM1). */
  insulinSecretionGain: number;
  glucagonGain: number;
  bodyMassKg: number;
  durationH: number;
}

export interface SimulationPoint {
  t: number; // minutos
  // A. Variables físicas del modelo (unidades explícitas)
  liverGlycogenG: number;
  muscleGlycogenG: number;
  gutCarbsG: number;
  gutFatG: number;
  gutProteinG: number;
  carbOxRateGmin: number;
  fatOxRateGmin: number;
  proteinOxRateGmin: number;
  energyExpenditureKcalMin: number;
  cumulativeCarbOxG: number;
  cumulativeFatOxG: number;
  cumulativeEnergyKcal: number;
  // B. Variables relativas / normalizadas (adimensionales)
  glucoseIndex: number; // pool de glucosa / pool basal
  insulinIndex: number; // 0–1
  glucagonIndex: number; // 0–1
  catecholIndex: number; // 0–1
  carbFraction: number; // fracción de la energía periférica obtenida de carbohidratos
  pathways: Record<'glucolisis' | 'glucogenogenesis' | 'glucogenolisis' | 'gluconeogenesis' | 'lipolisis' | 'lipogenesis' | 'cetogenesis', number>;
  // C. Variable cualitativa
  phase: string;
}

export interface SimulationResult {
  input: SimulationInput;
  points: SimulationPoint[];
  balance: {
    carbsInG: number;
    carbsOxidizedG: number;
    gluconeogenesisG: number;
    lipogenesisCarbG: number;
    initialCarbStoreG: number;
    finalCarbStoreG: number;
    residualG: number;
  };
  warnings: string[];
}

// ---------- Evaluación ----------

export type QuestionType = 'opcion' | 'emparejar' | 'ordenar' | 'numerica' | 'grafico';

interface QuestionBase {
  id: string;
  type: QuestionType;
  topic: string;
  level: 1 | 2 | 3 | 4;
  prompt: string;
  explanation: string;
  lessonId?: string;
}

export interface ChoiceQuestion extends QuestionBase {
  type: 'opcion';
  options: string[];
  answer: number;
}

export interface GraphQuestion extends QuestionBase {
  type: 'grafico';
  chart: { xLabel: string; yLabel: string; series: { name: string; points: [number, number][] }[] };
  options: string[];
  answer: number;
}

export interface MatchQuestion extends QuestionBase {
  type: 'emparejar';
  pairs: [string, string][];
}

export interface OrderQuestion extends QuestionBase {
  type: 'ordenar';
  /** Orden correcto. Se presenta desordenado de forma determinista. */
  items: string[];
}

export interface NumericQuestion extends QuestionBase {
  type: 'numerica';
  answer: number;
  tolerance: number;
  unit: string;
}

export type QuizQuestion = ChoiceQuestion | GraphQuestion | MatchQuestion | OrderQuestion | NumericQuestion;

// ---------- Casos clínicos ----------

export interface CaseStep {
  question: string;
  options: { text: string; correct: boolean; feedback: string }[];
}

export interface ClinicalCase {
  id: string;
  title: string;
  level: 'básico' | 'intermedio' | 'avanzado';
  topic: string;
  patient: string;
  history: string;
  manifestations: string[];
  vitals: { label: string; value: string }[];
  labs: { test: string; value: string; reference: string; flag?: 'alto' | 'bajo' | 'normal' }[];
  steps: CaseStep[];
  pathwayLinks: PathwayId[];
  discussion: string;
}

// ---------- Academia ----------

export interface LessonSection {
  heading: string;
  body: string;
}

export interface Lesson {
  id: string;
  level: 1 | 2 | 3 | 4;
  title: string;
  summary: string;
  sections: LessonSection[];
  keyPoints: string[];
  example?: { problem: string; steps: string[]; answer: string };
  questions: { prompt: string; options: string[]; answer: number; explanation: string }[];
  related: { label: string; to: string }[];
  /** Identificador de visualización interactiva integrada, si existe. */
  visual?: 'atp-cycle' | 'ph-scale' | 'gibbs' | 'redox' | 'gradient' | 'pathway';
  pathway?: PathwayId;
}
