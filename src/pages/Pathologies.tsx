import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHeader, Card, EducationalDisclaimer } from '@/components/ui';
import { PATHOLOGIES } from '@/data/pathologies';

export default function Pathologies() {
  return (
    <div>
      <PageHeader eyebrow="Patologías" color="text-alert-600 dark:text-alert-500" title="Alteraciones del metabolismo" description="Fisiopatología, bioquímica y manifestaciones de enfermedades metabólicas frecuentes y de errores congénitos, con enlaces a las rutas implicadas." />
      <div className="mb-4"><EducationalDisclaimer /></div>
      <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {PATHOLOGIES.map((p) => (
          <li key={p.id}>
            <Link to={`/patologias/${p.id}`} className="block h-full">
              <Card className="h-full transition hover:-translate-y-0.5 hover:shadow-lg">
                <h2 className="font-semibold">{p.name}</h2>
                <p className="mt-1 text-sm muted">{p.summary}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-alert-600 dark:text-alert-500">Ver ficha<ArrowRight className="size-4" aria-hidden /></span>
              </Card>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
