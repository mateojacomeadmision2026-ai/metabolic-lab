/**
 * Motor de ATP — cálculo estequiométrico educativo.
 *
 * Distingue entre:
 *  - ATP/GTP producido directamente (fosforilación a nivel de sustrato).
 *  - Coenzimas reducidas generadas (NADH, FADH2).
 *  - ATP *equivalente estimado* por fosforilación oxidativa, que depende de supuestos
 *    (cocientes P/O y lanzadera de NADH citosólico). Estos supuestos son modificables.
 *
 * Valores por defecto (consenso de textos actuales, p. ej. Lehninger, Berg):
 *  P/O NADH = 2,5 ; P/O FADH2 (vía ubiquinona) = 1,5.
 *  Lanzadera malato-aspartato: NADH citosólico → NADH mitocondrial (2,5).
 *  Lanzadera glicerol-3-fosfato: NADH citosólico → FADH2 (1,5).
 */

export type Shuttle = 'malato-aspartato' | 'glicerol-fosfato';

export interface AtpAssumptions {
  poNADH: number;
  poFADH2: number;
  shuttle: Shuttle;
  /** Si el GTP del ciclo de Krebs se contabiliza como equivalente de ATP (nucleósido difosfato cinasa). */
  countGTPasATP: boolean;
  /** Coste del transporte de ATP/ADP/Pi ya incluido en P/O no enteros; se deja explícito como nota. */
}

export const DEFAULT_ASSUMPTIONS: AtpAssumptions = {
  poNADH: 2.5,
  poFADH2: 1.5,
  shuttle: 'malato-aspartato',
  countGTPasATP: true,
};

export const CLASSIC_ASSUMPTIONS: AtpAssumptions = {
  poNADH: 3,
  poFADH2: 2,
  shuttle: 'malato-aspartato',
  countGTPasATP: true,
};

export interface StageLedger {
  id: string;
  name: string;
  compartment: string;
  atpInvested: number;
  atpDirect: number;
  gtp: number;
  nadhCytosolic: number;
  nadhMito: number;
  fadh2: number;
  co2: number;
  notes: string[];
}

export interface AtpResult {
  stages: StageLedger[];
  totals: {
    atpInvested: number;
    atpDirect: number;
    gtp: number;
    nadhCytosolic: number;
    nadhMito: number;
    fadh2: number;
    co2: number;
  };
  /** Contribución estimada de cada portador al ATP final. */
  oxidative: {
    fromNADHmito: number;
    fromNADHcyto: number;
    fromFADH2: number;
  };
  substrateLevelNet: number;
  estimatedATP: number;
  steps: string[];
  assumptions: AtpAssumptions;
}

export function emptyStage(id: string, name: string, compartment: string): StageLedger {
  return { id, name, compartment, atpInvested: 0, atpDirect: 0, gtp: 0, nadhCytosolic: 0, nadhMito: 0, fadh2: 0, co2: 0, notes: [] };
}

export function round(n: number, d = 2): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

function validateAssumptions(a: AtpAssumptions): void {
  if (!(a.poNADH > 0 && a.poNADH <= 3.5)) throw new RangeError('P/O del NADH fuera del intervalo admitido (0–3,5).');
  if (!(a.poFADH2 > 0 && a.poFADH2 <= a.poNADH)) throw new RangeError('P/O del FADH2 debe ser > 0 y ≤ P/O del NADH.');
}

