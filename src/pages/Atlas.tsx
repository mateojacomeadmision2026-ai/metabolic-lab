import { useMemo, useRef, useState, useCallback, type PointerEvent as RPointerEvent, type WheelEvent as RWheelEvent } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Minus, Plus, Maximize2, Search, X, Footprints, Waves, Zap, List, GitCompare } from 'lucide-react';
import { PageHeader, Card, CardTitle, Badge, Segmented, Notice, fmt } from '@/components/ui';
import { ModeToggle } from '@/components/layout/Shell';
import { METABOLITES, METABOLITE_BY_ID } from '@/data/metabolites';
import { REACTIONS, REACTION_BY_ID } from '@/data/reactions';
import { PATHWAYS, PATHWAY_BY_ID } from '@/data/pathways';
import { buildEdges, edgeGeometry, traceCarbon, pathwayStats } from '@/engine/atlas';
import { useSettings, useReducedMotion } from '@/store/settings';
import type { PathwayId, Reaction } from '@/types/domain';

const W = 1600;
const H = 1200;
const ATLAS_PATHWAYS = PATHWAYS.filter((p) => REACTIONS.some((r) => r.pathway === p.id));
const BEGINNER: PathwayId[] = ['glucolisis', 'fermentacion', 'pdh', 'krebs', 'gluconeogenesis', 'glucogenogenesis', 'glucogenolisis', 'betaoxidacion', 'cetogenesis'];
const ROLE_LABEL = { catabolismo: 'Catabolismo', anabolismo: 'Anabolismo', anfibolico: 'Anfibólico', energia: 'Energía' } as const;

type View = { x: number; y: number; w: number; h: number };
const FULL: View = { x: 0, y: 0, w: W, h: H };

function energyLabel(r: Reaction): string {
  return Object.entries(r.energy)
    .filter(([k]) => k !== 'CO2')
    .map(([k, v]) => `${v! > 0 ? '+' : '−'}${Math.abs(v!) === 1 ? '' : Math.abs(v!)}${k}`)
    .join(' ');
}

