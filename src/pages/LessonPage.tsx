import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Lightbulb, XCircle } from 'lucide-react';
import { LESSONS, LESSON_BY_ID } from '@/data/lessons';
import { Badge, Card, CardTitle, PageHeader } from '@/components/ui';
import { LessonVisual } from '@/components/lesson/Visuals';
import { useProgress } from '@/store/progress';
import NotFound from './NotFound';

export default function LessonPageRoute() {
  const { id = '' } = useParams();
  return <LessonPage key={id} id={id} />;
}

function LessonPage({ id }: { id: string }) {
  const lesson = LESSON_BY_ID[id];
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [showSteps, setShowSteps] = useState(false);
  const { lessons, completeLesson } = useProgress();
  if (!lesson) return <NotFound />;

  const idx = LESSONS.indexOf(lesson);
  const prev = LESSONS[idx - 1];
  const next = LESSONS[idx + 1];
  const answered = Object.keys(answers).length;
  const correct = lesson.questions.filter((q, i) => answers[i] === q.answer).length;
  const allAnswered = answered === lesson.questions.length;
  const completed = !!lessons[lesson.id];

  return (
    <article key={lesson.id}>
      <Link to="/academia" className="mb-3 inline-flex items-center gap-1 text-sm font-medium text-metab-600 dark:text-metab-500"><ArrowLeft className="size-4" aria-hidden />Academia</Link>
      <PageHeader eyebrow={`Nivel ${lesson.level}`} title={lesson.title} description={lesson.summary} actions={completed ? <Badge tone="green"><CheckCircle2 className="size-3" aria-hidden />Completada</Badge> : undefined} />
      <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
        <div className="space-y-4">
          {lesson.sections.map((s) => (
            <Card key={s.heading} as="section">
              <h2 className="text-lg font-semibold">{s.heading}</h2>
              <div className="prose-lab mt-2"><p>{s.body}</p></div>
            </Card>
          ))}
          {lesson.visual && (
            <Card aria-label="Visualización interactiva">
              <CardTitle icon={<span className="size-2 rounded-full bg-metab-500" aria-hidden />}>Experimenta</CardTitle>
              <LessonVisual lesson={lesson} />
            </Card>
          )}
          {lesson.example && (
            <Card>
              <CardTitle icon={<Lightbulb className="size-5 text-atp-500" aria-hidden />}>Ejemplo resuelto</CardTitle>
              <p className="text-sm">{lesson.example.problem}</p>
              {showSteps ? (
                <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm">
                  {lesson.example.steps.map((s) => <li key={s}>{s}</li>)}
                  <li className="list-none font-semibold text-ana-600 dark:text-ana-500">Resultado: {lesson.example.answer}</li>
                </ol>
              ) : (
                <button className="btn-ghost mt-3" onClick={() => setShowSteps(true)}>Mostrar resolución paso a paso</button>
              )}
            </Card>
          )}
          <Card aria-label="Comprueba lo aprendido">
            <CardTitle>Comprueba lo aprendido</CardTitle>
            <div className="space-y-5">
              {lesson.questions.map((q, i) => {
                const chosen = answers[i];
                return (
                  <fieldset key={q.prompt}>
                    <legend className="text-sm font-medium">{i + 1}. {q.prompt}</legend>
                    <div className="mt-2 grid gap-2">
                      {q.options.map((o, j) => {
                        const isChosen = chosen === j;
                        const show = chosen !== undefined;
                        const right = j === q.answer;
                        return (
                          <button key={o} type="button" disabled={show} onClick={() => setAnswers((a) => ({ ...a, [i]: j }))} aria-pressed={isChosen}
                            className={`flex min-h-11 items-center gap-2 rounded-xl border px-3 text-left text-sm transition ${show && right ? 'border-ana-500 bg-ana-500/10' : show && isChosen ? 'border-alert-500 bg-alert-500/10' : 'border-slate-200 hover:bg-slate-50 dark:border-white/10 dark:hover:bg-white/5'}`}>
                            {show && right && <CheckCircle2 className="size-4 shrink-0 text-ana-500" aria-label="Correcta" />}
                            {show && isChosen && !right && <XCircle className="size-4 shrink-0 text-alert-500" aria-label="Incorrecta" />}
                            {o}
                          </button>
                        );
                      })}
                    </div>
                    {chosen !== undefined && <p className="mt-2 text-sm muted" role="status">{chosen === q.answer ? '¡Correcto! ' : 'No es correcto. '}{q.explanation}</p>}
                  </fieldset>
                );
              })}
            </div>
            {allAnswered && (
              <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl bg-slate-900/[0.03] p-3 dark:bg-white/[0.04]">
                <p className="text-sm">Resultado: <strong>{correct}/{lesson.questions.length}</strong></p>
                <button className="btn-primary" onClick={() => completeLesson(lesson.id, correct / lesson.questions.length)}>{completed ? 'Actualizar progreso' : 'Marcar lección como completada'}</button>
                <button className="btn-ghost" onClick={() => setAnswers({})}>Reintentar</button>
              </div>
            )}
          </Card>
        </div>
        <aside className="space-y-4">
          <Card>
            <CardTitle>Ideas clave</CardTitle>
            <ul className="space-y-2 text-sm">
              {lesson.keyPoints.map((k) => <li key={k} className="flex gap-2"><span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-metab-500" aria-hidden />{k}</li>)}
            </ul>
          </Card>
          <Card>
            <CardTitle>Relacionado</CardTitle>
            <ul className="space-y-1">
              {lesson.related.map((r) => <li key={r.to}><Link to={r.to} className="text-sm font-medium text-metab-600 hover:underline dark:text-metab-500">{r.label}</Link></li>)}
              <li><Link to={`/tutor?q=${encodeURIComponent(lesson.title)}`} className="text-sm font-medium text-horm-600 hover:underline dark:text-horm-500">Preguntar al tutor sobre «{lesson.title}»</Link></li>
            </ul>
          </Card>
          <nav className="flex gap-2" aria-label="Lecciones adyacentes">
            {prev && <Link to={`/academia/${prev.id}`} className="btn-ghost flex-1"><ArrowLeft className="size-4" aria-hidden /><span className="truncate">{prev.title}</span></Link>}
            {next && <Link to={`/academia/${next.id}`} className="btn-ghost flex-1"><span className="truncate">{next.title}</span><ArrowRight className="size-4" aria-hidden /></Link>}
          </nav>
        </aside>
      </div>
    </article>
  );
}
