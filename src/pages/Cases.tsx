import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { PageHeader, Card, Badge, Segmented, EducationalDisclaimer } from '@/components/ui';
import { CASES } from '@/data/cases';
import { useProgress } from '@/store/progress';
import type { ClinicalCase } from '@/types/domain';

const LEVEL_TONE = { básico: 'green', intermedio: 'blue', avanzado: 'violet' } as const;

export default function Cases() {
  const [level, setLevel] = useState<'todos' | ClinicalCase['level']>('todos');
  const done = useProgress((s) => s.cases);
  const list = CASES.filter((c) => level === 'todos' || c.level === level);
  return (
    <div>
      <PageHeader eyebrow="Casos clínicos" title="Casos clínicos educativos" description={`${CASES.length} casos ficticios que integran bioquímica y fisiología. Lee la historia, interpreta los datos y razona paso a paso.`} />
      <div className="mb-4"><Segmented label="Nivel" value={level} onChange={setLevel} options={[{ value: 'todos', label: 'Todos' }, { value: 'básico', label: 'Básico' }, { value: 'intermedio', label: 'Intermedio' }, { value: 'avanzado', label: 'Avanzado' }]} /></div>
      <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {list.map((c) => (
          <li key={c.id}>
            <Link to={`/casos/${c.id}`} className="block h-full">
              <Card className="h-full transition hover:-translate-y-0.5 hover:shadow-lg">
                <div className="flex items-center justify-between gap-2">
                  <Badge tone={LEVEL_TONE[c.level]}>{c.level}</Badge>
                  {done[c.id] && <span className="flex items-center gap-1 text-xs text-ana-600 dark:text-ana-500"><CheckCircle2 className="size-4" aria-hidden />{done[c.id].score}/{done[c.id].total}</span>}
                </div>
                <h2 className="mt-2 font-semibold">{c.title}</h2>
                <p className="text-xs muted">{c.topic}</p>
                <p className="mt-2 line-clamp-3 text-sm">{c.history}</p>
              </Card>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-4"><EducationalDisclaimer /></div>
    </div>
  );
}
