import { test, expect } from './fixtures';

test('years of experience and the footer year go up on their own each year', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const [year, years, word] of [[2026, 7, 'Seven'], [2027, 8, 'Eight']] as const) {
    await page.clock.setFixedTime(new Date(year, 5, 15));
    await page.goto('/');
    await expect(page.locator('.hero-stat b')).toHaveText(['200K+', '50K+', `${years}+`]);
    await expect(page.locator('.footer-bottom')).toContainText(`© ${year} IKASLĒ`);
    await page.goto('/about');
    await expect(page.locator('.ms-value')).toHaveText(['200K+', '20+', '50K+', `${years}+`]);
    await expect(page.locator('#about-process-title')).toHaveText(`${word} Years of Moving Brands Forward.`);
  }
});
