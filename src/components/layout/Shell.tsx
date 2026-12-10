import { useEffect, useState, type ReactNode } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Atom, Grid3x3, Moon, Sun, SunMoon, X, RefreshCw } from 'lucide-react';
import { NAV, MOBILE_PRIMARY } from './nav';
import { useSettings, useReducedMotion, type Theme } from '@/store/settings';
import { useProgress } from '@/store/progress';
import { applyUpdate, onUpdateAvailable } from '@/pwa/register';

function useApplyTheme() {
  const theme = useSettings((s) => s.theme);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const apply = () => {
      const dark = theme === 'dark' || (theme === 'system' && mq.matches);
      document.documentElement.classList.toggle('dark', dark);
    };
    apply();
    mq.addEventListener?.('change', apply);
    return () => mq.removeEventListener?.('change', apply);
  }, [theme]);
}

const THEME_ORDER: Theme[] = ['system', 'light', 'dark'];
const THEME_LABEL: Record<Theme, string> = { system: 'Tema del sistema', light: 'Tema claro', dark: 'Tema oscuro' };

export function ThemeButton() {
  const { theme, setTheme } = useSettings();
  const Icon = theme === 'light' ? Sun : theme === 'dark' ? Moon : SunMoon;
  const next = THEME_ORDER[(THEME_ORDER.indexOf(theme) + 1) % 3];
  return (
    <button type="button" className="grid size-11 place-items-center rounded-xl text-slate-600 hover:bg-slate-900/5 dark:text-slate-300 dark:hover:bg-white/10" onClick={() => setTheme(next)} aria-label={`${THEME_LABEL[theme]}. Cambiar a ${THEME_LABEL[next].toLowerCase()}`} title={THEME_LABEL[theme]}>
      <Icon className="size-5" aria-hidden />
    </button>
  );
}

export function ModeToggle() {
  const { mode, setMode } = useSettings();
  return (
    <div role="radiogroup" aria-label="Nivel de detalle" className="inline-flex rounded-xl bg-slate-900/5 p-1 text-xs font-semibold dark:bg-white/10">
      {(['principiante', 'universitario'] as const).map((m) => (
        <button key={m} type="button" role="radio" aria-checked={mode === m} onClick={() => setMode(m)} className={`min-h-9 rounded-lg px-3 capitalize transition ${mode === m ? 'bg-white text-slate-900 shadow-sm dark:bg-white/20 dark:text-white' : 'text-slate-500 dark:text-slate-400'}`}>
          {m}
        </button>
      ))}
    </div>
  );
}

