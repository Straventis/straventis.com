// Site style rule (Santhosh, Dec 2026): headings, eyebrows, buttons and diagram labels use
// Title Case and never end with a period. Applied to the built HTML so every page,
// data file and future page follows it without hand-editing copy.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse, render, ELEMENT_NODE, TEXT_NODE } from 'ultrahtml';

const MINOR = new Set(['a', 'an', 'the', 'and', 'but', 'or', 'nor', 'for', 'so', 'yet', 'as', 'at', 'by', 'in', 'of', 'on', 'to', 'up', 'via', 'vs', 'per']);
const TARGET_CLASSES = ['eyebrow', 'pill', 'btn', 'gnav-cta', 'more'];
// Each link inside these groups is its own key phrase.
const LINK_GROUPS = ['links', 'hb-jump', 'hb-links'];
const SKIP = new Set(['sup', 'sub', 'code', 'script', 'style', 'title', 'desc']);

const classes = (n) => (n.attributes?.class || '').split(/\s+/);
const isTarget = (n, parent) => {
  if (n.type !== ELEMENT_NODE) return false;
  if (n.name === 'a' && parent && LINK_GROUPS.some((c) => classes(parent).includes(c))) return true;
  if (/^h[1-6]$/.test(n.name) || n.name === 'text') return true;
  const cls = (n.attributes?.class || '').split(/\s+/);
  return TARGET_CLASSES.some((c) => cls.includes(c));
};

const capWord = (w, force) => {
  if (/[@/]|\.\w/.test(w)) return w; // v1.0, emails, urls, domains
  const parts = w.split('-');
  return parts.map((part, i) => {
    const bare = part.replace(/^[^\p{L}]+|[^\p{L}’']+$/gu, '').toLowerCase();
    if (!(force && i === 0) && !(i > 0 && i === parts.length - 1) && MINOR.has(bare)) return part;
    return part.replace(/\p{L}/u, (c) => c.toUpperCase());
  }).join('-');
};

function processTarget(el) {
  // Flatten into text nodes and <br> markers, in order.
  const seq = [];
  (function walk(n) {
    for (const c of n.children || []) {
      if (c.type === TEXT_NODE) seq.push(c);
      else if (c.type === ELEMENT_NODE) {
        if (c.name === 'br') seq.push('BR');
        else if (!SKIP.has(c.name)) walk(c);
      }
    }
  })(el);
  let start = true;
  seq.forEach((node, idx) => {
    if (node === 'BR') return;
    // Title Case
    node.value = node.value.replace(/[^\s]+/g, (tok) => {
      if (tok.startsWith('&') && tok.endsWith(';')) return tok; // entities
      const out = capWord(tok, start);
      start = /[.:·?!—|]$/.test(tok) || tok === '·' || tok === '|';
      return out;
    });
    // Drop a trailing period at the end of the heading or of a line (before <br>).
    let next = null;
    for (let j = idx + 1; j < seq.length; j++) { const s = seq[j]; if (s === 'BR' || s.value.trim()) { next = s; break; } }
    if (next === null || next === 'BR') node.value = node.value.replace(/(?<!\.)\.(\s*)$/, '$1');
  });
  // Always capitalize the last word ("Asked For", "Aim For").
  for (let j = seq.length - 1; j >= 0; j--) {
    const s = seq[j];
    if (s === 'BR' || !s.value.trim()) continue;
    s.value = s.value.replace(/([^\s]+)(\s*)$/, (m, w, sp) => capWord(w, true) + sp);
    break;
  }
}

function transform(root) {
  (function walk(n) {
    for (const c of n.children || []) {
      if (isTarget(c, n)) processTarget(c);
      else if (c.type === ELEMENT_NODE && !SKIP.has(c.name)) walk(c);
    }
  })(root);
}

async function htmlFiles(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await htmlFiles(p)));
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}

export default function titleCase() {
  return {
    name: 'straventis-title-case',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const files = await htmlFiles(fileURLToPath(dir));
        for (const f of files) {
          const doc = parse(await readFile(f, 'utf8'));
          transform(doc);
          await writeFile(f, await render(doc));
        }
        logger.info(`title case applied to ${files.length} pages`);
      },
    },
  };
}
