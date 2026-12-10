import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { NAV } from '@/components/layout/nav';
import { Badge, Card, EducationalDisclaimer } from '@/components/ui';
import { useProgress, computeAchievements } from '@/store/progress';
import { LESSONS, LEVELS } from '@/data/lessons';
import { CASES } from '@/data/cases';
import { REACTIONS } from '@/data/reactions';
import { ModeToggle } from '@/components/layout/Shell';
import { useSettings } from '@/store/settings';

const FEATURED = [
  { to: '/atlas', title: 'Atlas metabólico', text: `${REACTIONS.length} reacciones con enzimas, cofactores, regulación y seguimiento del carbono.`, tone: 'from-metab-500/20 to-metab-500/0' },
  { to: '/simulador', title: 'Simulador de homeostasis', text: 'Modelo temporal determinista con balance de masa documentado.', tone: 'from-cata-500/20 to-cata-500/0' },
  { to: '/laboratorio', title: 'Mitocondria 3D', text: 'Cadena respiratoria, gradiente de protones y ATP sintasa, paso a paso.', tone: 'from-atp-400/25 to-atp-400/0' },
  { to: '/atp', title: 'Motor de ATP', text: 'Calcula rendimientos con supuestos modificables y ejercicios resueltos.', tone: 'from-ana-500/20 to-ana-500/0' },
];

export default function Dashboard() {
  const progress = useProgress();
  const mode = useSettings((s) => s.mode);
  const done = Object.keys(progress.lessons).length;
  const next = LESSONS.find((l) => !progress.lessons[l.id]);
  const achievements = computeAchievements(progress, { lessons: LESSONS.length, cases: CASES.length });
  const unlocked = achievements.filter((a) => a.unlocked).length;

  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0f1b33] via-[#151a3a] to-[#06090f] p-6 text-white sm:p-10">
        <div aria-hidden className="pointer-events-none absolute -right-20 -top-24 size-80 rounded-full bg-horm-500/30 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -bottom-24 left-10 size-72 rounded-full bg-metab-500/30 blur-3xl" />
        <div className="relative max-w-2xl">
          <Badge tone="yellow" className="!text-atp-400"><Sparkles className="size-3" aria-hidden />Laboratorio educativo gratuito</Badge>
          <h1 className="mt-3 text-3xl font-bold leading-tight sm:text-5xl">¿Qué le pasa a la energía dentro de tu cuerpo?</h1>
          <p className="mt-3 text-sm text-slate-300 sm:text-lg">Observa, experimenta, cambia variables y formula hipótesis: del ATP a la integración entre órganos, desde el nivel escolar hasta el universitario.</p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link to={next ? `/academia/${next.id}` : '/academia'} className="btn bg-white text-slate-900 hover:bg-slate-100">
              {done ? 'Continuar aprendiendo' : 'Empezar por los fundamentos'} <ArrowRight className="size-4" aria-hidden />
            </Link>
            <Link to="/simulador" className="btn border border-white/20 bg-white/10 text-white hover:bg-white/20">Abrir el simulador</Link>
          </div>
        </div>
      </section>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <h2 className="text-base font-semibold">Tu progreso</h2>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {LEVELS.map((lv) => {
              const lessons = LESSONS.filter((l) => l.level === lv.level);
              const c = lessons.filter((l) => progress.lessons[l.id]).length;
              return (
                <Link key={lv.level} to={`/academia#nivel-${lv.level}`} className="rounded-xl bg-slate-900/[0.03] p-3 transition hover:bg-slate-900/[0.06] dark:bg-white/[0.04] dark:hover:bg-white/[0.08]">
                  <p className="text-xs muted">Nivel {lv.level}</p>
                  <p className="text-sm font-semibold">{lv.title}</p>
                  <div className="mt-2 h-1.5 rounded-full bg-slate-200 dark:bg-white/10" role="progressbar" aria-valuemin={0} aria-valuemax={lessons.length} aria-valuenow={c} aria-label={`Nivel ${lv.level}: ${c} de ${lessons.length} lecciones`}>
                    <div className="h-full rounded-full bg-metab-500" style={{ width: `${(c / lessons.length) * 100}%` }} />
                  </div>
                  <p className="mt-1 text-xs tabular-nums muted">{c}/{lessons.length}</p>
                </Link>
              );
            })}
          </div>
          <p className="mt-3 text-sm muted">
            {done} de {LESSONS.length} lecciones · {Object.keys(progress.cases).length} de {CASES.length} casos · {unlocked} logros desbloqueados. <Link to="/perfil" className="font-semibold text-metab-600 dark:text-metab-500">Ver perfil</Link>
          </p>
        </Card>
        <Card>
          <h2 className="text-base font-semibold">Nivel de detalle</h2>
          <p className="mt-1 text-sm muted">El modo {mode} adapta el atlas, el motor de ATP y las explicaciones.</p>
          <div className="mt-3"><ModeToggle /></div>
          {next && (
            <div className="mt-4 rounded-xl bg-metab-500/5 p-3">
              <p className="text-xs muted">Siguiente lección recomendada</p>
              <Link to={`/academia/${next.id}`} className="font-semibold text-metab-600 dark:text-metab-500">{next.title}</Link>
            </div>
          )}
        </Card>
      </div>

      <section aria-labelledby="destacados">
        <h2 id="destacados" className="mb-3 text-lg font-semibold">Laboratorios interactivos</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED.map((f) => (
            <Link key={f.to} to={f.to} className={`card group bg-gradient-to-br ${f.tone} transition hover:-translate-y-0.5`}>
              <p className="font-semibold">{f.title}</p>
              <p className="mt-1 text-sm muted">{f.text}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-metab-600 dark:text-metab-500">Abrir <ArrowRight className="size-4 transition group-hover:translate-x-0.5" aria-hidden /></span>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="modulos">
        <h2 id="modulos" className="mb-3 text-lg font-semibold">Todos los módulos</h2>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {NAV.filter((n) => n.to !== '/').map((n) => (
            <li key={n.to}>
              <Link to={n.to} className="card flex h-full items-center gap-3 !p-4 transition hover:bg-white dark:hover:bg-white/[0.07]">
                <n.icon className={`size-6 shrink-0 ${n.color}`} aria-hidden />
                <span className="text-sm font-medium">{n.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid gap-3 sm:grid-cols-3" aria-label="Leyenda de colores">
        {[
          ['bg-metab-500', 'Azul', 'metabolismo general'],
          ['bg-ana-500', 'Verde', 'síntesis y anabolismo'],
          ['bg-cata-500', 'Naranja', 'catabolismo'],
          ['bg-horm-500', 'Violeta', 'regulación hormonal'],
          ['bg-atp-400', 'Amarillo', 'ATP y transferencia energética'],
          ['bg-alert-500', 'Rojo', 'alertas y estados patológicos'],
        ].map(([c, n, d]) => (
          <p key={n} className="flex items-center gap-2 text-sm"><span className={`size-3 rounded-full ${c}`} aria-hidden /><strong>{n}:</strong> <span className="muted">{d}</span></p>
        ))}
      </section>

      <EducationalDisclaimer />
    </div>
  );
}
