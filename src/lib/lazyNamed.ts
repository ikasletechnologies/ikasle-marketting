import { lazy, type ComponentType } from 'react';

const RELOAD_KEY = 'page-load-reload';
const RELOAD_GAP_MS = 30_000;

/** Raised when a page's file could not be downloaded, as opposed to an error in the page's own code. */
export class PageLoadError extends Error {
  override name = 'PageLoadError';
}

/** Allows one automatic reload per 30 seconds, so a file that stays missing cannot cause a reload loop. */
const claimReload = (): boolean => {
  if (!navigator.onLine) return false; // A reload would replace the site with the browser's offline page.
  try {
    if (Date.now() - Number(sessionStorage.getItem(RELOAD_KEY) ?? 0) < RELOAD_GAP_MS) return false;
    sessionStorage.setItem(RELOAD_KEY, String(Date.now()));
    return true;
  } catch {
    return false; // Without storage we cannot tell whether we already reloaded.
  }
};

/**
 * Loads a page's file. A brief network drop is covered by one retry. If it still fails, the tab is
 * probably older than the latest deploy and asks for a file that is gone, so load the new version.
 */
async function loadWithRecovery<T>(load: () => Promise<T>): Promise<T> {
  try {
    return await load();
  } catch (error) {
    if (typeof window === 'undefined') throw error;
    await new Promise((resolve) => setTimeout(resolve, 600));
    try {
      return await load();
    } catch (cause) {
      if (!claimReload()) throw new PageLoadError('A page file could not be loaded.', { cause });
      window.location.reload();
      return new Promise<never>(() => {}); // Keep the loading state until the reload happens.
    }
  }
}

/**
 * React.lazy for a module's *named* export, so each page becomes its own chunk
 * without changing how the page component is exported (IKAS-502).
 */
export function lazyNamed<P, K extends string>(load: () => Promise<Record<K, ComponentType<P>>>, name: K) {
  return lazy(async () => ({ default: (await loadWithRecovery(load))[name] }));
}
