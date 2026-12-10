/**
 * Motor de búsqueda local (tutor). NO es inteligencia artificial generativa: es un índice
 * TF-IDF con normalización del español (minúsculas, sin tildes, palabras vacías, raíces simples)
 * y un diccionario de sinónimos. Las respuestas son fragmentos recuperados de la biblioteca local.
 */

const STOPWORDS = new Set(
  'a al algo como con cual cuales de del donde el en entre es esta este esto la las lo los mas me mi muy no o para pero por porque que se si sin sobre su sus tambien te un una uno unos y ya yo hay son ser sea fue han ha cuando cuanto cuantos cuantas qué cómo explica explicame dime dame quiero saber pasa sucede ocurre'.split(' ').map((w) => normalize(w)),
);

/** Sinónimos y abreviaturas frecuentes → término canónico. */
const SYNONYMS: Record<string, string> = {
  azucar: 'glucosa',
  glicemia: 'glucemia',
  grasa: 'lipido',
  grasas: 'lipido',
  lipidos: 'lipido',
  krebs: 'krebs',
  tca: 'krebs',
  'acido citrico': 'krebs',
  mitocondrias: 'mitocondria',
  oxphos: 'fosforilacion',
  respiracion: 'respiratoria',
  energia: 'atp',
  diabetes: 'diabetes',
  cetonas: 'cetonico',
  cetonicos: 'cetonico',
  cetosis: 'cetonico',
  lactico: 'lactato',
  deporte: 'ejercicio',
  entrenamiento: 'ejercicio',
  hambre: 'grelina',
  saciedad: 'leptina',
};

export function normalize(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9ñ\s-]/g, ' ');
}

/** Raíz muy simple para el español (elimina plurales y algunos sufijos frecuentes). */
export function stem(w: string): string {
  if (w.length <= 4) return w;
  return w
    .replace(/(aciones|acion|amientos|amiento|mente)$/, '')
    .replace(/(es|s)$/, '')
    .replace(/(ico|ica|icos|icas)$/, 'ic');
}

export function tokenize(text: string): string[] {
  const norm = normalize(text);
  const out: string[] = [];
  for (const raw of norm.split(/[\s-]+/)) {
    if (!raw || STOPWORDS.has(raw) || raw.length < 2) continue;
    const syn = SYNONYMS[raw] ?? raw;
    out.push(stem(syn));
  }
  return out;
}

export interface Doc {
  id: string;
  title: string;
  text: string;
  meta?: Record<string, string>;
}

export interface SearchIndex {
  docs: Doc[];
  vectors: Map<string, number>[];
  idf: Map<string, number>;
  norms: number[];
}

export function buildIndex(docs: Doc[]): SearchIndex {
  const df = new Map<string, number>();
  const tfs = docs.map((d) => {
    // El título pesa el triple que el cuerpo.
    const tokens = [...tokenize(d.title), ...tokenize(d.title), ...tokenize(d.title), ...tokenize(d.text)];
    const tf = new Map<string, number>();
    for (const t of tokens) tf.set(t, (tf.get(t) ?? 0) + 1);
    for (const t of tf.keys()) df.set(t, (df.get(t) ?? 0) + 1);
    return tf;
  });
  const N = docs.length;
  const idf = new Map<string, number>();
  for (const [t, n] of df) idf.set(t, Math.log(1 + N / n));
  const vectors = tfs.map((tf) => {
    const v = new Map<string, number>();
    for (const [t, c] of tf) v.set(t, (1 + Math.log(c)) * (idf.get(t) ?? 0));
    return v;
  });
  const norms = vectors.map((v) => Math.sqrt([...v.values()].reduce((a, x) => a + x * x, 0)) || 1);
  return { docs, vectors, idf, norms };
}

export interface SearchHit {
  doc: Doc;
  score: number;
  matched: string[];
}

export function search(index: SearchIndex, query: string, limit = 5): SearchHit[] {
  const qTokens = tokenize(query);
  if (!qTokens.length) return [];
  const q = new Map<string, number>();
  for (const t of qTokens) q.set(t, (q.get(t) ?? 0) + 1);
  const qv = new Map<string, number>();
  for (const [t, c] of q) qv.set(t, (1 + Math.log(c)) * (index.idf.get(t) ?? 0));
  const qNorm = Math.sqrt([...qv.values()].reduce((a, x) => a + x * x, 0)) || 1;

  const hits: SearchHit[] = [];
  index.vectors.forEach((v, i) => {
    let dot = 0;
    const matched: string[] = [];
    for (const [t, w] of qv) {
      const dw = v.get(t);
      if (dw) {
        dot += w * dw;
        matched.push(t);
      }
    }
    if (dot > 0) hits.push({ doc: index.docs[i], score: dot / (qNorm * index.norms[i]), matched });
  });
  // Orden determinista: puntuación y, en empate, identificador.
  hits.sort((a, b) => b.score - a.score || a.doc.id.localeCompare(b.doc.id));
  return hits.slice(0, limit);
}

/** Divide un texto en frases y devuelve las que contienen más términos de la consulta. */
export function bestSentences(text: string, query: string, max = 2): string[] {
  const q = new Set(tokenize(query));
  const sentences = text.split(/(?<=[.!?])\s+/).filter((s) => s.length > 20);
  const scored = sentences.map((s, i) => ({ s, i, score: tokenize(s).filter((t) => q.has(t)).length }));
  scored.sort((a, b) => b.score - a.score || a.i - b.i);
  return scored.filter((x) => x.score > 0).slice(0, max).sort((a, b) => a.i - b.i).map((x) => x.s);
}
