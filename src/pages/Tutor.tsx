import { useEffect, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { PageHeader, Card, CardTitle, Notice } from '@/components/ui';
import { SUGGESTED_QUESTIONS, askTutor, type TutorAnswer } from '@/engine/tutor';

export default function Tutor() {
  const [params, setParams] = useSearchParams();
  const initial = params.get('q') ?? '';
  const [q, setQ] = useState(initial);
  const [answer, setAnswer] = useState<TutorAnswer | null>(() => (initial ? askTutor(initial) : null));

  useEffect(() => {
    const p = params.get('q') ?? '';
    if (p) {
      setQ(p);
      setAnswer(askTutor(p));
    }
  }, [params]);

  const ask = (text: string) => {
    setParams(text ? { q: text } : {}, { replace: true });
    setAnswer(askTutor(text));
  };
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    ask(q);
  };

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader eyebrow="Tutor local" title="Pregunta al tutor" description="Busca en las lecciones y la biblioteca de METABOLIC LAB y te muestra los fragmentos más relevantes, con enlaces para profundizar." />
      <Notice title="Cómo funciona">
        Este tutor <b>no es una inteligencia artificial generativa</b>: no redacta respuestas nuevas ni consulta servicios externos. Usa un índice de búsqueda local (TF-IDF con normalización del español) sobre el contenido revisado de la aplicación y te devuelve frases literales de ese contenido. Funciona sin conexión.
      </Notice>
      <form onSubmit={onSubmit} className="mt-4 flex gap-2" role="search">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 muted" aria-hidden />
          <label htmlFor="tutor-q" className="sr-only">Tu pregunta</label>
          <input id="tutor-q" className="input !pl-9" placeholder="¿Qué regula la PFK-1?" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <button className="btn-primary" type="submit">Buscar</button>
      </form>
      <div className="mt-3 flex flex-wrap gap-2">
        {SUGGESTED_QUESTIONS.map((s) => <button key={s} className="chip bg-slate-500/10 !py-1.5" onClick={() => { setQ(s); ask(s); }}>{s}</button>)}
      </div>

      <div className="mt-6 space-y-4" aria-live="polite">
        {answer && !answer.found && (
          <Card>
            <p className="text-sm">No encontré contenido relacionado con «{answer.query}». Prueba con otras palabras (por ejemplo, el nombre de una enzima, ruta u hormona).</p>
            {answer.related.length > 0 && <div className="mt-2 flex gap-3">{answer.related.map((r) => <Link key={r.to} to={r.to} className="text-sm font-semibold text-metab-600 underline dark:text-metab-500">{r.label}</Link>)}</div>}
          </Card>
        )}
        {answer?.found && (
          <>
            {answer.passages.map((p) => (
              <Card key={p.title} as="article">
                <p className="text-xs muted">{p.source}</p>
                <h2 className="font-semibold">{p.title}</h2>
                <blockquote className="mt-2 border-l-4 border-metab-500/50 pl-3 text-sm leading-relaxed">{p.text}</blockquote>
                {p.to && <Link to={p.to} className="mt-2 inline-block text-sm font-semibold text-metab-600 underline dark:text-metab-500">Abrir fuente</Link>}
              </Card>
            ))}
            {answer.steps && (
              <Card>
                <CardTitle>Ejemplo resuelto paso a paso</CardTitle>
                <ol className="list-decimal space-y-1 pl-5 text-sm">{answer.steps.map((s) => <li key={s}>{s}</li>)}</ol>
              </Card>
            )}
            {answer.related.length > 0 && (
              <Card>
                <CardTitle>Para seguir aprendiendo</CardTitle>
                <ul className="flex flex-wrap gap-2">{answer.related.map((r) => <li key={r.to}><Link to={r.to} className="chip bg-metab-500/10 text-metab-700 dark:text-metab-500 !py-1.5">{r.label}</Link></li>)}</ul>
              </Card>
            )}
          </>
        )}
      </div>
    </div>
  );
}
