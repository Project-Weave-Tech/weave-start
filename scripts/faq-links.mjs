// Writes one small page and one preview picture per question and language: q/<language>/<id>.html and .png.
// A chat reads the preview from there, a person is led on to the question in faq.html.
// Use: node scripts/faq-links.mjs   Needs Playwright with Chromium (or CHROME=<path to a browser>).
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
import { createHash } from 'node:crypto';

const site = 'https://start.projectweave.tech';
const here = process.env.SITE_DIR || resolve(dirname(fileURLToPath(import.meta.url)), '..');
const { chromium } = createRequire(process.env.PLAYWRIGHT || import.meta.url)('playwright-core');
const browser = await chromium.launch({ executablePath: process.env.CHROME });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.goto(pathToFileURL(`${here}/faq.html`).href);
const all = await page.evaluate(() => [...document.querySelectorAll('article')].flatMap(a => ['en', 'de'].map(l => {
  const d = a.querySelector(`:scope>[lang=${l}]`);
  return { id: a.id, l, q: d.querySelector('h2').textContent, short: d.dataset.short, html: d.innerHTML };
})));
const esc = t => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// The net around the text, as on the preview of the start page. The same numbers every time, so the pictures stay the same
let n = 7; const rnd = () => (n = n * 16807 % 2147483647) / 2147483647;
const P = [];
for (let y = 0; y < 5; y++) for (let x = 0; x < 9; x++) P.push([x * 150 + (rnd() - .5) * 90, y * 158 + (rnd() - .5) * 90]);
const clear = ([x, y]) => x > 1015 || y < 62 || y > 575 || (y > 470 && x > 620);
const line = [], dot = [];
P.forEach((p, i) => { if (!clear(p)) return; dot.push(`<circle cx="${p[0]}" cy="${p[1]}" r="${6 + i % 4}" ${i % 3 ? 'fill="#07451E" stroke="#4A7F58" stroke-width="3"' : 'fill="#4A7F58"'}/>`);
  P.forEach((o, j) => { if (j > i && clear(o) && Math.hypot(p[0] - o[0], p[1] - o[1]) < 205) line.push(`<path d="M${p}L${o}"/>`); }); });
const net = `<svg viewBox="0 0 1200 630"><g stroke="#1F5C35" stroke-width="2.500">${line.join('')}</g>${dot.join('')}</svg>`;

rmSync(`${here}/q`, { recursive: true, force: true });
for (const { id, l, q, short, html } of all) {
  if (!short) throw new Error(`${id} (${l}): data-short is missing.`);
  mkdirSync(`${here}/q/${l}`, { recursive: true });
  await page.evaluate(([net, q, short]) => {
    document.body.innerHTML = `<style>body{margin:0;width:1200px;height:630px;overflow:hidden;background:#07451E;color:#fff;font-family:Inter}svg{position:absolute;inset:0;width:1200px}div{position:absolute;left:84px;top:0;width:900px;height:630px;display:flex;flex-direction:column;justify-content:center}h1{all:unset;font-size:64px;font-weight:700;line-height:1.14;letter-spacing:-.035em;text-wrap:balance}p{margin:30px 0 0;font-size:37px;line-height:1.42;color:#DCE8D2;text-wrap:pretty}small{margin-top:36px;font-size:27px;font-weight:600;color:#A9C795}</style>${net}<div><h1></h1><p></p><small>Project Weave</small></div>`;
    document.querySelector('h1').textContent = q; document.querySelector('p').textContent = short;
  }, [net, q, short]);
  await page.evaluate(() => document.fonts.ready);
  const high = await page.evaluate(() => [...document.querySelectorAll('h1,p,small')].reduce((s, e) => s + e.getBoundingClientRect().height, 66));
  if (high > 560) throw new Error(`${id} (${l}): the text is too long for the picture.`);
  const png = await page.screenshot({ path: `${here}/q/${l}/${id}.png` });
  const v = createHash('sha256').update(png).digest('hex').slice(0, 8), to = `../../faq.html#${l}/${id}`;
  writeFileSync(`${here}/q/${l}/${id}.html`, `<!DOCTYPE html>
<html lang="${l}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>${esc(q)}</title><meta name="description" content="${esc(short)}">
<meta property="og:type" content="article"><meta property="og:site_name" content="Project Weave"><meta property="og:locale" content="${l === 'de' ? 'de_DE' : 'en_US'}">
<meta property="og:title" content="${esc(q)}"><meta property="og:description" content="${esc(short)}"><meta property="og:url" content="${site}/q/${l}/${id}">
<meta property="og:image" content="${site}/q/${l}/${id}.png?v=${v}"><meta property="og:image:type" content="image/png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(q + ' ' + short)}">
<meta name="twitter:card" content="summary_large_image"><link rel="icon" href="../../logo/icon.png">
<script>location.replace('${to}')</script></head><body>
${html}
<p><a href="${to}">Project Weave</a></p>
</body></html>
`);
  console.log(`q/${l}/${id}`);
}
await browser.close();
