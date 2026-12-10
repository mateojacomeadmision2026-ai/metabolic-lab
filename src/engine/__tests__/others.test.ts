import { describe, expect, it } from 'vitest';
import { mealTotals, mgdlToMmol, mmolToMgdl, kcalToKj, kjToKcal, absorptionProfile } from '@/engine/nutrition';
import { energyProfile, activityKcal } from '@/engine/exercise';
import { buildIndex, search, tokenize } from '@/engine/search';
import { askTutor } from '@/engine/tutor';
import { grade, parseNumber, permute, presentOrder, selectQuestions, topicMastery } from '@/engine/quiz';
import { QUESTIONS } from '@/data/quiz';
import type { OrderQuestion } from '@/types/domain';

describe('Conversión de unidades', () => {
  it('glucemia mg/dL ↔ mmol/L', () => {
    expect(mgdlToMmol(90)).toBeCloseTo(4.995, 2);
    expect(mmolToMgdl(mgdlToMmol(137))).toBeCloseTo(137, 9);
  });
  it('kcal ↔ kJ', () => {
    expect(kcalToKj(1)).toBeCloseTo(4.184);
    expect(kjToKcal(kcalToKj(250))).toBeCloseTo(250, 9);
  });
});

describe('Nutrición', () => {
  it('calcula energía por Atwater', () => {
    const t = mealTotals([{ foodId: 'azucar', grams: 10 }, { foodId: 'aceite', grams: 10 }]);
    expect(t.kcal).toBeCloseTo(10 * 4 + 10 * 9, 6);
    const shares = t.energyShare.carbs + t.energyShare.fat + t.energyShare.protein + t.energyShare.fiber;
    expect(shares).toBeCloseTo(1, 9);
  });
  it('comida vacía = 0 kcal sin NaN', () => {
    const t = mealTotals([]);
    expect(t.kcal).toBe(0);
    expect(t.energyShare.carbs).toBe(0);
    expect(absorptionProfile(t).label).toBe('sin carbohidratos');
  });
  it('rechaza alimentos desconocidos', () => expect(() => mealTotals([{ foodId: 'xxx', grams: 1 }])).toThrow());
  it('perfil de absorción: refresco rápido, legumbres con grasa lento', () => {
    expect(absorptionProfile(mealTotals([{ foodId: 'refresco', grams: 330 }])).label).toBe('rápida');
    expect(absorptionProfile(mealTotals([{ foodId: 'lentejas', grams: 300 }, { foodId: 'aceite', grams: 20 }])).label).toBe('lenta');
  });
});

describe('Ejercicio (cualitativo)', () => {
  it('sprint de 6 s: domina la fosfocreatina', () => {
    const p = energyProfile(5, 6);
    expect(p.phosphocreatine).toBe(3);
  });
  it('esfuerzo máximo de 45 s: domina la glucólisis', () => expect(energyProfile(5, 45).glycolysis).toBe(3));
  it('carrera de 40 min: domina el sistema oxidativo', () => expect(energyProfile(3, 2400).oxidative).toBe(3));
  it('baja intensidad prioriza grasas; alta, carbohidratos', () => {
    expect(energyProfile(1, 3600).fuel.fat).toBeGreaterThan(energyProfile(1, 3600).fuel.carbohydrate);
    expect(energyProfile(4, 600).fuel.carbohydrate).toBeGreaterThan(energyProfile(4, 600).fuel.fat);
  });
  it('rechaza entradas inválidas', () => expect(() => energyProfile(3, 0)).toThrow());
  it('kcal por MET', () => expect(activityKcal(10, 70, 3600)).toBe(700));
});

describe('Búsqueda local y tutor', () => {
  it('normaliza tildes y sinónimos', () => {
    expect(tokenize('Azúcar')).toEqual(tokenize('glucosa'));
  });
  it('recupera el documento relevante', () => {
    const idx = buildIndex([{ id: 'a', title: 'Ciclo de Krebs', text: 'oxidación del acetil-CoA' }, { id: 'b', title: 'Glucólisis', text: 'glucosa a piruvato' }]);
    expect(search(idx, 'krebs')[0].doc.id).toBe('a');
  });
  it('el tutor responde con fuentes locales', () => {
    const a = askTutor('¿Qué es el ciclo de Cori?');
    expect(a.found).toBe(true);
    expect(a.passages.length).toBeGreaterThan(0);
    expect(a.passages.map((p) => p.title).join(' ')).toMatch(/Cori/);
  });
  it('el tutor indica cuando no encuentra nada', () => expect(askTutor('zzzz qqqq').found).toBe(false));
});

describe('Evaluación', () => {
  it('parsea números con coma decimal', () => {
    expect(parseNumber('21,5')).toBe(21.5);
    expect(parseNumber('abc')).toBeNull();
  });
  it('califica preguntas numéricas con tolerancia', () => {
    const q = QUESTIONS.find((x) => x.id === 'q-atp-palm')!;
    expect(grade(q, { type: 'numerica', value: 106 })).toBe(1);
    expect(grade(q, { type: 'numerica', value: 108 })).toBe(0);
  });
  it('ordenar: crédito parcial y presentación nunca resuelta', () => {
    const q = QUESTIONS.find((x) => x.type === 'ordenar') as OrderQuestion;
    expect(grade(q, { type: 'ordenar', order: q.items })).toBe(1);
    for (let i = 0; i < 10; i++) expect(presentOrder(q, String(i))).not.toEqual(q.items);
  });
  it('permutación determinista', () => expect(permute([1, 2, 3, 4, 5], 'x')).toEqual(permute([1, 2, 3, 4, 5], 'x')));
  it('prioriza preguntas no vistas', () => {
    const stats = { [QUESTIONS[0].id]: { seen: 3, correct: 3, lastSeen: 1 } };
    const sel = selectQuestions(QUESTIONS, stats, 5);
    expect(sel.map((q) => q.id)).not.toContain(QUESTIONS[0].id);
    expect(new Set(sel.map((q) => q.id)).size).toBe(5);
  });
  it('dominio por tema', () => {
    const t = topicMastery(QUESTIONS, {});
    expect(t.every((x) => x.status === 'sin datos')).toBe(true);
  });
});