export default function Atlas() {
  const [params, setParams] = useSearchParams();
  const mode = useSettings((s) => s.mode);
  const reduce = useReducedMotion();
  const initialP = params.get('p') as PathwayId | null;
  const [enabled, setEnabled] = useState<Set<PathwayId>>(() => new Set(initialP ? [initialP] : mode === 'principiante' ? BEGINNER : ATLAS_PATHWAYS.map((p) => p.id)));
  const [selReaction, setSelReaction] = useState<string | null>(params.get('r'));
  const [selMetabolite, setSelMetabolite] = useState<string | null>(params.get('m'));
  const [query, setQuery] = useState('');
  const [view, setView] = useState<View>(FULL);
  const [animate, setAnimate] = useState(false);
  const [showEnergy, setShowEnergy] = useState(true);
  const [trace, setTrace] = useState<string | null>(null);
  const [tab, setTab] = useState<'mapa' | 'lista' | 'comparar'>('mapa');
  const [cmpA, setCmpA] = useState<PathwayId>('glucolisis');
  const [cmpB, setCmpB] = useState<PathwayId>('gluconeogenesis');
  const svgRef = useRef<SVGSVGElement>(null);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const lastPinch = useRef<number | null>(null);

  const edges = useMemo(() => buildEdges(), []);
  const visibleEdges = edges.filter((e) => enabled.has(e.reaction.pathway));
  const visibleNodes = useMemo(() => {
    const s = new Set<string>();
    for (const e of visibleEdges) {
      s.add(e.from);
      s.add(e.to);
    }
    return s;
  }, [visibleEdges]);
  const traced = useMemo(() => (trace ? traceCarbon(trace, enabled) : null), [trace, enabled]);
  const tracedEdges = useMemo(() => new Set(traced?.steps.map((s) => `${s.reaction.id}:${s.from}>${s.to}`) ?? []), [traced]);

  const reaction = selReaction ? REACTION_BY_ID[selReaction] : null;
  const metabolite = selMetabolite ? METABOLITE_BY_ID[selMetabolite] : null;

  const toggle = (id: PathwayId) =>
    setEnabled((s) => {
      const n = new Set(s);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });

  const zoom = useCallback((factor: number, cx?: number, cy?: number) => {
    setView((v) => {
      const w = Math.min(W * 1.2, Math.max(260, v.w * factor));
      const h = (w * H) / W;
      const px = cx ?? v.x + v.w / 2;
      const py = cy ?? v.y + v.h / 2;
      return { x: px - ((px - v.x) * w) / v.w, y: py - ((py - v.y) * h) / v.h, w, h };
    });
  }, []);

  const toSvg = (clientX: number, clientY: number) => {
    const r = svgRef.current!.getBoundingClientRect();
    return { x: view.x + ((clientX - r.left) / r.width) * view.w, y: view.y + ((clientY - r.top) / r.height) * view.h };
  };

  const onWheel = (e: RWheelEvent<SVGSVGElement>) => {
    const p = toSvg(e.clientX, e.clientY);
    zoom(e.deltaY > 0 ? 1.12 : 1 / 1.12, p.x, p.y);
  };
  const onPointerDown = (e: RPointerEvent<SVGSVGElement>) => {
    if ((e.target as Element).closest('[data-interactive]')) return;
    (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
  };
  const onPointerMove = (e: RPointerEvent<SVGSVGElement>) => {
    const prev = pointers.current.get(e.pointerId);
    if (!prev) return;
    const rect = svgRef.current!.getBoundingClientRect();
    if (pointers.current.size === 1) {
      const dx = ((e.clientX - prev.x) / rect.width) * view.w;
      const dy = ((e.clientY - prev.y) / rect.height) * view.h;
      setView((v) => ({ ...v, x: v.x - dx, y: v.y - dy }));
    }
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      if (lastPinch.current) {
        const c = toSvg((a.x + b.x) / 2, (a.y + b.y) / 2);
        zoom(lastPinch.current / dist, c.x, c.y);
      }
      lastPinch.current = dist;
    }
  };
  const onPointerUp = (e: RPointerEvent<SVGSVGElement>) => {
    pointers.current.delete(e.pointerId);
    if (pointers.current.size < 2) lastPinch.current = null;
  };

  const focusMetabolite = (id: string) => {
    const m = METABOLITE_BY_ID[id];
    if (!m) return;
    setSelMetabolite(id);
    setSelReaction(null);
    const w = 700;
    const h = (w * H) / W;
    setView({ x: (m.x ?? 0) - w / 2, y: (m.y ?? 0) - h / 2, w, h });
    const owning = REACTIONS.find((r) => r.substrates.includes(id) || r.products.includes(id));
    if (owning && !visibleNodes.has(id)) setEnabled((s) => new Set([...s, owning.pathway]));
  };

  const matches = query.trim().length >= 2 ? METABOLITES.filter((m) => m.name.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').includes(query.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''))).slice(0, 6) : [];
  const uni = mode === 'universitario';

  const selectReaction = (id: string) => {
    setSelReaction(id);
    setSelMetabolite(null);
    setParams((p) => {
      p.set('r', id);
      p.delete('m');
      return p;
    }, { replace: true });
  };

  return (
    <div>
      <PageHeader eyebrow="Atlas metabólico interactivo" title="Mapa de rutas del metabolismo energético" description={`${REACTIONS.length} reacciones y ${METABOLITES.length} metabolitos en citosol y mitocondria. Toca una flecha para ver la reacción o un metabolito para sus conexiones.`} actions={<ModeToggle />} />

      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Segmented label="Vista" value={tab} onChange={setTab} options={[{ value: 'mapa', label: 'Mapa' }, { value: 'lista', label: 'Lista accesible' }, { value: 'comparar', label: 'Comparar rutas' }]} />
      </div>

      {tab !== 'comparar' && (
        <Card className="mb-3 !p-3" aria-label="Filtros por ruta">
          <div className="flex flex-wrap gap-1.5">
            {ATLAS_PATHWAYS.map((p) => {
              const on = enabled.has(p.id);
              return (
                <button key={p.id} type="button" aria-pressed={on} onClick={() => toggle(p.id)} className={`chip min-h-8 border transition ${on ? 'border-transparent text-white' : 'border-slate-200 bg-transparent text-slate-500 dark:border-white/10'}`} style={on ? { background: p.color } : undefined}>
                  {on ? '✓ ' : ''}{p.shortName}
                </button>
              );
            })}
            <button className="chip min-h-8 text-metab-600 dark:text-metab-500" onClick={() => setEnabled(new Set(ATLAS_PATHWAYS.map((p) => p.id)))}>Todas</button>
            <button className="chip min-h-8 muted" onClick={() => setEnabled(new Set())}>Ninguna</button>
          </div>
        </Card>
      )}

      {tab === 'mapa' && (
        <div className="grid gap-3 lg:grid-cols-[1fr_340px]">
          <div className="card relative !p-0 overflow-hidden">
            <div className="absolute left-2 right-2 top-2 z-10 flex flex-wrap items-start gap-2">
              <div className="relative min-w-48 flex-1 sm:max-w-xs">
                <Search className="pointer-events-none absolute left-3 top-3 size-4 text-slate-400" aria-hidden />
                <input className="input pl-9" placeholder="Buscar metabolito…" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Buscar metabolito" />
                {matches.length > 0 && (
                  <ul className="absolute inset-x-0 top-12 z-20 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg dark:border-white/10 dark:bg-[#111a2c]">
                    {matches.map((m) => <li key={m.id}><button className="w-full px-3 py-2 text-left text-sm hover:bg-slate-100 dark:hover:bg-white/10" onClick={() => { focusMetabolite(m.id); setQuery(''); }}>{m.name}</button></li>)}
                  </ul>
                )}
              </div>
              <div className="ml-auto flex gap-1 rounded-xl bg-white/90 p-1 shadow-sm dark:bg-[#111a2c]/90">
                <button className="grid size-9 place-items-center rounded-lg hover:bg-slate-100 dark:hover:bg-white/10" onClick={() => zoom(1 / 1.3)} aria-label="Acercar"><Plus className="size-4" aria-hidden /></button>
                <button className="grid size-9 place-items-center rounded-lg hover:bg-slate-100 dark:hover:bg-white/10" onClick={() => zoom(1.3)} aria-label="Alejar"><Minus className="size-4" aria-hidden /></button>
                <button className="grid size-9 place-items-center rounded-lg hover:bg-slate-100 dark:hover:bg-white/10" onClick={() => setView(FULL)} aria-label="Ver mapa completo"><Maximize2 className="size-4" aria-hidden /></button>
                <button className={`grid size-9 place-items-center rounded-lg ${animate ? 'bg-metab-500 text-white' : 'hover:bg-slate-100 dark:hover:bg-white/10'}`} onClick={() => setAnimate((v) => !v)} aria-pressed={animate} aria-label="Animar flujo metabólico" disabled={reduce} title={reduce ? 'Animación desactivada por la preferencia de movimiento reducido' : 'Animar flujo'}><Waves className="size-4" aria-hidden /></button>
                <button className={`grid size-9 place-items-center rounded-lg ${showEnergy ? 'bg-atp-400 text-amber-950' : 'hover:bg-slate-100 dark:hover:bg-white/10'}`} onClick={() => setShowEnergy((v) => !v)} aria-pressed={showEnergy} aria-label="Mostrar ATP, NADH y FADH2"><Zap className="size-4" aria-hidden /></button>
              </div>
            </div>
            <svg ref={svgRef} viewBox={`${view.x} ${view.y} ${view.w} ${view.h}`} className="block h-[62vh] min-h-[420px] w-full touch-none select-none bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.06),transparent_60%)]" role="img" aria-label="Mapa metabólico. Use la vista de lista para una alternativa textual." onWheel={onWheel} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp}>
              <defs>
                {ATLAS_PATHWAYS.map((p) => (
                  <g key={p.id}>
                    <marker id={`arr-${p.id}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill={p.color} /></marker>
                  </g>
                ))}
              </defs>
              {/* Compartimentos */}
              <text x="24" y="40" className="fill-slate-400 text-[22px] font-semibold">CITOSOL</text>
              <rect x="680" y="600" width="900" height="590" rx="80" className="fill-metab-500/[0.05] stroke-metab-500/40" strokeWidth="3" strokeDasharray="10 6" />
              <rect x="694" y="614" width="872" height="562" rx="70" className="fill-none stroke-metab-500/25" strokeWidth="2" />
              <text x="1360" y="640" className="fill-metab-500/70 text-[20px] font-semibold">MITOCONDRIA · matriz</text>
              <text x="40" y="1185" className="fill-slate-400 text-[16px]">RE: glucosa-6-fosfatasa, HMG-CoA reductasa</text>

              {/* Aristas */}
              {visibleEdges.map((e) => {
                const a = METABOLITE_BY_ID[e.from];
                const b = METABOLITE_BY_ID[e.to];
                const g = edgeGeometry(a.x!, a.y!, b.x!, b.y!, e.offset);
                const p = PATHWAY_BY_ID[e.reaction.pathway];
                const selected = selReaction === e.reaction.id;
                const dim = (traced && !tracedEdges.has(e.key)) || (selMetabolite && e.from !== selMetabolite && e.to !== selMetabolite);
                return (
                  <g key={e.key} data-interactive role="button" tabIndex={0} aria-label={`${e.reaction.enzyme}: ${a.name} ${e.reaction.reversible ? 'reversible a' : 'a'} ${b.name}`} onClick={() => selectReaction(e.reaction.id)} onKeyDown={(k) => (k.key === 'Enter' || k.key === ' ') && selectReaction(e.reaction.id)} className="cursor-pointer outline-none" opacity={dim ? 0.15 : 1}>
                    <path d={g.d} stroke="transparent" strokeWidth="22" fill="none" />
                    <path d={g.d} stroke={p.color} strokeWidth={selected ? 7 : e.reaction.reversible ? 2.5 : 4.5} fill="none" markerEnd={`url(#arr-${p.id})`} markerStart={e.reaction.reversible ? `url(#arr-${p.id})` : undefined} className={animate && !reduce ? 'flow-anim' : undefined} strokeLinecap="round" />
                    {uni && <text x={g.mx} y={g.my - 6} textAnchor="middle" className="pointer-events-none fill-slate-500 text-[11px] italic dark:fill-slate-400">{e.reaction.enzyme.length > 28 ? e.reaction.enzyme.slice(0, 26) + '…' : e.reaction.enzyme}</text>}
                    {showEnergy && energyLabel(e.reaction) && e.from === e.reaction.substrates[0] && e.to === e.reaction.products[0] && (
                      <g transform={`translate(${g.mx},${g.my + (uni ? 10 : 0)})`} className="pointer-events-none">
                        <rect x={-energyLabel(e.reaction).length * 3.6 - 6} y={-10} width={energyLabel(e.reaction).length * 7.2 + 12} height={20} rx={10} className="fill-atp-400/90" />
                        <text textAnchor="middle" y={4} className="fill-amber-950 text-[11px] font-bold">{energyLabel(e.reaction)}</text>
                      </g>
                    )}
                  </g>
                );
              })}

              {/* Nodos */}
              {METABOLITES.filter((m) => visibleNodes.has(m.id)).map((m) => {
                const sel = selMetabolite === m.id;
                const inTrace = traced?.nodes.has(m.id);
                const dim = traced && !inTrace;
                const label = m.name.length > 22 && !uni ? m.name.slice(0, 20) + '…' : m.name;
                const wBox = Math.max(70, label.length * 7.4 + 20);
                return (
                  <g key={m.id} transform={`translate(${m.x},${m.y})`} data-interactive role="button" tabIndex={0} aria-label={`${m.name}, ${m.carbons} carbonos`} onClick={() => { setSelMetabolite(m.id); setSelReaction(null); }} onKeyDown={(k) => (k.key === 'Enter' || k.key === ' ') && setSelMetabolite(m.id)} className="cursor-pointer" opacity={dim ? 0.25 : 1}>
                    <rect x={-wBox / 2} y={-16} width={wBox} height={32} rx={16} className={`${sel ? 'fill-metab-600 stroke-metab-600' : inTrace ? 'fill-atp-400 stroke-amber-500' : 'fill-white stroke-slate-300 dark:fill-[#141d31] dark:stroke-white/20'}`} strokeWidth={2} />
                    <text textAnchor="middle" y={5} className={`text-[13px] font-semibold ${sel ? 'fill-white' : inTrace ? 'fill-amber-950' : 'fill-slate-800 dark:fill-slate-100'}`}>{label}</text>
                    {(uni || inTrace) && (
                      <g transform={`translate(${wBox / 2 - 2},-16)`}>
                        <circle r={11} className="fill-slate-800 dark:fill-slate-200" />
                        <text textAnchor="middle" y={4} className="fill-white text-[10px] font-bold dark:fill-slate-900">{m.carbons}C</text>
                      </g>
                    )}
                  </g>
                );
              })}
            </svg>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-slate-200/60 px-3 py-2 text-xs muted dark:border-white/5">
              <span className="flex items-center gap-1"><svg width="34" height="8" aria-hidden><line x1="0" y1="4" x2="26" y2="4" stroke="currentColor" strokeWidth="4" /><path d="M26,0 L34,4 L26,8z" fill="currentColor" /></svg> Irreversible (trazo grueso, una punta)</span>
              <span className="flex items-center gap-1"><svg width="34" height="8" aria-hidden><path d="M8,0 L0,4 L8,8z" fill="currentColor" /><line x1="8" y1="4" x2="26" y2="4" stroke="currentColor" strokeWidth="2" /><path d="M26,0 L34,4 L26,8z" fill="currentColor" /></svg> Reversible (trazo fino, dos puntas)</span>
              <span>Arrastra para desplazar · rueda o pellizco para zoom</span>
            </div>
          </div>

          <aside className="space-y-3" aria-live="polite">
            {reaction && <ReactionPanel r={reaction} onClose={() => setSelReaction(null)} onMetabolite={focusMetabolite} />}
            {metabolite && !reaction && (
              <Card>
                <CardTitle right={<button aria-label="Cerrar" onClick={() => setSelMetabolite(null)}><X className="size-4" aria-hidden /></button>}>{metabolite.name}</CardTitle>
                <div className="flex flex-wrap gap-1"><Badge tone="blue">{metabolite.kind}</Badge><Badge tone="gray">{metabolite.carbons} C</Badge>{metabolite.formula && <Badge tone="gray">{metabolite.formula}</Badge>}</div>
                <p className="mt-2 text-sm">{metabolite.description}</p>
                <p className="mt-3 text-xs font-semibold uppercase muted">Se forma en</p>
                <ul className="text-sm">{REACTIONS.filter((r) => r.products.includes(metabolite.id)).map((r) => <li key={r.id}><button className="text-left text-metab-600 hover:underline dark:text-metab-500" onClick={() => selectReaction(r.id)}>{r.enzyme}</button></li>)}</ul>
                <p className="mt-2 text-xs font-semibold uppercase muted">Se consume en</p>
                <ul className="text-sm">{REACTIONS.filter((r) => r.substrates.includes(metabolite.id)).map((r) => <li key={r.id}><button className="text-left text-metab-600 hover:underline dark:text-metab-500" onClick={() => selectReaction(r.id)}>{r.enzyme}</button></li>)}</ul>
                <button className="btn-ghost mt-3 w-full" onClick={() => setTrace(metabolite.id)}><Footprints className="size-4" aria-hidden />Seguir sus carbonos</button>
              </Card>
            )}
            {traced && trace && (
              <Card>
                <CardTitle icon={<Footprints className="size-4 text-atp-500" aria-hidden />} right={<button aria-label="Detener seguimiento" onClick={() => setTrace(null)}><X className="size-4" aria-hidden /></button>}>Seguimiento del carbono</CardTitle>
                <p className="text-sm muted">Desde {METABOLITE_BY_ID[trace].name} ({METABOLITE_BY_ID[trace].carbons} C), siguiendo las rutas activas.</p>
                <ol className="mt-2 max-h-72 space-y-1 overflow-y-auto text-sm">
                  {traced.steps.map((s) => (
                    <li key={`${s.reaction.id}-${s.to}`} className="flex gap-2"><span className="font-mono text-xs muted">{s.depth}</span><span>{METABOLITE_BY_ID[s.from].name} ({s.carbonsFrom}C) → {METABOLITE_BY_ID[s.to].name} ({s.carbonsTo}C){s.co2 ? <Badge tone="orange" className="ml-1">−{s.co2} CO2</Badge> : null}</span></li>
                  ))}
                </ol>
                <p className="mt-2 text-xs muted">Los cambios de número de carbonos sin CO2 corresponden a escisiones (aldolasa), condensaciones (citrato sintasa) o ciclos (β-oxidación: cada vuelta libera 2 C como acetil-CoA).</p>
              </Card>
            )}
            {!reaction && !metabolite && !traced && (
              <Card>
                <CardTitle>Cómo usar el atlas</CardTitle>
                <ul className="space-y-1.5 text-sm muted">
                  <li>• Filtra rutas con los botones superiores.</li>
                  <li>• Busca un metabolito para centrar el mapa.</li>
                  <li>• Selecciona un metabolito y pulsa «Seguir sus carbonos».</li>
                  <li>• El rayo muestra ATP, NADH, FADH2, GTP y NADPH por reacción.</li>
                  <li>• Modo universitario: enzimas sobre las flechas y número de carbonos.</li>
                </ul>
              </Card>
            )}
            <Notice>El mapa muestra conexiones y estequiometría, no velocidades: sin un modelo cinético explícito no se simulan flujos reales. La animación es solo indicativa del sentido.</Notice>
          </aside>
        </div>
      )}

      {tab === 'lista' && (
        <Card className="overflow-x-auto !p-0">
          <table className="w-full min-w-[720px] text-left text-sm">
            <caption className="sr-only">Reacciones de las rutas seleccionadas</caption>
            <thead className="text-xs uppercase muted"><tr><th className="p-3">Ruta</th><th className="p-3">Reacción</th><th className="p-3">Enzima</th><th className="p-3">Tipo</th><th className="p-3">Compartimento</th><th className="p-3">Portadores</th></tr></thead>
            <tbody>
              {REACTIONS.filter((r) => enabled.has(r.pathway)).map((r) => (
                <tr key={r.id} className="border-t border-slate-200/60 dark:border-white/5">
                  <td className="p-3"><span className="inline-block size-2 rounded-full" style={{ background: PATHWAY_BY_ID[r.pathway].color }} aria-hidden /> {PATHWAY_BY_ID[r.pathway].shortName}</td>
                  <td className="p-3">{r.substrates.map((m) => METABOLITE_BY_ID[m].name).join(' + ')} {r.reversible ? '⇌' : '→'} {r.products.map((m) => METABOLITE_BY_ID[m].name).join(' + ')}</td>
                  <td className="p-3 italic">{r.enzyme}</td>
                  <td className="p-3">{r.reversible ? 'Reversible' : 'Irreversible'}</td>
                  <td className="p-3">{r.compartment}</td>
                  <td className="p-3 font-mono text-xs">{energyLabel(r) || '—'}{r.energy.CO2 ? ` +${r.energy.CO2}CO2` : ''}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      {tab === 'comparar' && <Compare a={cmpA} b={cmpB} setA={setCmpA} setB={setCmpB} />}
    </div>
  );
}

function ReactionPanel({ r, onClose, onMetabolite }: { r: Reaction; onClose: () => void; onMetabolite: (id: string) => void }) {
  const p = PATHWAY_BY_ID[r.pathway];
  return (
    <Card>
      <CardTitle right={<button aria-label="Cerrar" onClick={onClose}><X className="size-4" aria-hidden /></button>}>{r.enzyme.charAt(0).toUpperCase() + r.enzyme.slice(1)}</CardTitle>
      <div className="flex flex-wrap gap-1">
        <span className="chip text-white" style={{ background: p.color }}>{p.name}{r.step ? ` · paso ${r.step}` : ''}</span>
        <Badge tone={r.reversible ? 'gray' : 'orange'}>{r.reversible ? '⇌ Reversible' : '→ Irreversible'}</Badge>
      </div>
      <dl className="mt-3 space-y-2 text-sm">
        <div><dt className="text-xs font-semibold uppercase muted">Sustrato(s)</dt><dd>{r.substrates.map((m) => <button key={m} className="mr-2 text-metab-600 hover:underline dark:text-metab-500" onClick={() => onMetabolite(m)}>{METABOLITE_BY_ID[m].name}</button>)}</dd></div>
        <div><dt className="text-xs font-semibold uppercase muted">Producto(s)</dt><dd>{r.products.map((m) => <button key={m} className="mr-2 text-metab-600 hover:underline dark:text-metab-500" onClick={() => onMetabolite(m)}>{METABOLITE_BY_ID[m].name}</button>)}</dd></div>
        <div><dt className="text-xs font-semibold uppercase muted">Dirección</dt><dd>{r.reversible ? 'Cercana al equilibrio: el sentido depende de las concentraciones.' : 'Lejos del equilibrio en la célula: un solo sentido fisiológico.'}</dd></div>
        <div><dt className="text-xs font-semibold uppercase muted">Cofactores</dt><dd>{r.cofactors.length ? r.cofactors.join(', ') : '—'}</dd></div>
        <div><dt className="text-xs font-semibold uppercase muted">Compartimento</dt><dd>{r.compartment}</dd></div>
        <div><dt className="text-xs font-semibold uppercase muted">Balance energético</dt><dd>{energyLabel(r) || 'Sin cambio en portadores'}{r.energy.CO2 ? ` · libera ${r.energy.CO2} CO2` : ''}{r.deltaG0 !== undefined ? ` · ΔG°′ ≈ ${fmt(r.deltaG0)} kJ/mol` : ''}</dd></div>
        {r.regulation && <div><dt className="text-xs font-semibold uppercase muted">Regulación</dt><dd>{r.regulation}</dd></div>}
        <div><dt className="text-xs font-semibold uppercase muted">Contexto fisiológico</dt><dd>{r.context}</dd></div>
      </dl>
      <Link to={`/biblioteca?q=${encodeURIComponent(r.enzyme)}`} className="mt-3 inline-block text-sm font-semibold text-metab-600 dark:text-metab-500">Buscar en la biblioteca</Link>
    </Card>
  );
}

function Compare({ a, b, setA, setB }: { a: PathwayId; b: PathwayId; setA: (p: PathwayId) => void; setB: (p: PathwayId) => void }) {
  const pa = PATHWAY_BY_ID[a];
  const pb = PATHWAY_BY_ID[b];
  const sa = pathwayStats(a);
  const sb = pathwayStats(b);
  const rows: [string, string, string][] = [
    ['Tipo', ROLE_LABEL[pa.role], ROLE_LABEL[pb.role]],
    ['Compartimentos', pa.compartments.join(', '), pb.compartments.join(', ')],
    ['Reacciones en el atlas', String(sa.reactions), String(sb.reactions)],
    ['Pasos irreversibles', String(sa.irreversible), String(sb.irreversible)],
    ['ATP neto (dibujado)', fmt(sa.ATP), fmt(sb.ATP)],
    ['GTP', fmt(sa.GTP), fmt(sb.GTP)],
    ['NADH', fmt(sa.NADH), fmt(sb.NADH)],
    ['FADH2', fmt(sa.FADH2), fmt(sb.FADH2)],
    ['NADPH', fmt(sa.NADPH), fmt(sb.NADPH)],
    ['CO2', fmt(sa.CO2), fmt(sb.CO2)],
    ['Enzimas reguladas', sa.regulated.join(', ') || '—', sb.regulated.join(', ') || '—'],
    ['Tejidos', pa.tissues.join(', '), pb.tissues.join(', ')],
    ['Ecuación global', pa.netEquation, pb.netEquation],
  ];
  const sel = (v: PathwayId, set: (p: PathwayId) => void, label: string) => (
    <label className="text-sm font-medium">{label}
      <select className="input mt-1" value={v} onChange={(e) => set(e.target.value as PathwayId)}>{PATHWAYS.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select>
    </label>
  );
  return (
    <Card>
      <CardTitle icon={<GitCompare className="size-5 text-metab-500" aria-hidden />}>Comparación entre dos rutas</CardTitle>
      <div className="grid gap-3 sm:grid-cols-2">{sel(a, setA, 'Ruta A')}{sel(b, setB, 'Ruta B')}</div>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[560px] text-sm">
          <thead><tr className="text-left text-xs uppercase muted"><th className="py-2 pr-3">Propiedad</th><th className="py-2 pr-3" style={{ color: pa.color }}>{pa.name}</th><th className="py-2" style={{ color: pb.color }}>{pb.name}</th></tr></thead>
          <tbody>{rows.map(([k, x, y]) => <tr key={k} className="border-t border-slate-200/60 align-top dark:border-white/5"><th scope="row" className="py-2 pr-3 text-left font-medium">{k}</th><td className="py-2 pr-3">{x}</td><td className="py-2">{y}</td></tr>)}</tbody>
        </table>
      </div>
      <p className="mt-3 text-xs muted"><List className="mr-1 inline size-3" aria-hidden />Balances calculados sumando las reacciones de la ruta tal como se dibujan (en glucólisis, los pasos 6–10 cuentan ×2 por glucosa). Para rendimientos completos usa el <Link to="/atp" className="font-semibold text-metab-600 dark:text-metab-500">Motor de ATP</Link>.</p>
    </Card>
  );
}
