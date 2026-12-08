#!/usr/bin/env node
// Genera una versión HTML renderizada de cada capítulo Markdown del tour.
//
// Los .md son la fuente y no se tocan: para cada `05-tour-gentle-shell/*.md`
// se escribe `<mismo-nombre>.html` en `03-proyectos/01-tour-gentle-shell/assets/content/`,
// dentro del mini-sitio autocontenido del índice. Los enlaces internos a otros
// .md de la misma carpeta se reescriben a .html (solo si el .md de origen existe
// ahí). Los enlaces a otras carpetas (por ejemplo `../04-guia/*.md`) quedan tal cual.
//
// Uso: node 03-proyectos/01-tour-gentle-shell/assets/js/build-tour-html.mjs

import { readdir, readFile, writeFile, access, mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Este script vive en `03-proyectos/01-tour-gentle-shell/assets/js/`, cuatro
// niveles por debajo de la raíz del repo.
const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(HERE, '../../../..');
const SOURCE_DIR = path.join(REPO_ROOT, '05-tour-gentle-shell');
const OUTPUT_DIR = path.join(REPO_ROOT, '03-proyectos/01-tour-gentle-shell/assets/content');
// Rutas relativas al HTML generado dentro de `assets/content/`.
const TOUR_INDEX = '../../index.html';
const FAVICON = '../favicon/favicon.svg';

// marked se resuelve como ESM; si el entorno no lo expone por `import`, se
// reintenta por resolución CJS (honra NODE_PATH, como el store de pnpm).
async function loadMarked() {
  try {
    const mod = await import('marked');
    if (typeof mod.marked === 'function') return mod.marked;
  } catch {
    // sigue con el fallback
  }
  try {
    const require = createRequire(import.meta.url);
    const mod = require('marked');
    if (typeof mod.marked === 'function') return mod.marked;
  } catch {
    // sigue al error final
  }
  console.error('Error: falta la dependencia `marked`.');
  console.error('Instalala con `pnpm add -D marked` o corré el script con NODE_PATH');
  console.error('apuntando al store de pnpm donde marked esté disponible.');
  process.exit(1);
}

const STYLE = `
    :root {
      color-scheme: dark;
      --bg: #0b1220;
      --surface: #131f32;
      --code-bg: #0e1729;
      --ink: #f4f7fb;
      --muted: #b4c1d1;
      --line: #40516a;
      --mint: #5eead4;
      --amber: #f0b429;
      --focus: #ffdc5e;
    }
    * { box-sizing: border-box; }
    html { -webkit-text-size-adjust: 100%; }
    body {
      margin: 0;
      min-height: 100%;
      background: radial-gradient(circle at 12% 0%, #17344a 0, transparent 34rem), var(--bg);
      color: var(--ink);
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
        "Helvetica Neue", Arial, sans-serif;
      font-size: 17px;
      line-height: 1.65;
      -webkit-font-smoothing: antialiased;
    }
    a { color: var(--mint); text-underline-offset: 3px; }
    a:focus-visible { outline: 3px solid var(--focus); outline-offset: 3px; border-radius: 2px; }

    .topbar {
      position: sticky;
      top: 0;
      z-index: 10;
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px clamp(16px, 5vw, 40px);
      background: rgba(11, 18, 32, 0.92);
      border-bottom: 1px solid var(--line);
      backdrop-filter: blur(6px);
      font-size: 0.9rem;
    }
    .topbar .back {
      color: var(--mint);
      text-decoration: none;
      padding: 4px 8px;
      border: 1px solid transparent;
      border-radius: 6px;
    }
    .topbar .back:hover { border-color: var(--line); background: var(--surface); }

    .prose {
      width: 100%;
      max-width: 72ch;
      margin: 0 auto;
      padding: clamp(24px, 5vw, 48px) clamp(16px, 5vw, 32px) 72px;
      overflow-wrap: break-word;
    }

    .prose h1, .prose h2, .prose h3 {
      line-height: 1.25;
      margin: 2em 0 0.6em;
      text-wrap: balance;
    }
    .prose h1 {
      margin-top: 0.2em;
      font-size: clamp(1.6rem, 3.4vw, 2.15rem);
      letter-spacing: -0.015em;
      padding-bottom: 0.35em;
      border-bottom: 1px solid var(--line);
    }
    .prose h2 {
      font-size: clamp(1.2rem, 2.2vw, 1.4rem);
      color: var(--mint);
      letter-spacing: -0.01em;
    }
    .prose h3 {
      font-size: 0.98rem;
      color: var(--amber);
      text-transform: uppercase;
      letter-spacing: 0.06em;
    }
    .prose p { margin: 0 0 1.1em; }
    .prose strong { color: #ffffff; font-weight: 650; }
    .prose em { color: var(--muted); }

    .prose ul, .prose ol { margin: 0 0 1.2em; padding-left: 1.5em; }
    .prose li { margin: 0.35em 0; }
    .prose li > ul, .prose li > ol { margin: 0.35em 0 0.35em; }

    .prose code {
      font-family: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas,
        "Liberation Mono", monospace;
      font-size: 0.88em;
      padding: 0.15em 0.4em;
      border: 1px solid var(--line);
      border-radius: 5px;
      background: var(--surface);
      color: var(--mint);
      white-space: nowrap;
    }
    .prose pre {
      margin: 0 0 1.35em;
      padding: 14px 16px;
      background: var(--code-bg);
      border: 1px solid var(--line);
      border-radius: 10px;
      overflow-x: auto;
      line-height: 1.5;
    }
    .prose pre code {
      display: block;
      padding: 0;
      border: 0;
      border-radius: 0;
      background: none;
      color: var(--ink);
      font-size: 0.86em;
      white-space: pre;
    }

    .prose .table-wrap {
      margin: 0 0 1.5em;
      overflow-x: auto;
      border: 1px solid var(--line);
      border-radius: 10px;
    }
    .prose table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.94rem;
    }
    .prose th, .prose td {
      padding: 9px 13px;
      text-align: left;
      vertical-align: top;
      border-bottom: 1px solid var(--line);
    }
    .prose th {
      background: var(--surface);
      color: var(--mint);
      font-weight: 650;
      white-space: nowrap;
    }
    .prose tr:last-child td { border-bottom: 0; }
    .prose td code, .prose th code { white-space: normal; }

    .prose blockquote {
      margin: 0 0 1.6em;
      padding: 14px 18px;
      background: var(--surface);
      border-left: 3px solid var(--mint);
      border-radius: 0 10px 10px 0;
      color: var(--muted);
    }
    .prose blockquote p:last-child { margin-bottom: 0; }
    .prose blockquote strong { color: var(--amber); }

    .prose hr {
      margin: 2.4em 0;
      border: 0;
      height: 1px;
      background: var(--line);
    }
    .prose img { max-width: 100%; height: auto; }

    @media (max-width: 520px) {
      body { font-size: 16px; }
      .prose th, .prose td { padding: 8px 10px; }
    }
`;

function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function titleOf(html, fallback) {
  const heading = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  const raw = heading ? heading[1] : '';
  const text = raw
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  return text || fallback;
}

// Envuelve cada tabla para que el scroll horizontal quede contenido y la tabla
// no desborde el ancho de lectura en pantallas angostas.
function wrapTables(html) {
  return html
    .replace(/<table>/g, '<div class="table-wrap"><table>')
    .replace(/<\/table>/g, '</table></div>');
}

// Reescribe `href="x.md"` a `x.html` solo cuando `x.md` es un capítulo de esta
// misma carpeta. Los enlaces a otras carpetas (`../04-guia/*.md`) no se tocan.
function rewriteInternalLinks(html, sourceBasenames) {
  return html.replace(/href="([^"]*)"/g, (whole, href) => {
    const [target, ...rest] = href.split('#');
    const hash = rest.length ? `#${rest.join('#')}` : '';
    if (!target.toLowerCase().endsWith('.md')) return whole;
    if (target.includes('/')) return whole;
    const base = target.slice(0, -3);
    if (!sourceBasenames.has(base)) return whole;
    return `href="${base}.html${hash}"`;
  });
}

