import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="card mx-auto mt-10 max-w-md text-center">
      <p className="text-4xl font-bold text-metab-500">404</p>
      <h1 className="mt-2 text-lg font-semibold">No encontramos esta página</h1>
      <p className="mt-1 text-sm muted">Puede que el enlace esté incompleto o que el contenido haya cambiado.</p>
      <Link to="/" className="btn-primary mt-4">Volver al inicio</Link>
    </div>
  );
}
