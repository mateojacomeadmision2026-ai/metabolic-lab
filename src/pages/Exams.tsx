import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUp, CheckCircle2, XCircle } from 'lucide-react';
import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { PageHeader, Card, CardTitle, Badge, Notice, Segmented, fmt } from '@/components/ui';
import { QUESTIONS, TOPICS } from '@/data/quiz';
import { grade, parseNumber, permute, presentOrder, selectQuestions, type Answer } from '@/engine/quiz';
import { useProgress } from '@/store/progress';
import type { QuizQuestion } from '@/types/domain';

type Mode = 'tema' | 'nivel' | 'acumulativo';
const TYPE_LABEL: Record<QuizQuestion['type'], string> = { opcion: 'Opción múltiple', grafico: 'Interpretación de gráfico', emparejar: 'Emparejar', ordenar: 'Ordenar', numerica: 'Cálculo' };
const LINE_COLORS = ['#3b82f6', '#f97316', '#16a34a', '#8b5cf6'];
const LINE_DASH = [undefined, '6 3', '2 2', '8 3 2 3'];

export default function Exams() {
  const [mode, setMode] = useState<Mode>('acumulativo');
  const [topic, setTopic] = useState(TOPICS[0]);
  const [level, setLevel] = useState(3);
  const [count, setCount] = useState(8);
  const [session, setSession] = useState<{ questions: QuizQuestion[]; seed: string } | null>(null);
  const stats = useProgress((s) => s.questionStats);

  const start = () => {
    const filter = mode === 'tema' ? { topic } : mode === 'nivel' ? { level } : undefined;
    const qs = selectQuestions(QUESTIONS, stats, count, filter);
    setSession({ questions: qs, seed: `${Date.now()}` });
  };

  if (session) return <ExamSession key={session.seed} questions={session.questions} seed={session.seed} mode={mode === 'tema' ? `Tema: ${topic}` : mode === 'nivel' ? `Nivel ${level}` : 'Acumulativo'} onExit={() => setSession(null)} />;

  const available = QUESTIONS.filter((q) => (mode === 'tema' ? q.topic === topic : mode === 'nivel' ? q.level === level : true)).length;
  return (
    <div>
      <PageHeader eyebrow="Evaluación" title="Exámenes" description={`${QUESTIONS.length} preguntas de cinco tipos: opción múltiple, emparejar, ordenar, cálculo de ATP e interpretación de gráficos. Se priorizan las preguntas que no has visto o en las que fallaste.`} />
      <Card className="max-w-2xl">
        <CardTitle>Configura tu examen</CardTitle>
        <Segmented label="Modo" value={mode} onChange={setMode} options={[{ value: 'acumulativo', label: 'Acumulativo' }, { value: 'tema', label: 'Por tema' }, { value: 'nivel', label: 'Por nivel' }]} />
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {mode === 'tema' && (
            <label className="text-sm font-medium">Tema
              <select className="input mt-1" value={topic} onChange={(e) => setTopic(e.target.value)}>{TOPICS.map((t) => <option key={t}>{t}</option>)}</select>
            </label>
          )}
          {mode === 'nivel' && (
            <label className="text-sm font-medium">Nivel
              <select className="input mt-1" value={level} onChange={(e) => setLevel(Number(e.target.value))}>{[1, 2, 3, 4].map((l) => <option key={l} value={l}>Nivel {l}</option>)}</select>
            </label>
          )}
          <label className="text-sm font-medium">Número de preguntas
            <select className="input mt-1" value={count} onChange={(e) => setCount(Number(e.target.value))}>{[5, 8, 12, 20].map((n) => <option key={n} value={n}>{n}</option>)}</select>
          </label>
        </div>
        <p className="mt-3 text-sm muted">Preguntas disponibles con este filtro: {available}.</p>
        <button className="btn-primary mt-4" onClick={start} disabled={available === 0}>Comenzar</button>
      </Card>
      <p className="mt-4 text-sm"><Link to="/perfil" className="font-semibold text-metab-600 dark:text-metab-500">Ver historial y temas dominados</Link></p>
    </div>
  );
}

