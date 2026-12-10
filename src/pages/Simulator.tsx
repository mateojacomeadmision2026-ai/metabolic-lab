import { useEffect, useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { CartesianGrid, Legend, Line, LineChart, ReferenceArea, ResponsiveContainer, Tooltip, XAxis, YAxis, Area, AreaChart } from 'recharts';
import { BookOpen, Pin, PinOff, RotateCcw } from 'lucide-react';
import { PageHeader, Card, CardTitle, Slider, Segmented, Stat, Notice, Badge, fmt, EducationalDisclaimer } from '@/components/ui';
import { DEFAULT_INPUT, INTENSITY, MODEL_PARAMS, SIMULATION_PRESETS, sanitizeInput, simulate, summarizeSimulation } from '@/engine/homeostasis';
import { useProgress } from '@/store/progress';
import type { ActivityIntensity, SimulationInput, SimulationPoint } from '@/types/domain';

const hhmm = (t: number) => `${Math.floor(t / 60)}:${String(Math.round(t % 60)).padStart(2, '0')}`;
const PATHWAY_LINES: { key: keyof SimulationPoint['pathways']; label: string; color: string; dash?: string }[] = [
  { key: 'glucolisis', label: 'Glucólisis/oxidación CH', color: '#f97316' },
  { key: 'glucogenogenesis', label: 'Síntesis de glucógeno', color: '#16a34a' },
  { key: 'glucogenolisis', label: 'Glucogenólisis', color: '#f59e0b', dash: '6 3' },
  { key: 'gluconeogenesis', label: 'Gluconeogénesis', color: '#22c55e', dash: '2 2' },
  { key: 'lipolisis', label: 'Lipólisis', color: '#ea580c', dash: '8 3 2 3' },
  { key: 'lipogenesis', label: 'Lipogénesis', color: '#15803d', dash: '1 3' },
  { key: 'cetogenesis', label: 'Cetogénesis', color: '#84cc16', dash: '10 4' },
];

export default function Simulator() {
  const [params] = useSearchParams();
  const presetId = params.get('preset');
  const [input, setInput] = useState<SimulationInput>(() => {
    const p = SIMULATION_PRESETS.find((x) => x.id === presetId);
    const base = { ...DEFAULT_INPUT, ...(p?.input ?? {}) };
    // Comida enviada desde el constructor de comidas (?cho=&fat=&prot=&fib=).
    const num = (k: string) => {
      const v = Number(params.get(k));
      return params.has(k) && Number.isFinite(v) ? Math.round(v) : null;
    };
    const cho = num('cho');
    if (cho !== null) return sanitizeInput({ ...base, fed: true, carbsG: cho, fatG: num('fat') ?? 0, proteinG: num('prot') ?? 0, fiberG: num('fib') ?? 0 });
    return base;
  });
  const [reference, setReference] = useState<{ label: string; points: SimulationPoint[] } | null>(null);
  const [showModel, setShowModel] = useState(false);
  const countSimulation = useProgress((s) => s.countSimulation);
  const set = <K extends keyof SimulationInput>(k: K, v: SimulationInput[K]) => setInput((i) => ({ ...i, [k]: v }));

  const result = useMemo(() => simulate(input), [input]);
  const summary = summarizeSimulation(result);

  useEffect(() => {
    const t = setTimeout(countSimulation, 1200);
    return () => clearTimeout(t);
  }, [input, countSimulation]);

  const data = result.points.map((p, i) => ({
    t: p.t,
    glucosa: p.glucoseIndex,
    insulina: p.insulinIndex,
    glucagon: p.glucagonIndex,
    catecol: p.catecholIndex,
    referencia: reference?.points[i]?.glucoseIndex,
    higado: p.liverGlycogenG,
    musculo: p.muscleGlycogenG,
    cho: p.carbOxRateGmin * 4,
    grasa: p.fatOxRateGmin * 9,
    prot: p.proteinOxRateGmin * 4,
    ...p.pathways,
  }));
  const exStart = input.intensity !== 'reposo' ? input.activityStartMin : null;
  const exEnd = exStart !== null ? Math.min(input.activityStartMin + input.activityDurationMin, input.durationH * 60) : null;
  const exArea = exStart !== null && exStart < input.durationH * 60 ? <ReferenceArea x1={exStart} x2={exEnd!} fill="#f97316" fillOpacity={0.08} label={{ value: 'Ejercicio', position: 'insideTop', fontSize: 11 }} /> : null;
  const phases = useMemo(() => {
    const out: { phase: string; from: number; to: number }[] = [];
    for (const p of result.points) {
      const last = out[out.length - 1];
      if (last && last.phase === p.phase) last.to = p.t;
      else out.push({ phase: p.phase, from: p.t, to: p.t });
    }
    return out;
  }, [result]);
  const total = input.durationH * 60;
  const xAxis = <XAxis dataKey="t" type="number" domain={[0, total]} tickFormatter={hhmm} tick={{ fontSize: 11 }} label={{ value: 'Tiempo (h:min)', position: 'insideBottom', offset: -2, fontSize: 11 }} height={36} />;

  return (
    <div>
      <PageHeader eyebrow="Simulador energético" color="text-cata-600 dark:text-cata-500" title="Simulador de homeostasis" description="Modelo temporal discreto y determinista. Cambia la comida, la actividad, las reservas o la sensibilidad a la insulina y observa cómo responden hormonas, reservas y combustibles." actions={<button className="btn-ghost" onClick={() => setShowModel((v) => !v)} aria-expanded={showModel}><BookOpen className="size-4" aria-hidden />Cómo funciona esta simulación</button>} />

      {showModel && <ModelPanel />}

      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Escenarios predefinidos">
        {SIMULATION_PRESETS.map((p) => (
          <button key={p.id} className="btn-ghost !min-h-9 text-xs" title={p.description} onClick={() => setInput({ ...DEFAULT_INPUT, ...p.input })}>{p.name}</button>
        ))}
        <button className="btn-ghost !min-h-9 text-xs" onClick={() => setInput(DEFAULT_INPUT)}><RotateCcw className="size-3" aria-hidden />Restablecer</button>
      </div>

      <div className="grid gap-4 lg:grid-cols-[320px_1fr]">
        <div className="space-y-4">
          <Card>
            <CardTitle>Alimentación</CardTitle>
            <Segmented label="Estado inicial" value={input.fed ? 'si' : 'no'} onChange={(v) => set('fed', v === 'si')} options={[{ value: 'si', label: 'Comida al inicio' }, { value: 'no', label: 'Ayuno' }]} />
            {input.fed && (
              <div className="mt-3 space-y-3">
                <Slider id="s-cho" label="Carbohidratos" value={input.carbsG} min={0} max={250} step={5} unit="g" onChange={(v) => set('carbsG', v)} />
                <Slider id="s-fat" label="Grasas" value={input.fatG} min={0} max={120} step={5} unit="g" onChange={(v) => set('fatG', v)} />
                <Slider id="s-prot" label="Proteínas" value={input.proteinG} min={0} max={120} step={5} unit="g" onChange={(v) => set('proteinG', v)} />
                <Slider id="s-fib" label="Fibra" value={input.fiberG} min={0} max={40} step={1} unit="g" onChange={(v) => set('fiberG', v)} />
                <p className="text-xs muted">Energía de la comida: {fmt(input.carbsG * 4 + input.fatG * 9 + input.proteinG * 4, 0)} kcal. <Link className="font-semibold text-ana-600 dark:text-ana-500" to="/nutricion">Construir una comida</Link></p>
              </div>
            )}
          </Card>
          <Card>
            <CardTitle>Actividad física</CardTitle>
            <label className="text-sm font-medium" htmlFor="s-int">Intensidad</label>
            <select id="s-int" className="input mt-1" value={input.intensity} onChange={(e) => set('intensity', e.target.value as ActivityIntensity)}>
              {(Object.keys(INTENSITY) as ActivityIntensity[]).map((k) => <option key={k} value={k}>{INTENSITY[k].label}</option>)}
            </select>
            {input.intensity !== 'reposo' && (
              <div className="mt-3 space-y-3">
                <Slider id="s-start" label="Inicio" value={input.activityStartMin} min={0} max={input.durationH * 60} step={5} onChange={(v) => set('activityStartMin', v)} format={hhmm} />
                <Slider id="s-dur" label="Duración" value={input.activityDurationMin} min={5} max={240} step={5} unit="min" onChange={(v) => set('activityDurationMin', v)} />
              </div>
            )}
          </Card>
          <Card>
            <CardTitle>Estado del organismo</CardTitle>
            <div className="space-y-3">
              <Slider id="s-lg" label="Glucógeno hepático inicial" value={input.initialLiverGlycogen} min={0} max={1} step={0.05} onChange={(v) => set('initialLiverGlycogen', v)} format={(v) => `${Math.round(v * 100)} % (${fmt(v * MODEL_PARAMS.liverGlycogenMaxGPerKg * input.bodyMassKg, 0)} g)`} />
              <Slider id="s-mg" label="Glucógeno muscular inicial" value={input.initialMuscleGlycogen} min={0.05} max={1} step={0.05} onChange={(v) => set('initialMuscleGlycogen', v)} format={(v) => `${Math.round(v * 100)} % (${fmt(v * MODEL_PARAMS.muscleGlycogenMaxGPerKg * input.bodyMassKg, 0)} g)`} />
              <Slider id="s-si" label="Sensibilidad relativa a insulina" value={input.insulinSensitivity} min={0.2} max={1.5} step={0.05} onChange={(v) => set('insulinSensitivity', v)} format={(v) => `× ${fmt(v, 2)}`} />
              <Slider id="s-sec" label="Ganancia de secreción de insulina" value={input.insulinSecretionGain} min={0} max={1.5} step={0.05} onChange={(v) => set('insulinSecretionGain', v)} format={(v) => `× ${fmt(v, 2)}`} hint="Parámetro didáctico: 0 ≈ déficit absoluto." />
              <Slider id="s-gg" label="Ganancia de glucagón" value={input.glucagonGain} min={0.3} max={1.5} step={0.05} onChange={(v) => set('glucagonGain', v)} format={(v) => `× ${fmt(v, 2)}`} />
              <Slider id="s-mass" label="Masa corporal" value={input.bodyMassKg} min={40} max={120} step={1} unit="kg" onChange={(v) => set('bodyMassKg', v)} />
              <Slider id="s-h" label="Horizonte de simulación" value={input.durationH} min={1} max={24} step={1} unit="h" onChange={(v) => set('durationH', v)} />
            </div>
          </Card>
        </div>

        <div className="space-y-4">
          <section aria-label="Fases metabólicas (variable cualitativa)">
            <p className="mb-1 text-xs font-semibold uppercase muted">C · Fase metabólica (cualitativa)</p>
            <div className="flex h-8 overflow-hidden rounded-xl">
              {phases.map((ph, i) => (
                <div key={i} title={`${hhmm(ph.from)}–${hhmm(ph.to)}: ${ph.phase}`} className={`flex items-center justify-center truncate px-1 text-[10px] font-semibold text-white ${ph.phase.startsWith('Ejercicio') ? 'bg-cata-500' : ph.phase.startsWith('Absortivo') ? 'bg-ana-600' : ph.phase.startsWith('Déficit') ? 'bg-alert-500' : ph.phase.startsWith('Postabsortivo') ? 'bg-metab-500' : 'bg-horm-500'}`} style={{ width: `${(Math.max(5, ph.to - ph.from + 5) / (total + 5)) * 100}%` }}>
                  <span className="truncate">{ph.phase}</span>
                </div>
              ))}
            </div>
            <ul className="sr-only">{phases.map((ph, i) => <li key={i}>{hhmm(ph.from)} a {hhmm(ph.to)}: {ph.phase}</li>)}</ul>
          </section>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Stat tone="orange" label="Gasto energético" value={fmt(summary.energyKcal, 0)} unit="kcal" />
            <Stat tone="yellow" label="Energía de carbohidratos" value={`${Math.round(summary.carbShare * 100)} %`} hint={`${fmt(summary.carbOxG, 0)} g oxidados`} />
            <Stat tone="green" label="Δ glucógeno hepático" value={fmt(summary.liverGlycogenChangeG, 0)} unit="g" />
            <Stat tone="blue" label="Δ glucógeno muscular" value={fmt(summary.muscleGlycogenChangeG, 0)} unit="g" />
          </div>

          <Card>
            <CardTitle right={<button className="btn-ghost !min-h-8 text-xs" onClick={() => setReference(reference ? null : { label: 'Referencia', points: result.points })} aria-pressed={!!reference}>{reference ? <><PinOff className="size-3" aria-hidden />Quitar referencia</> : <><Pin className="size-3" aria-hidden />Fijar como referencia</>}</button>}>
              <span className="mr-2 text-xs font-semibold text-horm-500">B</span>Índices relativos: glucosa y hormonas
            </CardTitle>
            <div className="h-64">
              <ResponsiveContainer>
                <LineChart data={data} margin={{ left: -16, right: 8, top: 4 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="currentColor" strokeOpacity={0.1} />
                  {xAxis}
                  <YAxis tick={{ fontSize: 11 }} domain={[0, 'auto']} />
                  <Tooltip labelFormatter={(t) => `t = ${hhmm(Number(t))}`} formatter={(v) => fmt(Number(v), 2)} contentStyle={{ borderRadius: 12, fontSize: 12 }} />
                  <Legend wrapperStyle={{ fontSize: 11 }} verticalAlign="top" />
                  {exArea}
                  <Line dataKey="glucosa" name="Índice de glucosa (pool/basal)" stroke="#3b82f6" strokeWidth={2.5} dot={false} isAnimationActive={false} />
                  {reference && <Line dataKey="referencia" name="Glucosa (referencia)" stroke="#94a3b8" strokeDasharray="5 4" dot={false} isAnimationActive={false} />}
                  <Line dataKey="insulina" name="Insulina (0–1)" stroke="#8b5cf6" strokeDasharray="6 3" dot={false} isAnimationActive={false} />
                  <Line dataKey="glucagon" name="Glucagón (0–1)" stroke="#ec4899" strokeDasharray="2 2" dot={false} isAnimationActive={false} />
                  <Line dataKey="catecol" name="Catecolaminas (0–1)" stroke="#ef4444" strokeDasharray="8 3 2 3" dot={false} isAnimationActive={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <p className="text-xs muted">El índice de glucosa compara el pool de glucosa del modelo con su valor basal (1 = basal). No es una glucemia en mg/dL.</p>
          </Card>

          <div className="grid gap-4 xl:grid-cols-2">
            <Card>
              <CardTitle><span className="mr-2 text-xs font-semibold text-metab-500">A</span>Reservas de glucógeno (g)</CardTitle>
              <div className="h-56">
                <ResponsiveContainer>
                  <LineChart data={data} margin={{ left: -10, right: 8 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="currentColor" strokeOpacity={0.1} />
                    {xAxis}
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip labelFormatter={(t) => `t = ${hhmm(Number(t))}`} formatter={(v) => `${fmt(Number(v), 1)} g`} contentStyle={{ borderRadius: 12, fontSize: 12 }} />
                    <Legend wrapperStyle={{ fontSize: 11 }} verticalAlign="top" />
                    {exArea}
                    <Line dataKey="higado" name="Hígado" stroke="#16a34a" strokeWidth={2} dot={false} isAnimationActive={false} />
                    <Line dataKey="musculo" name="Músculo" stroke="#0ea5e9" strokeWidth={2} strokeDasharray="6 3" dot={false} isAnimationActive={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Card>
            <Card>
              <CardTitle><span className="mr-2 text-xs font-semibold text-metab-500">A</span>Utilización de combustibles (kcal/min)</CardTitle>
              <div className="h-56">
                <ResponsiveContainer>
                  <AreaChart data={data} margin={{ left: -10, right: 8 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="currentColor" strokeOpacity={0.1} />
                    {xAxis}
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip labelFormatter={(t) => `t = ${hhmm(Number(t))}`} formatter={(v) => `${fmt(Number(v), 2)} kcal/min`} contentStyle={{ borderRadius: 12, fontSize: 12 }} />
                    <Legend wrapperStyle={{ fontSize: 11 }} verticalAlign="top" />
                    <Area dataKey="cho" stackId="1" name="Carbohidratos" stroke="#f97316" fill="#f97316" fillOpacity={0.5} isAnimationActive={false} />
                    <Area dataKey="grasa" stackId="1" name="Grasas" stroke="#eab308" fill="#eab308" fillOpacity={0.4} isAnimationActive={false} />
                    <Area dataKey="prot" stackId="1" name="Proteínas" stroke="#64748b" fill="#64748b" fillOpacity={0.3} isAnimationActive={false} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </div>

          <Card>
            <CardTitle><span className="mr-2 text-xs font-semibold text-horm-500">B</span>Activación relativa de rutas (0–1)</CardTitle>
            <div className="h-64">
              <ResponsiveContainer>
                <LineChart data={data} margin={{ left: -16, right: 8 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="currentColor" strokeOpacity={0.1} />
                  {xAxis}
                  <YAxis tick={{ fontSize: 11 }} domain={[0, 1]} />
                  <Tooltip labelFormatter={(t) => `t = ${hhmm(Number(t))}`} formatter={(v) => fmt(Number(v), 2)} contentStyle={{ borderRadius: 12, fontSize: 12 }} />
                  <Legend wrapperStyle={{ fontSize: 11 }} verticalAlign="top" />
                  {exArea}
                  {PATHWAY_LINES.map((l) => <Line key={l.key} dataKey={l.key} name={l.label} stroke={l.color} strokeDasharray={l.dash} dot={false} isAnimationActive={false} />)}
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card>
            <CardTitle>Balance de carbohidratos del modelo</CardTitle>
            <table className="w-full text-sm">
              <tbody>
                {[
                  ['Reserva inicial (pool + glucógeno + intestino)', result.balance.initialCarbStoreG],
                  ['+ Gluconeogénesis', result.balance.gluconeogenesisG],
                  ['− Oxidados', result.balance.carbsOxidizedG],
                  ['− Convertidos en lípidos (lipogénesis)', result.balance.lipogenesisCarbG],
                  ['= Reserva final', result.balance.finalCarbStoreG],
                  ['Residuo numérico', result.balance.residualG],
                ].map(([k, v]) => <tr key={k as string} className="border-t border-slate-200/60 dark:border-white/5"><th scope="row" className="py-1.5 text-left font-normal">{k}</th><td className="py-1.5 text-right font-mono tabular-nums">{fmt(v as number, 2)} g</td></tr>)}
              </tbody>
            </table>
            {result.warnings.length > 0 && <div className="mt-3 space-y-2">{result.warnings.map((w) => <Notice key={w} tone="warning">{w}</Notice>)}</div>}
          </Card>
          <EducationalDisclaimer />
        </div>
      </div>
    </div>
  );
}

function ModelPanel() {
  const P = MODEL_PARAMS;
  return (
    <Card className="mb-4">
      <CardTitle icon={<BookOpen className="size-5 text-metab-500" aria-hidden />}>Cómo funciona esta simulación</CardTitle>
      <div className="grid gap-4 text-sm lg:grid-cols-2">
        <div className="space-y-3">
          <p>Sistema de ecuaciones en diferencias resuelto con el método de Euler (Δt = {P.dtMin} min). Cada minuto se calculan flujos (g/min) y se actualizan las reservas. No se usan números aleatorios.</p>
          <div>
            <p className="font-semibold">Clasificación de variables</p>
            <ul className="mt-1 space-y-1">
              <li><Badge tone="blue">A</Badge> Físicas del modelo: glucógeno (g), contenido intestinal (g), oxidación (g/min), gasto (kcal/min).</li>
              <li><Badge tone="violet">B</Badge> Relativas: índice de glucosa (pool/basal), insulina, glucagón y catecolaminas (0–1), activación de rutas (0–1).</li>
              <li><Badge tone="gray">C</Badge> Cualitativa: fase metabólica.</li>
            </ul>
          </div>
          <div>
            <p className="font-semibold">Ecuaciones principales</p>
            <ul className="mt-1 space-y-1 font-mono text-xs">
              <li>dG/dt = Ra + Glucogenólisis_H + GNG − Cerebro − Oxid_sangre − Almac_M − Captación_H − DNL − Glucosuria</li>
              <li>Ra = (Vmax·Intestino/(Km+Intestino)) / (1 + fibra/20)</li>
              <li>dI/dt = (I* − I)/τI ; I* = g_sec·(0,12 + 0,88·σ((d−0,15)/0,12) + incretina + aminoácidos)·(1 − 0,5·C), con d = G/G₀ − 1</li>
              <li>Gasto = REE·MET + TEF ; Oxid_CH = Gasto_periférico·f_CH/4 ; Oxid_grasa = resto/9</li>
              <li>f_CH = 0,1 + 0,6·clamp((I−0,15)/0,6)·min(1,S) − 0,08·K ; f_CH ← f_CH + (0,92 − f_CH)·cruce(intensidad)·disponibilidad_glucógeno</li>
              <li>Balance: Reserva₀ + GNG − Oxidados − DNL − Glucosuria = Reserva_final</li>
            </ul>
          </div>
        </div>
        <div className="space-y-3">
          <p className="font-semibold">Parámetros</p>
          <table className="w-full text-xs">
            <tbody>
              {[
                ['Pool de glucosa de referencia', `${P.glucosePoolGPerKg} g/kg`],
                ['Glucógeno hepático máximo', `${P.liverGlycogenMaxGPerKg} g/kg`],
                ['Glucógeno muscular máximo', `${P.muscleGlycogenMaxGPerKg} g/kg`],
                ['Gasto en reposo', `${P.restingKcalPerKgDay} kcal/kg/día`],
                ['Consumo cerebral de glucosa', `${P.brainGlucoseGMin} g/min`],
                ['Absorción de CH (Vmax, Km)', `${P.carbAbsVmaxGMin} g/min, ${P.carbAbsKmG} g`],
                ['Constantes de tiempo (insulina, glucagón, catecolaminas, cetonas)', `${P.tauInsulinMin}, ${P.tauGlucagonMin}, ${P.tauCatecholMin}, ${P.tauKetoneMin} min`],
                ['Umbral renal del modelo', `índice ${P.renalThresholdIndex}`],
                ['Fracción energética proteica', `${P.proteinEnergyFraction}`],
                ['MET por intensidad', Object.values(INTENSITY).map((x) => x.met).join(' / ')],
              ].map(([k, v]) => <tr key={k} className="border-t border-slate-200/60 dark:border-white/5"><th scope="row" className="py-1 pr-2 text-left font-normal">{k}</th><td className="py-1 text-right font-mono">{v}</td></tr>)}
            </tbody>
          </table>
          <Notice tone="warning" title="Limitaciones">
            Parámetros elegidos para reproducir tendencias cualitativas, no ajustados a datos individuales. No modela la cinética de la insulina plasmática, el ciclo de Cori explícito, la oxidación de cuerpos cetónicos, el almacenamiento de grasa ni la variabilidad interindividual. Los índices relativos no equivalen a concentraciones clínicas. No usar para decisiones de salud.
          </Notice>
        </div>
      </div>
    </Card>
  );
}
