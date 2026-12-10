import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, RotateCcw, XCircle, Calculator } from 'lucide-react';
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { PageHeader, Card, CardTitle, Segmented, Slider, Stat, Notice, Badge, fmt } from '@/components/ui';
import {
  CLASSIC_ASSUMPTIONS, DEFAULT_ASSUMPTIONS, DEFAULT_GLUCOSE_OPTIONS, betaHydroxybutyrateYield, fattyAcidYield, generateExercise, glucoseYield,
  type AtpAssumptions, type GlucoseOptions, type AtpResult,
} from '@/engine/atp';
import { parseNumber } from '@/engine/quiz';
import { useProgress } from '@/store/progress';
import { useSettings } from '@/store/settings';

type Substrate = 'glucosa' | 'grasa' | 'cetona';

export default function AtpEngine() {
  const [params] = useSearchParams();
  const [substrate, setSubstrate] = useState<Substrate>(params.get('modo') === 'grasa' ? 'grasa' : 'glucosa');
  const [a, setA] = useState<AtpAssumptions>(DEFAULT_ASSUMPTIONS);
  const [g, setG] = useState<GlucoseOptions>(DEFAULT_GLUCOSE_OPTIONS);
  const [carbons, setCarbons] = useState(16);
  const [dbl, setDbl] = useState(0);
  const mode = useSettings((s) => s.mode);

  const result: AtpResult = useMemo(() => {
    if (substrate === 'grasa') return fattyAcidYield({ carbons, doubleBonds: Math.min(dbl, carbons / 2 - 1) }, a);
    if (substrate === 'cetona') return betaHydroxybutyrateYield(a);
    return glucoseYield(g, a);
  }, [substrate, a, g, carbons, dbl]);

  const chartData = result.stages.map((s) => {
    const cytoPO = a.shuttle === 'malato-aspartato' ? a.poNADH : a.poFADH2;
    const anaerobicOrOff = substrate === 'glucosa' && (g.mode === 'anaerobico' || !g.stages.oxphos);
    return {
      etapa: s.name.replace(/\s*\(.*\)/, ''),
      'Nivel de sustrato': s.atpDirect + (a.countGTPasATP ? s.gtp : 0) - s.atpInvested,
      'Fosforilación oxidativa': anaerobicOrOff ? 0 : s.nadhMito * a.poNADH + s.nadhCytosolic * cytoPO + s.fadh2 * a.poFADH2,
    };
  });

  return (
    <div>
      <PageHeader eyebrow="Motor de ATP" color="text-amber-600 dark:text-atp-400" title="Calculadora bioenergética" description="Distingue el ATP producido directamente del ATP equivalente estimado por fosforilación oxidativa. Todos los supuestos son visibles y modificables." />
      <div className="mb-4"><Segmented label="Sustrato" value={substrate} onChange={setSubstrate} options={[{ value: 'glucosa', label: 'Glucosa' }, { value: 'grasa', label: 'Ácido graso' }, { value: 'cetona', label: 'β-hidroxibutirato' }]} /></div>

      <div className="grid gap-4 lg:grid-cols-[340px_1fr]">
        <div className="space-y-4">
          {substrate === 'glucosa' && (
            <Card>
              <CardTitle>Escenario</CardTitle>
              <div className="space-y-3">
                <Segmented label="Condición" value={g.mode} onChange={(mode) => setG({ ...g, mode })} options={[{ value: 'aerobico', label: 'Aeróbica' }, { value: 'anaerobico', label: 'Anaeróbica (lactato)' }]} />
                <Segmented label="Origen" value={g.source} onChange={(source) => setG({ ...g, source })} options={[{ value: 'glucosa', label: 'Glucosa libre' }, { value: 'glucogeno', label: 'Desde glucógeno' }]} />
                {g.mode === 'aerobico' && (
                  <fieldset>
                    <legend className="text-sm font-medium">Etapas incluidas</legend>
                    {([['glucolisis', 'Glucólisis'], ['pdh', 'Oxidación del piruvato (PDH)'], ['krebs', 'Ciclo de Krebs'], ['oxphos', 'Fosforilación oxidativa']] as const).map(([k, label]) => (
                      <label key={k} className="mt-1 flex min-h-9 items-center gap-2 text-sm">
                        <input type="checkbox" className="size-4 accent-metab-500" checked={g.stages[k]} onChange={(e) => setG({ ...g, stages: { ...g.stages, [k]: e.target.checked } })} />
                        {label}
                      </label>
                    ))}
                  </fieldset>
                )}
              </div>
            </Card>
          )}
          {substrate === 'grasa' && (
            <Card>
              <CardTitle>Ácido graso</CardTitle>
              <Slider id="fa-c" label="Número de carbonos (cadena par)" value={carbons} min={4} max={26} step={2} onChange={(v) => { setCarbons(v); setDbl((d) => Math.min(d, v / 2 - 1, 6)); }} />
              <div className="mt-3"><Slider id="fa-d" label="Dobles enlaces cis" value={dbl} min={0} max={Math.min(6, carbons / 2 - 1)} onChange={setDbl} hint="Aproximación: cada doble enlace en posición impar evita una acil-CoA deshidrogenasa (−1 FADH2)." /></div>
              <p className="mt-2 text-sm">Notación: <strong>C{carbons}:{dbl}</strong> {carbons === 16 && dbl === 0 ? '(palmitato)' : carbons === 18 && dbl === 0 ? '(estearato)' : carbons === 18 && dbl === 1 ? '(oleato)' : ''}</p>
            </Card>
          )}
          <Card>
            <CardTitle right={<button className="text-xs font-semibold text-metab-600 dark:text-metab-500" onClick={() => setA(DEFAULT_ASSUMPTIONS)}><RotateCcw className="mr-1 inline size-3" aria-hidden />Restablecer</button>}>Supuestos bioenergéticos</CardTitle>
            <div className="space-y-3">
              <Slider id="po-nadh" label="P/O del NADH" value={a.poNADH} min={1.5} max={3.5} step={0.1} onChange={(v) => setA({ ...a, poNADH: v, poFADH2: Math.min(a.poFADH2, v) })} format={(v) => fmt(v, 1)} />
              <Slider id="po-fadh" label="P/O del FADH2" value={a.poFADH2} min={0.5} max={Math.min(2.5, a.poNADH)} step={0.1} onChange={(v) => setA({ ...a, poFADH2: v })} format={(v) => fmt(v, 1)} />
              <div>
                <p className="mb-1 text-sm font-medium">Lanzadera de NADH citosólico</p>
                <Segmented label="Lanzadera" value={a.shuttle} onChange={(shuttle) => setA({ ...a, shuttle })} options={[{ value: 'malato-aspartato', label: 'Malato-aspartato' }, { value: 'glicerol-fosfato', label: 'Glicerol-3-P' }]} />
              </div>
              <label className="flex min-h-9 items-center gap-2 text-sm"><input type="checkbox" className="size-4 accent-metab-500" checked={a.countGTPasATP} onChange={(e) => setA({ ...a, countGTPasATP: e.target.checked })} />Contar el GTP como ATP equivalente</label>
              <div className="flex flex-wrap gap-2">
                <button className="btn-ghost !min-h-9 text-xs" onClick={() => setA(DEFAULT_ASSUMPTIONS)}>Actual (2,5 / 1,5)</button>
                <button className="btn-ghost !min-h-9 text-xs" onClick={() => setA(CLASSIC_ASSUMPTIONS)}>Clásico (3 / 2)</button>
              </div>
            </div>
          </Card>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Stat label="ATP equivalente estimado" value={fmt(result.estimatedATP, 1)} tone="yellow" />
            <Stat label="ATP directo (neto)" value={fmt(result.substrateLevelNet, 1)} tone="orange" hint="Nivel de sustrato" />
            <Stat label="NADH" value={result.totals.nadhCytosolic + result.totals.nadhMito} tone="blue" hint={`${result.totals.nadhCytosolic} citosólico`} />
            <Stat label="FADH2" value={result.totals.fadh2} tone="green" />
            <Stat label="ATP producido" value={result.totals.atpDirect} tone="gray" />
            <Stat label="ATP invertido" value={result.totals.atpInvested} tone="red" hint="Consumo previo" />
            <Stat label="GTP" value={result.totals.gtp} tone="gray" />
            <Stat label="CO2 liberado" value={result.totals.co2} tone="gray" />
          </div>

          <Card aria-label="Contribución por etapa">
            <CardTitle>Contribución por etapa (ATP equivalente)</CardTitle>
            <div className="h-64" role="img" aria-label={`Gráfico de barras: ${chartData.map((d) => `${d.etapa}: ${fmt(d['Nivel de sustrato'])} de sustrato y ${fmt(d['Fosforilación oxidativa'])} oxidativos`).join('; ')}`}>
              <ResponsiveContainer>
                <BarChart data={chartData} margin={{ left: -10, right: 8 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="currentColor" strokeOpacity={0.1} />
                  <XAxis dataKey="etapa" tick={{ fontSize: 11 }} interval={0} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12 }} formatter={(v) => fmt(Number(v), 2)} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Bar dataKey="Nivel de sustrato" stackId="a" fill="#f97316" radius={[0, 0, 4, 4]} />
                  <Bar dataKey="Fosforilación oxidativa" stackId="a" fill="#eab308" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardTitle>Resolución paso a paso</CardTitle>
              <ol className="list-decimal space-y-1.5 pl-5 text-sm">{result.steps.map((s) => <li key={s}>{s}</li>)}</ol>
            </Card>
            <Card>
              <CardTitle>Detalle por etapa</CardTitle>
              <ul className="space-y-3 text-sm">
                {result.stages.map((s) => (
                  <li key={s.id}>
                    <p className="font-semibold">{s.name} <span className="font-normal muted">· {s.compartment}</span></p>
                    {mode === 'universitario' || s.notes.length <= 1 ? s.notes.map((n) => <p key={n} className="muted">{n}</p>) : <p className="muted">{s.notes[0]}</p>}
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          {substrate === 'glucosa' && (
            <Notice title="¿Por qué 30–32 y no 36–38?">
              Con los cocientes P/O medidos actualmente (≈ 2,5 para NADH y ≈ 1,5 para FADH2), que incluyen el coste del transporte de ADP, ATP y Pi, la oxidación completa de una glucosa rinde unos 32 ATP con la lanzadera malato-aspartato o 30 con la de glicerol-3-fosfato. Los valores clásicos de 36–38 suponían P/O enteros de 3 y 2. Son estimaciones: el rendimiento real varía con la fuga de protones y el estado celular.
            </Notice>
          )}
          <Exercises />
        </div>
      </div>
    </div>
  );
}

function Exercises() {
  const { atpExercisesSolved, solveAtpExercise } = useProgress();
  const [index, setIndex] = useState(() => atpExercisesSolved.length);
  const [input, setInput] = useState('');
  const [checked, setChecked] = useState<null | boolean>(null);
  const ex = generateExercise(index);
  const check = () => {
    const v = parseNumber(input);
    const ok = v !== null && Math.abs(v - ex.answer) < 0.051;
    setChecked(ok);
    if (ok) solveAtpExercise(ex.id);
  };
  return (
    <Card aria-label="Ejercicios automáticos">
      <CardTitle icon={<Calculator className="size-5 text-atp-500" aria-hidden />} right={<Badge tone="yellow">{atpExercisesSolved.length} resueltos</Badge>}>Ejercicio n.º {index + 1}</CardTitle>
      <p className="text-sm">{ex.statement}</p>
      <form className="mt-3 flex flex-wrap gap-2" onSubmit={(e) => { e.preventDefault(); check(); }}>
        <label htmlFor="ex-answer" className="sr-only">Tu respuesta</label>
        <input id="ex-answer" inputMode="decimal" className="input max-w-40" placeholder="ATP" value={input} onChange={(e) => { setInput(e.target.value); setChecked(null); }} />
        <button className="btn-primary" type="submit">Comprobar</button>
        <button className="btn-ghost" type="button" onClick={() => { setIndex(index + 1); setInput(''); setChecked(null); }}>Siguiente ejercicio</button>
      </form>
      {checked !== null && (
        <div className="mt-3 rounded-xl bg-slate-900/[0.03] p-3 text-sm dark:bg-white/[0.04]" role="status">
          <p className="flex items-center gap-2 font-semibold">{checked ? <><CheckCircle2 className="size-4 text-ana-500" aria-hidden />¡Correcto!</> : <><XCircle className="size-4 text-alert-500" aria-hidden />Respuesta esperada: {fmt(ex.answer, 1)} ATP</>}</p>
          <ol className="mt-2 list-decimal space-y-1 pl-5 muted">{ex.solution.map((s) => <li key={s}>{s}</li>)}</ol>
        </div>
      )}
    </Card>
  );
}