function ExamSession({ questions, seed, mode, onExit }: { questions: QuizQuestion[]; seed: string; mode: string; onExit: () => void }) {
  const [i, setI] = useState(0);
  const [results, setResults] = useState<number[]>([]);
  const [submitted, setSubmitted] = useState<number | null>(null);
  const recordAnswer = useProgress((s) => s.recordAnswer);
  const addQuiz = useProgress((s) => s.addQuiz);
  const q = questions[i];
  const done = results.length === questions.length && submitted === null;

  const submit = (fraction: number) => {
    setSubmitted(fraction);
    recordAnswer(q.id, fraction);
  };
  const next = () => {
    const r = [...results, submitted ?? 0];
    setResults(r);
    setSubmitted(null);
    if (r.length === questions.length) {
      addQuiz({ date: Date.now(), mode, score: Math.round(r.reduce((a, b) => a + b, 0) * 100) / 100, total: questions.length, questionIds: questions.map((x) => x.id) });
    } else setI(i + 1);
  };

  if (done) {
    const score = results.reduce((a, b) => a + b, 0);
    return (
      <div>
        <PageHeader eyebrow="Resultado" title={`${fmt(score, 1)} / ${questions.length}`} description={`${Math.round((score / questions.length) * 100)} % de aciertos · ${mode}`} />
        <Card>
          <ul className="space-y-2 text-sm">
            {questions.map((qq, k) => (
              <li key={qq.id} className="flex items-start gap-2">
                {results[k] >= 0.999 ? <CheckCircle2 className="size-4 shrink-0 text-ana-600" aria-label="Correcta" /> : <XCircle className="size-4 shrink-0 text-alert-600" aria-label={`${Math.round(results[k] * 100)} %`} />}
                <span className="flex-1">{qq.prompt}</span>
                {qq.lessonId && <Link to={`/academia/${qq.lessonId}`} className="text-xs font-semibold text-metab-600 underline dark:text-metab-500">Repasar</Link>}
              </li>
            ))}
          </ul>
          <div className="mt-4 flex gap-2"><button className="btn-primary" onClick={onExit}>Nuevo examen</button><Link to="/perfil" className="btn-ghost">Ver progreso</Link></div>
        </Card>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-4 flex items-center gap-3">
        <button className="btn-ghost !min-h-9 text-xs" onClick={onExit}>Salir</button>
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10" role="progressbar" aria-valuemin={0} aria-valuemax={questions.length} aria-valuenow={i + 1} aria-label="Progreso del examen">
          <div className="h-full bg-metab-500 transition-all" style={{ width: `${((i + (submitted !== null ? 1 : 0)) / questions.length) * 100}%` }} />
        </div>
        <span className="text-sm tabular-nums">{i + 1}/{questions.length}</span>
      </div>
      <Card>
        <div className="mb-2 flex flex-wrap gap-1"><Badge tone="blue">{TYPE_LABEL[q.type]}</Badge><Badge>{q.topic}</Badge><Badge tone="violet">Nivel {q.level}</Badge></div>
        <h2 className="text-lg font-semibold">{q.prompt}</h2>
        <div className="mt-4">
          <QuestionView key={q.id} q={q} seed={`${seed}:${q.id}`} locked={submitted !== null} onSubmit={submit} />
        </div>
        {submitted !== null && (
          <div className="mt-4 space-y-3" aria-live="polite">
            <Notice title={submitted >= 0.999 ? 'Correcto' : submitted > 0 ? `Parcialmente correcto (${Math.round(submitted * 100)} %)` : 'Incorrecto'}>{q.explanation}</Notice>
            <button className="btn-primary" onClick={next}>{i + 1 === questions.length ? 'Ver resultado' : 'Siguiente'}</button>
          </div>
        )}
      </Card>
    </div>
  );
}

function QuestionView({ q, seed, locked, onSubmit }: { q: QuizQuestion; seed: string; locked: boolean; onSubmit: (fraction: number) => void }) {
  switch (q.type) {
    case 'opcion':
    case 'grafico':
      return <ChoiceView q={q} seed={seed} locked={locked} onSubmit={onSubmit} />;
    case 'numerica':
      return <NumericView q={q} locked={locked} onSubmit={onSubmit} />;
    case 'emparejar':
      return <MatchView q={q} seed={seed} locked={locked} onSubmit={onSubmit} />;
    case 'ordenar':
      return <OrderView q={q} seed={seed} locked={locked} onSubmit={onSubmit} />;
  }
}

function ChoiceView({ q, seed, locked, onSubmit }: { q: Extract<QuizQuestion, { type: 'opcion' | 'grafico' }>; seed: string; locked: boolean; onSubmit: (f: number) => void }) {
  const [choice, setChoice] = useState<number | null>(null);
  const order = useMemo(() => permute(q.options.map((_, k) => k), seed), [q, seed]);
  const data = useMemo(() => {
    if (q.type !== 'grafico') return [];
    const xs = Array.from(new Set(q.chart.series.flatMap((s) => s.points.map((p) => p[0])))).sort((a, b) => a - b);
    return xs.map((x) => Object.fromEntries([['x', x], ...q.chart.series.map((s) => [s.name, s.points.find((p) => p[0] === x)?.[1]])]));
  }, [q]);
  return (
    <div>
      {q.type === 'grafico' && (
        <div className="mb-4 h-56" role="img" aria-label={`Gráfico: ${q.chart.series.map((s) => `${s.name}: ${s.points.map((p) => `(${p[0]}, ${p[1]})`).join(' ')}`).join('; ')}`}>
          <ResponsiveContainer>
            <LineChart data={data} margin={{ left: 0, right: 12, bottom: 16 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="currentColor" strokeOpacity={0.1} />
              <XAxis dataKey="x" type="number" domain={['dataMin', 'dataMax']} tick={{ fontSize: 11 }} label={{ value: q.chart.xLabel, position: 'insideBottom', offset: -8, fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} label={{ value: q.chart.yLabel, angle: -90, position: 'insideLeft', fontSize: 11 }} />
              <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 11 }} verticalAlign="top" />
              {q.chart.series.map((s, k) => <Line key={s.name} dataKey={s.name} stroke={LINE_COLORS[k % 4]} strokeDasharray={LINE_DASH[k % 4]} strokeWidth={2} dot isAnimationActive={false} connectNulls />)}
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
      <div className="space-y-2" role="radiogroup" aria-label="Opciones">
        {order.map((k) => {
          const correct = locked && k === q.answer;
          const wrong = locked && choice === k && k !== q.answer;
          return (
            <button key={k} role="radio" aria-checked={choice === k} disabled={locked} onClick={() => setChoice(k)} className={`flex w-full items-center gap-2 rounded-xl border p-3 text-left text-sm ${correct ? 'border-ana-500 bg-ana-500/10' : wrong ? 'border-alert-500 bg-alert-500/10' : choice === k ? 'border-metab-500 bg-metab-500/10' : 'border-slate-200 dark:border-white/10'}`}>
              {correct && <CheckCircle2 className="size-4 text-ana-600" aria-label="Correcta" />}{wrong && <XCircle className="size-4 text-alert-600" aria-label="Incorrecta" />}{q.options[k]}
            </button>
          );
        })}
      </div>
      {!locked && <button className="btn-primary mt-3" disabled={choice === null} onClick={() => onSubmit(grade(q, { type: q.type, choice } as Answer))}>Comprobar</button>}
    </div>
  );
}

function NumericView({ q, locked, onSubmit }: { q: Extract<QuizQuestion, { type: 'numerica' }>; locked: boolean; onSubmit: (f: number) => void }) {
  const [v, setV] = useState('');
  const parsed = parseNumber(v);
  return (
    <div>
      <label htmlFor={`num-${q.id}`} className="text-sm font-medium">Tu respuesta ({q.unit})</label>
      <div className="mt-1 flex gap-2">
        <input id={`num-${q.id}`} className="input max-w-40" inputMode="decimal" value={v} disabled={locked} onChange={(e) => setV(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && parsed !== null && !locked && onSubmit(grade(q, { type: 'numerica', value: parsed }))} />
        {!locked && <button className="btn-primary" disabled={parsed === null} onClick={() => onSubmit(grade(q, { type: 'numerica', value: parsed }))}>Comprobar</button>}
      </div>
      {v && parsed === null && <p className="mt-1 text-xs text-alert-600">Introduce un número (admite coma decimal).</p>}
      {locked && <p className="mt-2 text-sm">Respuesta esperada: <b>{fmt(q.answer, 2)} {q.unit}</b></p>}
    </div>
  );
}

function MatchView({ q, seed, locked, onSubmit }: { q: Extract<QuizQuestion, { type: 'emparejar' }>; seed: string; locked: boolean; onSubmit: (f: number) => void }) {
  const rights = useMemo(() => permute(q.pairs.map((p) => p[1]), seed), [q, seed]);
  const [mapping, setMapping] = useState<Record<string, string>>({});
  const complete = q.pairs.every(([l]) => mapping[l]);
  return (
    <div>
      <ul className="space-y-2">
        {q.pairs.map(([l, r], k) => (
          <li key={l} className="grid items-center gap-2 sm:grid-cols-[1fr_1fr]">
            <label htmlFor={`m-${q.id}-${k}`} className="text-sm font-medium">{l}</label>
            <div className="flex items-center gap-2">
              <select id={`m-${q.id}-${k}`} className="input" disabled={locked} value={mapping[l] ?? ''} onChange={(e) => setMapping((m) => ({ ...m, [l]: e.target.value }))}>
                <option value="">Elige…</option>
                {rights.map((x) => <option key={x} value={x}>{x}</option>)}
              </select>
              {locked && (mapping[l] === r ? <CheckCircle2 className="size-4 shrink-0 text-ana-600" aria-label="Correcto" /> : <span className="text-xs text-alert-600">→ {r}</span>)}
            </div>
          </li>
        ))}
      </ul>
      {!locked && <button className="btn-primary mt-3" disabled={!complete} onClick={() => onSubmit(grade(q, { type: 'emparejar', mapping }))}>Comprobar</button>}
    </div>
  );
}

function OrderView({ q, seed, locked, onSubmit }: { q: Extract<QuizQuestion, { type: 'ordenar' }>; seed: string; locked: boolean; onSubmit: (f: number) => void }) {
  const [order, setOrder] = useState(() => presentOrder(q, seed));
  const move = (k: number, d: -1 | 1) => setOrder((o) => {
    const n = [...o];
    const j = k + d;
    if (j < 0 || j >= n.length) return o;
    [n[k], n[j]] = [n[j], n[k]];
    return n;
  });
  return (
    <div>
      <p className="mb-2 text-xs muted">Usa las flechas para mover cada elemento a su posición.</p>
      <ol className="space-y-2">
        {order.map((item, k) => (
          <li key={item} className={`flex items-center gap-2 rounded-xl border p-2 text-sm ${locked ? (q.items[k] === item ? 'border-ana-500 bg-ana-500/10' : 'border-alert-500 bg-alert-500/10') : 'border-slate-200 dark:border-white/10'}`}>
            <span className="w-6 text-center font-mono text-xs muted">{k + 1}</span>
            <span className="flex-1">{item}</span>
            {!locked && <>
              <button className="btn-ghost !min-h-8 !px-2" onClick={() => move(k, -1)} disabled={k === 0} aria-label={`Subir ${item}`}><ArrowUp className="size-3" /></button>
              <button className="btn-ghost !min-h-8 !px-2" onClick={() => move(k, 1)} disabled={k === order.length - 1} aria-label={`Bajar ${item}`}><ArrowDown className="size-3" /></button>
            </>}
          </li>
        ))}
      </ol>
      {locked && <p className="mt-2 text-sm">Orden correcto: {q.items.join(' → ')}</p>}
      {!locked && <button className="btn-primary mt-3" onClick={() => onSubmit(grade(q, { type: 'ordenar', order }))}>Comprobar</button>}
    </div>
  );
}
