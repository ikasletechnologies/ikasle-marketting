import { test, expect } from './fixtures';

test('mobile menu opens, expands services and navigates', async ({ page }) => {
  await page.goto('/');
  const toggle = page.getByRole('button', { name: 'Toggle navigation' });
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');

  await page.getByRole('button', { name: 'Toggle services menu' }).click();
  await page.getByRole('button', { name: 'Toggle Social Media Marketing services' }).click();
  const label = await page.locator('.services-category.mobile-expanded .category-link').boundingBox();
  expect(label!.x, 'submenu is cut off on the left').toBeGreaterThanOrEqual(0);
  await page.getByRole('navigation', { name: 'Primary navigation' }).getByRole('link', { name: 'Reels & Short-Form Video' }).click();

  await expect(page).toHaveURL('/services/social-media-marketing/reels-short-form-video');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
});

test('blog and dashboards fit the phone width without horizontal scroll', async ({ page }) => {
  for (const path of ['/blogs', '/blogs/local-seo-for-coaching-centres', '/dashboard/leads', '/dashboard/campaigns']) {
    await page.goto(path);
    await expect(page.locator('main h1').first()).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, `${path} scrolls sideways`).toBeLessThanOrEqual(1);
  }
});

test('footer links and copyright take one line each, clear of the floating buttons', async ({ page }) => {
  for (const width of [360, 390, 412, 600]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/contact');
    await page.locator('.footer-crafted').waitFor();
    await expect(async () => {
      await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }));
      const problems = await page.evaluate(() => {
        const found: string[] = [];
        const links = [...document.querySelectorAll('.footer-bottom-legal a')].map((el) => el.getBoundingClientRect());
        if (links.some((r) => Math.abs(r.top - links[0].top) > 2)) found.push('links wrap');
        const texts = [...document.querySelectorAll('.footer-bottom p')].map((el) => {
          const range = document.createRange();
          range.selectNodeContents(el);
          return range.getBoundingClientRect();
        });
        if (texts.some((r) => r.height > 26)) found.push('copyright wraps');
        for (const button of document.querySelectorAll('.wa-float, .chatbot-launcher, .scroll-top')) {
          const b = button.getBoundingClientRect();
          if ([...links, ...texts].some((r) => r.left < b.right && r.right > b.left && r.top < b.bottom && r.bottom > b.top)) found.push(`${button.className} covers text`);
        }
        return found;
      });
      expect(problems, `at ${width}px`).toEqual([]);
    }).toPass({ timeout: 8000 });
  }
});

test('the four work steps on About show as two rows of two', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/about');
  await page.locator('.ahiw-step').first().waitFor();
  const layout = await page.evaluate(() => {
    const steps = [...document.querySelectorAll<HTMLElement>('.ahiw-step')];
    return {
      rows: new Set(steps.map((el) => el.offsetTop)).size,
      columns: new Set(steps.map((el) => el.offsetLeft)).size,
      overflow: document.documentElement.scrollWidth - window.innerWidth,
      cutTags: [...document.querySelectorAll('.ahiw-tag')].filter((el) => el.scrollWidth > el.clientWidth + 1).length,
    };
  });
  expect(layout).toEqual({ rows: 2, columns: 2, overflow: 0, cutTags: 0 });
});