/** Agrega etapas y convierte coenzimas reducidas en ATP equivalente según los supuestos. */
export function summarize(stages: StageLedger[], a: AtpAssumptions, extraSteps: string[] = []): AtpResult {
  validateAssumptions(a);
  const totals = stages.reduce(
    (acc, s) => ({
      atpInvested: acc.atpInvested + s.atpInvested,
      atpDirect: acc.atpDirect + s.atpDirect,
      gtp: acc.gtp + s.gtp,
      nadhCytosolic: acc.nadhCytosolic + s.nadhCytosolic,
      nadhMito: acc.nadhMito + s.nadhMito,
      fadh2: acc.fadh2 + s.fadh2,
      co2: acc.co2 + s.co2,
    }),
    { atpInvested: 0, atpDirect: 0, gtp: 0, nadhCytosolic: 0, nadhMito: 0, fadh2: 0, co2: 0 },
  );
  const cytoPO = a.shuttle === 'malato-aspartato' ? a.poNADH : a.poFADH2;
  const oxidative = {
    fromNADHmito: totals.nadhMito * a.poNADH,
    fromNADHcyto: totals.nadhCytosolic * cytoPO,
    fromFADH2: totals.fadh2 * a.poFADH2,
  };
  const gtpAsATP = a.countGTPasATP ? totals.gtp : 0;
  const substrateLevelNet = totals.atpDirect + gtpAsATP - totals.atpInvested;
  const estimatedATP = round(substrateLevelNet + oxidative.fromNADHmito + oxidative.fromNADHcyto + oxidative.fromFADH2);

  const steps = [
    ...extraSteps,
    `Fosforilación a nivel de sustrato: ${totals.atpDirect} ATP${a.countGTPasATP ? ` + ${totals.gtp} GTP` : ''} − ${totals.atpInvested} ATP invertidos = ${round(substrateLevelNet)} ATP netos.`,
  ];
  if (totals.nadhMito) steps.push(`NADH mitocondrial: ${totals.nadhMito} × ${a.poNADH} = ${round(oxidative.fromNADHmito)} ATP.`);
  if (totals.nadhCytosolic)
    steps.push(
      `NADH citosólico (lanzadera ${a.shuttle}): ${totals.nadhCytosolic} × ${cytoPO} = ${round(oxidative.fromNADHcyto)} ATP.`,
    );
  if (totals.fadh2) steps.push(`FADH2: ${totals.fadh2} × ${a.poFADH2} = ${round(oxidative.fromFADH2)} ATP.`);
  steps.push(`Total estimado: ${estimatedATP} ATP equivalentes.`);

  return { stages, totals, oxidative, substrateLevelNet: round(substrateLevelNet), estimatedATP, steps, assumptions: a };
}

// ---------------- Glucosa ----------------

export interface GlucoseOptions {
  /** 'aerobico': oxidación completa; 'anaerobico': glucólisis + LDH → lactato. */
  mode: 'aerobico' | 'anaerobico';
  /** Glucosa libre (hexocinasa, −1 ATP) o glucosa-1-P procedente del glucógeno (fosforilasa, sin ATP). */
  source: 'glucosa' | 'glucogeno';
  stages: { glucolisis: boolean; pdh: boolean; krebs: boolean; oxphos: boolean };
}

export const DEFAULT_GLUCOSE_OPTIONS: GlucoseOptions = {
  mode: 'aerobico',
  source: 'glucosa',
  stages: { glucolisis: true, pdh: true, krebs: true, oxphos: true },
};

export function glycolysisStage(source: GlucoseOptions['source'], anaerobic: boolean): StageLedger {
  const s = emptyStage('glucolisis', 'Glucólisis', 'citosol');
  s.atpInvested = source === 'glucosa' ? 2 : 1;
  s.atpDirect = 4;
  s.nadhCytosolic = anaerobic ? 0 : 2;
  s.notes.push(
    source === 'glucosa'
      ? 'Hexocinasa y fosfofructocinasa-1 consumen 1 ATP cada una.'
      : 'La glucógeno fosforilasa usa Pi (no ATP): solo la PFK-1 consume ATP.',
    'Fosfoglicerato cinasa y piruvato cinasa: 2 ATP cada una por glucosa (2 triosas).',
  );
  if (anaerobic) s.notes.push('La lactato deshidrogenasa reoxida los 2 NADH para regenerar NAD+: no se aportan a la cadena respiratoria.');
  return s;
}

export function pdhStage(acetylCoA = 2): StageLedger {
  const s = emptyStage('pdh', 'Piruvato deshidrogenasa', 'matriz mitocondrial');
  s.nadhMito = acetylCoA;
  s.co2 = acetylCoA;
  s.notes.push('Descarboxilación oxidativa: 1 NADH y 1 CO2 por piruvato.');
  return s;
}

