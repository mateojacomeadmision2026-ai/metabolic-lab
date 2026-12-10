import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PageHeader, Card, CardTitle, LevelBar, Slider, Stat, Notice, fmt } from '@/components/ui';
import { ACTIVITIES, INTENSITY_LABEL, activityKcal, energyProfile, type Intensity } from '@/engine/exercise';

const fmtDur = (s: number) => (s < 60 ? `${s} s` : s < 3600 ? `${Math.round(s / 60)} min` : `${fmt(s / 3600, 1)} h`);
/** Escala logarítmica para el control de duración: 5 s … 4 h. */
const DUR_STEPS = [5, 10, 15, 20, 30, 45, 60, 90, 120, 180, 240, 300, 600, 900, 1200, 1800, 2700, 3600, 5400, 7200, 10800, 14400];

const SYSTEMS = [
  { title: 'Fosfocreatina (PCr)', text: 'PCr + ADP → creatina + ATP (creatina cinasa). Potencia máxima, capacidad para pocos segundos. Se repone en 2–5 min de reposo por vía oxidativa.' },
  { title: 'Glucólisis anaeróbica', text: 'Glucógeno → lactato con 3 ATP por glucosilo. Alta potencia durante ≈ 10 s–2 min. El lactato no es un desecho: se oxida en otras fibras y en el corazón o se convierte en glucosa en el hígado.' },
  { title: 'Fosforilación oxidativa', text: 'Oxidación completa de glucosa, ácidos grasos y cuerpos cetónicos. Menor potencia máxima pero capacidad casi ilimitada; aumenta con el entrenamiento (biogénesis mitocondrial, PGC-1α).' },
  { title: 'Glucógeno muscular', text: 'Reserva local (≈ 300–500 g en un adulto entrenado). Su agotamiento limita los esfuerzos prolongados de intensidad moderada-alta.' },
  { title: 'Lípidos', text: 'Triacilgliceroles intramusculares y ácidos grasos del tejido adiposo. Predominan a intensidades bajas y en esfuerzos muy largos (concepto de cruce).' },
  { title: 'Recuperación', text: 'Resíntesis de PCr (minutos), eliminación del lactato (≈ 30–60 min), resíntesis de glucógeno (≈ 24 h o más, acelerada por carbohidratos e insulina; GLUT4 sigue en membrana tras el ejercicio).' },
];

