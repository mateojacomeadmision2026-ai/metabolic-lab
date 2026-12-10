import { Link } from 'react-router-dom';
import { CheckCircle2, Circle, FlaskConical } from 'lucide-react';
import { PageHeader, Badge } from '@/components/ui';
import { LESSONS, LEVELS } from '@/data/lessons';
import { useProgress } from '@/store/progress';

const LEVEL_TONE = ['blue', 'yellow', 'orange', 'violet'] as const;

export default function Academy() {
  const lessons = useProgress((s) => s.lessons);
  return (
    <div>
      <PageHeader eyebrow="Academia de bioquímica" title="Ruta progresiva de aprendizaje" description={`${LESSONS.length} lecciones en cuatro niveles. Cada una incluye teoría, visualizaciones o ejemplos resueltos, preguntas con explicación y conexiones con los laboratorios.`} />
      <div className="space-y-8">
        {LEVELS.map((lv, i) => {
          const items = LESSONS.filter((l) => l.level === lv.level);
          const done = items.filter((l) => lessons[l.id]).length;
          return (
            <section key={lv.level} id={`nivel-${lv.level}`} aria-labelledby={`h-nivel-${lv.level}`} className="scroll-mt-20">
              <div className="mb-3 flex flex-wrap items-baseline gap-2">
                <Badge tone={LEVEL_TONE[i]}>Nivel {lv.level}</Badge>
                <h2 id={`h-nivel-${lv.level}`} className="text-lg font-semibold">{lv.title}</h2>
                <span className="text-sm muted">— {lv.description}</span>
                <span className="ml-auto text-sm tabular-nums muted">{done}/{items.length} completadas</span>
              </div>
              <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((l, j) => {
                  const ok = !!lessons[l.id];
                  return (
                    <li key={l.id}>
                      <Link to={`/academia/${l.id}`} className="card flex h-full gap-3 !p-4 transition hover:-translate-y-0.5">
                        {ok ? <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-ana-500" aria-label="Completada" /> : <Circle className="mt-0.5 size-5 shrink-0 text-slate-300 dark:text-slate-600" aria-label="Pendiente" />}
                        <div>
                          <p className="text-xs muted">{lv.level}.{j + 1}</p>
                          <p className="font-semibold">{l.title}</p>
                          <p className="mt-1 line-clamp-2 text-sm muted">{l.summary}</p>
                          <div className="mt-2 flex flex-wrap gap-1">
                            {l.visual && <Badge tone="blue"><FlaskConical className="size-3" aria-hidden />Interactiva</Badge>}
                            {l.example && <Badge tone="green">Ejemplo resuelto</Badge>}
                          </div>
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </section>
          );
        })}
      </div>
    </div>
  );
}
