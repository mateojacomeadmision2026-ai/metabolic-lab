/**
 * Lógica de evaluación (funciones puras). La selección y el orden de las preguntas son
 * deterministas: dependen del historial del usuario y de una semilla explícita, no de Math.random.
 */
import type { MatchQuestion, OrderQuestion, QuizQuestion } from '@/types/domain';

export interface QuestionStat {
  seen: number;
  correct: number;
  lastSeen: number; // marca temporal (ms)
}

/** Hash FNV-1a de 32 bits: base de las permutaciones deterministas. */
export function hash(s: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/** Generador pseudoaleatorio determinista (mulberry32) para barajar opciones de presentación. */
export function seeded(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function permute<T>(items: T[], seed: string): T[] {
  const rnd = seeded(hash(seed));
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Garantiza que una pregunta de ordenar no se presente ya resuelta. */
export function presentOrder(q: OrderQuestion, seed: string): string[] {
  let p = permute(q.items, `${q.id}:${seed}`);
  let k = 0;
  while (p.every((x, i) => x === q.items[i]) && k < 5) {
    k++;
    p = permute(q.items, `${q.id}:${seed}:${k}`);
  }
  if (p.every((x, i) => x === q.items[i])) p = [...q.items].reverse();
  return p;
}

/**
 * Selecciona `count` preguntas priorizando: no vistas → peor tasa de acierto → vistas hace más tiempo.
 * Así se evitan repeticiones innecesarias y se refuerzan los temas débiles.
 */
export function selectQuestions(bank: QuizQuestion[], stats: Record<string, QuestionStat>, count: number, filter?: { topic?: string; level?: number }): QuizQuestion[] {
  const pool = bank.filter((q) => (!filter?.topic || q.topic === filter.topic) && (!filter?.level || q.level === filter.level));
  const ranked = [...pool].sort((a, b) => {
    const sa = stats[a.id];
    const sb = stats[b.id];
    const seenA = sa?.seen ?? 0;
    const seenB = sb?.seen ?? 0;
    if ((seenA === 0) !== (seenB === 0)) return seenA === 0 ? -1 : 1;
    const accA = sa ? sa.correct / Math.max(1, sa.seen) : 0;
    const accB = sb ? sb.correct / Math.max(1, sb.seen) : 0;
    if (accA !== accB) return accA - accB;
    const lastA = sa?.lastSeen ?? 0;
    const lastB = sb?.lastSeen ?? 0;
    if (lastA !== lastB) return lastA - lastB;
    return hash(a.id) - hash(b.id);
  });
  return ranked.slice(0, Math.min(count, ranked.length));
}

export type Answer =
  | { type: 'opcion' | 'grafico'; choice: number | null }
  | { type: 'emparejar'; mapping: Record<string, string> }
  | { type: 'ordenar'; order: string[] }
  | { type: 'numerica'; value: number | null };

export function parseNumber(input: string): number | null {
  const s = input.trim().replace(/\s/g, '').replace(',', '.');
  if (!s || !/^[-+]?\d*\.?\d+(e[-+]?\d+)?$/i.test(s)) return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}

/** Devuelve la fracción de acierto (0–1). Emparejar y ordenar admiten crédito parcial. */
export function grade(q: QuizQuestion, a: Answer): number {
  switch (q.type) {
    case 'opcion':
    case 'grafico':
      return a.type === q.type && a.choice === q.answer ? 1 : 0;
    case 'numerica': {
      if (a.type !== 'numerica' || a.value === null) return 0;
      const tol = Math.max(q.tolerance, 1e-9) * Math.max(1, Math.abs(q.answer));
      return Math.abs(a.value - q.answer) <= tol ? 1 : 0;
    }
    case 'emparejar':
      return a.type === 'emparejar' ? gradeMatch(q, a.mapping) : 0;
    case 'ordenar':
      return a.type === 'ordenar' ? gradeOrder(q, a.order) : 0;
  }
}

export function gradeMatch(q: MatchQuestion, mapping: Record<string, string>): number {
  const ok = q.pairs.filter(([l, r]) => mapping[l] === r).length;
  return ok / q.pairs.length;
}

/** Crédito parcial: fracción de posiciones correctas. */
export function gradeOrder(q: OrderQuestion, order: string[]): number {
  if (order.length !== q.items.length) return 0;
  const ok = order.filter((x, i) => x === q.items[i]).length;
  return ok / q.items.length;
}

export interface TopicMastery {
  topic: string;
  answered: number;
  accuracy: number;
  status: 'sin datos' | 'en progreso' | 'dominado' | 'repasar';
}

export function topicMastery(bank: QuizQuestion[], stats: Record<string, QuestionStat>): TopicMastery[] {
  const topics = Array.from(new Set(bank.map((q) => q.topic)));
  return topics.map((topic) => {
    const qs = bank.filter((q) => q.topic === topic);
    let seen = 0;
    let correct = 0;
    for (const q of qs) {
      const s = stats[q.id];
      if (s) {
        seen += s.seen;
        correct += s.correct;
      }
    }
    const accuracy = seen ? correct / seen : 0;
    const answered = qs.filter((q) => stats[q.id]?.seen).length;
    const status: TopicMastery['status'] = !seen ? 'sin datos' : accuracy >= 0.8 && answered >= Math.min(3, qs.length) ? 'dominado' : accuracy < 0.5 ? 'repasar' : 'en progreso';
    return { topic, answered, accuracy, status };
  });
}