export function krebsStage(acetylCoA: number): StageLedger {
  const s = emptyStage('krebs', 'Ciclo de Krebs', 'matriz mitocondrial');
  s.nadhMito = 3 * acetylCoA;
  s.fadh2 = acetylCoA;
  s.gtp = acetylCoA;
  s.co2 = 2 * acetylCoA;
  s.notes.push(
    'Por vuelta: 3 NADH (isocitrato DH, α-cetoglutarato DH, malato DH), 1 FADH2 (succinato DH) y 1 GTP/ATP (succinil-CoA sintetasa).',
  );
  return s;
}

export function glucoseYield(opts: GlucoseOptions = DEFAULT_GLUCOSE_OPTIONS, a: AtpAssumptions = DEFAULT_ASSUMPTIONS): AtpResult {
  const anaerobic = opts.mode === 'anaerobico';
  const stages: StageLedger[] = [];
  if (opts.stages.glucolisis) stages.push(glycolysisStage(opts.source, anaerobic));
  if (!anaerobic) {
    if (opts.stages.pdh) stages.push(pdhStage(2));
    if (opts.stages.krebs) stages.push(krebsStage(2));
  }
  if (anaerobic || !opts.stages.oxphos) {
    // Sin fosforilación oxidativa: solo cuenta la fosforilación a nivel de sustrato.
    const res = summarize(stages, { ...a }, []);
    const subs = res.substrateLevelNet;
    return {
      ...res,
      oxidative: { fromNADHmito: 0, fromNADHcyto: 0, fromFADH2: 0 },
      estimatedATP: subs,
      steps: [
        ...res.steps.filter((x) => x.startsWith('Fosforilación')),
        anaerobic
          ? `Fermentación láctica: rendimiento neto ${subs} ATP por ${opts.source === 'glucosa' ? 'glucosa' : 'unidad glucosilo del glucógeno'}.`
          : 'Fosforilación oxidativa desactivada: las coenzimas reducidas se contabilizan pero no se convierten en ATP.',
        `Total: ${subs} ATP.`,
      ],
    };
  }
  return summarize(stages, a);
}

// ---------------- Ácidos grasos ----------------

export interface FattyAcidOptions {
  carbons: number;
  /** Dobles enlaces cis en posición impar (p. ej. Δ9): cada uno evita una acil-CoA deshidrogenasa (−1 FADH2). */
  doubleBonds: number;
}

export function validateFattyAcid({ carbons, doubleBonds }: FattyAcidOptions): void {
  if (!Number.isInteger(carbons) || carbons < 4 || carbons > 26 || carbons % 2 !== 0)
    throw new RangeError('El modelo admite ácidos grasos de cadena par entre 4 y 26 carbonos.');
  const cycles = carbons / 2 - 1;
  if (!Number.isInteger(doubleBonds) || doubleBonds < 0 || doubleBonds > Math.min(6, cycles))
    throw new RangeError('Número de dobles enlaces no válido para esa longitud de cadena.');
}

export function fattyAcidYield(opts: FattyAcidOptions, a: AtpAssumptions = DEFAULT_ASSUMPTIONS): AtpResult {
  validateFattyAcid(opts);
  const { carbons, doubleBonds } = opts;
  const cycles = carbons / 2 - 1;
  const acetylCoA = carbons / 2;

  const activation = emptyStage('activacion', 'Activación (acil-CoA sintetasa)', 'citosol / membrana mitocondrial externa');
  activation.atpInvested = 2;
  activation.notes.push('ATP → AMP + PPi: equivale a consumir 2 enlaces fosfoanhídrido (2 ATP equivalentes).');

  const beta = emptyStage('betaox', `β-oxidación (${cycles} ciclos)`, 'matriz mitocondrial');
  beta.fadh2 = cycles - doubleBonds;
  beta.nadhMito = cycles;
  beta.notes.push(`Cada ciclo: 1 FADH2 (acil-CoA DH) + 1 NADH (3-hidroxiacil-CoA DH) y libera 1 acetil-CoA.`);
  if (doubleBonds)
    beta.notes.push(
      `${doubleBonds} doble(s) enlace(s) cis: la enoil-CoA isomerasa evita la primera oxidación → ${doubleBonds} FADH2 menos (aproximación para dobles enlaces en posición impar).`,
    );

  const krebs = krebsStage(acetylCoA);
  const res = summarize([activation, beta, krebs], a, [
    `Ácido graso C${carbons}${doubleBonds ? `:${doubleBonds}` : ':0'} → ${cycles} ciclos de β-oxidación y ${acetylCoA} acetil-CoA.`,
  ]);
  return res;
}

