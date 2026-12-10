import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Slider, Badge, fmt } from '@/components/ui';
import { REACTIONS } from '@/data/reactions';
import { METABOLITE_BY_ID } from '@/data/metabolites';
import type { Lesson, PathwayId } from '@/types/domain';

const R = 8.314e-3; // kJ·mol⁻¹·K⁻¹
const F = 96.485; // kJ·V⁻¹·mol⁻¹

export function gibbsReal(dG0: number, Q: number, T = 310): number {
  return dG0 + R * T * Math.log(Q);
}

function GibbsVisual() {
  const [dG0, setDG0] = useState(7.5);
  const [logQ, setLogQ] = useState(-2);
  const Q = 10 ** logQ;
  const dG = gibbsReal(dG0, Q);
  const spont = dG < 0;
  return (
    <div className="space-y-3">
      <Slider id="g-dg0" label="ΔG°′" value={dG0} min={-40} max={40} step={0.5} unit="kJ/mol" onChange={setDG0} />
      <Slider id="g-q" label="Cociente Q = [productos]/[sustratos]" value={logQ} min={-6} max={4} step={0.5} onChange={setLogQ} format={(v) => `10^${v}`} />
      <div className={`rounded-xl p-3 ${spont ? 'bg-ana-500/10' : 'bg-alert-500/10'}`} aria-live="polite">
        <p className="font-mono text-sm">ΔG = {fmt(dG0)} + (0,008314 × 310) · ln(10^{logQ}) = <strong>{fmt(dG, 2)} kJ/mol</strong></p>
        <p className="mt-1 text-sm font-semibold">{spont ? '✔ Espontánea en estas condiciones (exergónica)' : dG === 0 ? '= En equilibrio' : '✘ No espontánea (endergónica): necesita acoplamiento'}</p>
      </div>
    </div>
  );
}

function PhVisual() {
  const [ratio, setRatio] = useState(20);
  const pH = 6.1 + Math.log10(ratio);
  const h = 10 ** -pH * 1e9; // nmol/L
  const status = pH < 7.35 ? 'Acidemia' : pH > 7.45 ? 'Alcalemia' : 'Intervalo fisiológico';
  return (
    <div className="space-y-3">
      <Slider id="ph-ratio" label="Cociente [HCO3⁻]/[CO2]" value={ratio} min={2} max={60} step={1} onChange={setRatio} />
      <div className="relative h-4 rounded-full bg-gradient-to-r from-alert-500 via-ana-500 to-metab-500" aria-hidden>
        <span className="absolute -top-1 size-6 -translate-x-1/2 rounded-full border-2 border-white bg-slate-900 shadow" style={{ left: `${((pH - 6.8) / (7.8 - 6.8)) * 100}%` }} />
      </div>
      <p className="flex justify-between text-xs muted" aria-hidden><span>6,8</span><span>7,35–7,45</span><span>7,8</span></p>
      <p className="font-mono text-sm" aria-live="polite">pH = 6,1 + log({ratio}) = <strong>{fmt(pH, 2)}</strong> · [H⁺] ≈ {fmt(h, 0)} nmol/L · <Badge tone={status === 'Intervalo fisiológico' ? 'green' : 'red'}>{status}</Badge></p>
    </div>
  );
}

const REDOX_PAIRS = [
  { id: 'nad', label: 'NAD⁺/NADH', e: -0.32, n: 2 },
  { id: 'fad', label: 'Fumarato/succinato', e: 0.031, n: 2 },
  { id: 'q', label: 'Ubiquinona/ubiquinol', e: 0.045, n: 2 },
  { id: 'cytc', label: 'Citocromo c (Fe³⁺/Fe²⁺)', e: 0.254, n: 1 },
  { id: 'o2', label: '½O2/H2O', e: 0.816, n: 2 },
];

function RedoxVisual() {
  const [d, setD] = useState('nad');
  const [a, setA] = useState('o2');
  const donor = REDOX_PAIRS.find((p) => p.id === d)!;
  const acc = REDOX_PAIRS.find((p) => p.id === a)!;
  const dE = acc.e - donor.e;
  const n = Math.min(donor.n, acc.n) === 1 ? 1 : 2;
  const dG = -n * F * dE;
  return (
    <div className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="text-sm font-medium">Donador (se oxida)
          <select className="input mt-1" value={d} onChange={(e) => setD(e.target.value)}>{REDOX_PAIRS.map((p) => <option key={p.id} value={p.id}>{p.label} ({fmt(p.e, 3)} V)</option>)}</select>
        </label>
        <label className="text-sm font-medium">Aceptor (se reduce)
          <select className="input mt-1" value={a} onChange={(e) => setA(e.target.value)}>{REDOX_PAIRS.map((p) => <option key={p.id} value={p.id}>{p.label} ({fmt(p.e, 3)} V)</option>)}</select>
        </label>
      </div>
      <p className="font-mono text-sm" aria-live="polite">ΔE°′ = {fmt(acc.e, 3)} − ({fmt(donor.e, 3)}) = {fmt(dE, 3)} V → ΔG°′ = −{n} × 96,5 × {fmt(dE, 3)} = <strong>{fmt(dG, 1)} kJ/mol</strong></p>
      <p className="text-sm">{dE > 0 ? 'Los electrones fluyen espontáneamente en este sentido.' : 'Sentido desfavorable: los electrones no fluirían espontáneamente.'}</p>
    </div>
  );
}

