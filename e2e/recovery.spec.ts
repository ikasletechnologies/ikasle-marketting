import { test as base, expect } from '@playwright/test';

// Uses the plain test: these pages log load errors on purpose.
const ABOUT_CHUNK = /\/assets\/AboutPage-[^/]+\.js$/;
const errorScreen = 'This page didn’t load.';

base('a page file that fails briefly loads without an error screen', async ({ page }) => {
  let requests = 0;
  await page.route(ABOUT_CHUNK, (route) => (++requests <= 2 ? route.abort() : route.continue()));
  await page.goto('/');
  await page.locator('header').getByRole('link', { name: 'About', exact: true }).click();
  await expect(page.locator('main h1')).toContainText('A Marketing Agency');
  await expect(page).toHaveURL('/about');
});

base('a tab left open across an update reloads itself once', async ({ page }) => {
  // The old file stays missing until the browser fetches the page again.
  let documents = 0;
  page.on('request', (request) => { if (request.isNavigationRequest()) documents += 1; });
  await page.route(ABOUT_CHUNK, (route) => (documents < 2 ? route.fulfill({ status: 404, body: 'Not found' }) : route.continue()));
  await page.goto('/');
  await page.locator('header').getByRole('link', { name: 'About', exact: true }).click();
  await expect(page.locator('main h1')).toContainText('A Marketing Agency');
  expect(documents).toBe(2);
});

base('a page file that never loads shows the error screen, not a reload loop', async ({ page }) => {
  let documents = 0;
  page.on('request', (request) => { if (request.isNavigationRequest()) documents += 1; });
  await page.route(ABOUT_CHUNK, (route) => route.abort());
  await page.goto('/');
  await page.locator('header').getByRole('link', { name: 'About', exact: true }).click();
  await expect(page.getByRole('heading', { name: errorScreen })).toBeVisible({ timeout: 15_000 });
  await page.waitForTimeout(2000);
  expect(documents).toBe(2);
});
