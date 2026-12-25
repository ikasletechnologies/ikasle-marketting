import { test, expect } from './fixtures';
import { ROUTES } from '../src/routes';

const HUBS = ['Services', 'Digital Marketing', 'Social Media Marketing', 'SEO & Search Growth', 'Brand Growth & Creative'];

for (const section of HUBS) {
  test(`${section} page has one H1, a direct answer, matching FAQ data and no overflow`, async ({ page }) => {
    await page.goto(ROUTES[section]);
    await expect(page.locator('main h1')).toHaveCount(1);
    await expect(page.locator('.hub-guide-answer p')).toContainText('Coimbatore');

    const graph = await page.locator('main script[type="application/ld+json"]').evaluate((el) => JSON.parse(el.textContent!)['@graph']);
    const faq = graph.find((node: { '@type': string }) => node['@type'] === 'FAQPage');
    const questions = await page.locator('.hub-guide .qa-item h3').allTextContents();
    expect(faq.mainEntity.map((item: { name: string }) => item.name)).toEqual(questions);

    for (const width of [1440, 1024, 768, 360]) {
      await page.setViewportSize({ width, height: 800 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), `overflow at ${width}px`).toBe(true);
    }
  });
}

test('service pages link to each other with crawlable links', async ({ page }) => {
  const hrefs = () => page.locator('main a[href^="/services/"]').evaluateAll((links) => links.map((a) => a.getAttribute('href')));

  await page.goto('/services');
  await expect(page.locator('.hub-guide')).toBeVisible();
  const hubPaths = HUBS.slice(1).map((section) => ROUTES[section]);
  expect(await hrefs()).toEqual(expect.arrayContaining(hubPaths));

  for (const hub of hubPaths) {
    await page.goto(hub);
    await expect(page.locator('.hub-guide')).toBeVisible();
    const children = Object.values(ROUTES).filter((path) => path.startsWith(`${hub}/`));
    expect(await hrefs()).toEqual(expect.arrayContaining(children));
  }
});

test('a guide link opens the service without a full page load', async ({ page }) => {
  await page.goto('/services');
  await page.evaluate(() => { (window as unknown as { kept: boolean }).kept = true; });
  await page.locator('.hub-guide-routes').getByRole('link', { name: 'Local SEO' }).click();
  await expect(page).toHaveURL('/services/seo-search-growth/local-seo');
  expect(await page.evaluate(() => (window as unknown as { kept?: boolean }).kept)).toBe(true);
});

test('every public page is complete in the raw HTML, with unique search tags', async ({ request }) => {
  const sitemap = await (await request.get('/sitemap.xml')).text();
  const paths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => new URL(url).pathname);
  expect(paths.length).toBeGreaterThan(60);

  const titles = new Set<string>();
  const descriptions = new Set<string>();
  const linked = new Set<string>();
  for (const path of paths) {
    const html = await (await request.get(path)).text();
    const title = html.match(/<title>(.*?)<\/title>/)![1].replace(/&amp;/g, '&');
    const description = html.match(/<meta name="description" content="(.*?)" \/>/)![1].replace(/&amp;/g, '&');
    expect(description.length, `${path} description length`).toBeGreaterThanOrEqual(90);
    expect(description.length, `${path} description length`).toBeLessThanOrEqual(165);
    expect(html.match(/<h1[ >]/g), `${path} H1 count`).toHaveLength(1);
    expect(html, `${path} images need an alt attribute`).not.toMatch(/<img(?![^>]*\balt=)[^>]*>/);
    expect(html, `${path} header links`).toContain('href="/services/seo-search-growth/local-seo"');
    titles.add(title);
    descriptions.add(description);
    for (const [, href] of html.matchAll(/<a [^>]*href="(\/[^"#?]*)/g)) linked.add(href);
  }
  expect(titles.size).toBe(paths.length);
  expect(descriptions.size).toBe(paths.length);
  // Nothing in the sitemap is an orphan, and no internal link points outside the known pages.
  expect(paths.filter((path) => !linked.has(path))).toEqual([]);
  expect([...linked].filter((href) => !paths.includes(href) && href !== '/sitemap.xml')).toEqual([]);
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('pages stay readable and links work', async ({ page }) => {
    await page.goto('/services');
    await expect(page.locator('.page-loader')).toBeHidden();
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Marketing Services');
    await page.locator('.hub-guide-routes').getByRole('link', { name: 'Local SEO' }).click();
    await expect(page).toHaveURL('/services/seo-search-growth/local-seo');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Local SEO');
  });
});