function GradientVisual() {
  const [dpH, setDpH] = useState(0.75);
  const [dpsi, setDpsi] = useState(160);
  const chem = 61.5 * dpH; // mV a 37 °C (2,303RT/F ≈ 61,5 mV)
  const total = dpsi + chem;
  const perMol = (total / 1000) * F; // kJ/mol de H⁺
  return (
    <div className="space-y-3">
      <Slider id="gr-ph" label="ΔpH (matriz más alcalina)" value={dpH} min={0} max={1.5} step={0.05} onChange={setDpH} />
      <Slider id="gr-psi" label="Δψ (matriz negativa)" value={dpsi} min={0} max={220} step={5} unit="mV" onChange={setDpsi} />
      <p className="font-mono text-sm" aria-live="polite">Δp = {fmt(dpsi, 0)} + 61,5 × {fmt(dpH, 2)} = <strong>{fmt(total, 0)} mV</strong> ≈ {fmt(perMol, 1)} kJ por mol de H⁺</p>
      <p className="text-sm muted">Con ≈ 3,7 H⁺ por ATP, el gradiente aporta ≈ {fmt(perMol * 3.7, 0)} kJ/mol, suficiente para sintetizar ATP en condiciones celulares (≈ 50 kJ/mol).</p>
    </div>
  );
}

function AtpCycleVisual() {
  const [atp, setAtp] = useState(8);
  const total = 10;
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1.5" role="img" aria-label={`${atp} moléculas de ATP y ${total - atp} de ADP`}>
        {Array.from({ length: total }, (_, i) => (
          <span key={i} className={`grid h-9 w-12 place-items-center rounded-lg text-xs font-bold ${i < atp ? 'bg-atp-400 text-amber-950' : 'border border-dashed border-slate-300 text-slate-400 dark:border-white/20'}`}>{i < atp ? 'ATP' : 'ADP'}</span>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        <button className="btn-ghost" onClick={() => setAtp((v) => Math.max(0, v - 1))} disabled={atp === 0}>Trabajo celular (ATP → ADP + Pi)</button>
        <button className="btn-ghost" onClick={() => setAtp((v) => Math.min(total, v + 1))} disabled={atp === total}>Catabolismo (ADP + Pi → ATP)</button>
      </div>
      <p className="text-sm muted">Carga energética simplificada (ignorando AMP): {fmt(atp / total, 2)}. Cuando cae, se activan las rutas catabólicas (AMPK, PFK-1); cuando sube, las anabólicas.</p>
    </div>
  );
}

function PathwayVisual({ pathway }: { pathway: PathwayId }) {
  const steps = REACTIONS.filter((r) => r.pathway === pathway);
  return (
    <div>
      <ol className="space-y-1.5">
        {steps.map((r, i) => (
          <li key={r.id} className="flex flex-wrap items-center gap-2 rounded-lg bg-slate-900/[0.03] px-3 py-2 text-sm dark:bg-white/[0.04]">
            <span className="font-mono text-xs muted">{r.step ?? i + 1}</span>
            <span>{r.substrates.map((m) => METABOLITE_BY_ID[m]?.name).join(' + ')}</span>
            <span aria-label={r.reversible ? 'reversible' : 'irreversible'} className={r.reversible ? 'text-slate-400' : 'font-bold text-cata-500'}>{r.reversible ? '⇌' : '→'}</span>
            <span>{r.products.map((m) => METABOLITE_BY_ID[m]?.name).join(' + ')}</span>
            <span className="ml-auto text-xs italic muted">{r.enzyme}</span>
          </li>
        ))}
      </ol>
      <p className="mt-2 text-xs muted">→ irreversible (punto de control) · ⇌ reversible. <Link className="font-semibold text-metab-600 dark:text-metab-500" to={`/atlas?p=${pathway}`}>Ver en el atlas interactivo</Link></p>
    </div>
  );
}

export function LessonVisual({ lesson }: { lesson: Lesson }) {
  switch (lesson.visual) {
    case 'gibbs':
      return <GibbsVisual />;
    case 'ph-scale':
      return <PhVisual />;
    case 'redox':
      return <RedoxVisual />;
    case 'gradient':
      return <GradientVisual />;
    case 'atp-cycle':
      return <AtpCycleVisual />;
    case 'pathway':
      return lesson.pathway ? <PathwayVisual pathway={lesson.pathway} /> : null;
    default:
      return null;
  }
}
