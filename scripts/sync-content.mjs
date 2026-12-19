// Copies the research library from the seabuddy container into Starlight content,
// adding the frontmatter Starlight needs. Source path is configurable:
//   CONTENT_SOURCE=/path/to/design-systems npm run sync:content
import { existsSync } from 'node:fs';
import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sourceRoot = path.resolve(
  process.env.CONTENT_SOURCE ?? path.join(repoRoot, '../seabuddy/docs/research/design-systems'),
);
const destRoot = path.join(repoRoot, 'src/content/docs');

if (!existsSync(sourceRoot)) {
  console.error(`Content source not found: ${sourceRoot}\nSet CONTENT_SOURCE to the design-systems directory.`);
  process.exit(1);
}

const plain = (s) =>
  s
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[*_`]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

function takeTitle(text, fallback) {
  const m = text.match(/^#\s+(.+)$/m);
  if (!m) return { title: fallback, body: text };
  return { title: m[1].trim(), body: text.replace(m[0], '').replace(/^\n+/, '') };
}

const KNOWN_WORDS = { nngroup: 'NN/g', ibm: 'IBM', govuk: 'GOV.UK', ux: 'UX', hci: 'HCI', ai: 'AI' };

// Raw extraction files sometimes have a slug as their H1; make those readable.
function prettyTitle(title) {
  if (!/^[a-z0-9-]+$/.test(title)) return title;
  return title
    .split('-')
    .map((w) => KNOWN_WORDS[w] ?? w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

function firstParagraph(body) {
  const out = [];
  for (const line of body.split('\n')) {
    const l = line.trim();
    const isBlock = l.startsWith('#') || l.startsWith('|') || l.startsWith('>') || l.startsWith('- ') || l.startsWith('* ') || l.startsWith(':::');
    if (!l || isBlock) {
      if (out.length) break;
      continue;
    }
    out.push(l);
  }
  return plain(out.join(' '));
}

function describe(body, title) {
  const p = firstParagraph(body);
  if (!p) return `Design guidance: ${title}.`;
  const sentence = p.split(/(?<=[.!?])\s/)[0];
  return sentence.length > 160 ? `${sentence.slice(0, 157).trimEnd()}…` : sentence;
}

function frontmatter({ title, description, order }) {
  const lines = ['---', `title: ${JSON.stringify(title)}`, `description: ${JSON.stringify(description)}`];
  if (order) lines.push('sidebar:', `  order: ${order}`);
  lines.push('---', '');
  return `${lines.join('\n')}\n`;
}

const RAW_CAUTION = `:::caution[Unedited extraction]
This page was written by research agents directly from the source documentation. It is **unedited**: expect uneven depth, duplicated rules and extraction artefacts. The reviewed summaries live in **Organisations**.
:::

`;

const warnings = [];

async function convert(fromFile, toFile, { raw = false } = {}) {
  const text = await readFile(fromFile, 'utf8');
  const base = path.basename(fromFile, '.md');
  const parsed = takeTitle(text, base);
  const title = raw ? prettyTitle(parsed.title) : parsed.title;
  const body = parsed.body;
  const order = Number((base.match(/^(\d+)/) ?? [])[1]) || undefined;
  const outPath = path.join(destRoot, toFile);

  await mkdir(path.dirname(outPath), { recursive: true });
  const content = `${frontmatter({ title, description: describe(body, title), order })}${raw ? RAW_CAUTION : ''}${body.trim()}\n`;
  await writeFile(outPath, content);
  return { title, slug: toFile.replace(/\.md$/, '') };
}

async function writeIndex(dir, title, description, items) {
  const lines = [
    '---',
    `title: ${JSON.stringify(title)}`,
    `description: ${JSON.stringify(description)}`,
    '---',
    '',
    description,
    '',
    ...items.map((i) => `- [${i.title}](/${i.slug}/)`),
    '',
  ];
  await writeFile(path.join(destRoot, dir, 'index.md'), lines.join('\n'));
}

async function syncDirectory(fromDir, toDir, { raw = false, skip = [], indexFile } = {}) {
  const files = (await readdir(fromDir)).filter((f) => f.endsWith('.md') && !skip.includes(f)).sort();
  const items = [];
  for (const f of files) {
    const outName = indexFile && f === indexFile ? 'index.md' : f.replace(/^\d+-/, '');
    items.push(await convert(path.join(fromDir, f), path.join(toDir, outName), { raw }));
  }
  return items;
}

// Owned destinations: wiped and regenerated on every run. index.mdx is hand-written and kept.
for (const dir of ['handbook', 'organisations', 'reference', 'appendix']) {
  await rm(path.join(destRoot, dir), { recursive: true, force: true });
}

await convert(path.join(sourceRoot, 'README.md'), 'overview.md');

await syncDirectory(path.join(sourceRoot, '02-master-handbook'), 'handbook', { indexFile: '00-index.md' });
await syncDirectory(path.join(sourceRoot, '01-organisation-research'), 'organisations', {
  skip: ['raw'],
  indexFile: 'README.md',
});

const referenceDocs = (await readdir(sourceRoot))
  .filter((f) => /^(0[3-9]|10)-.*\.md$/.test(f))
  .sort();
const referenceItems = [];
for (const f of referenceDocs) {
  referenceItems.push(await convert(path.join(sourceRoot, f), path.join('reference', f.replace(/^\d+-/, ''))));
}
await writeIndex(
  'reference',
  'Reference',
  'Cross-organisation comparison, component encyclopedia, research and design-system handbooks, quality checklist, source directory and real-world product analysis.',
  referenceItems,
);

if (existsSync(path.join(sourceRoot, '01-organisation-research/raw'))) {
  const rawItems = await syncDirectory(path.join(sourceRoot, '01-organisation-research/raw'), 'appendix/raw', { raw: true });
  await writeIndex(
    'appendix/raw',
    'Raw extractions',
    'Unedited page-level extraction written by research agents. Reviewed summaries live in Organisations.',
    rawItems,
  );
}

console.log(`Synced from ${sourceRoot}\n  → ${destRoot}`);
for (const w of warnings) console.warn(`  warning: ${w}`);
