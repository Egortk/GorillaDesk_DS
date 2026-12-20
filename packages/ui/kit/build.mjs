// Builds the prototype kit into kit-dist/ (served at <storybook>/kit/ on GitHub Pages):
//   ui.js      components as one ES module (React from the page's import map)
//   ui.css     tokens + component styles + prototype utilities (no Tailwind build needed)
//   tokens.css CSS variables only, light and dark
//   llms.txt   how to use the system, for AI tools: setup, rules, utilities, component API
//   index.html demo page
// Needs `npm run build` first: the component API in llms.txt is read from dist/*.d.ts.
import { build } from 'vite';
import { readFileSync, writeFileSync, copyFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, relative } from 'node:path';

const kit = fileURLToPath(new URL('.', import.meta.url));
const ui = join(kit, '..');
const out = join(ui, 'kit-dist');
const tokensDist = join(ui, '../tokens/dist');
const read = (p) => readFileSync(p, 'utf8');

// 1. Colour utilities, each in the scope of its token: bg → bg-*, border → border-*, text and icon → text-*.
const flat = JSON.parse(read(join(tokensDist, 'tokens.flat.json')));
const ROLE = { bg: ['bg'], surface: ['bg'], scrim: ['bg'], border: ['border'], text: ['text'], icon: ['text'] };
const colours = { environment: [], content: [] };
const candidates = [];
for (const key of Object.keys(flat)) {
  const m = key.match(/^color-(environment|content)-(.+)$/);
  if (!m) continue;
  const name = key.slice('color-'.length);
  const role = m[1] === 'environment' ? m[2].split('-')[0] : m[2].split('-')[1];
  const utils = (ROLE[role] ?? []).map((u) => `${u}-${name}`);
  candidates.push(...utils);
  if (utils.length) colours[m[1]].push(utils.join(' / '));
}
writeFileSync(join(kit, '.safelist.txt'), candidates.join('\n') + '\n');

// 2. ui.js + ui.css
await build({ configFile: join(kit, 'vite.config.ts'), logLevel: 'warn' });

// 3. tokens.css, demo page
copyFileSync(join(tokensDist, 'tokens.css'), join(out, 'tokens.css'));
copyFileSync(join(kit, 'index.html'), join(out, 'index.html'));

// 4. llms.txt: intro + utilities + component API from the emitted declarations.
const index = read(join(ui, 'src/index.ts'));
const sources = [...new Set([...index.matchAll(/from '\.\/(.+?)'/g)].map((m) => m[1]))];
// Component files first, then the local type files they import (variants, sizes, shared types).
const files = sources.map((src) => join(ui, 'dist', `${src}.d.ts`));
for (let i = 0; i < files.length; i++) {
  if (!existsSync(files[i])) throw new Error(`Missing ${files[i]}: run npm run build first`);
  for (const [, rel] of read(files[i]).matchAll(/from '(\.\.?\/[^']+)'/g)) {
    const dep = join(dirname(files[i]), `${rel}.d.ts`);
    if (existsSync(dep) && !files.includes(dep)) files.push(dep);
  }
}
const api = files
  .map((file) => {
    const body = read(file)
      .split('\n')
      .filter((l) => !/^import |^export \{\};?$|^\/\/# sourceMappingURL/.test(l))
      .join('\n')
      .trim();
    return body && `### ${relative(join(ui, 'dist'), file).replace(/\.d\.ts$/, '')}\n\n\`\`\`ts\n${body}\n\`\`\``;
  })
  .filter(Boolean)
  .join('\n\n');
const px = (v) => (v === '0' ? '0' : `${parseFloat(v) * 16}`);
const space = [...read(join(tokensDist, 'tailwind.css')).matchAll(/--space-(none|3xs|2xs|xs|sm|md|lg|xl|2xl|3xl): ([^;]+);/g)]
  .map(([, n, v]) => [n, px(v)])
  .sort((a, b) => a[1] - b[1])
  .map(([n, v]) => `${n} ${v}`)
  .join(', ') + ' px';
const textStyles = Object.entries(JSON.parse(read(join(tokensDist, 'text-styles.json'))))
  .map(([name, cls]) => `- ${name}: \`${cls}\``)
  .join('\n');
const version = JSON.parse(read(join(ui, 'package.json'))).version;
const llms = read(join(kit, 'llms-intro.md'))
  .replaceAll('{{version}}', version)
  .replace('{{space}}', space)
  .replace('{{textStyles}}', textStyles)
  .replace('{{environment}}', colours.environment.map((c) => `- ${c}`).join('\n'))
  .replace('{{content}}', colours.content.map((c) => `- ${c}`).join('\n'))
  .replace('{{api}}', api);
writeFileSync(join(out, 'llms.txt'), llms);

console.log(`kit ${version}: ${candidates.length} colour utilities, ${files.length} API files → ${out}`);