function UpdateBanner() {
  const [reg, setReg] = useState<ServiceWorkerRegistration | null>(null);
  useEffect(() => onUpdateAvailable(setReg), []);
  if (!reg) return null;
  return (
    <div role="status" className="fixed inset-x-3 top-3 z-50 mx-auto flex max-w-md items-center gap-3 rounded-2xl bg-slate-900 px-4 py-3 text-sm text-white shadow-xl">
      <RefreshCw className="size-4 shrink-0" aria-hidden />
      <span className="flex-1">Hay una nueva versión del contenido disponible.</span>
      <button className="rounded-lg bg-white/15 px-3 py-1.5 font-semibold" onClick={() => applyUpdate(reg)}>Actualizar</button>
    </div>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  useApplyTheme();
  const reduce = useReducedMotion();
  const location = useLocation();
  const visit = useProgress((s) => s.visit);
  const [moreOpen, setMoreOpen] = useState(false);

  useEffect(() => {
    const base = '/' + (location.pathname.split('/')[1] ?? '');
    visit(base);
    setMoreOpen(false);
    window.scrollTo({ top: 0 });
  }, [location.pathname, visit]);

  useEffect(() => {
    document.documentElement.classList.toggle('reduce-motion', reduce);
  }, [reduce]);

  const groups = Array.from(new Set(NAV.map((n) => n.group)));

  return (
    <div className="min-h-dvh">
      <a href="#contenido" className="sr-only z-50 rounded-lg bg-white px-3 py-2 focus:not-sr-only focus:fixed focus:left-3 focus:top-3">Saltar al contenido</a>
      <UpdateBanner />
      {/* Barra lateral (pantallas grandes) */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-slate-200/70 bg-white/60 backdrop-blur-xl lg:flex dark:border-white/5 dark:bg-white/[0.02]" aria-label="Navegación principal">
        <div className="flex items-center gap-2 px-5 pb-3 pt-5">
          <div className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-metab-500 via-horm-500 to-atp-400 text-white shadow-md"><Atom className="size-5" aria-hidden /></div>
          <div>
            <p className="text-sm font-bold tracking-tight">METABOLIC LAB</p>
            <p className="text-[11px] muted">Laboratorio de energía humana</p>
          </div>
        </div>
        <nav className="flex-1 overflow-y-auto px-3 pb-4">
          {groups.map((g) => (
            <div key={g} className="mt-3">
              <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">{g}</p>
              {NAV.filter((n) => n.group === g).map((n) => (
                <NavLink key={n.to} to={n.to} end={n.to === '/'} className={({ isActive }) => `flex min-h-10 items-center gap-3 rounded-xl px-3 text-sm transition ${isActive ? 'bg-slate-900/[0.06] font-semibold text-slate-900 dark:bg-white/10 dark:text-white' : 'text-slate-600 hover:bg-slate-900/[0.04] dark:text-slate-400 dark:hover:bg-white/5'}`}>
                  <n.icon className={`size-[18px] ${n.color}`} aria-hidden />
                  {n.label}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>
        <div className="flex items-center justify-between border-t border-slate-200/70 px-4 py-3 dark:border-white/5">
          <span className="text-xs muted">Uso educativo</span>
          <ThemeButton />
        </div>
      </aside>

      {/* Barra superior (móvil y tableta) */}
      <header className="sticky top-0 z-20 flex items-center gap-2 border-b border-slate-200/60 bg-[#f5f7fb]/80 px-4 pb-2 pt-[max(0.5rem,env(safe-area-inset-top))] backdrop-blur-xl lg:hidden dark:border-white/5 dark:bg-[#070b14]/80">
        <div className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-metab-500 via-horm-500 to-atp-400 text-white"><Atom className="size-4" aria-hidden /></div>
        <p className="flex-1 text-sm font-bold">METABOLIC LAB</p>
        <ThemeButton />
      </header>

      <main id="contenido" className="mx-auto max-w-6xl px-4 pb-28 pt-4 sm:px-6 lg:ml-64 lg:max-w-none lg:px-10 lg:pb-12 lg:pt-8">
        <div className="mx-auto max-w-6xl">{children}</div>
      </main>

      {/* Navegación inferior (móvil) */}
      <nav aria-label="Navegación inferior" className="safe-bottom fixed inset-x-0 bottom-0 z-30 border-t border-slate-200/70 bg-white/85 backdrop-blur-xl lg:hidden dark:border-white/5 dark:bg-[#0b1220]/85">
        <ul className="mx-auto grid max-w-lg grid-cols-5">
          {MOBILE_PRIMARY.map((to) => {
            const n = NAV.find((x) => x.to === to)!;
            return (
              <li key={to}>
                <NavLink to={to} end={to === '/'} className={({ isActive }) => `flex min-h-14 flex-col items-center justify-center gap-0.5 text-[11px] ${isActive ? 'font-semibold text-metab-600 dark:text-metab-500' : 'text-slate-500'}`}>
                  <n.icon className="size-5" aria-hidden />
                  {n.short}
                </NavLink>
              </li>
            );
          })}
          <li>
            <button type="button" onClick={() => setMoreOpen(true)} aria-haspopup="dialog" aria-expanded={moreOpen} className="flex min-h-14 w-full flex-col items-center justify-center gap-0.5 text-[11px] text-slate-500">
              <Grid3x3 className="size-5" aria-hidden />
              Más
            </button>
          </li>
        </ul>
      </nav>

      {moreOpen && (
        <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true" aria-label="Todos los módulos" onKeyDown={(e) => e.key === 'Escape' && setMoreOpen(false)}>
          <button className="absolute inset-0 bg-black/40" aria-label="Cerrar" onClick={() => setMoreOpen(false)} />
          <div className="safe-bottom absolute inset-x-0 bottom-0 max-h-[80dvh] overflow-y-auto rounded-t-3xl bg-white p-4 dark:bg-[#0f1626]">
            <div className="mb-3 flex items-center justify-between">
              <p className="font-semibold">Todos los módulos</p>
              <button className="grid size-11 place-items-center rounded-xl" onClick={() => setMoreOpen(false)} aria-label="Cerrar menú" autoFocus><X className="size-5" aria-hidden /></button>
            </div>
            <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4">
              {NAV.map((n) => (
                <li key={n.to}>
                  <NavLink to={n.to} end={n.to === '/'} className="flex min-h-20 flex-col items-center justify-center gap-1.5 rounded-2xl bg-slate-100 p-2 text-center text-xs font-medium dark:bg-white/5">
                    <n.icon className={`size-6 ${n.color}`} aria-hidden />
                    {n.short}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
