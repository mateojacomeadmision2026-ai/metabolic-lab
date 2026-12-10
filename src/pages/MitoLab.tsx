import { Component, Suspense, lazy, useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Pause, Play, Tag } from 'lucide-react';
import { PageHeader, Card, CardTitle, Notice } from '@/components/ui';
import { STEPS, STRUCTURES, STRUCTURE_BY_ID, type StructureId } from '@/three/mitoData';
import { useReducedMotion, useSettings } from '@/store/settings';

const MitoScene = lazy(() => import('@/three/MitoScene'));

function hasWebGL(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

class SceneBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  override state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  override render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export default function MitoLab() {
  const [stepIndex, setStepIndex] = useState(0);
  const [selected, setSelected] = useState<StructureId | null>(null);
  const reduced = useReducedMotion();
  const [playing, setPlaying] = useState(!reduced);
  const [labels, setLabels] = useState(true);
  const lowPower = useSettings((s) => s.lowPower3D);
  const setLowPower = useSettings((s) => s.setLowPower3D);
  const [view, setView] = useState<'3d' | '2d'>(() => (hasWebGL() ? '3d' : '2d'));
  const step = STEPS[stepIndex];
  const sel = selected ? STRUCTURE_BY_ID[selected] : null;

  useEffect(() => {
    if (reduced) setPlaying(false);
  }, [reduced]);

  const fallback2D = <Mito2D step={stepIndex} selected={selected} onSelect={setSelected} />;

  return (
    <div>
      <PageHeader eyebrow="Laboratorio 3D" color="text-atp-500" title="Laboratorio mitocondrial" description="Explora la mitocondria, selecciona estructuras y sigue la animación conceptual de la fosforilación oxidativa en seis pasos." />
      <div className="grid gap-4 lg:grid-cols-[1fr_340px]">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <div role="radiogroup" aria-label="Tipo de vista" className="inline-flex rounded-xl bg-slate-900/5 p-1 dark:bg-white/10">
              {(['3d', '2d'] as const).map((v) => (
                <button key={v} role="radio" aria-checked={view === v} onClick={() => setView(v)} className={`min-h-9 rounded-lg px-3 text-sm font-semibold ${view === v ? 'bg-white shadow-sm dark:bg-white/20' : 'muted'}`}>{v === '3d' ? 'Vista 3D' : 'Esquema 2D'}</button>
              ))}
            </div>
            <button className="btn-ghost !min-h-9 text-xs" onClick={() => setPlaying((p) => !p)} aria-pressed={playing}>{playing ? <><Pause className="size-3" aria-hidden />Pausar</> : <><Play className="size-3" aria-hidden />Animar</>}</button>
            <button className="btn-ghost !min-h-9 text-xs" onClick={() => setLabels((l) => !l)} aria-pressed={labels}><Tag className="size-3" aria-hidden />Etiquetas</button>
            <label className="flex items-center gap-2 text-xs"><input type="checkbox" checked={lowPower} onChange={(e) => setLowPower(e.target.checked)} />Modo bajo rendimiento</label>
          </div>
          <div className="relative h-[52vh] min-h-[320px] overflow-hidden rounded-3xl border border-slate-200/70 bg-gradient-to-b from-slate-900 to-slate-800 dark:border-white/10" aria-label="Escena de la mitocondria" role="region">
            {view === '3d' ? (
              <SceneBoundary fallback={<div className="h-full bg-white dark:bg-slate-900">{fallback2D}</div>}>
                <Suspense fallback={<p className="p-6 text-sm text-white/70">Cargando escena 3D…</p>}>
                  <MitoScene step={step} selected={selected} onSelect={setSelected} lowPower={lowPower} animate={playing} showLabels={labels} />
                </Suspense>
                <p className="pointer-events-none absolute bottom-2 left-3 text-[11px] text-white/70">Arrastra para rotar · pellizca o rueda para hacer zoom · toca una estructura</p>
              </SceneBoundary>
            ) : (
              <div className="h-full bg-white dark:bg-slate-900">{fallback2D}</div>
            )}
          </div>
          <div className="flex flex-wrap gap-3 text-xs" aria-label="Leyenda de partículas">
            <span className="flex items-center gap-1"><span className="size-3 rounded-full bg-cyan-400" aria-hidden />e⁻ electrones</span>
            <span className="flex items-center gap-1"><span className="size-3 rounded-full bg-rose-500" aria-hidden />H⁺ protones</span>
            <span className="flex items-center gap-1"><span className="size-3 rounded-full bg-yellow-300" aria-hidden />ATP</span>
          </div>
          <Card>
            <div className="flex items-center gap-2">
              <button className="btn-ghost !min-h-9 !px-2" disabled={stepIndex === 0} onClick={() => setStepIndex((i) => i - 1)} aria-label="Paso anterior"><ChevronLeft className="size-4" /></button>
              <ol className="flex flex-1 gap-1" aria-label="Pasos de la animación">
                {STEPS.map((s, i) => (
                  <li key={s.title} className="flex-1">
                    <button onClick={() => setStepIndex(i)} aria-current={i === stepIndex ? 'step' : undefined} aria-label={s.title} className={`h-2 w-full rounded-full ${i <= stepIndex ? 'bg-atp-400' : 'bg-slate-200 dark:bg-white/10'}`} />
                  </li>
                ))}
              </ol>
              <button className="btn-ghost !min-h-9 !px-2" disabled={stepIndex === STEPS.length - 1} onClick={() => setStepIndex((i) => i + 1)} aria-label="Paso siguiente"><ChevronRight className="size-4" /></button>
            </div>
            <h2 className="mt-3 font-semibold" aria-live="polite">{step.title}</h2>
            <p className="mt-1 text-sm leading-relaxed">{step.text}</p>
            <div className="mt-2 flex flex-wrap gap-1">{step.focus.map((f) => <button key={f} className="chip bg-slate-500/10" onClick={() => setSelected(f)}>{STRUCTURE_BY_ID[f].name}</button>)}</div>
          </Card>
        </div>

        <div className="space-y-4">
          <Card>
            <CardTitle>Estructura seleccionada</CardTitle>
            {sel ? (
              <div>
                <p className="flex items-center gap-2 font-semibold"><span className="size-3 rounded-full" style={{ background: sel.color }} aria-hidden />{sel.name}</p>
                <p className="mt-2 text-sm leading-relaxed">{sel.description}</p>
              </div>
            ) : <p className="text-sm muted">Toca o haz clic en una parte de la mitocondria, o elige una de la lista.</p>}
            <ul className="mt-3 flex flex-wrap gap-1">
              {STRUCTURES.map((s) => (
                <li key={s.id}><button onClick={() => setSelected(s.id)} aria-pressed={selected === s.id} className={`chip ${selected === s.id ? 'bg-metab-500 text-white' : 'bg-slate-500/10'}`}>{s.name}</button></li>
              ))}
            </ul>
          </Card>
          <Notice title="Flujo real frente a pedagógico">
            La animación muestra la <b>dirección</b> de los flujos, no su velocidad ni su estequiometría exacta. En la célula, miles de complejos funcionan a la vez organizados en supercomplejos (respirasomas), los electrones viajan uno a uno por centros Fe-S, hemos y cobre, y los protones no recorren trayectorias visibles: se transfieren por cadenas de agua y residuos (mecanismo de Grotthuss). Las proporciones de la escena están exageradas.
          </Notice>
          <Card>
            <CardTitle>Balance por par de electrones</CardTitle>
            <table className="w-full text-sm">
              <thead><tr className="text-left text-xs muted"><th>Donador</th><th>H⁺ bombeados</th><th>ATP aprox.</th></tr></thead>
              <tbody>
                <tr className="border-t border-slate-200/60 dark:border-white/5"><td>NADH (CI)</td><td>4 + 4 + 2 = 10</td><td>10 / 4 = 2,5</td></tr>
                <tr className="border-t border-slate-200/60 dark:border-white/5"><td>FADH2 (CII)</td><td>0 + 4 + 2 = 6</td><td>6 / 4 = 1,5</td></tr>
              </tbody>
            </table>
            <p className="mt-2 text-xs muted">≈ 2,7 H⁺ por ATP en la ATP sintasa (anillo c8: 8 H⁺/3 ATP) + 1 H⁺ para importar el fosfato ≈ 3,7–4 H⁺ por ATP en el citosol. <Link to="/atp" className="font-semibold text-atp-500">Calcular en el motor de ATP</Link></p>
          </Card>
        </div>
      </div>
    </div>
  );
}

/** Esquema 2D accesible y ligero (alternativa sin WebGL). */
function Mito2D({ step, selected, onSelect }: { step: number; selected: StructureId | null; onSelect: (id: StructureId) => void }) {
  const s = STEPS[step];
  const items: { id: StructureId; x: number; w: number; label: string }[] = [
    { id: 'c1', x: 80, w: 60, label: 'I' },
    { id: 'c2', x: 160, w: 40, label: 'II' },
    { id: 'q', x: 215, w: 24, label: 'Q' },
    { id: 'c3', x: 255, w: 55, label: 'III' },
    { id: 'cytc', x: 325, w: 24, label: 'c' },
    { id: 'c4', x: 365, w: 55, label: 'IV' },
    { id: 'atpasa', x: 470, w: 60, label: 'V' },
  ];
  const stroke = (id: StructureId) => (selected === id ? 4 : s.focus.includes(id) ? 3 : 1);
  return (
    <svg viewBox="0 0 600 320" className="h-full w-full" role="group" aria-label="Esquema de la membrana mitocondrial interna">
      <rect x="0" y="0" width="600" height="120" fill="#fbbf24" fillOpacity={0.12} onClick={() => onSelect('imm')} className="cursor-pointer" />
      <text x="10" y="22" fontSize="13" fill="#b45309" fontWeight={600}>Espacio intermembrana (H⁺ alto)</text>
      <rect x="0" y="150" width="600" height="170" fill="#a78bfa" fillOpacity={0.12} onClick={() => onSelect('matriz')} className="cursor-pointer" />
      <text x="10" y="305" fontSize="13" fill="#7c3aed" fontWeight={600}>Matriz (H⁺ bajo)</text>
      <rect x="0" y="120" width="600" height="30" fill="#60a5fa" fillOpacity={0.5} onClick={() => onSelect('interna')} className="cursor-pointer" strokeWidth={stroke('interna')} stroke="#1d4ed8" />
      {items.map((it) => {
        const st = STRUCTURE_BY_ID[it.id];
        const small = it.id === 'q' || it.id === 'cytc';
        const y = it.id === 'cytc' ? 85 : small ? 123 : 100;
        const h = small ? 24 : it.id === 'atpasa' ? 70 : 70;
        return (
          <g key={it.id} role="button" tabIndex={0} aria-label={st.name} aria-pressed={selected === it.id} onClick={() => onSelect(it.id)} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelect(it.id)} className="cursor-pointer focus:outline-none">
            <rect x={it.x} y={y} width={it.w} height={h} rx={small ? 12 : 14} fill={st.color} stroke="#0f172a" strokeWidth={stroke(it.id)} />
            {it.id === 'atpasa' && <circle cx={it.x + it.w / 2} cy={205} r={32} fill={st.color} stroke="#0f172a" strokeWidth={stroke(it.id)} />}
            <text x={it.x + it.w / 2} y={y + h / 2 + 5} textAnchor="middle" fontSize="14" fontWeight={700} fill="#0f172a">{it.label}</text>
          </g>
        );
      })}
      {(s.show.electrons) && <path d="M110 160 Q 200 175 227 150 T 282 160 T 337 95 T 392 160" fill="none" stroke="#06b6d4" strokeWidth={3} strokeDasharray="6 4" className="flow-anim" markerEnd="url(#mArrow)" />}
      {s.show.protonsOut && [110, 282, 392].map((x) => <g key={x}><line x1={x} y1={200} x2={x} y2={50} stroke="#f43f5e" strokeWidth={2.5} markerEnd="url(#mArrow)" /><text x={x + 6} y={60} fontSize="12" fill="#e11d48">H⁺</text></g>)}
      {s.show.protonsIn && <g><line x1={500} y1={40} x2={500} y2={170} stroke="#f43f5e" strokeWidth={2.5} markerEnd="url(#mArrow)" /><text x={508} y={50} fontSize="12" fill="#e11d48">H⁺</text></g>}
      {s.show.atp && <text x={545} y={250} fontSize="14" fontWeight={700} fill="#a16207">ADP + Pi → ATP</text>}
      {step === 0 && <text x={60} y={250} fontSize="13" fill="#334155">NADH → CI · FADH2 (succinato) → CII</text>}
      <defs><marker id="mArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="currentColor" /></marker></defs>
      <text x={590} y={22} fontSize="11" textAnchor="end" fill="#64748b">Proporciones no reales</text>
    </svg>
  );
}
