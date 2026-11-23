// Bundle once, render the cover and review frames: node scripts/stills.mjs [frame ...]
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
import fs from 'node:fs';
import path from 'node:path';
const tl = JSON.parse(fs.readFileSync('src/data/timeline.json', 'utf8'));
const serveUrl = await bundle({ entryPoint: path.resolve('src/index.ts') });
const cover = await selectComposition({ serveUrl, id: 'ReelCover' });
await renderStill({ composition: cover, serveUrl, output: 'out/cover.png' });
const comp = await selectComposition({ serveUrl, id: 'Reel' });
let frames = process.argv.slice(2).map(Number);
if (!frames.length) frames = tl.scenes.map((s) => s.from + Math.min(s.durationInFrames - 14, Math.max(...Object.values(s.cues), 0) + 26));
for (const f of frames) {
  await renderStill({ composition: comp, serveUrl, output: `out/review/f${String(f).padStart(4, '0')}.png`, frame: f });
  console.log('frame', f);
}
