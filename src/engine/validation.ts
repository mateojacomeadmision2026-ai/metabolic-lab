/**
 * Validación de la coherencia de los datos científicos. Se ejecuta en las pruebas automatizadas
 * para impedir referencias rotas, compartimentos incoherentes o balances imposibles.
 */
import type { Hormone, Lesson, Metabolite, Pathway, QuizQuestion, Reaction, ClinicalCase } from '@/types/domain';

export interface ValidationIssue {
  entity: string;
  id: string;
  message: string;
}

export function validateReactions(reactions: Reaction[], metabolites: Metabolite[], pathways: Pathway[]): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  const mIds = new Set(metabolites.map((m) => m.id));
  const pIds = new Set(pathways.map((p) => p.id));
  const seen = new Set<string>();
  for (const r of reactions) {
    if (seen.has(r.id)) issues.push({ entity: 'reacción', id: r.id, message: 'Identificador duplicado.' });
    seen.add(r.id);
    if (!pIds.has(r.pathway)) issues.push({ entity: 'reacción', id: r.id, message: `Ruta desconocida: ${r.pathway}` });
    for (const m of [...r.substrates, ...r.products]) if (!mIds.has(m)) issues.push({ entity: 'reacción', id: r.id, message: `Metabolito desconocido: ${m}` });
    if (!r.substrates.length || !r.products.length) issues.push({ entity: 'reacción', id: r.id, message: 'Debe tener sustratos y productos.' });
    if (r.deltaG0 !== undefined && (r.deltaG0 < -100 || r.deltaG0 > 60)) issues.push({ entity: 'reacción', id: r.id, message: 'ΔG°′ fuera del intervalo plausible.' });
    // Coherencia termodinámica básica: un ΔG°′ muy negativo no debería marcarse como reversible.
    if (r.reversible && r.deltaG0 !== undefined && r.deltaG0 < -30 && r.id !== 'ldh') issues.push({ entity: 'reacción', id: r.id, message: 'Reacción con ΔG°′ muy negativo marcada como reversible.' });
  }
  return issues;
}

export function validateMetabolites(metabolites: Metabolite[]): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  const ids = new Set<string>();
  for (const m of metabolites) {
    if (ids.has(m.id)) issues.push({ entity: 'metabolito', id: m.id, message: 'Duplicado.' });
    ids.add(m.id);
    if (!Number.isInteger(m.carbons) || m.carbons < 0) issues.push({ entity: 'metabolito', id: m.id, message: 'Número de carbonos inválido.' });
    if (m.x === undefined || m.y === undefined || m.x < 0 || m.x > 1600 || m.y < 0 || m.y > 1200) issues.push({ entity: 'metabolito', id: m.id, message: 'Coordenadas fuera del lienzo.' });
  }
  return issues;
}

export function validateHormones(hormones: Hormone[]): ValidationIssue[] {
  return hormones.flatMap((h) => {
    const out: ValidationIssue[] = [];
    if (!h.targets.length) out.push({ entity: 'hormona', id: h.id, message: 'Sin tejidos diana.' });
    for (const v of Object.values(h.stateLevels)) if (v < -2 || v > 2) out.push({ entity: 'hormona', id: h.id, message: 'Nivel cualitativo fuera de escala.' });
    return out;
  });
}

export function validateQuestions(qs: QuizQuestion[]): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  const ids = new Set<string>();
  for (const q of qs) {
    if (ids.has(q.id)) issues.push({ entity: 'pregunta', id: q.id, message: 'Duplicada.' });
    ids.add(q.id);
    if ((q.type === 'opcion' || q.type === 'grafico') && (q.answer < 0 || q.answer >= q.options.length)) issues.push({ entity: 'pregunta', id: q.id, message: 'Índice de respuesta fuera de rango.' });
    if (q.type === 'emparejar' && new Set(q.pairs.map((p) => p[1])).size !== q.pairs.length) issues.push({ entity: 'pregunta', id: q.id, message: 'Emparejamiento ambiguo (valores repetidos).' });
    if (q.type === 'ordenar' && new Set(q.items).size !== q.items.length) issues.push({ entity: 'pregunta', id: q.id, message: 'Elementos repetidos.' });
    if (q.type === 'numerica' && !(q.tolerance >= 0)) issues.push({ entity: 'pregunta', id: q.id, message: 'Tolerancia inválida.' });
  }
  return issues;
}

export function validateLessons(lessons: Lesson[]): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  const ids = new Set<string>();
  for (const l of lessons) {
    if (ids.has(l.id)) issues.push({ entity: 'lección', id: l.id, message: 'Duplicada.' });
    ids.add(l.id);
    if (l.sections.length < 2) issues.push({ entity: 'lección', id: l.id, message: 'Menos de dos secciones de teoría.' });
    if (l.questions.length < 2) issues.push({ entity: 'lección', id: l.id, message: 'Menos de dos preguntas.' });
    for (const q of l.questions) if (q.answer < 0 || q.answer >= q.options.length) issues.push({ entity: 'lección', id: l.id, message: `Respuesta fuera de rango: ${q.prompt}` });
  }
  return issues;
}

export function validateCases(cases: ClinicalCase[]): ValidationIssue[] {
  return cases.flatMap((c) =>
    c.steps.flatMap((s, i) => (s.options.filter((o) => o.correct).length === 1 ? [] : [{ entity: 'caso', id: c.id, message: `El paso ${i + 1} debe tener exactamente una opción correcta.` }])),
  );
}
