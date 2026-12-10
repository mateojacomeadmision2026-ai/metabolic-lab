import { describe, expect, it } from 'vitest';
import { DEFAULT_INPUT, SIMULATION_PRESETS, sanitizeInput, simulate, summarizeSimulation } from '@/engine/homeostasis';
import type { SimulationInput } from '@/types/domain';

const all = SIMULATION_PRESETS.map((p) => ({ name: p.id, input: { ...DEFAULT_INPUT, ...p.input } as SimulationInput }));

describe('Simulador de homeostasis', () => {
  it('es determinista', () => {
    const a = simulate(DEFAULT_INPUT);
    const b = simulate(DEFAULT_INPUT);
    expect(a).toEqual(b);
  });

  it.each(all)('respeta restricciones físicas del modelo ($name)', ({ input }) => {
    const r = simulate(input);
    const LGmax = 1.6 * input.bodyMassKg;
    const MGmax = 6 * input.bodyMassKg;
    for (const p of r.points) {
      expect(p.liverGlycogenG).toBeGreaterThanOrEqual(0);
      expect(p.liverGlycogenG).toBeLessThanOrEqual(LGmax + 1e-9);
      expect(p.muscleGlycogenG).toBeGreaterThanOrEqual(0);
      expect(p.muscleGlycogenG).toBeLessThanOrEqual(MGmax + 1e-9);
      expect(p.glucoseIndex).toBeGreaterThanOrEqual(0);
      for (const v of [p.insulinIndex, p.glucagonIndex, p.catecholIndex, ...Object.values(p.pathways)]) {
        expect(v).toBeGreaterThanOrEqual(0);
        expect(v).toBeLessThanOrEqual(1);
      }
      expect(p.carbOxRateGmin).toBeGreaterThanOrEqual(0);
      expect(p.fatOxRateGmin).toBeGreaterThanOrEqual(0);
      expect(Number.isFinite(p.energyExpenditureKcalMin)).toBe(true);
    }
  });

  it.each(all)('cierra el balance de masa de carbohidratos ($name)', ({ input }) => {
    const r = simulate(input);
    expect(Math.abs(r.balance.residualG)).toBeLessThan(1e-6);
  });

  it('el balance energético cuadra: oxidación = gasto', () => {
    const r = simulate(DEFAULT_INPUT);
    for (const p of r.points) {
      const kcal = p.carbOxRateGmin * 4 + p.fatOxRateGmin * 9 + p.proteinOxRateGmin * 4;
      expect(kcal).toBeCloseTo(p.energyExpenditureKcalMin, 6);
    }
  });

  it('una comida eleva insulina y glucógeno; el ayuno los reduce', () => {
    const fed = simulate({ ...DEFAULT_INPUT, fed: true, durationH: 3 });
    const fast = simulate({ ...DEFAULT_INPUT, fed: false, durationH: 3 });
    const fedMaxIns = Math.max(...fed.points.map((p) => p.insulinIndex));
    const fastMaxIns = Math.max(...fast.points.map((p) => p.insulinIndex));
    expect(fedMaxIns).toBeGreaterThan(fastMaxIns);
    expect(summarizeSimulation(fed).liverGlycogenChangeG).toBeGreaterThan(summarizeSimulation(fast).liverGlycogenChangeG);
  });

  it('el ejercicio aumenta el gasto y el uso de glucógeno muscular', () => {
    const rest = simulate({ ...DEFAULT_INPUT, fed: false, intensity: 'reposo', durationH: 3 });
    const ex = simulate({ ...DEFAULT_INPUT, fed: false, intensity: 'vigorosa', activityStartMin: 30, activityDurationMin: 60, durationH: 3 });
    expect(summarizeSimulation(ex).energyKcal).toBeGreaterThan(summarizeSimulation(rest).energyKcal * 2);
    expect(summarizeSimulation(ex).muscleGlycogenChangeG).toBeLessThan(summarizeSimulation(rest).muscleGlycogenChangeG);
  });

  it('mayor intensidad → mayor fracción de carbohidratos (cruce)', () => {
    const at = (i: SimulationInput['intensity']) => simulate({ ...DEFAULT_INPUT, fed: false, intensity: i, activityStartMin: 0, activityDurationMin: 60, durationH: 1 }).points[6].carbFraction;
    expect(at('ligera')).toBeLessThan(at('moderada'));
    expect(at('moderada')).toBeLessThan(at('vigorosa'));
  });

  it('menor sensibilidad a la insulina → mayor índice máximo de glucosa', () => {
    const normal = summarizeSimulation(simulate(DEFAULT_INPUT)).maxGlucoseIndex;
    const resist = summarizeSimulation(simulate({ ...DEFAULT_INPUT, insulinSensitivity: 0.4 })).maxGlucoseIndex;
    expect(resist).toBeGreaterThan(normal);
  });

  it('el déficit de insulina produce glucosuria y mayor índice de cetogénesis', () => {
    const r = simulate({ ...DEFAULT_INPUT, insulinSecretionGain: 0.05, durationH: 12 });
    const normal = simulate({ ...DEFAULT_INPUT, durationH: 12 });
    expect(r.warnings.some((w) => w.includes('glucosuria'))).toBe(true);
    expect(r.points.at(-1)!.pathways.cetogenesis).toBeGreaterThan(normal.points.at(-1)!.pathways.cetogenesis);
  });

  it('sanea entradas fuera de rango sin producir NaN', () => {
    const s = sanitizeInput({ ...DEFAULT_INPUT, carbsG: 9999, bodyMassKg: Number.NaN, durationH: -3 });
    expect(s.carbsG).toBe(250);
    expect(s.bodyMassKg).toBe(40);
    expect(s.durationH).toBe(1);
    const r = simulate({ ...DEFAULT_INPUT, carbsG: 9999, bodyMassKg: Number.NaN });
    expect(r.points.every((p) => Number.isFinite(p.glucoseIndex))).toBe(true);
  });
});
