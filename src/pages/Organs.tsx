import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHeader, Card, CardTitle, Segmented } from '@/components/ui';
import { ORGANS, ORGAN_BY_ID } from '@/data/organs';

/** Posiciones esquemáticas de los órganos en el diagrama corporal (no anatómicamente exactas). */
const BODY_POS: Record<string, { x: number; y: number; rx: number; ry: number; color: string }> = {
  cerebro: { x: 150, y: 52, rx: 34, ry: 26, color: '#ec4899' },
  corazon: { x: 162, y: 168, rx: 20, ry: 18, color: '#ef4444' },
  higado: { x: 128, y: 222, rx: 36, ry: 20, color: '#b45309' },
  pancreas: { x: 172, y: 246, rx: 26, ry: 9, color: '#a855f7' },
  rinon: { x: 150, y: 270, rx: 46, ry: 10, color: '#0e7490' },
  intestino: { x: 150, y: 310, rx: 38, ry: 26, color: '#f59e0b' },
  adiposo: { x: 150, y: 360, rx: 58, ry: 14, color: '#eab308' },
  musculo: { x: 118, y: 450, rx: 18, ry: 50, color: '#dc2626' },
};

const SHORT: Record<string, string> = { adiposo: 'Adiposo', musculo: 'Músculo', rinon: 'Riñones' };

type View = 'alimentado' | 'ayuno' | 'ejercicio';

export default function Organs() {
  const [selected, setSelected] = useState('higado');
  const [view, setView] = useState<View>('alimentado');
  const organ = ORGAN_BY_ID[selected];
  const flows = organ.exports.filter((f) => BODY_POS[f.to]);

  return (
    <div>
      <PageHeader eyebrow="Explorador de órganos" title="Órganos y metabolismo integrado" description="Cada órgano tiene un perfil metabólico propio. Selecciona uno en el cuerpo para ver qué combustibles usa, qué almacena y qué intercambia con los demás." />
      <div className="grid gap-4 lg:grid-cols-[320px_1fr]">
        <Card>
          <svg viewBox="0 0 300 540" className="mx-auto max-h-[70vh] w-full" role="group" aria-label="Diagrama corporal interactivo">
            <defs><marker id="arrO" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#3b82f6" /></marker></defs>
            {/* Silueta esquemática */}
            <g fill="currentColor" opacity={0.07}>
              <circle cx={150} cy={55} r={42} />
              <rect x={95} y={105} width={110} height={290} rx={45} />
              <rect x={60} y={115} width={30} height={200} rx={15} />
              <rect x={210} y={115} width={30} height={200} rx={15} />
              <rect x={100} y={380} width={40} height={150} rx={18} />
              <rect x={160} y={380} width={40} height={150} rx={18} />
            </g>
            {flows.map((f) => {
              const a = BODY_POS[organ.id];
              const b = BODY_POS[f.to];
              return <path key={f.to + f.metabolite} d={`M${a.x} ${a.y} Q ${(a.x + b.x) / 2 + 60} ${(a.y + b.y) / 2}, ${b.x} ${b.y}`} fill="none" stroke="#3b82f6" strokeWidth={2} strokeDasharray="5 4" className="flow-anim" markerEnd="url(#arrO)"><title>{`${f.metabolite} → ${ORGAN_BY_ID[f.to].name}`}</title></path>;
            })}
            {ORGANS.map((o) => {
              const p = BODY_POS[o.id];
              const on = o.id === selected;
              return (
                <g key={o.id} role="button" tabIndex={0} aria-pressed={on} aria-label={o.name} onClick={() => setSelected(o.id)} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setSelected(o.id)} className="cursor-pointer">
                  <ellipse cx={p.x} cy={p.y} rx={p.rx} ry={p.ry} fill={p.color} fillOpacity={on ? 0.9 : 0.45} stroke={on ? '#0f172a' : 'none'} strokeWidth={2} />
                  <text x={p.x} y={p.y + 4} textAnchor="middle" fontSize={10} fontWeight={700} fill="#0f172a">{SHORT[o.id] ?? o.name}</text>
                </g>
              );
            })}
          </svg>
          <p className="mt-2 text-center text-xs muted">Posiciones esquemáticas. Las flechas muestran lo que exporta el órgano seleccionado.</p>
        </Card>

        <div className="space-y-4">
          <Card>
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h2 className="text-xl font-bold">{organ.name}</h2>
                <p className="text-sm muted">{organ.tagline}</p>
              </div>
              <Link to={`/organos/${organ.id}`} className="btn-primary !min-h-9 text-sm">Ficha completa<ArrowRight className="size-4" aria-hidden /></Link>
            </div>
            <p className="mt-3 text-sm leading-relaxed">{organ.role}</p>
          </Card>
          <Card>
            <CardTitle right={<Segmented label="Estado" value={view} onChange={setView} options={[{ value: 'alimentado', label: 'Alimentado' }, { value: 'ayuno', label: 'Ayuno' }, { value: 'ejercicio', label: 'Ejercicio' }]} />}>Qué hace según el estado</CardTitle>
            <p className="text-sm leading-relaxed" aria-live="polite">{view === 'alimentado' ? organ.fedState : view === 'ayuno' ? organ.fastingState : organ.exerciseState}</p>
          </Card>
          <Card>
            <CardTitle>Intercambio de metabolitos</CardTitle>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <h3 className="text-sm font-semibold text-ana-600 dark:text-ana-500">Recibe</h3>
                <ul className="mt-1 list-disc pl-5 text-sm">{organ.imports.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-cata-600 dark:text-cata-500">Envía</h3>
                <ul className="mt-1 space-y-1 text-sm">{organ.exports.map((e) => <li key={e.to + e.metabolite}><b>{e.metabolite}</b> → <button className="underline" onClick={() => ORGAN_BY_ID[e.to] && setSelected(e.to)}>{ORGAN_BY_ID[e.to]?.name ?? e.to}</button><span className="block text-xs muted">{e.context}</span></li>)}</ul>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
