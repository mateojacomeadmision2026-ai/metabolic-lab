/** Registro del service worker con actualización controlada por el usuario. */
type Listener = (reg: ServiceWorkerRegistration) => void;
const listeners = new Set<Listener>();
let waiting: ServiceWorkerRegistration | null = null;

export function onUpdateAvailable(fn: Listener): () => void {
  listeners.add(fn);
  if (waiting) fn(waiting);
  return () => listeners.delete(fn);
}

function notify(reg: ServiceWorkerRegistration) {
  waiting = reg;
  listeners.forEach((l) => l(reg));
}

export function applyUpdate(reg: ServiceWorkerRegistration): void {
  reg.waiting?.postMessage({ type: 'SKIP_WAITING' });
}

export function registerServiceWorker(): void {
  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return;
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register(`${import.meta.env.BASE_URL}sw.js`, { scope: import.meta.env.BASE_URL })
      .then((reg) => {
        if (reg.waiting && navigator.serviceWorker.controller) notify(reg);
        reg.addEventListener('updatefound', () => {
          const sw = reg.installing;
          sw?.addEventListener('statechange', () => {
            if (sw.state === 'installed' && navigator.serviceWorker.controller) notify(reg);
          });
        });
      })
      .catch(() => {
        /* Sin service worker la app sigue funcionando en línea. */
      });
    let reloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (reloaded) return;
      reloaded = true;
      window.location.reload();
    });
  });
}
