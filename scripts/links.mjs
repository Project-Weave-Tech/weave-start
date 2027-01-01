// Gives every page an address of its own per language: /de/, /de/architectures, /de/use-cases, /de/faq/ and /de/faq/<question>,
// the same with en. A chat reads title, text and picture there, a person is led on to the page itself, which then shows this address.
// Titles and texts come from the pages. Use: node scripts/links.mjs
// Needs Playwright with Chromium. CHROME=<path to a browser> and PLAYWRIGHT=<path next to its node_modules> are optional.
import { mkdirSync, rmSync, writeFileSync, existsSync, readFileSync } from 'node:fs';
import { resolve, dirname, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { createHash } from 'node:crypto';
import { createServer } from 'node:http';

const site = 'https://start.projectweave.tech';
const here = process.env.SITE_DIR || resolve(dirname(fileURLToPath(import.meta.url)), '..');
const { chromium } = createRequire(process.env.PLAYWRIGHT || import.meta.url)('playwright-core');
const type = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2' };
const server = createServer((q, a) => {
  const f = resolve(here, '.' + new URL(q.url, site).pathname.replace(/\/$/, '/index.html'));
  if (!f.startsWith(here) || !existsSync(f)) return a.writeHead(404).end();
  a.writeHead(200, { 'content-type': type[extname(f)] || 'application/octet-stream' }).end(readFileSync(f));
}).listen(0, '127.0.0.1');
await new Promise(r => server.once('listening', r));
const local = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch({ executablePath: process.env.CHROME });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });

// What each address shows. to: where it leads, with # for the language. share: the picture of the phones instead of one made here
const all = [];
for (const l of ['en', 'de']) {
  const open = async path => { await page.goto('about:blank'); await page.goto(local + path); await page.waitForSelector('h1,h2'); };
  const text = s => page.evaluate(s => [...document.querySelectorAll(s)].at(-1).textContent, s);
  const phones = l === 'de' ? '/logo/share-de.png' : '/logo/share.png';
  await open(`/#${l}`);
  all.push({ l, path: '', file: 'index', to: `/#${l}`, q: await text('h1'), short: l === 'de' ? 'Project Weave bringt offene Protokolle in echte Gemeinschaften und ihre Erfahrungen zurück zu den Protokollen.'
    : 'Project Weave brings open protocols to real communities, and brings their feedback back to the protocols.', share: phones, index: '/' });
  const build = await text('#build h2');
  all.push({ l, path: 'use-cases', file: 'use-cases', to: `/use-cases/#${l}`, q: build, share: phones, index: '/use-cases/',
    short: l === 'de' ? 'Fünf Ideen für Community-Apps, die zusammenarbeiten.' : 'Five ideas for community apps that work together.' });
  await open(`/architectures.html#${l}`);
  all.push({ l, path: 'architectures', file: 'architectures', to: `/architectures.html#${l}`, q: await text('h1'), short: await text('.axi') });
  await open(`/faq.html#${l}`);
  const faq = await page.evaluate(l => [{ id: '', q: document.querySelector(`h1 [lang=${l}]`).textContent, short: document.querySelector(`.in[lang=${l}]`).textContent },
    ...[...document.querySelectorAll('article')].map(a => { const d = a.querySelector(`:scope>[lang=${l}]`); return { id: a.id, q: d.querySelector('h2').textContent, short: d.dataset.short, html: d.innerHTML }; })], l);
  for (const { id, ...x } of faq) all.push({ l, path: `faq/${id}`, file: `faq/${id || 'index'}`, to: `/faq.html#${l}${id && '/' + id}`, ...x });
}

// The net around the text, as on the picture of the start page. The same numbers every time, so the pictures stay the same
let n = 7; const rnd = () => (n = n * 16807 % 2147483647) / 2147483647;
const P = [];
for (let y = 0; y < 5; y++) for (let x = 0; x < 9; x++) P.push([x * 150 + (rnd() - .5) * 90, y * 158 + (rnd() - .5) * 90]);
const clear = ([x, y]) => x > 1015 || y < 62 || y > 575 || (y > 470 && x > 620);
const line = [], dot = [];
P.forEach((p, i) => { if (!clear(p)) return; dot.push(`<circle cx="${p[0]}" cy="${p[1]}" r="${6 + i % 4}" ${i % 3 ? 'fill="#07451E" stroke="#4A7F58" stroke-width="3"' : 'fill="#4A7F58"'}/>`);
  P.forEach((o, j) => { if (j > i && clear(o) && Math.hypot(p[0] - o[0], p[1] - o[1]) < 205) line.push(`<path d="M${p}L${o}"/>`); }); });
