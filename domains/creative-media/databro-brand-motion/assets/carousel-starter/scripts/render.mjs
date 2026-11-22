// Bundle once, then render compositions as 2.5x PNGs into out/<id>.png.
//   node scripts/render.mjs                 -> every composition
//   node scripts/render.mjs Slide02 Cta     -> only these ids
// 4:5 slides become 2700x3375, 9:16 reel covers 2700x4800.
import path from 'node:path';
import { bundle } from '@remotion/bundler';
import { getCompositions, renderStill } from '@remotion/renderer';

const only = process.argv.slice(2);
const root = path.resolve(import.meta.dirname, '..');
const serveUrl = await bundle({ entryPoint: path.join(root, 'src/index.ts') });
const comps = await getCompositions(serveUrl);
for (const c of comps) {
  if (only.length && !only.includes(c.id)) continue;
  const output = path.join(root, 'out', `${c.id}.png`);
  await renderStill({ composition: c, serveUrl, output, scale: 2.5, imageFormat: 'png' });
  console.log('rendered', output);
}
