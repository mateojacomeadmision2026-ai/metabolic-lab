import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, XCircle } from 'lucide-react';
import { PageHeader, Card, CardTitle, Badge, Notice, EducationalDisclaimer } from '@/components/ui';
import { CASES } from '@/data/cases';
import { PATHWAY_BY_ID } from '@/data/pathways';
import { useProgress } from '@/store/progress';
import { permute } from '@/engine/quiz';
import NotFound from './NotFound';

export default function CaseDetailRoute() {
  const { id = '' } = useParams();
  return <CaseDetail key={id} id={id} />;
}

function CaseDetail({ id }: { id: string }) {
  const c = CASES.find((x) => x.id === id);
  const [answers, setAnswers] = useState<(number | null)[]>(() => (c ? c.steps.map(() => null) : []));
  const completeCase = useProgress((s) => s.completeCase);
  if (!c) return <NotFound />;

  // El orden de opciones se baraja de forma determinista (semilla = id del caso + paso).
  const orders = c.steps.map((s, i) => permute(s.options.map((_, k) => k), `${c.id}:${i}`));
  const current = answers.findIndex((a) => a === null);
  const finished = current === -1;
  const score = answers.filter((a, i) => a !== null && c.steps[i].options[a].correct).length;

  const answer = (step: number, option: number) => {
    const next = answers.map((a, i) => (i === step ? option : a));
    setAnswers(next);
    if (next.every((a) => a !== null)) {
      completeCase(c.id, next.filter((a, i) => c.steps[i].options[a!].correct).length, c.steps.length);
    }
  };

  return (
    <div>
      <Link to="/casos" className="mb-3 inline-flex items-center gap-1 text-sm muted"><ArrowLeft className="size-4" aria-hidden />Casos clínicos</Link>
      <PageHeader eyebrow={`Caso ${c.level}`} title={c.title} description={c.topic} />
      <div className="grid gap-4 lg:grid-cols-[1fr_340px]">
        <div className="space-y-4">
          <Card>
            <CardTitle>Historia</CardTitle>
            <p className="text-sm font-medium">{c.patient}</p>
            <p className="mt-2 text-sm leading-relaxed">{c.history}</p>
            <h3 className="mt-3 text-sm font-semibold">Manifestaciones</h3>
            <ul className="mt-1 list-disc pl-5 text-sm">{c.manifestations.map((m) => <li key={m}>{m}</li>)}</ul>
          </Card>
          {c.steps.map((s, i) => {
            if (i > (finished ? c.steps.length : current)) return null;
            const chosen = answers[i];
            return (
              <Card key={i}>
                <CardTitle>Pregunta {i + 1} de {c.steps.length}</CardTitle>
                <p className="text-sm font-medium">{s.question}</p>
                <div className="mt-3 space-y-2" role="group" aria-label={`Opciones de la pregunta ${i + 1}`}>
                  {orders[i].map((k) => {
                    const o = s.options[k];
                    const isChosen = chosen === k;
                    const reveal = chosen !== null;
                    return (
                      <button key={k} disabled={reveal} onClick={() => answer(i, k)} className={`flex w-full items-start gap-2 rounded-xl border p-3 text-left text-sm transition ${reveal && o.correct ? 'border-ana-500 bg-ana-500/10' : isChosen ? 'border-alert-500 bg-alert-500/10' : 'border-slate-200 hover:bg-slate-500/5 dark:border-white/10'}`}>
                        {reveal && o.correct && <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-ana-600" aria-label="Correcta" />}
                        {isChosen && !o.correct && <XCircle className="mt-0.5 size-4 shrink-0 text-alert-600" aria-label="Incorrecta" />}
                        <span>{o.text}</span>
                      </button>
                    );
                  })}
                </div>
                {chosen !== null && <div className="mt-3" aria-live="polite"><Notice title={s.options[chosen].correct ? 'Correcto' : 'No es la mejor opción'}>{s.options[chosen].feedback}{!s.options[chosen].correct && <> <b>Respuesta correcta:</b> {s.options.find((o) => o.correct)?.feedback}</>}</Notice></div>}
              </Card>
            );
          })}
          {finished && (
            <Card>
              <CardTitle>Discusión · {score}/{c.steps.length} correctas</CardTitle>
              <p className="text-sm leading-relaxed">{c.discussion}</p>
              <button className="btn-ghost mt-3" onClick={() => setAnswers(c.steps.map(() => null))}>Repetir el caso</button>
            </Card>
          )}
        </div>
        <div className="space-y-4">
          <Card>
            <CardTitle>Constantes</CardTitle>
            <dl className="grid grid-cols-2 gap-2 text-sm">{c.vitals.map((v) => <div key={v.label}><dt className="text-xs muted">{v.label}</dt><dd className="font-semibold">{v.value}</dd></div>)}</dl>
          </Card>
          <Card>
            <CardTitle>Laboratorio</CardTitle>
            <table className="w-full text-sm">
              <thead><tr className="text-left text-xs muted"><th>Prueba</th><th>Valor</th><th>Referencia</th></tr></thead>
              <tbody>
                {c.labs.map((l) => (
                  <tr key={l.test} className="border-t border-slate-200/60 align-top dark:border-white/5">
                    <td className="py-1.5 pr-2">{l.test}</td>
                    <td className="py-1.5 pr-2 font-semibold">{l.value}{l.flag && l.flag !== 'normal' && <Badge tone="red" className="ml-1">{l.flag === 'alto' ? '↑ alto' : '↓ bajo'}</Badge>}</td>
                    <td className="py-1.5 text-xs muted">{l.reference}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-2 text-[11px] muted">Valores de referencia orientativos; varían entre laboratorios.</p>
          </Card>
          <Card>
            <CardTitle>Rutas relacionadas</CardTitle>
            <div className="flex flex-wrap gap-1">{c.pathwayLinks.map((p) => <Link key={p} to={`/atlas?p=${p}`} className="chip text-white" style={{ background: PATHWAY_BY_ID[p].color }}>{PATHWAY_BY_ID[p].shortName}</Link>)}</div>
          </Card>
          <EducationalDisclaimer />
        </div>
      </div>
    </div>
  );
}