export default function Sport() {
  const [intensity, setIntensity] = useState<Intensity>(3);
  const [durIdx, setDurIdx] = useState(16);
  const [mass, setMass] = useState(70);
  const [activity, setActivity] = useState<string | null>(null);
  const dur = DUR_STEPS[durIdx];
  const profile = energyProfile(intensity, dur);
  const act = ACTIVITIES.find((a) => a.id === activity);

  const choose = (id: string) => {
    const a = ACTIVITIES.find((x) => x.id === id)!;
    setActivity(id);
    setIntensity(a.intensity);
    const idx = DUR_STEPS.reduce((best, s, i) => (Math.abs(s - a.durationS) < Math.abs(DUR_STEPS[best] - a.durationS) ? i : best), 0);
    setDurIdx(idx);
  };

  return (
    <div>
      <PageHeader eyebrow="Deporte" color="text-cata-600 dark:text-cata-500" title="Metabolismo del ejercicio" description="Qué sistemas energéticos predominan según la intensidad y la duración. Modelo cualitativo: muestra predominio relativo, nunca porcentajes exactos." />
      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Actividades">
        {ACTIVITIES.map((a) => <button key={a.id} className={`btn-ghost !min-h-9 text-xs ${activity === a.id ? '!bg-cata-500 !text-white' : ''}`} aria-pressed={activity === a.id} onClick={() => choose(a.id)}>{a.name}</button>)}
      </div>
      <div className="grid gap-4 lg:grid-cols-[320px_1fr]">
        <Card>
          <CardTitle>Esfuerzo</CardTitle>
          {act && <p className="mb-3 text-sm muted">{act.description}</p>}
          <div className="space-y-4">
            <Slider id="sp-int" label="Intensidad" value={intensity} min={1} max={5} onChange={(v) => { setIntensity(v as Intensity); setActivity(null); }} format={(v) => INTENSITY_LABEL[v as Intensity]} />
            <Slider id="sp-dur" label="Duración" value={durIdx} min={0} max={DUR_STEPS.length - 1} onChange={(v) => { setDurIdx(v); setActivity(null); }} format={(v) => fmtDur(DUR_STEPS[v])} />
            <Slider id="sp-mass" label="Masa corporal" value={mass} min={40} max={120} unit="kg" onChange={setMass} />
          </div>
          {act && (
            <div className="mt-4">
              <Stat tone="orange" label="Gasto aproximado" value={fmt(activityKcal(act.met, mass, dur), 0)} unit="kcal" hint={`MET ${act.met} × ${mass} kg × ${fmt(dur / 3600, 2)} h (Compendio de Actividades Físicas)`} />
            </div>
          )}
        </Card>
        <div className="space-y-4">
          <Card>
            <CardTitle>Predominio de sistemas energéticos</CardTitle>
            <div className="grid gap-3 sm:grid-cols-[180px_1fr] sm:items-center">
              <span className="text-sm font-medium">Fosfocreatina</span><LevelBar level={profile.phosphocreatine} tone="yellow" label="Fosfocreatina" />
              <span className="text-sm font-medium">Glucólisis anaeróbica</span><LevelBar level={profile.glycolysis} tone="orange" label="Glucólisis anaeróbica" />
              <span className="text-sm font-medium">Sistema oxidativo</span><LevelBar level={profile.oxidative} tone="blue" label="Sistema oxidativo" />
              <span className="text-sm font-medium">Producción de lactato</span><LevelBar level={profile.lactate} tone="red" label="Producción de lactato" />
            </div>
            <h3 className="mt-4 text-sm font-semibold">Combustible del sistema oxidativo</h3>
            <div className="mt-2 grid gap-3 sm:grid-cols-[180px_1fr] sm:items-center">
              <span className="text-sm font-medium">Carbohidratos</span><LevelBar level={profile.fuel.carbohydrate} tone="orange" label="Carbohidratos" />
              <span className="text-sm font-medium">Grasas</span><LevelBar level={profile.fuel.fat} tone="yellow" label="Grasas" />
            </div>
            <ul className="mt-3 list-disc pl-5 text-xs muted">{profile.notes.map((n) => <li key={n}>{n}</li>)}</ul>
            <p className="mt-2 text-xs"><Link to="/simulador?preset=carrera" className="font-semibold text-cata-600 dark:text-cata-500">Ver el efecto sobre el glucógeno en el simulador</Link></p>
          </Card>
          <div className="grid gap-3 md:grid-cols-2">
            {SYSTEMS.map((s) => <Card key={s.title}><h2 className="font-semibold">{s.title}</h2><p className="mt-1 text-sm leading-relaxed">{s.text}</p></Card>)}
          </div>
          <Card>
            <CardTitle>Adaptaciones al entrenamiento</CardTitle>
            <ul className="grid gap-2 text-sm sm:grid-cols-2">
              <li><b>Resistencia aeróbica:</b> más mitocondrias y capilares, más enzimas oxidativas, mayor uso de grasas a la misma intensidad absoluta, más glucógeno almacenado.</li>
              <li><b>Fuerza y potencia:</b> hipertrofia (mTORC1), más PCr y enzimas glucolíticas, mejor reclutamiento neuromuscular.</li>
              <li><b>Sensibilidad a la insulina:</b> el ejercicio aumenta la captación de glucosa por GLUT4 independiente de insulina (AMPK, Ca²⁺) durante horas.</li>
              <li><b>Umbral de lactato:</b> se desplaza a intensidades mayores con el entrenamiento aeróbico.</li>
            </ul>
          </Card>
          <Notice>Los niveles son ordinales (mínima, baja, media, alta) y siguen reglas explícitas del modelo (ver docs/MODELOS.md). Las aportaciones reales dependen del entrenamiento, la dieta, el sexo, la edad y el tipo de fibra.</Notice>
        </div>
      </div>
    </div>
  );
}