// ---------------- Cuerpos cetónicos ----------------

/** Oxidación de β-hidroxibutirato en tejido extrahepático (cetólisis). */
export function betaHydroxybutyrateYield(a: AtpAssumptions = DEFAULT_ASSUMPTIONS): AtpResult {
  const bdh = emptyStage('bdh', 'β-hidroxibutirato DH', 'matriz mitocondrial');
  bdh.nadhMito = 1;
  const scot = emptyStage('scot', 'Succinil-CoA:acetoacetato CoA transferasa (SCOT)', 'matriz mitocondrial');
  scot.gtp = -1;
  scot.notes.push('Usa succinil-CoA: se pierde el GTP que habría formado la succinil-CoA sintetasa.');
  const krebs = krebsStage(2);
  return summarize([bdh, scot, krebs], a, ['β-hidroxibutirato → acetoacetato → acetoacetil-CoA → 2 acetil-CoA.']);
}

// ---------------- Ejercicios automáticos ----------------

export interface AtpExercise {
  id: number;
  statement: string;
  answer: number;
  solution: string[];
}

const FA_SERIES: FattyAcidOptions[] = [
  { carbons: 16, doubleBonds: 0 },
  { carbons: 18, doubleBonds: 0 },
  { carbons: 18, doubleBonds: 1 },
  { carbons: 14, doubleBonds: 0 },
  { carbons: 12, doubleBonds: 0 },
  { carbons: 20, doubleBonds: 0 },
  { carbons: 10, doubleBonds: 0 },
  { carbons: 16, doubleBonds: 1 },
];
const SHUTTLES: Shuttle[] = ['malato-aspartato', 'glicerol-fosfato'];

/**
 * Genera ejercicios de forma determinista a partir de un índice (no se usan números aleatorios):
 * el mismo índice produce siempre el mismo enunciado y la misma resolución.
 */
export function generateExercise(index: number): AtpExercise {
  const i = Math.abs(Math.trunc(index));
  const kind = i % 4;
  if (kind === 0 || kind === 2) {
    const shuttle = SHUTTLES[Math.floor(i / 4) % 2];
    const a = { ...DEFAULT_ASSUMPTIONS, shuttle };
    const source: GlucoseOptions['source'] = kind === 2 ? 'glucogeno' : 'glucosa';
    const r = glucoseYield({ ...DEFAULT_GLUCOSE_OPTIONS, source }, a);
    return {
      id: i,
      statement: `Calcula el ATP equivalente obtenido de la oxidación aeróbica completa de una ${source === 'glucosa' ? 'molécula de glucosa libre' : 'unidad de glucosa liberada del glucógeno (glucosa-1-fosfato)'} con P/O NADH = 2,5, P/O FADH2 = 1,5 y lanzadera ${shuttle}.`,
      answer: r.estimatedATP,
      solution: r.steps,
    };
  }
  if (kind === 1) {
    const fa = FA_SERIES[Math.floor(i / 4) % FA_SERIES.length];
    const r = fattyAcidYield(fa);
    return {
      id: i,
      statement: `Calcula el ATP equivalente neto de la oxidación completa de un ácido graso C${fa.carbons}:${fa.doubleBonds} (P/O NADH = 2,5; FADH2 = 1,5; activación = 2 ATP).`,
      answer: r.estimatedATP,
      solution: r.steps,
    };
  }
  const shuttle = SHUTTLES[Math.floor(i / 4) % 2];
  const r = glucoseYield({ ...DEFAULT_GLUCOSE_OPTIONS, mode: 'anaerobico' }, { ...DEFAULT_ASSUMPTIONS, shuttle });
  return {
    id: i,
    statement: 'En un músculo en esfuerzo máximo, la glucosa se convierte en lactato. ¿Cuántos ATP netos se obtienen por glucosa libre?',
    answer: r.estimatedATP,
    solution: r.steps,
  };
}
