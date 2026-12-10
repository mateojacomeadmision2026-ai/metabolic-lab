/**
 * Utilidades puras del atlas: grafo de reacciones, seguimiento del carbono y comparación de rutas.
 */
import type { PathwayId, Reaction } from '@/types/domain';
import { REACTIONS } from '@/data/reactions';
import { METABOLITE_BY_ID } from '@/data/metabolites';

export interface Edge {
  key: string;
  reaction: Reaction;
  from: string;
  to: string;
  /** Desplazamiento perpendicular para separar reacciones que unen los mismos nodos. */
  offset: number;
}

export function buildEdges(reactions: Reaction[] = REACTIONS): Edge[] {
  const raw: Omit<Edge, 'offset'>[] = [];
  for (const r of reactions) for (const s of r.substrates) for (const p of r.products) raw.push({ key: `${r.id}:${s}>${p}`, reaction: r, from: s, to: p });
  const groups = new Map<string, number>();
  const counts = new Map<string, number>();
  for (const e of raw) {
    const k = [e.from, e.to].sort().join('|');
    counts.set(k, (counts.get(k) ?? 0) + 1);
  }
  return raw.map((e) => {
    const k = [e.from, e.to].sort().join('|');
    const n = counts.get(k)!;
    const i = groups.get(k) ?? 0;
    groups.set(k, i + 1);
    // Orientación coherente: el signo depende de si la arista va en el sentido «ordenado».
    const dir = e.from < e.to ? 1 : -1;
    const offset = n === 1 ? 0 : (i - (n - 1) / 2) * 34 * dir;
    return { ...e, offset };
  });
}

/** Geometría de una arista curva (Bézier cuadrática) recortada a los bordes de los nodos. */
export function edgeGeometry(x1: number, y1: number, x2: number, y2: number, offset: number, pad = 26) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const cx = (x1 + x2) / 2 + nx * offset;
  const cy = (y1 + y2) / 2 + ny * offset;
  const trim = (px: number, py: number, tx: number, ty: number) => {
    const l = Math.hypot(tx - px, ty - py) || 1;
    return [px + ((tx - px) / l) * pad, py + ((ty - py) / l) * pad] as const;
  };
  const [sx, sy] = trim(x1, y1, cx, cy);
  const [ex, ey] = trim(x2, y2, cx, cy);
  const mx = 0.25 * sx + 0.5 * cx + 0.25 * ex;
  const my = 0.25 * sy + 0.5 * cy + 0.25 * ey;
  return { d: `M${sx},${sy} Q${cx},${cy} ${ex},${ey}`, mx, my };
}

export interface CarbonStep {
  reaction: Reaction;
  from: string;
  to: string;
  carbonsFrom: number;
  carbonsTo: number;
  co2: number;
  depth: number;
}

/**
 * Seguimiento del carbono: recorrido en anchura desde un metabolito siguiendo el sentido de las
 * reacciones activas. Devuelve los pasos alcanzables y los CO2 liberados según el balance de cada reacción.
 */
export function traceCarbon(start: string, enabled: Set<PathwayId>, maxDepth = 12): { nodes: Set<string>; steps: CarbonStep[] } {
  const nodes = new Set([start]);
  const steps: CarbonStep[] = [];
  let frontier = [start];
  for (let depth = 1; depth <= maxDepth && frontier.length; depth++) {
    const next: string[] = [];
    for (const m of frontier) {
      for (const r of REACTIONS) {
        if (!enabled.has(r.pathway) || !r.substrates.includes(m)) continue;
        for (const p of r.products) {
          if (nodes.has(p)) continue;
          const cf = METABOLITE_BY_ID[m]?.carbons ?? 0;
          const ct = METABOLITE_BY_ID[p]?.carbons ?? 0;
          if (ct === 0) continue; // productos sin carbono (NH4+) no transportan el esqueleto
          nodes.add(p);
          next.push(p);
          steps.push({ reaction: r, from: m, to: p, carbonsFrom: cf, carbonsTo: ct, co2: r.energy.CO2 ?? 0, depth });
        }
      }
    }
    frontier = next;
  }
  return { nodes, steps };
}

export interface PathwayStats {
  reactions: number;
  irreversible: number;
  ATP: number;
  GTP: number;
  NADH: number;
  FADH2: number;
  NADPH: number;
  CO2: number;
  compartments: string[];
  regulated: string[];
}

/**
 * Balance de portadores de una ruta tal como está dibujada. En la glucólisis, los pasos 6–10
 * se cuentan dos veces (dos triosas por glucosa) para expresar el balance por glucosa.
 */
export function pathwayStats(id: PathwayId): PathwayStats {
  const rs = REACTIONS.filter((r) => r.pathway === id);
  const mult = (r: Reaction) => (id === 'glucolisis' && (r.step ?? 0) >= 6 ? 2 : 1);
  const sum = (k: keyof Reaction['energy']) => rs.reduce((a, r) => a + (r.energy[k] ?? 0) * mult(r), 0);
  return {
    reactions: rs.length,
    irreversible: rs.filter((r) => !r.reversible).length,
    ATP: sum('ATP'),
    GTP: sum('GTP'),
    NADH: sum('NADH'),
    FADH2: sum('FADH2'),
    NADPH: sum('NADPH'),
    CO2: sum('CO2'),
    compartments: Array.from(new Set(rs.map((r) => r.compartment))),
    regulated: rs.filter((r) => r.regulation).map((r) => r.enzyme),
  };
}
