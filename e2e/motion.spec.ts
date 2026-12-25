import { test, expect } from './fixtures';

// The rest of the suite runs with reduced motion; this covers the full WebGL/GSAP path.
test.use({ reducedMotion: 'no-preference' });
// Headless Chromium composites WebGL in software, so animated pages are slow here (not for real users).
test.describe.configure({ timeout: 120_000 });

for (const path of ['/', '/services', '/about']) {
  test(`animated page ${path} renders without errors`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator('main h1').first()).toBeVisible();
    await page.mouse.move(400, 300);
    await page.mouse.wheel(0, 1200);
    await page.waitForTimeout(500);
  });
}

test('scrolling turns the home page spiral while the hero stays pinned', async ({ page }) => {
  await page.goto('/');
  const hero = page.locator('.hero-section');
  const frontCard = () => page.locator('.gs-card').evaluateAll((cards) => cards
    .reduce((a, b) => (Number(getComputedStyle(b).zIndex) > Number(getComputedStyle(a).zIndex) ? b : a))
    .querySelector('b')!.textContent);
  const top = (await hero.boundingBox())!.y;
  const first = await frontCard();

  // Two thirds of the pinned distance (110vh) is two services further on.
  await page.evaluate(() => window.scrollTo({ top: window.innerHeight * 0.65, behavior: 'instant' }));
  await expect.poll(frontCard, { timeout: 10_000 }).not.toBe(first);
  expect(Math.abs((await hero.boundingBox())!.y - top)).toBeLessThanOrEqual(80);

  await page.evaluate(() => window.scrollTo({ top: window.innerHeight * 2.3, behavior: 'instant' }));
  await expect(hero).not.toBeInViewport();
});

test('the journey steps stand up one by one while the section is pinned', async ({ page }) => {
  await page.goto('/');
  const track = page.locator('.jr-track');
  await expect(track).toHaveClass(/is-pinned/);
  const scrollTo = (part: number) => track.evaluate((el, at) => {
    const start = el.getBoundingClientRect().top + window.scrollY - 80;
    const end = start + 80 + el.getBoundingClientRect().height - window.innerHeight;
    window.scrollTo({ top: start + (end - start) * at, behavior: 'instant' });
  }, part);
  const opacity = (step: number) => page.locator(`.jr-step--${step}`).evaluate((el) => Number(getComputedStyle(el).opacity));

  await scrollTo(0.1);
  await expect.poll(() => opacity(1), { timeout: 15_000 }).toBe(1);
  expect(await opacity(7)).toBeLessThan(1);

  await scrollTo(1);
  await expect.poll(() => opacity(7), { timeout: 15_000 }).toBe(1);
  await expect(page.locator('.jr-step--7')).toHaveClass(/is-current/);
  await expect(page.locator('.jr-closing')).toBeInViewport();
});

test('the About sketch moves through the strengths until one is chosen', async ({ page }) => {
  await page.goto('/about');
  await page.locator('.about-story-stage').scrollIntoViewIfNeeded();
  const pressed = page.locator('.about-story-tag-btn[aria-pressed="true"]');
  await expect(pressed).toHaveText('Strategy');
  await expect(pressed).toHaveText('Social Media', { timeout: 30_000 });

  await page.getByRole('button', { name: 'Branding', exact: true }).click();
  await expect(page.getByRole('img', { name: 'Sketch for Branding' })).toBeVisible();
  await expect(page.locator('.about-story-details .is-active')).toContainText('visual identity');
  await page.waitForTimeout(9000);
  await expect(pressed).toHaveText('Branding');
});
