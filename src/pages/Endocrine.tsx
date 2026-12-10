import { useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHeader, Card, CardTitle, Badge, Segmented } from '@/components/ui';
import { HORMONES, HORMONE_BY_ID, PHYSIO_STATES } from '@/data/hormones';
import type { Hormone, PhysioStateId } from '@/types/domain';

const LEVEL_TEXT: Record<number, string> = { [-2]: 'muy bajo', [-1]: 'bajo', 0: 'basal', 1: 'alto', 2: 'muy alto' };
const LEVEL_ARROW: Record<number, string> = { [-2]: '↓↓', [-1]: '↓', 0: '=', 1: '↑', 2: '↑↑' };

export default function Endocrine() {
  const [params, setParams] = useSearchParams();
  const selectedId = params.get('h') ?? 'insulina';
  const hormone = HORMONE_BY_ID[selectedId] ?? HORMONES[0];
  const [tab, setTab] = useState<'ficha' | 'red' | 'estados'>('ficha');
  const select = (id: string) => setParams({ h: id }, { replace: true });

  return (
    <div>
      <PageHeader eyebrow="Regulación hormonal" color="text-horm-600 dark:text-horm-500" title="Sistema endocrino del metabolismo" description="Cómo las hormonas coordinan el uso, el almacenamiento y la movilización de combustibles: quién las produce, qué las estimula, qué receptor usan y qué respuesta provocan." />
      <div className="mb-4 flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Hormonas">
        {HORMONES.map((h) => (
          <button key={h.id} role="tab" aria-selected={h.id === hormone.id} onClick={() => select(h.id)} className={`chip shrink-0 !py-2 ${h.id === hormone.id ? 'bg-horm-500 text-white' : 'bg-slate-500/10'}`}>{h.name}</button>
        ))}
      </div>
      <Segmented label="Vista" value={tab} onChange={setTab} options={[{ value: 'ficha', label: 'Ficha' }, { value: 'red', label: 'Red hormona → respuesta' }, { value: 'estados', label: 'Comparar estados' }]} />
      <div className="mt-4">
        {tab === 'ficha' && <HormoneSheet h={hormone} />}
        {tab === 'red' && <Network h={hormone} onSelect={select} />}
        {tab === 'estados' && <StateComparison selected={hormone.id} onSelect={select} />}
      </div>
    </div>
  );
}

function HormoneSheet({ h }: { h: Hormone }) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card>
        <CardTitle>{h.name}</CardTitle>
        <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-2 text-sm">
          <dt className="muted">Naturaleza</dt><dd>{h.chemicalClass}</dd>
          <dt className="muted">Producción</dt><dd>{h.producer}</dd>
          <dt className="muted">Receptor</dt><dd>{h.receptor} <Badge tone="violet">{h.receptorType}</Badge></dd>
        </dl>
        <h3 className="mt-4 text-sm font-semibold">Estímulos de secreción</h3>
        <ul className="mt-1 list-disc pl-5 text-sm">{h.stimuli.map((s) => <li key={s}>{s}</li>)}</ul>
        <h3 className="mt-3 text-sm font-semibold">Inhibidores</h3>
        <ul className="mt-1 list-disc pl-5 text-sm">{h.inhibitors.map((s) => <li key={s}>{s}</li>)}</ul>
      </Card>
      <Card>
        <CardTitle>Señalización y efectos</CardTitle>
        <p className="text-sm leading-relaxed">{h.signaling}</p>
        <h3 className="mt-3 text-sm font-semibold">Tejidos diana</h3>
        <ul className="mt-1 space-y-2 text-sm">{h.targets.map((t) => <li key={t.tissue}><b>{t.tissue}:</b> {t.effect}</li>)}</ul>
        <h3 className="mt-3 text-sm font-semibold">Efectos metabólicos</h3>
        <div className="mt-1 flex flex-wrap gap-1">{h.metabolicEffects.map((e) => <Badge key={e} tone="violet">{e}</Badge>)}</div>
        <h3 className="mt-3 text-sm font-semibold">Retroalimentación</h3>
        <p className="text-sm leading-relaxed">{h.feedback}</p>
      </Card>
    </div>
  );
}

