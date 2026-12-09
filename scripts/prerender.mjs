import { build } from 'vite';
import { writeFileSync, mkdirSync, existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const projectRoot = dirname(fileURLToPath(new URL('.', import.meta.url)));

// SSR-load the prerender entry through Vite so the `@/` alias and JSX resolve.
const vite = await createServer({
  root: projectRoot,
  logLevel: 'error',
  server: { middlewareMode: true },
  appType: 'custom',
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('../src', import.meta.url)),
    },
  },
});
const { prerenderAll } = await vite.ssrLoadModule(
  new URL('./prerender/entry.tsx', import.meta.url).pathname,
);
await vite.close();

const pages = prerenderAll();
if (pages.length !== 18) {
  throw new Error(`Expected 18 prerendered pages, got ${pages.length}`);
}

await build({ root: projectRoot, configFile: join(projectRoot, 'vite.config.ts'), logLevel: 'error' });
const distDir = join(projectRoot, 'dist');
const shellPath = join(distDir, 'index.html');
if (!existsSync(shellPath)) {
  throw new Error('dist/index.html not found after vite build');
}
const shell = readFileSync(shellPath, 'utf8');

// The shell contains the homepage defaults; for other pages we replace
// title, description, og/twitter tags, and inject canonical + JSON-LD.
function escapeHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function buildHeadHtml(page) {
  const pageUrl = pageUrlFor(page);
  const parts = [
    `<title>${escapeHtml(page.title)}</title>`,
    `<meta name="description" content="${escapeHtml(page.description)}" />`,
    `<meta property="og:title" content="${escapeHtml(page.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(page.description)}" />`,
    `<meta property="og:url" content="${pageUrl}" />`,
    `<meta property="og:type" content="${page.type}" />`,
    `<meta name="twitter:title" content="${escapeHtml(page.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(page.description)}" />`,
    `<link rel="canonical" href="${pageUrl}" />`,
    `<script type="application/ld+json" id="page-jsonld">${JSON.stringify(page.jsonLd).replace(/</g, '\\u003c')}</script>`,
  ];
  return parts.join('\n    ');
}

function pageUrlFor(page) {
  return `${process.env.SITE_URL ?? 'https://neontypes.github.io'}${page.path === '/' ? '/' : page.path}`;
}

let homepageWritten = false;
for (const page of pages) {
  // Replace the shell's existing title/description/social tags with this
  // page's values, then append og:url, og:type, canonical, and JSON-LD.
  const html = shell
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(page.title)}</title>`)
    .replace(/<meta name="description" content="[\s\S]*?" \/>/, `<meta name="description" content="${escapeHtml(page.description)}" />`)
    .replace(/<meta property="og:title" content="[\s\S]*?" \/>/, `<meta property="og:title" content="${escapeHtml(page.title)}" />`)
    .replace(/<meta property="og:description" content="[\s\S]*?" \/>/, `<meta property="og:description" content="${escapeHtml(page.description)}" />`)
    .replace(/<meta name="twitter:title" content="[\s\S]*?" \/>/, `<meta name="twitter:title" content="${escapeHtml(page.title)}" />`)
    .replace(/<meta name="twitter:description" content="[\s\S]*?" \/>/, `<meta name="twitter:description" content="${escapeHtml(page.description)}" />`)
    .replace('<div id="root"></div>', `<div id="root">${page.html}</div>`)
    .replace('</head>', `    <meta property="og:url" content="${pageUrlFor(page)}" />\n    <meta property="og:type" content="${page.type}" />\n    <link rel="canonical" href="${pageUrlFor(page)}" />\n    <script type="application/ld+json" id="page-jsonld">${JSON.stringify(page.jsonLd).replace(/</g, '\\u003c')}</script>\n  </head>`);

  if (page.path === '/') homepageWritten = true;

  const filePath = page.path === '/' ? shellPath : join(distDir, page.path.replace(/^\//, ''), 'index.html');
  mkdirSync(dirname(filePath), { recursive: true });
  writeFileSync(filePath, html);
}

if (!homepageWritten) throw new Error('Homepage was not prerendered');

console.log(`Prerendered ${pages.length} pages into dist/`);
