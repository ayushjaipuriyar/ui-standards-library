// Fails if any internal href/src in the built HTML does not resolve to a file.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
if (!existsSync(dist)) {
  console.error('No dist/. Run npm run build first.');
  process.exit(1);
}

const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)],
  );

const files = walk(dist).filter((f) => f.endsWith('.html'));
const broken = new Set();

for (const file of files) {
  const html = readFileSync(file, 'utf8');
  for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const url = match[1];
    if (!url.startsWith('/') || url.startsWith('//')) continue;
    let clean;
    try {
      clean = decodeURIComponent(url.split(/[?#]/)[0]);
    } catch {
      clean = url.split(/[?#]/)[0];
    }
    const candidate = path.join(dist, clean);
    const ok = [candidate, `${candidate}.html`, path.join(candidate, 'index.html')].some(
      (p) => existsSync(p) && statSync(p).isFile(),
    );
    if (!ok) broken.add(`${path.relative(dist, file)} -> ${url}`);
  }
}

if (broken.size) {
  console.error(`Broken internal links (${broken.size}):\n${[...broken].join('\n')}`);
  process.exit(1);
}
console.log(`Checked ${files.length} pages: all internal links resolve.`);
