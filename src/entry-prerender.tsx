/**
 * Build-time entry (used by scripts/prerender.mjs, never shipped to the browser).
 * Renders a route to HTML so crawlers that do not run JavaScript can read the full page.
 */
import { prerender } from 'react-dom/static';
import App from './App';
import { setBuildOrigin } from './lib/siteOrigin';

export async function renderRoute(path: string, origin: string): Promise<string> {
  setBuildOrigin(origin);
  const errors: unknown[] = [];
  const { prelude } = await prerender(<App initialPath={path} />, {
    // Keep lazy sections inline; by default React moves large ones into script-swapped templates.
    progressiveChunkSize: Number.POSITIVE_INFINITY,
    onError: (error) => { errors.push(error); },
  });
  const html = await new Response(prelude).text();
  if (errors.length > 0) throw new Error(`Could not prerender ${path}`, { cause: errors[0] });
  return html;
}
