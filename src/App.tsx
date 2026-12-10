import { lazy, Suspense, Component, type ReactNode } from 'react';
import { HashRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { Shell } from '@/components/layout/Shell';
import { useReducedMotion } from '@/store/settings';
import Dashboard from '@/pages/Dashboard';

const Academy = lazy(() => import('@/pages/Academy'));
const LessonPage = lazy(() => import('@/pages/LessonPage'));
const Atlas = lazy(() => import('@/pages/Atlas'));
const AtpEngine = lazy(() => import('@/pages/AtpEngine'));
const Simulator = lazy(() => import('@/pages/Simulator'));
const MitoLab = lazy(() => import('@/pages/MitoLab'));
const Endocrine = lazy(() => import('@/pages/Endocrine'));
const Organs = lazy(() => import('@/pages/Organs'));
const OrganDetail = lazy(() => import('@/pages/OrganDetail'));
const Nutrition = lazy(() => import('@/pages/Nutrition'));
const Sport = lazy(() => import('@/pages/Sport'));
const States = lazy(() => import('@/pages/States'));
const Pathologies = lazy(() => import('@/pages/Pathologies'));
const PathologyDetail = lazy(() => import('@/pages/PathologyDetail'));
const Cases = lazy(() => import('@/pages/Cases'));
const CaseDetail = lazy(() => import('@/pages/CaseDetail'));
const LibraryPage = lazy(() => import('@/pages/LibraryPage'));
const Exams = lazy(() => import('@/pages/Exams'));
const Profile = lazy(() => import('@/pages/Profile'));
const Tutor = lazy(() => import('@/pages/Tutor'));
const NotFound = lazy(() => import('@/pages/NotFound'));

function Loading() {
  return (
    <div className="grid min-h-[40vh] place-items-center" role="status" aria-live="polite">
      <div className="flex items-center gap-3 text-sm muted">
        <span className="size-4 animate-spin rounded-full border-2 border-metab-500 border-t-transparent" aria-hidden />
        Cargando módulo…
      </div>
    </div>
  );
}

class ErrorBoundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  override state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) {
    return { error };
  }
  override render() {
    if (this.state.error)
      return (
        <div className="card mx-auto mt-10 max-w-lg text-center">
          <h1 className="text-lg font-semibold">Algo no ha funcionado</h1>
          <p className="mt-2 text-sm muted">{this.state.error.message}</p>
          <button className="btn-primary mt-4" onClick={() => location.reload()}>Recargar</button>
        </div>
      );
    return this.props.children;
  }
}

function Routed() {
  const reduce = useReducedMotion();
  return (
    <MotionConfig reducedMotion={reduce ? 'always' : 'user'}>
      <Shell>
        <ErrorBoundary>
          <Suspense fallback={<Loading />}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/academia" element={<Academy />} />
              <Route path="/academia/:id" element={<LessonPage />} />
              <Route path="/atlas" element={<Atlas />} />
              <Route path="/atp" element={<AtpEngine />} />
              <Route path="/simulador" element={<Simulator />} />
              <Route path="/laboratorio" element={<MitoLab />} />
              <Route path="/endocrino" element={<Endocrine />} />
              <Route path="/organos" element={<Organs />} />
              <Route path="/organos/:id" element={<OrganDetail />} />
              <Route path="/nutricion" element={<Nutrition />} />
              <Route path="/deporte" element={<Sport />} />
              <Route path="/estados" element={<States />} />
              <Route path="/patologias" element={<Pathologies />} />
              <Route path="/patologias/:id" element={<PathologyDetail />} />
              <Route path="/casos" element={<Cases />} />
              <Route path="/casos/:id" element={<CaseDetail />} />
              <Route path="/biblioteca" element={<LibraryPage />} />
              <Route path="/examenes" element={<Exams />} />
              <Route path="/perfil" element={<Profile />} />
              <Route path="/tutor" element={<Tutor />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </Shell>
    </MotionConfig>
  );
}

export function App() {
  return (
    <HashRouter>
      <Routed />
    </HashRouter>
  );
}