const net = `<svg viewBox="0 0 1200 630"><g stroke="#1F5C35" stroke-width="2.500">${line.join('')}</g>${dot.join('')}</svg>`;
const draw = async (q, short, path) => {
  await page.evaluate(([net, q, short]) => {
    document.body.innerHTML = `<style>body{margin:0;width:1200px;height:630px;overflow:hidden;background:#07451E;color:#fff;font-family:Inter}svg{position:absolute;inset:0;width:1200px}div{position:absolute;left:84px;top:0;width:900px;height:630px;display:flex;flex-direction:column;justify-content:center}h1{all:unset;font-size:64px;font-weight:700;line-height:1.14;letter-spacing:-.035em;text-wrap:balance}p{margin:30px 0 0;font-size:37px;line-height:1.42;color:#DCE8D2;text-wrap:pretty}</style>${net}<div><h1></h1><p></p></div>`;
    document.querySelector('h1').textContent = q; document.querySelector('p').textContent = short;
  }, [net, q, short]);
  await page.evaluate(() => document.fonts.ready);
  if (await page.evaluate(() => [...document.querySelectorAll('h1,p')].reduce((s, e) => s + e.getBoundingClientRect().height, 30)) > 560) throw new Error(`${path}: the text is too long for the picture.`);
  return page.screenshot({ path });
};

const esc = t => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
for (const l of ['en', 'de']) { rmSync(`${here}/${l}`, { recursive: true, force: true }); mkdirSync(`${here}/${l}/faq`, { recursive: true }); }
for (const { l, path, file, to, q, short, html, share, index } of all) {
  if (!q || !short) throw new Error(`${l}/${path}: title or short text is missing.`);
  const url = `${site}/${l}/${path}`, png = share ? readFileSync(here + share) : await draw(q, short, `${here}/${l}/${file}.png`);
  const image = `${site}${share || `/${l}/${file}.png`}?v=${createHash('sha256').update(png).digest('hex').slice(0, 8)}`;
  // A section or a number after the # goes along
  const lead = path === '' ? `location.replace('${to}'+location.hash.replace('#','/'))`
    : path === 'use-cases' ? `location.replace('${to}'+location.hash.replace('#','-'))` : `location.replace('${to}')`;
  writeFileSync(`${here}/${l}/${file}.html`, `<!DOCTYPE html>
<html lang="${l}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light dark">${index ? `<link rel="canonical" href="${site}${index}">` : '<meta name="robots" content="noindex">'}
<title>${esc(q)}${q.includes('Project Weave') ? '' : ': Project Weave'}</title><meta name="description" content="${esc(short)}">
<meta property="og:type" content="${html ? 'article' : 'website'}"><meta property="og:site_name" content="Project Weave"><meta property="og:locale" content="${l === 'de' ? 'de_DE' : 'en_US'}">
<meta property="og:title" content="${esc(q)}"><meta property="og:description" content="${esc(short)}"><meta property="og:url" content="${url}">
<meta property="og:image" content="${image}"><meta property="og:image:type" content="image/png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(`${q}. ${short}`.replace('?.', '?'))}">
<meta name="twitter:card" content="summary_large_image"><link rel="icon" href="/logo/icon.png">
<script>try{const t=localStorage.getItem('rls-theme');if(t)document.documentElement.style.colorScheme=t}catch(e){}document.documentElement.classList.add('js');${lead}</script><style>.js body{display:none}</style></head><body>
${html || `<h1>${esc(q)}</h1><p>${esc(short)}</p>`}
<p><a href="${to}">Project Weave</a></p>
</body></html>
`);
  console.log(`/${l}/${path}`);
}
await browser.close(); server.close();
