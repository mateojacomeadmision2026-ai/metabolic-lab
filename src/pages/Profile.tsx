import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, Lock, RotateCcw } from 'lucide-react';
import { PageHeader, Card, CardTitle, Badge, Stat, Segmented, fmt } from '@/components/ui';
import { computeAchievements, useProgress } from '@/store/progress';
import { useSettings, type Theme } from '@/store/settings';
import { LESSONS } from '@/data/lessons';
import { CASES } from '@/data/cases';
import { QUESTIONS } from '@/data/quiz';
import { topicMastery } from '@/engine/quiz';

const STATUS_TONE = { 'sin datos': 'gray', 'en progreso': 'blue', dominado: 'green', repasar: 'orange' } as const;

export default function Profile() {
  const p = useProgress();
  const settings = useSettings();
  const [confirm, setConfirm] = useState(false);
  const achievements = computeAchievements(p, { lessons: LESSONS.length, cases: CASES.length });
  const mastery = topicMastery(QUESTIONS, p.questionStats);
  const toReview = mastery.filter((m) => m.status === 'repasar');
  const pendingLessons = LESSONS.filter((l) => !p.lessons[l.id]);
  const recs: { label: string; to: string }[] = [
    ...toReview.slice(0, 2).map((m) => ({ label: `Repasar «${m.topic}» con un examen por tema`, to: '/examenes' })),
    ...pendingLessons.slice(0, 2).map((l) => ({ label: `Lección siguiente: ${l.title}`, to: `/academia/${l.id}` })),
    ...(Object.keys(p.cases).length < CASES.length ? [{ label: 'Resolver un caso clínico pendiente', to: '/casos' }] : []),
    ...(p.atpExercisesSolved.length < 5 ? [{ label: 'Practicar cálculos en el motor de ATP', to: '/atp' }] : []),
  ].slice(0, 5);

  return (
    <div>
      <PageHeader eyebrow="Perfil" title="Tu progreso" description="Todo se guarda solo en este dispositivo (almacenamiento local del navegador). No se envía ningún dato a servidores." />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <Stat tone="blue" label="Lecciones completadas" value={`${Object.keys(p.lessons).length}/${LESSONS.length}`} />
        <Stat tone="violet" label="Casos resueltos" value={`${Object.keys(p.cases).length}/${CASES.length}`} />
        <Stat tone="yellow" label="Ejercicios de ATP" value={p.atpExercisesSolved.length} />
        <Stat tone="orange" label="Exámenes realizados" value={p.quizHistory.length} />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card>
          <CardTitle>Recomendaciones</CardTitle>
          {recs.length ? <ul className="space-y-2 text-sm">{recs.map((r) => <li key={r.label}><Link className="font-medium text-metab-600 underline dark:text-metab-500" to={r.to}>{r.label}</Link></li>)}</ul> : <p className="text-sm muted">¡Has completado todo! Repite exámenes para consolidar.</p>}
        </Card>
        <Card>
          <CardTitle>Dominio por tema</CardTitle>
          <ul className="space-y-1.5 text-sm">
            {mastery.map((m) => (
              <li key={m.topic} className="flex items-center justify-between gap-2">
                <span>{m.topic}</span>
                <span className="flex items-center gap-2"><span className="text-xs tabular-nums muted">{m.answered ? `${Math.round(m.accuracy * 100)} %` : '—'}</span><Badge tone={STATUS_TONE[m.status]}>{m.status}</Badge></span>
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <CardTitle>Logros</CardTitle>
          <ul className="grid gap-2 sm:grid-cols-2">
            {achievements.map((a) => (
              <li key={a.id} className={`flex items-start gap-2 rounded-xl p-2 ${a.unlocked ? 'bg-atp-400/15' : 'bg-slate-500/5'}`}>
                {a.unlocked ? <Award className="size-5 shrink-0 text-amber-500" aria-label="Desbloqueado" /> : <Lock className="size-5 shrink-0 muted" aria-label="Bloqueado" />}
                <div className="flex-1">
                  <p className="text-sm font-semibold">{a.title}</p>
                  <p className="text-xs muted">{a.description}</p>
                  {!a.unlocked && <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10" role="progressbar" aria-valuenow={Math.round(a.progress * 100)} aria-valuemin={0} aria-valuemax={100} aria-label={`Progreso de ${a.title}`}><div className="h-full bg-amber-400" style={{ width: `${a.progress * 100}%` }} /></div>}
                </div>
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <CardTitle>Historial de exámenes</CardTitle>
          {p.quizHistory.length === 0 ? <p className="text-sm muted">Aún no has hecho exámenes. <Link className="underline" to="/examenes">Empezar</Link></p> : (
            <ul className="max-h-72 space-y-1 overflow-y-auto text-sm">
              {p.quizHistory.map((q) => (
                <li key={q.id} className="flex justify-between gap-2 border-b border-slate-200/60 py-1 dark:border-white/5">
                  <span>{new Date(q.date).toLocaleDateString('es-ES')} · {q.mode}</span>
                  <span className="font-mono tabular-nums">{fmt(q.score, 1)}/{q.total}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>
        <Card>
          <CardTitle>Preferencias</CardTitle>
          <div className="space-y-3 text-sm">
            <div className="flex flex-wrap items-center justify-between gap-2"><span>Tema</span><Segmented label="Tema" value={settings.theme} onChange={(t: Theme) => settings.setTheme(t)} options={[{ value: 'system', label: 'Sistema' }, { value: 'light', label: 'Claro' }, { value: 'dark', label: 'Oscuro' }]} /></div>
            <div className="flex flex-wrap items-center justify-between gap-2"><span>Nivel de detalle</span><Segmented label="Nivel de detalle" value={settings.mode} onChange={settings.setMode} options={[{ value: 'principiante', label: 'Principiante' }, { value: 'universitario', label: 'Universitario' }]} /></div>
            <label className="flex items-center justify-between gap-2"><span>Reducir animaciones</span><input type="checkbox" checked={settings.reduceMotion} onChange={(e) => settings.setReduceMotion(e.target.checked)} /></label>
            <label className="flex items-center justify-between gap-2"><span>3D en modo bajo rendimiento</span><input type="checkbox" checked={settings.lowPower3D} onChange={(e) => settings.setLowPower3D(e.target.checked)} /></label>
          </div>
        </Card>
        <Card>
          <CardTitle>Datos</CardTitle>
          <p className="text-sm muted">Puedes borrar todo tu progreso de este dispositivo. Esta acción no se puede deshacer.</p>
          {confirm ? (
            <div className="mt-3 flex gap-2">
              <button className="btn-primary !bg-alert-600" onClick={() => { p.reset(); setConfirm(false); }}>Sí, borrar progreso</button>
              <button className="btn-ghost" onClick={() => setConfirm(false)}>Cancelar</button>
            </div>
          ) : <button className="btn-ghost mt-3" onClick={() => setConfirm(true)}><RotateCcw className="size-4" aria-hidden />Reiniciar progreso</button>}
        </Card>
      </div>
    </div>
  );
}