// Convierte `<code>x.md</code>` en un enlace a `x.html` cuando `x.md` es un
// capítulo de esta misma carpeta. No toca el interior de los bloques <pre>.
function linkifyCodeFilenames(html, sourceBasenames) {
  return html
    .split(/(<pre[\s\S]*?<\/pre>)/g)
    .map((part, index) => {
      if (index % 2 === 1) return part;
      return part.replace(/<code>([A-Za-z0-9._-]+)\.md<\/code>/g, (whole, base) => {
        if (!sourceBasenames.has(base)) return whole;
        return `<a href="${base}.html"><code>${base}.md</code></a>`;
      });
    })
    .join('');
}

function page({ title, body }) {
  return `<!doctype html>
<html lang="es-UY">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="icon" href="${FAVICON}" type="image/svg+xml">
  <title>${escapeHtml(title)}</title>
  <style>${STYLE}  </style>
</head>
<body>
  <header class="topbar">
    <a class="back" href="${TOUR_INDEX}">← Volver al índice del tour</a>
  </header>
  <main class="prose">
${body}
  </main>
</body>
</html>
`;
}

async function exists(file) {
  try {
    await access(file);
    return true;
  } catch {
    return false;
  }
}

async function main() {
  const marked = await loadMarked();
  marked.setOptions({ gfm: true, breaks: false });

  await mkdir(OUTPUT_DIR, { recursive: true });

  const entries = await readdir(SOURCE_DIR);
  const sources = entries.filter((name) => name.endsWith('.md')).sort();
  const sourceBasenames = new Set(sources.map((name) => name.slice(0, -3)));

  const generated = [];
  for (const source of sources) {
    const sourcePath = path.join(SOURCE_DIR, source);
    const markdown = await readFile(sourcePath, 'utf8');
    const base = source.slice(0, -3);
    const outputPath = path.join(OUTPUT_DIR, `${base}.html`);

    const rendered = linkifyCodeFilenames(
      wrapTables(rewriteInternalLinks(marked.parse(markdown), sourceBasenames)),
      sourceBasenames,
    );
    const html = page({ title: titleOf(rendered, base), body: rendered });
    await writeFile(outputPath, html, 'utf8');
    generated.push(`${base}.html`);
  }

  console.log(`Generados ${generated.length} archivos HTML en assets/content/:`);
  for (const name of generated) console.log(`  - ${name}`);

  const stray = generated.filter((name) => !sources.includes(name.replace(/\.html$/, '.md')));
  if (stray.length) {
    console.error(`Aviso: HTML sin .md de origen: ${stray.join(', ')}`);
  }
  if (!(await exists(path.join(SOURCE_DIR, 'README.md')))) {
    console.error('Aviso: no se encontró README.md en la carpeta de origen.');
  }
}

main().catch((error) => {
  console.error(`Error generando el tour HTML: ${error.message}`);
  process.exit(1);
});
