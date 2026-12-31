// Refreshes the files for AI assistants: llms.txt, resources.json, prompts/, skills/,
// content/sections/choose.md, .well-known/ai-catalog.json and developers.md.
// They are written in Kevin's repository weave-developer-page. developers.md is the
// exception: it is the English text of our own index.html.
// Use: node scripts/ai-files.mjs <path to a checkout of weave-developer-page>
import { execFileSync } from 'node:child_process';
import { cpSync, readFileSync, writeFileSync, rmSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const site = 'https://start.projectweave.tech';
const here = resolve(dirname(fileURLToPath(import.meta.url)), '..');
if (!process.argv[2]) throw new Error('Give the path to a checkout of weave-developer-page.');
const from = resolve(process.argv[2]);
execFileSync('node', ['scripts/build.mjs'], { cwd: from, stdio: 'inherit', env: { ...process.env, SITE_URL: site, BUILD_TARGET: 'prod' } });

for (const f of ['prompts', 'skills', 'content', '.well-known']) rmSync(`${here}/${f}`, { recursive: true, force: true });
mkdirSync(`${here}/content/sections`, { recursive: true });
mkdirSync(`${here}/.well-known`, { recursive: true });
for (const f of ['llms.txt', 'resources.json', 'prompts', 'skills', 'content/sections/choose.md', '.well-known/ai-catalog.json']) cpSync(`${from}/dist/${f}`, `${here}/${f}`, { recursive: true });

// The overview is our own page, so describe what it holds.
const theirs = 'Every section of the developer page in one markdown file: what it is, how it works, what works today, what can go wrong.';
const ours = 'The Weave start page in one markdown file: what you can build, what it is about, the stack, the building blocks and where to start.';
for (const f of ['llms.txt', 'resources.json']) {
  const t = readFileSync(`${here}/${f}`, 'utf8');
  if (!t.includes(theirs)) throw new Error(`${f}: the description of developers.md has changed. Update it in this script.`);
  writeFileSync(`${here}/${f}`, t.replace(theirs, ours));
}

// Anton, 29 December 2026: the Real Life Trust Protocol is pre-alpha. Say so until Kevin's list does.
const cat = JSON.parse(readFileSync(`${here}/resources.json`, 'utf8')), rltp = cat.resources.find((r) => r.id === 'rltp');
if (!rltp) throw new Error('resources.json: no entry "rltp".');
if (!rltp.status) {
  rltp.status = 'Pre-alpha';
  writeFileSync(`${here}/resources.json`, JSON.stringify(cat, null, 2) + '\n');
  const l = readFileSync(`${here}/llms.txt`, 'utf8'), use = `Use when: ${rltp.use_when}`;
  if (l.split(use).length !== 2) throw new Error('llms.txt: the entry of the Real Life Trust Protocol was not found once.');
  writeFileSync(`${here}/llms.txt`, l.replace(use, `${use} Status: Pre-alpha.`));
}

const html = readFileSync(`${here}/index.html`, 'utf8');
const t = new Function(`${html.match(/const T=\{[\s\S]*?\n\n/)[0]};return T`)().en;
const md = (s) => s.replace(/<a href="([^"]+)">(.*?)<\/a>/g, '[$2]($1)').replace(/<\/?b>/g, '**');
const list = (rows) => rows.map(([a, b]) => `- **${a}:** ${md(b)}`).join('\n');
const board = 'https://project-weave-tech.github.io/dtg-interop/';
writeFileSync(`${here}/developers.md`, `# ${t.h}

> The Project Weave start page for app developers (${site}) as plain text.

${md(t.i)}

## ${t.uc}

${md(t.ye).replace('#join', 'mailto:hello@projectweave.tech')}

${t.u3.map((x) => `- ${x}`).join('\n')}

## ${t.wh}

${list(t.q)}

## ${t.sk}

${t.ly.map(([a, b], i) => `${i + 1}. **${a}**${b.length ? `: ${b.join(', ')}` : ''}`).join('\n')}

${md(t.sw)}

## ${t.how}

${t.d.concat([t.tr]).map(([a, b], i) => `### ${a}\n\n${md(b)}\n\n${t.x[i].map(md).join('\n\n')}`).join('\n\n')}

## ${t.st}

${t.go.map(([n, w, u, s]) => `- [${n}](${u})${s ? ` (${s.toLowerCase()})` : ''}: ${w}`).join('\n')}

${t.s2[0]}[${t.s2[1]}](${board})${t.s2[2]}

## For AI assistants

Start with [llms.txt](${site}/llms.txt).
`);
console.log('Files for AI assistants written.');
