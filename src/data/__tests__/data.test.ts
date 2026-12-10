import { describe, expect, it } from 'vitest';
import { REACTIONS } from '@/data/reactions';
import { METABOLITES } from '@/data/metabolites';
import { PATHWAYS } from '@/data/pathways';
import { HORMONES } from '@/data/hormones';
import { QUESTIONS } from '@/data/quiz';
import { LESSONS } from '@/data/lessons';
import { CASES } from '@/data/cases';
import { ORGANS } from '@/data/organs';
import { PATHOLOGIES } from '@/data/pathologies';
import { validateCases, validateHormones, validateLessons, validateMetabolites, validateQuestions, validateReactions } from '@/engine/validation';

describe('Integridad del contenido científico', () => {
  it('reacciones coherentes', () => expect(validateReactions(REACTIONS, METABOLITES, PATHWAYS)).toEqual([]));
  it('metabolitos coherentes', () => expect(validateMetabolites(METABOLITES)).toEqual([]));
  it('hormonas coherentes', () => expect(validateHormones(HORMONES)).toEqual([]));
  it('banco de preguntas coherente', () => expect(validateQuestions(QUESTIONS)).toEqual([]));
  it('lecciones coherentes', () => expect(validateLessons(LESSONS)).toEqual([]));
  it('casos coherentes', () => expect(validateCases(CASES)).toEqual([]));
  it('cobertura mínima', () => {
    expect(CASES.length).toBeGreaterThanOrEqual(12);
    for (const lvl of ['básico', 'intermedio', 'avanzado']) expect(CASES.some((c) => c.level === lvl)).toBe(true);
    expect(ORGANS.length).toBe(8);
    expect(HORMONES.length).toBe(9);
    expect(PATHOLOGIES.length).toBe(9);
    for (const l of [1, 2, 3, 4]) expect(LESSONS.filter((x) => x.level === l).length).toBeGreaterThanOrEqual(9);
    for (const t of ['opcion', 'emparejar', 'ordenar', 'numerica', 'grafico']) expect(QUESTIONS.some((q) => q.type === t)).toBe(true);
  });
  it('los casos referencian lecciones/patologías existentes', () => {
    const caseIds = new Set(CASES.map((c) => c.id));
    for (const p of PATHOLOGIES) for (const c of p.cases) expect(caseIds.has(c)).toBe(true);
    const lessonIds = new Set(LESSONS.map((l) => l.id));
    for (const q of QUESTIONS) if (q.lessonId) expect(lessonIds.has(q.lessonId)).toBe(true);
  });
  it('balance energético de la glucólisis en el atlas: +2 ATP netos por glucosa', () => {
    const gly = REACTIONS.filter((r) => r.pathway === 'glucolisis');
    // pasos 1–4 una vez; 5 (TPI) no cambia energía; pasos 6–10 ocurren dos veces por glucosa
    const atp = gly.reduce((a, r) => a + (r.energy.ATP ?? 0) * ((r.step ?? 0) >= 6 ? 2 : 1), 0);
    const nadh = gly.reduce((a, r) => a + (r.energy.NADH ?? 0) * ((r.step ?? 0) >= 6 ? 2 : 1), 0);
    expect(atp).toBe(2);
    expect(nadh).toBe(2);
  });
  it('balance del ciclo de Krebs: 3 NADH, 1 FADH2, 1 GTP, 2 CO2', () => {
    const k = REACTIONS.filter((r) => r.pathway === 'krebs');
    const sum = (key: 'NADH' | 'FADH2' | 'GTP' | 'CO2') => k.reduce((a, r) => a + (r.energy[key] ?? 0), 0);
    expect([sum('NADH'), sum('FADH2'), sum('GTP'), sum('CO2')]).toEqual([3, 1, 1, 2]);
  });
});
