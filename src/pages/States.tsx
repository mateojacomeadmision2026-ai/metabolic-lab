import { useState } from 'react';
import { Link } from 'react-router-dom';
import { LineChart } from 'lucide-react';
import { PageHeader, Card, CardTitle, LevelBar, Notice } from '@/components/ui';
import { SCENARIOS } from '@/data/states';
import { PATHWAY_BY_ID } from '@/data/pathways';

const TREND_TEXT: Record<string, string> = { '↑↑': 'muy aumentada', '↑': 'aumentada', '=': 'sin cambio', '↓': 'disminuida', '↓↓': 'muy disminuida' };

export default function States() {
  const [idx, setIdx] = useState(0);
  const s = SCENARIOS[idx];
  return (
    <div>
      <PageHeader eyebrow="Estados fisiológicos" color="text-horm-600 dark:text-horm-500" title="Línea temporal de estados metabólicos" description="Recorre los estados por los que pasa el organismo y observa qué hormonas, rutas y tejidos dominan en cada uno." />
      <nav aria-label="Estados" className="mb-4 overflow-x-auto pb-2">
        <ol className="flex min-w-max items-center">
          {SCENARIOS.map((sc, i) => (
            <li key={sc.id} className="flex items-center">
              <button onClick={() => setIdx(i)} aria-current={i === idx ? 'step' : undefined} className={`flex flex-col items-center rounded-2xl px-3 py-2 text-xs transition ${i === idx ? 'bg-horm-500 text-white' : 'hover:bg-slate-500/10'}`}>
                <span className="font-semibold">{sc.name}</span>
                <span className={i === idx ? 'text-white/80' : 'muted'}>{sc.timeLabel}</span>
              </button>
              {i < SCENARIOS.length - 1 && <span className="mx-1 h-0.5 w-6 bg-slate-300 dark:bg-white/20" aria-hidden />}
            </li>
          ))}
        </ol>
      </nav>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardTitle right={s.simulatorPreset && <Link to={`/simulador?preset=${s.simulatorPreset}`} className="btn-ghost !min-h-8 text-xs"><LineChart className="size-3" aria-hidden />Simular</Link>}>{s.name} <span className="text-sm font-normal muted">({s.timeLabel})</span></CardTitle>
          <p className="text-sm leading-relaxed">{s.description}</p>
          <h3 className="mt-4 text-sm font-semibold">Hormonas</h3>
          <ul className="mt-1 grid grid-cols-2 gap-2 text-sm">
            {s.hormones.map((h) => <li key={h.name} className="rounded-xl bg-horm-500/10 px-3 py-2"><span className="font-semibold">{h.trend}</span> {h.name}<span className="sr-only">: {TREND_TEXT[h.trend]}</span></li>)}
          </ul>
        </Card>
        <Card>
          <CardTitle>Rutas predominantes</CardTitle>
          <ul className="space-y-2">
            {s.pathways.map((p) => (
              <li key={p.id} className="flex items-center justify-between gap-2">
                <Link to={`/atlas?p=${p.id}`} className="flex items-center gap-2 text-sm font-medium"><span className="size-3 rounded-full" style={{ background: PATHWAY_BY_ID[p.id].color }} aria-hidden />{PATHWAY_BY_ID[p.id].name}</Link>
                <LevelBar level={p.level} tone="violet" label={PATHWAY_BY_ID[p.id].name} />
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <CardTitle>Tejidos</CardTitle>
          <ul className="space-y-2 text-sm">{s.tissues.map((t) => <li key={t.organ}><b>{t.organ}:</b> {t.role}</li>)}</ul>
        </Card>
        <Card>
          <CardTitle>Típico frente a individual</CardTitle>
          <p className="text-sm"><b>Comportamiento típico:</b> {s.typical}</p>
          <p className="mt-2 text-sm"><b>Variabilidad individual:</b> {s.variability}</p>
        </Card>
      </div>
      <div className="mt-4"><Notice>Las tendencias son cualitativas y describen a una persona adulta sana «promedio». La respuesta real varía entre personas y a lo largo del día.</Notice></div>
    </div>
  );
}
