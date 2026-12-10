import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PageHeader, Card, CardTitle, Badge } from '@/components/ui';
import { ORGAN_BY_ID } from '@/data/organs';
import { PATHWAY_BY_ID } from '@/data/pathways';
import { HORMONE_BY_ID } from '@/data/hormones';
import NotFound from './NotFound';

export default function OrganDetail() {
  const { id = '' } = useParams();
  const o = ORGAN_BY_ID[id];
  if (!o) return <NotFound />;
  return (
    <div>
      <Link to="/organos" className="mb-3 inline-flex items-center gap-1 text-sm muted"><ArrowLeft className="size-4" aria-hidden />Explorador de órganos</Link>
      <PageHeader eyebrow="Órgano" title={o.name} description={o.tagline} />
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardTitle>Función metabólica</CardTitle>
          <p className="text-sm leading-relaxed">{o.role}</p>
          {o.stores && <p className="mt-3 text-sm"><b>Reservas:</b> {o.stores}</p>}
          <h3 className="mt-3 text-sm font-semibold">Combustibles</h3>
          <ul className="list-disc pl-5 text-sm">{o.fuels.map((f) => <li key={f}>{f}</li>)}</ul>
        </Card>
        <Card>
          <CardTitle>Rutas y hormonas</CardTitle>
          <div className="flex flex-wrap gap-1">
            {o.pathways.map((p) => <Link key={p} to={`/atlas?p=${p}`} className="chip text-white" style={{ background: PATHWAY_BY_ID[p].color }}>{PATHWAY_BY_ID[p].shortName}</Link>)}
          </div>
          <h3 className="mt-3 text-sm font-semibold">Hormonas que lo regulan</h3>
          <div className="mt-1 flex flex-wrap gap-1">{o.hormones.map((h) => <Link key={h} to={`/endocrino?h=${h}`}><Badge tone="violet">{HORMONE_BY_ID[h]?.name ?? h}</Badge></Link>)}</div>
        </Card>
        <Card className="lg:col-span-2">
          <CardTitle>Comportamiento según el estado</CardTitle>
          <div className="grid gap-3 md:grid-cols-3">
            {[['Alimentado', o.fedState, 'text-ana-600 dark:text-ana-500'], ['Ayuno', o.fastingState, 'text-metab-600 dark:text-metab-500'], ['Ejercicio', o.exerciseState, 'text-cata-600 dark:text-cata-500']].map(([t, d, c]) => (
              <div key={t} className="rounded-xl bg-slate-900/[0.03] p-3 dark:bg-white/[0.04]"><h3 className={`text-sm font-semibold ${c}`}>{t}</h3><p className="mt-1 text-sm leading-relaxed">{d}</p></div>
            ))}
          </div>
        </Card>
        <Card>
          <CardTitle>Intercambios</CardTitle>
          <ul className="space-y-2 text-sm">{o.exports.map((e) => <li key={e.to + e.metabolite}><b>{e.metabolite}</b> → <Link className="underline" to={`/organos/${e.to}`}>{ORGAN_BY_ID[e.to]?.name ?? e.to}</Link><span className="block text-xs muted">{e.context}</span></li>)}</ul>
        </Card>
        <Card>
          <CardTitle>Para recordar</CardTitle>
          <ul className="list-disc space-y-1 pl-5 text-sm">{o.curiosities.map((c) => <li key={c}>{c}</li>)}</ul>
        </Card>
      </div>
    </div>
  );
}
