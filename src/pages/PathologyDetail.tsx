import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, LineChart } from 'lucide-react';
import { PageHeader, Card, CardTitle, EducationalDisclaimer } from '@/components/ui';
import { PATHOLOGY_BY_ID } from '@/data/pathologies';
import { PATHWAY_BY_ID } from '@/data/pathways';
import { CASES } from '@/data/cases';
import NotFound from './NotFound';

export default function PathologyDetail() {
  const { id = '' } = useParams();
  const p = PATHOLOGY_BY_ID[id];
  if (!p) return <NotFound />;
  const sections: [string, string[]][] = [
    ['Fisiopatología', p.pathophysiology],
    ['Bioquímica', p.biochemistry],
    ['Manifestaciones', p.manifestations],
    ['Estudios de laboratorio habituales', p.labs],
    ['Abordaje general (informativo)', p.management],
  ];
  return (
    <div>
      <Link to="/patologias" className="mb-3 inline-flex items-center gap-1 text-sm muted"><ArrowLeft className="size-4" aria-hidden />Patologías</Link>
      <PageHeader eyebrow="Patología" color="text-alert-600 dark:text-alert-500" title={p.name} description={p.summary} actions={p.simulatorPreset && <Link to={`/simulador?preset=${p.simulatorPreset}`} className="btn-ghost"><LineChart className="size-4" aria-hidden />Explorar en el simulador</Link>} />
      <div className="grid gap-4 lg:grid-cols-2">
        {sections.map(([t, items]) => (
          <Card key={t}>
            <CardTitle>{t}</CardTitle>
            <ul className="list-disc space-y-1 pl-5 text-sm">{items.map((i) => <li key={i}>{i}</li>)}</ul>
          </Card>
        ))}
        <Card>
          <CardTitle>Rutas implicadas</CardTitle>
          <div className="flex flex-wrap gap-1">{p.pathways.map((pw) => <Link key={pw} to={`/atlas?p=${pw}`} className="chip text-white" style={{ background: PATHWAY_BY_ID[pw].color }}>{PATHWAY_BY_ID[pw].name}</Link>)}</div>
          {p.cases.length > 0 && (
            <>
              <h3 className="mt-4 text-sm font-semibold">Casos clínicos relacionados</h3>
              <ul className="mt-1 space-y-1 text-sm">{p.cases.map((c) => { const cs = CASES.find((x) => x.id === c); return cs ? <li key={c}><Link className="underline" to={`/casos/${c}`}>{cs.title}</Link></li> : null; })}</ul>
            </>
          )}
        </Card>
      </div>
      <div className="mt-4"><EducationalDisclaimer /></div>
    </div>
  );
}
