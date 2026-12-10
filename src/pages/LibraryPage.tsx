import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { PageHeader, Card, Badge } from '@/components/ui';
import { LIBRARY, type LibraryCategory } from '@/data/library';
import { normalize } from '@/engine/search';

const CATS: { id: LibraryCategory | 'todas'; label: string }[] = [
  { id: 'todas', label: 'Todas' },
  { id: 'enzima', label: 'Enzimas' },
  { id: 'hormona', label: 'Hormonas' },
  { id: 'metabolito', label: 'Metabolitos' },
  { id: 'orgánulo', label: 'Orgánulos' },
  { id: 'ruta', label: 'Rutas' },
  { id: 'órgano', label: 'Órganos' },
  { id: 'concepto', label: 'Conceptos' },
  { id: 'fórmula', label: 'Fórmulas' },
  { id: 'referencia', label: 'Referencias' },
];

export default function LibraryPage() {
  const [params, setParams] = useSearchParams();
  const cat = (params.get('c') ?? 'todas') as LibraryCategory | 'todas';
  const [q, setQ] = useState(params.get('q') ?? '');
  const [limit, setLimit] = useState(40);
  const results = useMemo(() => {
    const nq = normalize(q);
    return LIBRARY.filter((e) => (cat === 'todas' || e.category === cat) && (!nq || normalize(`${e.title} ${e.tags.join(' ')} ${e.body}`).includes(nq))).sort((a, b) => {
      if (!nq) return 0;
      const at = normalize(a.title).includes(nq) ? 0 : 1;
      const bt = normalize(b.title).includes(nq) ? 0 : 1;
      return at - bt;
    });
  }, [q, cat]);
  const setCat = (c: string) => {
    const next = new URLSearchParams(params);
    if (c === 'todas') next.delete('c');
    else next.set('c', c);
    setParams(next, { replace: true });
  };

  return (
    <div>
      <PageHeader eyebrow="Biblioteca científica" title="Biblioteca" description={`${LIBRARY.length} entradas sobre enzimas, hormonas, metabolitos, orgánulos, rutas, conceptos, fórmulas y referencias bibliográficas.`} />
      <div className="relative mb-3">
        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 muted" aria-hidden />
        <label htmlFor="lib-q" className="sr-only">Buscar en la biblioteca</label>
        <input id="lib-q" type="search" className="input !pl-9" placeholder="Buscar: piruvato, PFK-1, cetonas…" value={q} onChange={(e) => { setQ(e.target.value); setLimit(40); }} />
      </div>
      <div className="mb-4 flex gap-1 overflow-x-auto pb-1" role="radiogroup" aria-label="Categoría">
        {CATS.map((c) => <button key={c.id} role="radio" aria-checked={cat === c.id} onClick={() => setCat(c.id)} className={`chip shrink-0 !py-1.5 ${cat === c.id ? 'bg-metab-500 text-white' : 'bg-slate-500/10'}`}>{c.label}</button>)}
      </div>
      <p className="mb-2 text-sm muted" aria-live="polite">{results.length} resultados</p>
      <ul className="grid gap-3 md:grid-cols-2">
        {results.slice(0, limit).map((e) => (
          <li key={`${e.category}-${e.id}`}>
            <Card as="article" className="h-full">
              <div className="flex items-start justify-between gap-2">
                <h2 className="font-semibold">{e.title}</h2>
                <Badge tone="blue">{e.category}</Badge>
              </div>
              <p className="mt-1 text-sm leading-relaxed">{e.body}</p>
              {e.tags.length > 0 && <p className="mt-2 text-xs muted">{e.tags.join(' · ')}</p>}
              {e.links.length > 0 && <div className="mt-2 flex flex-wrap gap-2">{e.links.map((l) => l.to.startsWith('http') ? <a key={l.to} href={l.to} target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-metab-600 underline dark:text-metab-500">{l.label}</a> : <Link key={l.to + l.label} to={l.to} className="text-xs font-semibold text-metab-600 underline dark:text-metab-500">{l.label}</Link>)}</div>}
            </Card>
          </li>
        ))}
      </ul>
      {results.length > limit && <div className="mt-4 text-center"><button className="btn-ghost" onClick={() => setLimit((l) => l + 40)}>Mostrar más</button></div>}
    </div>
  );
}
