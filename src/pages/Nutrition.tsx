import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, LineChart } from 'lucide-react';
import { PageHeader, Card, CardTitle, Stat, Badge, Notice, Segmented, fmt } from '@/components/ui';
import { FOODS, FOOD_BY_ID } from '@/data/foods';
import { DIGESTION, absorptionProfile, kcalToKj, kjToKcal, mealTotals, mgdlToMmol, mmolToMgdl, type MealItem } from '@/engine/nutrition';

const GROUPS = Array.from(new Set(FOODS.map((f) => f.group)));

export default function Nutrition() {
  const [items, setItems] = useState<MealItem[]>([{ foodId: 'pan-integral', grams: 60 }, { foodId: FOODS.find((f) => f.group === 'lácteos')?.id ?? FOODS[0].id, grams: 200 }]);
  const [group, setGroup] = useState<string>('todos');
  const [macro, setMacro] = useState<'carbs' | 'protein' | 'fat'>('carbs');
  const totals = useMemo(() => mealTotals(items), [items]);
  const absorption = absorptionProfile(totals);

  const add = (foodId: string) => setItems((it) => (it.some((x) => x.foodId === foodId) ? it : [...it, { foodId, grams: FOOD_BY_ID[foodId].defaultPortion }]));
  const setGrams = (foodId: string, grams: number) => setItems((it) => it.map((x) => (x.foodId === foodId ? { ...x, grams: Math.max(0, Math.min(1000, grams)) } : x)));
  const remove = (foodId: string) => setItems((it) => it.filter((x) => x.foodId !== foodId));
  const simLink = `/simulador?cho=${Math.round(totals.carbs)}&fat=${Math.round(totals.fat)}&prot=${Math.round(totals.protein)}&fib=${Math.round(totals.fiber)}`;
  const shares = [
    { k: 'Carbohidratos', v: totals.energyShare.carbs, c: '#f97316' },
    { k: 'Proteínas', v: totals.energyShare.protein, c: '#16a34a' },
    { k: 'Grasas', v: totals.energyShare.fat, c: '#eab308' },
    { k: 'Fibra', v: totals.energyShare.fiber, c: '#64748b' },
  ];
  const d = DIGESTION[macro];

  return (
    <div>
      <PageHeader eyebrow="Nutrición" color="text-ana-600 dark:text-ana-500" title="Nutrición y metabolismo" description="Construye una comida virtual, calcula su energía con los factores de Atwater y sigue el destino de cada macronutriente desde la digestión hasta su almacenamiento." />
      <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
        <Card>
          <CardTitle>Constructor de comidas</CardTitle>
          <label htmlFor="food-group" className="text-sm font-medium">Grupo de alimentos</label>
          <select id="food-group" className="input mt-1" value={group} onChange={(e) => setGroup(e.target.value)}>
            <option value="todos">Todos</option>
            {GROUPS.map((g) => <option key={g} value={g}>{g}</option>)}
          </select>
          <ul className="mt-3 flex max-h-44 flex-wrap gap-1 overflow-y-auto" aria-label="Alimentos disponibles">
            {FOODS.filter((f) => group === 'todos' || f.group === group).map((f) => (
              <li key={f.id}><button className="chip bg-ana-500/10 text-ana-700 dark:text-ana-500" onClick={() => add(f.id)} disabled={items.some((x) => x.foodId === f.id)}><Plus className="size-3" aria-hidden />{f.name}</button></li>
            ))}
          </ul>
          <h3 className="mt-4 text-sm font-semibold">Tu comida</h3>
          {items.length === 0 && <p className="text-sm muted">Añade alimentos de la lista.</p>}
          <ul className="mt-2 space-y-2">
            {items.map((it) => {
              const f = FOOD_BY_ID[it.foodId];
              return (
                <li key={it.foodId} className="flex items-center gap-2 rounded-xl bg-slate-900/[0.03] p-2 dark:bg-white/[0.04]">
                  <span className="flex-1 text-sm">{f.name}</span>
                  <button className="btn-ghost !min-h-8 !px-2" onClick={() => setGrams(it.foodId, it.grams - 10)} aria-label={`Restar 10 g de ${f.name}`}><Minus className="size-3" /></button>
                  <label className="sr-only" htmlFor={`g-${it.foodId}`}>Gramos de {f.name}</label>
                  <input id={`g-${it.foodId}`} type="number" inputMode="numeric" min={0} max={1000} className="input !w-20 text-right" value={it.grams} onChange={(e) => setGrams(it.foodId, Number(e.target.value) || 0)} />
                  <span className="text-xs muted">g</span>
                  <button className="btn-ghost !min-h-8 !px-2" onClick={() => setGrams(it.foodId, it.grams + 10)} aria-label={`Sumar 10 g de ${f.name}`}><Plus className="size-3" /></button>
                  <button className="btn-ghost !min-h-8 !px-2" onClick={() => remove(it.foodId)} aria-label={`Quitar ${f.name}`}><Trash2 className="size-3" /></button>
                </li>
              );
            })}
          </ul>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardTitle right={<Link to={simLink} className="btn-primary !min-h-9 text-xs"><LineChart className="size-4" aria-hidden />Simular esta comida</Link>}>Balance energético</CardTitle>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              <Stat tone="yellow" label="Energía" value={fmt(totals.kcal, 0)} unit="kcal" hint={`${fmt(totals.kj, 0)} kJ`} />
              <Stat tone="orange" label="Carbohidratos" value={fmt(totals.carbs, 1)} unit="g" hint={`azúcares ${fmt(totals.sugars, 1)} g`} />
              <Stat tone="green" label="Proteínas" value={fmt(totals.protein, 1)} unit="g" />
              <Stat tone="yellow" label="Grasas" value={fmt(totals.fat, 1)} unit="g" />
              <Stat tone="gray" label="Fibra" value={fmt(totals.fiber, 1)} unit="g" />
              <Stat tone="blue" label="Peso total" value={fmt(totals.grams, 0)} unit="g" />
            </div>
            <div className="mt-3 flex h-4 overflow-hidden rounded-full" role="img" aria-label={shares.map((s) => `${s.k} ${Math.round(s.v * 100)} %`).join(', ')}>
              {shares.map((s) => <div key={s.k} style={{ width: `${s.v * 100}%`, background: s.c }} />)}
            </div>
            <ul className="mt-2 flex flex-wrap gap-3 text-xs">{shares.map((s) => <li key={s.k} className="flex items-center gap-1"><span className="size-2.5 rounded-full" style={{ background: s.c }} aria-hidden />{s.k}: {Math.round(s.v * 100)} %</li>)}</ul>
            <details className="mt-3 text-xs muted">
              <summary className="cursor-pointer font-semibold">Cómo se calcula</summary>
              <p className="mt-1">kcal = 4 × carbohidratos disponibles + 4 × proteínas + 9 × grasas + 2 × fibra. 1 kcal = 4,184 kJ. La composición de los alimentos es aproximada (por 100 g) y varía según variedad y cocción.</p>
            </details>
          </Card>
          <Card>
            <CardTitle>Velocidad de absorción (cualitativa)</CardTitle>
            <Badge tone={absorption.label === 'rápida' ? 'orange' : absorption.label === 'lenta' ? 'green' : 'blue'}>{absorption.label}</Badge>
            <ul className="mt-2 list-disc pl-5 text-sm">{absorption.reasons.map((r) => <li key={r}>{r}</li>)}</ul>
            <p className="mt-2 text-xs muted">Descripción orientativa basada en la composición; no predice curvas glucémicas individuales, que dependen de muchos factores personales.</p>
          </Card>
        </div>
      </div>

      <Card className="mt-4">
        <CardTitle right={<Segmented label="Macronutriente" value={macro} onChange={setMacro} options={[{ value: 'carbs', label: 'Carbohidratos' }, { value: 'protein', label: 'Proteínas' }, { value: 'fat', label: 'Grasas' }]} />}>Diagrama de procesamiento</CardTitle>
        <ol className="grid gap-3 md:grid-cols-3 xl:grid-cols-6" aria-label={`Procesamiento de ${d.title.toLowerCase()}`}>
          {d.steps.map((s, i) => (
            <li key={s.site} className="relative rounded-2xl border border-slate-200/70 p-3 text-sm dark:border-white/10">
              <span className="text-xs font-semibold text-ana-600 dark:text-ana-500">Paso {i + 1} · {s.site}</span>
              <p className="mt-1 font-medium">{s.enzymes.join(', ')}</p>
              <p className="mt-1 text-xs muted">{s.description}</p>
            </li>
          ))}
          <li className="rounded-2xl bg-ana-500/10 p-3 text-sm"><span className="text-xs font-semibold">Absorción</span><p className="mt-1 text-xs">{d.absorbed}</p></li>
          <li className="rounded-2xl bg-metab-500/10 p-3 text-sm"><span className="text-xs font-semibold">Transporte</span><p className="mt-1 text-xs">{d.transport}</p></li>
          <li className="rounded-2xl bg-atp-400/15 p-3 text-sm"><span className="text-xs font-semibold">Destino / almacenamiento</span><p className="mt-1 text-xs">{d.storage}</p></li>
        </ol>
      </Card>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <UnitConverter />
        <Notice tone="warning" title="Contenido educativo">
          Esta sección explica procesos fisiológicos generales. No ofrece pautas dietéticas personalizadas ni sustituye el consejo de profesionales de la nutrición o la medicina.
        </Notice>
      </div>
    </div>
  );
}