/** Red hormona → receptor → tejido → respuesta, en SVG con navegación por teclado. */
function Network({ h, onSelect }: { h: Hormone; onSelect: (id: string) => void }) {
  const [focus, setFocus] = useState<number | null>(null);
  const n = h.targets.length;
  const H = Math.max(260, n * 90 + 40);
  const ty = (i: number) => 40 + (i + 0.5) * ((H - 80) / n);
  const antagonists = useMemo(() => {
    if (h.id === 'insulina') return ['glucagon', 'adrenalina', 'cortisol', 'gh'];
    if (['glucagon', 'adrenalina', 'noradrenalina', 'cortisol', 'gh'].includes(h.id)) return ['insulina'];
    if (h.id === 'leptina') return ['grelina'];
    if (h.id === 'grelina') return ['leptina'];
    return [];
  }, [h.id]);
  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_300px]">
      <Card className="overflow-x-auto">
        <svg viewBox={`0 0 760 ${H}`} className="min-w-[620px]" role="group" aria-label={`Red de acción de ${h.name}`}>
          <defs><marker id="arrH" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#8b5cf6" /></marker></defs>
          <g>
            <rect x={10} y={H / 2 - 32} width={140} height={64} rx={16} fill="#8b5cf6" />
            <text x={80} y={H / 2 - 4} textAnchor="middle" fill="white" fontWeight={700} fontSize={14}>{h.name.split(' (')[0]}</text>
            <text x={80} y={H / 2 + 16} textAnchor="middle" fill="white" fontSize={10}>{h.chemicalClass}</text>
          </g>
          <line x1={150} y1={H / 2} x2={205} y2={H / 2} stroke="#8b5cf6" strokeWidth={2} markerEnd="url(#arrH)" />
          <g>
            <rect x={210} y={H / 2 - 32} width={150} height={64} rx={16} fill="none" stroke="#8b5cf6" strokeWidth={2} />
            <text x={285} y={H / 2 - 4} textAnchor="middle" fontSize={11} fontWeight={600} fill="currentColor">Receptor</text>
            <text x={285} y={H / 2 + 14} textAnchor="middle" fontSize={10} fill="currentColor">{h.receptorType}</text>
          </g>
          {h.targets.map((t, i) => (
            <g key={t.tissue} role="button" tabIndex={0} aria-label={`${t.tissue}: ${t.effect}`} onClick={() => setFocus(i)} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setFocus(i)} className="cursor-pointer">
              <path d={`M360 ${H / 2} C 400 ${H / 2}, 400 ${ty(i)}, 440 ${ty(i)}`} fill="none" stroke="#8b5cf6" strokeWidth={focus === i ? 3 : 1.5} markerEnd="url(#arrH)" />
              <rect x={445} y={ty(i) - 24} width={120} height={48} rx={12} fill={focus === i ? '#8b5cf6' : 'transparent'} fillOpacity={focus === i ? 0.15 : 0} stroke="#64748b" />
              <text x={505} y={ty(i) + 4} textAnchor="middle" fontSize={12} fontWeight={600} fill="currentColor">{t.tissue}</text>
              <line x1={565} y1={ty(i)} x2={590} y2={ty(i)} stroke="#64748b" markerEnd="url(#arrH)" />
              <foreignObject x={595} y={ty(i) - 36} width={160} height={72}>
                <p className="text-[10px] leading-tight">{t.effect}</p>
              </foreignObject>
            </g>
          ))}
        </svg>
      </Card>
      <div className="space-y-4">
        <Card>
          <CardTitle>Detalle</CardTitle>
          {focus !== null && h.targets[focus] ? <p className="text-sm"><b>{h.targets[focus].tissue}:</b> {h.targets[focus].effect}</p> : <p className="text-sm muted">Selecciona un tejido diana en la red.</p>}
          <p className="mt-3 text-xs muted">{h.signaling}</p>
        </Card>
        {antagonists.length > 0 && (
          <Card>
            <CardTitle>Acciones opuestas</CardTitle>
            <ul className="space-y-1 text-sm">
              {antagonists.map((a) => <li key={a}><button className="flex items-center gap-1 font-semibold text-horm-600 dark:text-horm-500" onClick={() => onSelect(a)}>{HORMONE_BY_ID[a].name}<ArrowRight className="size-3" aria-hidden /></button></li>)}
            </ul>
            <p className="mt-2 text-xs muted">La respuesta metabólica depende del <b>cociente</b> entre hormonas anabólicas y contrarreguladoras, no de una sola hormona.</p>
          </Card>
        )}
      </div>
    </div>
  );
}

function StateComparison({ selected, onSelect }: { selected: string; onSelect: (id: string) => void }) {
  const [a, setA] = useState<PhysioStateId>('alimentado');
  const [b, setB] = useState<PhysioStateId>('ayunoProlongado');
  const cell = (v: number) => (
    <span className={`inline-flex min-w-16 justify-center rounded-lg px-2 py-1 text-xs font-semibold ${v > 0 ? 'bg-horm-500/15 text-horm-700 dark:text-horm-500' : v < 0 ? 'bg-slate-500/15' : 'bg-slate-500/5'}`}>
      {LEVEL_ARROW[v]} <span className="sr-only">{LEVEL_TEXT[v]}</span><span aria-hidden className="ml-1 font-normal">{LEVEL_TEXT[v]}</span>
    </span>
  );
  return (
    <Card>
      <div className="mb-3 flex flex-wrap items-end gap-3">
        <label className="text-sm">Estado A
          <select className="input mt-1" value={a} onChange={(e) => setA(e.target.value as PhysioStateId)}>{PHYSIO_STATES.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select>
        </label>
        <label className="text-sm">Estado B
          <select className="input mt-1" value={b} onChange={(e) => setB(e.target.value as PhysioStateId)}>{PHYSIO_STATES.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select>
        </label>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <caption className="sr-only">Niveles hormonales cualitativos típicos en dos estados</caption>
          <thead><tr className="text-left text-xs muted"><th className="py-2">Hormona</th><th>{PHYSIO_STATES.find((s) => s.id === a)?.name}</th><th>{PHYSIO_STATES.find((s) => s.id === b)?.name}</th><th>Cambio A → B</th></tr></thead>
          <tbody>
            {HORMONES.map((h) => {
              const d = h.stateLevels[b] - h.stateLevels[a];
              return (
                <tr key={h.id} className={`border-t border-slate-200/60 dark:border-white/5 ${h.id === selected ? 'bg-horm-500/5' : ''}`}>
                  <th scope="row" className="py-2 text-left font-medium"><button onClick={() => onSelect(h.id)}>{h.name}</button></th>
                  <td>{cell(h.stateLevels[a])}</td>
                  <td>{cell(h.stateLevels[b])}</td>
                  <td className="text-xs">{d === 0 ? 'sin cambio' : d > 0 ? `aumenta (+${d})` : `disminuye (${d})`}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs muted">Niveles cualitativos típicos (−2 a +2) descritos en textos de fisiología; no son concentraciones. Existen ritmos circadianos y gran variabilidad individual. <Link className="font-semibold text-horm-600 dark:text-horm-500" to="/estados">Ver la línea temporal de estados</Link></p>
    </Card>
  );
}
