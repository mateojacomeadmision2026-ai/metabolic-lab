import { test, expect, type Page } from '@playwright/test';

const ROUTES: [string, RegExp][] = [
  ['#/', /energía/i],
  ['#/academia', /aprendizaje/i],
  ['#/academia/glucolisis', /Glucólisis/i],
  ['#/atlas', /rutas/i],
  ['#/atp', /bioenergética/i],
  ['#/simulador', /homeostasis/i],
  ['#/laboratorio', /mitocondrial/i],
  ['#/endocrino', /endocrino/i],
  ['#/organos', /Órganos/i],
  ['#/organos/higado', /Hígado/i],
  ['#/nutricion', /Nutrición/i],
  ['#/deporte', /ejercicio/i],
  ['#/estados', /estados/i],
  ['#/patologias', /metabolismo/i],
  ['#/patologias/dm1', /Diabetes/i],
  ['#/casos', /Casos/i],
  ['#/casos/caso-maraton', /muro/i],
  ['#/biblioteca', /Biblioteca/i],
  ['#/examenes', /Exámenes/i],
  ['#/perfil', /progreso/i],
  ['#/tutor', /tutor/i],
];

function trackErrors(page: Page) {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => {
    if (m.type() === 'error' && !/WebGL|GPU|THREE/i.test(m.text())) errors.push(m.text());
  });
  return errors;
}

test('documento en español y metadatos PWA', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page.locator('link[rel="manifest"]')).toHaveCount(1);
});

for (const [hash, heading] of ROUTES) {
  test(`ruta ${hash} carga sin errores`, async ({ page }) => {
    const errors = trackErrors(page);
    await page.goto(`./${hash}`);
    await expect(page.locator('h1').first()).toHaveText(heading, { timeout: 15_000 });
    // Accesibilidad básica: todos los botones visibles tienen nombre accesible.
    const unnamed = await page.locator('button:visible').evaluateAll((els) =>
      els.filter((el) => !(el.getAttribute('aria-label') || el.textContent?.trim() || el.getAttribute('title'))).length,
    );
    expect(unnamed).toBe(0);
    expect(errors).toEqual([]);
  });
}

test('ruta inexistente muestra 404', async ({ page }) => {
  await page.goto('./#/no-existe');
  await expect(page.getByText(/no encontramos/i).first()).toBeVisible();
});

test('navegación principal entre módulos', async ({ page, isMobile }) => {
  await page.goto('./');
  if (isMobile) {
    await page.getByRole('navigation', { name: 'Navegación inferior' }).getByRole('link', { name: 'Atlas' }).click();
  } else {
    await page.getByRole('link', { name: 'Atlas metabólico' }).first().click();
  }
  await expect(page).toHaveURL(/#\/atlas/);
  await expect(page.locator('h1').first()).toContainText(/rutas/);
});

test('el simulador responde a los escenarios', async ({ page }) => {
  await page.goto('./#/simulador?preset=deficit');
  await expect(page.getByText(/glucosuria/i).first()).toBeVisible();
  await page.getByRole('button', { name: 'Cómo funciona esta simulación' }).click();
  await expect(page.getByText(/Euler/)).toBeVisible();
});

test('examen: responder y guardar progreso local', async ({ page }) => {
  await page.goto('./#/examenes');
  await page.getByRole('button', { name: 'Comenzar' }).click();
  await expect(page.getByRole('progressbar', { name: 'Progreso del examen' })).toBeVisible();
  await page.getByRole('button', { name: 'Salir' }).click();
  await page.goto('./#/casos/caso-maraton');
  await page.getByRole('group', { name: 'Opciones de la pregunta 1' }).getByRole('button').first().click();
  await expect(page.getByText(/Correcto|No es la mejor opción/).first()).toBeVisible();
  const stored = await page.evaluate(() => localStorage.getItem('metabolic-lab:progress:v1'));
  expect(stored).toBeTruthy();
});

test('motor de ATP muestra el balance de la glucosa', async ({ page }) => {
  await page.goto('./#/atp');
  await expect(page.getByText(/32/).first()).toBeVisible();
});

test('tutor local responde con fragmentos', async ({ page }) => {
  await page.goto('./#/tutor?q=cetoacidosis');
  await expect(page.locator('blockquote').first()).toBeVisible();
  await expect(page.getByText(/no es una inteligencia artificial generativa/i)).toBeVisible();
});

test('cambio de tema oscuro', async ({ page }) => {
  await page.goto('./#/perfil');
  await page.getByRole('radio', { name: 'Oscuro' }).click();
  await expect(page.locator('html')).toHaveClass(/dark/);
});