function UnitConverter() {
  const [mgdl, setMgdl] = useState('90');
  const [kcal, setKcal] = useState('100');
  const g = Number(mgdl.replace(',', '.'));
  const k = Number(kcal.replace(',', '.'));
  return (
    <Card>
      <CardTitle>Conversor de unidades</CardTitle>
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="conv-mg" className="text-sm font-medium">Glucosa (mg/dL)</label>
          <input id="conv-mg" className="input mt-1" inputMode="decimal" value={mgdl} onChange={(e) => setMgdl(e.target.value)} />
          <p className="mt-1 text-sm" aria-live="polite">{Number.isFinite(g) ? `= ${fmt(mgdlToMmol(g), 2)} mmol/L` : 'Valor no válido'}</p>
          <p className="text-xs muted">mmol/L = mg/dL × 10 / 180,16 · {fmt(mmolToMgdl(1), 1)} mg/dL = 1 mmol/L</p>
        </div>
        <div>
          <label htmlFor="conv-kcal" className="text-sm font-medium">Energía (kcal)</label>
          <input id="conv-kcal" className="input mt-1" inputMode="decimal" value={kcal} onChange={(e) => setKcal(e.target.value)} />
          <p className="mt-1 text-sm" aria-live="polite">{Number.isFinite(k) ? `= ${fmt(kcalToKj(k), 1)} kJ` : 'Valor no válido'}</p>
          <p className="text-xs muted">1 kcal = 4,184 kJ · 1 kJ = {fmt(kjToKcal(1), 3)} kcal</p>
        </div>
      </div>
    </Card>
  );
}
