// Emits /llms.txt (an index for LLM readers) and /llms-full.txt (curated text).
// Follows the llmstxt.org convention. Runs automatically via npm's postbuild.
import { readdir, readFile, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const site = (process.env.SITE_URL || 'https://ui.ayushjaipuriyar.com').replace(/\/$/, '');
const root = path.resolve('src/content/docs');
const outDir = path.resolve('dist');

// Raw extraction appendix is excluded from the full text; it is linked instead.
const EXCLUDED = new Set(['appendix']);

const SECTION_TITLES = {
  overview: 'Overview',
  handbook: 'Handbook',
  organisations: 'Organisations',
  reference: 'Reference',
  appendix: 'Appendix: raw extractions',
};

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const e of entries) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) files.push(...(await walk(p)));
    else if (e.name.endsWith('.md')) files.push(p);
  }
  return files;
}

function parse(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---\n?/);
  const fm = m?.[1] ?? '';
  const body = text.slice(m?.[0].length ?? 0).trim();
  const get = (key) => {
    const km = fm.match(new RegExp(`^${key}:\\s*(.+)$`, 'm'));
    if (!km) return undefined;
    const v = km[1].trim();
    try {
      return JSON.parse(v);
    } catch {
      return v.replace(/^['"]|['"]$/g, '');
    }
  };
  return { title: get('title'), description: get('description'), order: Number(get('sidebar_order') ?? 0), body };
}

function toSlug(file) {
  let rel = path.relative(root, file).replace(/\\/g, '/').replace(/\.md$/, '');
  if (rel === 'index') return '/';
  rel = rel.replace(/\/index$/, '');
  return `/${rel}/`;
}

const files = (await walk(root)).sort();
const pages = [];
for (const file of files) {
  const rel = path.relative(root, file).split(path.sep)[0];
  const { title, description, body } = parse(await readFile(file, 'utf8'));
  pages.push({ file, slug: toSlug(file), title: title ?? path.basename(file, '.md'), description, body, section: rel });
}

const sections = new Map();
for (const p of pages) {
  const section = p.section.endsWith('.md') ? 'overview' : p.section;
  if (!sections.has(section)) sections.set(section, []);
  sections.get(section).push(p);
}

const index = [
  '# UI Standards Library',
  '',
  '> Design guidelines, principles and research from nine leading design systems (Apple, Google Material, Microsoft Fluent, Atlassian, IBM Carbon, Shopify Polaris, Mailchimp, Nielsen Norman Group, GOV.UK), organised for product, UX, UI and engineering decisions.',
  '',
  'Every claim in the pages is labelled: standard (documented requirement), recommendation (best practice), research (study-backed), interpretation (synthesis) or convention (industry practice).',
  '',
  `Full curated text: ${site}/llms-full.txt`,
  '',
];

const order = ['overview', 'handbook', 'organisations', 'reference', 'appendix'];
const sectionKeys = [...sections.keys()].sort((a, b) => order.indexOf(a) - order.indexOf(b));

for (const key of sectionKeys) {
  const items = sections.get(key).sort((a, b) => a.slug.localeCompare(b.slug));
  index.push(`## ${SECTION_TITLES[key] ?? key}`, '');
  for (const p of items) {
    index.push(`- [${p.title}](${site}${p.slug})${p.description ? `: ${p.description}` : ''}`);
  }
  index.push('');
}

const full = [
  '# UI Standards Library - full curated text',
  '',
  `Source: ${site}`,
  'Curated pages only; unedited raw extractions are excluded. Each page keeps its own title and source labels.',
  '',
];
for (const p of pages.filter((p) => !EXCLUDED.has(p.section))) {
  full.push(`\n\n# ${p.title}\n\nURL: ${site}${p.slug}\n\n${p.body}`);
}

await mkdir(outDir, { recursive: true });
await writeFile(path.join(outDir, 'llms.txt'), `${index.join('\n').trim()}\n`);
await writeFile(path.join(outDir, 'llms-full.txt'), `${full.join('').trim()}\n`);

const bytes = (await readFile(path.join(outDir, 'llms-full.txt'))).length;
console.log(`llms.txt: ${pages.length} pages indexed; llms-full.txt: ${(bytes / 1024).toFixed(0)} KB`);
