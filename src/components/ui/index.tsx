import type { ReactNode } from 'react';
import { AlertTriangle, Info } from 'lucide-react';

export function PageHeader({ eyebrow, title, description, actions, color = 'text-metab-600 dark:text-metab-500' }: { eyebrow?: string; title: string; description?: ReactNode; actions?: ReactNode; color?: string }) {
  return (
    <header className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-3xl">
        {eyebrow && <p className={`text-xs font-semibold uppercase tracking-wider ${color}`}>{eyebrow}</p>}
        <h1 className="mt-1 text-2xl font-bold sm:text-3xl">{title}</h1>
        {description && <div className="mt-2 text-sm leading-relaxed muted sm:text-base">{description}</div>}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap gap-2">{actions}</div>}
    </header>
  );
}

export function Card({ children, className = '', as: As = 'section', ...rest }: { children: ReactNode; className?: string; as?: 'section' | 'div' | 'article'; 'aria-label'?: string }) {
  return (
    <As className={`card ${className}`} {...rest}>
      {children}
    </As>
  );
}

export function CardTitle({ children, icon, right }: { children: ReactNode; icon?: ReactNode; right?: ReactNode }) {
  return (
    <div className="mb-3 flex items-center gap-2">
      {icon}
      <h2 className="flex-1 text-base font-semibold">{children}</h2>
      {right}
    </div>
  );
}

const TONES = {
  blue: 'bg-metab-500/10 text-metab-600 dark:text-metab-500',
  green: 'bg-ana-500/10 text-ana-600 dark:text-ana-500',
  orange: 'bg-cata-500/10 text-cata-600 dark:text-cata-500',
  violet: 'bg-horm-500/10 text-horm-600 dark:text-horm-500',
  yellow: 'bg-atp-400/15 text-amber-700 dark:text-atp-400',
  red: 'bg-alert-500/10 text-alert-600 dark:text-alert-500',
  gray: 'bg-slate-500/10 text-slate-600 dark:text-slate-300',
} as const;
export type Tone = keyof typeof TONES;

export function Badge({ tone = 'gray', children, className = '' }: { tone?: Tone; children: ReactNode; className?: string }) {
  return <span className={`chip ${TONES[tone]} ${className}`}>{children}</span>;
}

export function Notice({ tone = 'info', children, title }: { tone?: 'info' | 'warning'; children: ReactNode; title?: string }) {
  const warn = tone === 'warning';
  return (
    <div role="note" className={`flex gap-3 rounded-2xl border p-3 text-sm ${warn ? 'border-amber-300/60 bg-amber-50 text-amber-900 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-100' : 'border-metab-500/20 bg-metab-500/5 text-slate-700 dark:text-slate-300'}`}>
      {warn ? <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden /> : <Info className="mt-0.5 size-4 shrink-0 text-metab-500" aria-hidden />}
      <div>
        {title && <p className="font-semibold">{title}</p>}
        <div className="leading-relaxed">{children}</div>
      </div>
    </div>
  );
}

export function EducationalDisclaimer() {
  return (
    <Notice tone="warning" title="Uso exclusivamente educativo">
      Esta aplicación no realiza diagnósticos ni recomienda tratamientos. Las simulaciones son aproximaciones didácticas, no predicciones clínicas validadas. Ante cualquier problema de salud, consulta a profesionales sanitarios.
    </Notice>
  );
}

export function Segmented<T extends string>({ value, onChange, options, label }: { value: T; onChange: (v: T) => void; options: { value: T; label: string }[]; label: string }) {
  return (
    <div role="radiogroup" aria-label={label} className="inline-flex flex-wrap gap-1 rounded-xl bg-slate-900/5 p-1 dark:bg-white/10">
      {options.map((o) => (
        <button key={o.value} type="button" role="radio" aria-checked={value === o.value} onClick={() => onChange(o.value)} className={`min-h-9 rounded-lg px-3 text-xs font-semibold transition sm:text-sm ${value === o.value ? 'bg-white text-slate-900 shadow-sm dark:bg-white/20 dark:text-white' : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'}`}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Slider({ id, label, value, min, max, step = 1, onChange, unit = '', format, hint }: { id: string; label: string; value: number; min: number; max: number; step?: number; onChange: (v: number) => void; unit?: string; format?: (v: number) => string; hint?: string }) {
  const shown = format ? format(value) : `${value}${unit ? ` ${unit}` : ''}`;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-2">
        <label htmlFor={id} className="text-sm font-medium">{label}</label>
        <output htmlFor={id} className="font-mono text-sm tabular-nums text-slate-600 dark:text-slate-300">{shown}</output>
      </div>
      <input id={id} type="range" className="w-full" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} aria-valuetext={shown} />
      {hint && <p className="text-xs muted">{hint}</p>}
    </div>
  );
}

/** Barra ordinal (0–3) para niveles cualitativos: muestra texto además de forma, nunca solo color. */
export function LevelBar({ level, max = 3, tone = 'blue', label }: { level: number; max?: number; tone?: Tone; label: string }) {
  const words = ['mínima', 'baja', 'media', 'alta', 'muy alta'];
  const fill: Record<Tone, string> = { blue: 'bg-metab-500', green: 'bg-ana-500', orange: 'bg-cata-500', violet: 'bg-horm-500', yellow: 'bg-atp-400', red: 'bg-alert-500', gray: 'bg-slate-400' };
  return (
    <div className="flex items-center gap-2" role="img" aria-label={`${label}: participación ${words[Math.round((level / max) * 3)]}`}>
      <div className="flex gap-1" aria-hidden>
        {Array.from({ length: max }, (_, i) => (
          <span key={i} className={`h-2.5 w-6 rounded-full ${i < level ? fill[tone] : 'bg-slate-200 dark:bg-white/10'}`} />
        ))}
      </div>
      <span className="text-xs muted">{words[Math.round((level / max) * 3)]}</span>
    </div>
  );
}

export function Stat({ label, value, unit, tone = 'gray', hint }: { label: string; value: ReactNode; unit?: string; tone?: Tone; hint?: string }) {
  const dot: Record<Tone, string> = { blue: 'bg-metab-500', green: 'bg-ana-500', orange: 'bg-cata-500', violet: 'bg-horm-500', yellow: 'bg-atp-400', red: 'bg-alert-500', gray: 'bg-slate-400' };
  return (
    <div className="rounded-xl bg-slate-900/[0.03] p-3 dark:bg-white/[0.04]">
      <p className="flex items-center gap-1.5 text-xs muted"><span className={`size-2 rounded-full ${dot[tone]}`} aria-hidden />{label}</p>
      <p className="mt-1 text-xl font-semibold tabular-nums">
        {value}
        {unit && <span className="ml-1 text-sm font-normal muted">{unit}</span>}
      </p>
      {hint && <p className="text-[11px] muted">{hint}</p>}
    </div>
  );
}

export function fmt(n: number, digits = 1): string {
  return n.toLocaleString('es-ES', { minimumFractionDigits: 0, maximumFractionDigits: digits });
}
