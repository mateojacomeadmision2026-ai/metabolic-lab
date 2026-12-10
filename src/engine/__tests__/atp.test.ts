import { describe, expect, it } from 'vitest';
import {
  CLASSIC_ASSUMPTIONS, DEFAULT_ASSUMPTIONS, DEFAULT_GLUCOSE_OPTIONS, betaHydroxybutyrateYield,
  fattyAcidYield, generateExercise, glucoseYield,
} from '@/engine/atp';

describe('Motor de ATP: glucosa', () => {
  it('rinde 32 ATP con lanzadera malato-aspartato y P/O 2,5/1,5', () => {
    const r = glucoseYield();
    expect(r.estimatedATP).toBe(32);
    expect(r.totals).toMatchObject({ atpInvested: 2, atpDirect: 4, gtp: 2, nadhCytosolic: 2, nadhMito: 8, fadh2: 2, co2: 6 });
  });
  it('rinde 30 ATP con lanzadera glicerol-fosfato', () => {
    expect(glucoseYield(DEFAULT_GLUCOSE_OPTIONS, { ...DEFAULT_ASSUMPTIONS, shuttle: 'glicerol-fosfato' }).estimatedATP).toBe(30);
  });
  it('reproduce el valor clásico de 38 ATP con P/O 3 y 2', () => {
    expect(glucoseYield(DEFAULT_GLUCOSE_OPTIONS, CLASSIC_ASSUMPTIONS).estimatedATP).toBe(38);
  });
  it('fermentación láctica: 2 ATP (glucosa) y 3 ATP (glucógeno)', () => {
    expect(glucoseYield({ ...DEFAULT_GLUCOSE_OPTIONS, mode: 'anaerobico' }).estimatedATP).toBe(2);
    expect(glucoseYield({ ...DEFAULT_GLUCOSE_OPTIONS, mode: 'anaerobico', source: 'glucogeno' }).estimatedATP).toBe(3);
  });
  it('conserva el carbono: 6 CO2 por glucosa oxidada', () => {
    expect(glucoseYield().totals.co2).toBe(6);
  });
  it('sin fosforilación oxidativa cuenta solo fosforilación a nivel de sustrato', () => {
    const r = glucoseYield({ ...DEFAULT_GLUCOSE_OPTIONS, stages: { glucolisis: true, pdh: true, krebs: true, oxphos: false } });
    expect(r.estimatedATP).toBe(4);
    expect(r.totals.nadhMito).toBe(8);
  });
  it('rechaza supuestos imposibles', () => {
    expect(() => glucoseYield(DEFAULT_GLUCOSE_OPTIONS, { ...DEFAULT_ASSUMPTIONS, poNADH: 0 })).toThrow();
    expect(() => glucoseYield(DEFAULT_GLUCOSE_OPTIONS, { ...DEFAULT_ASSUMPTIONS, poFADH2: 3 })).toThrow();
  });
  it('el resultado crece monótonamente con el P/O', () => {
    const a = glucoseYield(DEFAULT_GLUCOSE_OPTIONS, { ...DEFAULT_ASSUMPTIONS, poNADH: 2 }).estimatedATP;
    const b = glucoseYield(DEFAULT_GLUCOSE_OPTIONS, { ...DEFAULT_ASSUMPTIONS, poNADH: 3 }).estimatedATP;
    expect(b).toBeGreaterThan(a);
  });
});

describe('Motor de ATP: ácidos grasos y cuerpos cetónicos', () => {
  it('palmitato C16:0 = 106 ATP', () => expect(fattyAcidYield({ carbons: 16, doubleBonds: 0 }).estimatedATP).toBe(106));
  it('estearato C18:0 = 120 ATP', () => expect(fattyAcidYield({ carbons: 18, doubleBonds: 0 }).estimatedATP).toBe(120));
  it('oleato C18:1 = 118,5 ATP (un FADH2 menos)', () => expect(fattyAcidYield({ carbons: 18, doubleBonds: 1 }).estimatedATP).toBe(118.5));
  it('rechaza cadenas impares o fuera de rango', () => {
    expect(() => fattyAcidYield({ carbons: 17, doubleBonds: 0 })).toThrow();
    expect(() => fattyAcidYield({ carbons: 2, doubleBonds: 0 })).toThrow();
    expect(() => fattyAcidYield({ carbons: 6, doubleBonds: 3 })).toThrow();
  });
  it('β-hidroxibutirato = 21,5 ATP', () => expect(betaHydroxybutyrateYield().estimatedATP).toBe(21.5));
});

describe('Ejercicios automáticos', () => {
  it('son deterministas', () => {
    for (let i = 0; i < 20; i++) expect(generateExercise(i)).toEqual(generateExercise(i));
  });
  it('tienen solución paso a paso y respuesta finita', () => {
    for (let i = 0; i < 32; i++) {
      const e = generateExercise(i);
      expect(Number.isFinite(e.answer)).toBe(true);
      expect(e.solution.length).toBeGreaterThan(1);
    }
  });
});
