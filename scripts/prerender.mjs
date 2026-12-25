// After the client and server builds, writes dist/<route>/index.html for every public page
// with that page's head tags (IKAS-501) and its full rendered body. Search, social and AI
// crawlers that do not run JavaScript can then read the text and follow the links.
// In the browser, src/main.tsx mounts the app and replaces this static copy.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { getSectionMeta, INDEX_ROBOTS, SITE_NAME } from '../src/seo/meta.ts';
import { getPublicPages } from '../src/seo/pages.ts';
import { buildPageJsonLd } from '../src/seo/schema.ts';
import { NOT_FOUND_SECTION, PRIVATE_SECTIONS } from '../src/routes.ts';
import { siteUrl } from './site-url.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const origin = siteUrl();
const ssrDir = path.join(root, 'dist-ssr');
const { renderRoute } = await import(pathToFileURL(path.join(ssrDir, 'entry-prerender.js')).href);

const START = '<!-- seo:start';
const END = '<!-- seo:end -->';
const startIndex = template.indexOf(START);
const endIndex = template.indexOf(END);
if (startIndex === -1 || endIndex === -1) throw new Error('index.html is missing the <!-- seo:start --> / <!-- seo:end --> markers.');

const attr = (value) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function headFor(meta) {
  const url = origin + meta.path;
  const image = meta.image.startsWith('http') ? meta.image : origin + meta.image;
  return [
    `<title>${attr(meta.title)}</title>`,
    `<meta name="description" content="${attr(meta.description)}" />`,
    `<meta name="robots" content="${meta.noindex ? 'noindex, nofollow' : INDEX_ROBOTS}" />`,
    meta.noindex ? '' : `<link rel="canonical" href="${attr(url)}" />`,
    `<meta property="og:site_name" content="${attr(SITE_NAME)}" />`,
    '<meta property="og:locale" content="en_IN" />',
    `<meta property="og:type" content="${meta.type}" />`,
    `<meta property="og:title" content="${attr(meta.title)}" />`,
    `<meta property="og:description" content="${attr(meta.description)}" />`,
    `<meta property="og:url" content="${attr(url)}" />`,
    `<meta property="og:image" content="${attr(image)}" />`,
    `<meta property="og:image:alt" content="${attr(meta.name ?? meta.title)}" />`,
    meta.type === 'article' ? `<meta property="article:published_time" content="${meta.publishedAt}" />` : '',
    meta.category ? `<meta property="article:section" content="${attr(meta.category)}" />` : '',
    ...(meta.tags ?? []).map((tag) => `<meta property="article:tag" content="${attr(tag)}" />`),
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${attr(meta.title)}" />`,
    `<meta name="twitter:description" content="${attr(meta.description)}" />`,
    `<meta name="twitter:image" content="${attr(image)}" />`,
    `<meta name="twitter:image:alt" content="${attr(meta.name ?? meta.title)}" />`,
    `<script type="application/ld+json" id="ikasle-seo-schema">${buildPageJsonLd(origin, meta).replace(/</g, '\\u003c')}</script>`,
  ].filter(Boolean).join('\n    ');
}

const ROOT_START = '<div id="root">';
const ROOT_END = '<!-- app:end -->';
if (!template.includes(ROOT_START) || !template.includes(ROOT_END)) throw new Error('index.html is missing the #root element or its app:end marker.');

// Markers are kept so the step is idempotent (it can run again on its own output).
function render(meta, body = '') {
  const page = template.slice(0, startIndex) + '<!-- seo:start -->\n    ' + headFor(meta) + '\n    ' + template.slice(endIndex);
  const bodyStart = page.indexOf(ROOT_START) + ROOT_START.length;
  return page.slice(0, bodyStart) + body + page.slice(page.indexOf(ROOT_END));
}

function write(target, html) {
  // Guard: never write outside dist/.
  if (!path.resolve(target).startsWith(dist + path.sep)) throw new Error(`Refusing to write outside dist: ${target}`);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, html);
}
const fileFor = (meta) => path.join(dist, ...meta.path.split('/').filter(Boolean), 'index.html');

const pages = getPublicPages();
for (const meta of pages) {
  const body = await renderRoute(meta.path, origin);
  if (!body.includes('<h1')) throw new Error(`Prerendered ${meta.path} has no H1; the page did not render fully.`);
  write(fileFor(meta), render(meta, body));
}

// Dashboards get noindex head tags only, so they never inherit the homepage canonical.
for (const section of PRIVATE_SECTIONS) {
  const meta = getSectionMeta(section);
  write(fileFor(meta), render(meta));
}

// 404.html for unknown paths (noindex).
write(path.join(dist, '404.html'), render(getSectionMeta(NOT_FOUND_SECTION)));
fs.rmSync(ssrDir, { recursive: true, force: true });
console.log(`[seo] Prerendered ${pages.length} pages (+ ${PRIVATE_SECTIONS.size} dashboards, 404.html)`);
