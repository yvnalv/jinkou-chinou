// Contact sheets of review stills: node sheet.mjs <outPrefix> <img> <img> ...  (6 per sheet, 3 x 2)
import { chromium } from 'playwright';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const [prefix, ...imgs] = process.argv.slice(2);
const b = await chromium.launch();
const page = await b.newPage({ viewport: { width: 1200, height: 1100 } });
for (let i = 0; i < imgs.length; i += 6) {
  const group = imgs.slice(i, i + 6);
  const html = `<body style="margin:0;background:#333;display:grid;grid-template-columns:repeat(3,400px);gap:0">${group
    .map((p) => `<div style="position:relative"><img src="${pathToFileURL(path.resolve(p)).href}" style="width:400px;display:block"><div style="position:absolute;left:4px;top:4px;background:#000;color:#0f0;font:14px monospace;padding:2px 4px">${path.basename(p)}</div></div>`)
    .join('')}</body>`;
  const tmp = path.resolve(`${prefix}-tmp.html`);
  (await import('node:fs')).writeFileSync(tmp, html);
  await page.goto(pathToFileURL(tmp).href, { waitUntil: 'load' });
  const out = `${prefix}-${i / 6 + 1}.png`;
  await page.screenshot({ path: out, fullPage: true });
  console.log(out);
}
await b.close();
