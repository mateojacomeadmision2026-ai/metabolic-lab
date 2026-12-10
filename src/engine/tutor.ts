/**
 * Tutor educativo local basado en recuperación de información (sin IA generativa ni APIs).
 * Construye un índice con la biblioteca y las lecciones, recupera los pasajes más relevantes
 * y compone una respuesta con fragmentos literales, conceptos relacionados y recomendaciones.
 */
import { LIBRARY } from '@/data/library';
import { LESSONS } from '@/data/lessons';
import { bestSentences, buildIndex, search, type Doc, type SearchIndex } from './search';

export interface TutorAnswer {
  query: string;
  found: boolean;
  passages: { title: string; text: string; source: string; to?: string }[];
  related: { label: string; to: string }[];
  steps?: string[];
}

let cached: SearchIndex | null = null;

export function tutorDocs(): Doc[] {
  const lib: Doc[] = LIBRARY.filter((e) => e.category !== 'referencia').map((e) => ({
    id: `lib:${e.id}`,
    title: e.title,
    text: `${e.body} ${e.tags.join(' ')}`,
    meta: { source: `Biblioteca · ${e.category}`, to: e.links[0]?.to ?? '/biblioteca' },
  }));
  const lessons: Doc[] = LESSONS.flatMap((l) =>
    l.sections.map((s, i) => ({
      id: `lec:${l.id}:${i}`,
      title: `${l.title}: ${s.heading}`,
      text: s.body,
      meta: { source: `Academia · Nivel ${l.level}`, to: `/academia/${l.id}`, lesson: l.id },
    })),
  );
  return [...lessons, ...lib];
}

export function getIndex(): SearchIndex {
  if (!cached) cached = buildIndex(tutorDocs());
  return cached;
}

export function askTutor(query: string): TutorAnswer {
  const q = query.trim();
  if (q.length < 2) return { query: q, found: false, passages: [], related: [] };
  const hits = search(getIndex(), q, 6).filter((h) => h.score > 0.05);
  if (!hits.length) return { query: q, found: false, passages: [], related: [{ label: 'Explorar la biblioteca', to: '/biblioteca' }, { label: 'Ir a la academia', to: '/academia' }] };

  const passages = hits.slice(0, 3).map((h) => {
    const sentences = bestSentences(h.doc.text, q, 2);
    return { title: h.doc.title, text: sentences.length ? sentences.join(' ') : h.doc.text.slice(0, 280), source: h.doc.meta?.source ?? '', to: h.doc.meta?.to };
  });
  const related: { label: string; to: string }[] = [];
  for (const h of hits) {
    const to = h.doc.meta?.to;
    if (to && !related.some((r) => r.to === to)) related.push({ label: h.doc.title.split(':')[0], to });
  }
  // Explicación paso a paso si la mejor coincidencia es una lección con ejemplo resuelto.
  const lessonId = hits.find((h) => h.doc.meta?.lesson)?.doc.meta?.lesson;
  const lesson = LESSONS.find((l) => l.id === lessonId);
  return { query: q, found: true, passages, related: related.slice(0, 5), steps: lesson?.example ? [lesson.example.problem, ...lesson.example.steps, `Resultado: ${lesson.example.answer}`] : undefined };
}

export const SUGGESTED_QUESTIONS = [
  '¿Por qué el músculo no libera glucosa a la sangre?',
  '¿Cuántos ATP produce una glucosa?',
  '¿Qué es la cetoacidosis?',
  '¿Qué hace la insulina en el hígado?',
  '¿Para qué sirve el NADPH?',
  '¿Qué es el ciclo de Cori?',
];
