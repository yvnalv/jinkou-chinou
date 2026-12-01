// Review stills for both variants: node scripts/review.mjs [A|B ...]  -> out/review/<V>-<scene>-<frame>.png and out/cover.png
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
import fs from 'node:fs';
import path from 'node:path';
const tl = JSON.parse(fs.readFileSync('src/data/timeline.json', 'utf8'));
const which = process.argv.slice(2).length ? process.argv.slice(2) : ['A', 'B'];
const serveUrl = await bundle({ entryPoint: path.resolve('src/index.ts') });
fs.mkdirSync('out/review', { recursive: true });
if (!process.env.NO_COVER) {
  const cover = await selectComposition({ serveUrl, id: 'ReelCover' });
  await renderStill({ composition: cover, serveUrl, output: 'out/cover.png' });
  console.log('cover');
}
for (const v of which) {
  const comp = await selectComposition({ serveUrl, id: v === 'A' ? 'Reel' : 'ReelB' });
  for (const s of tl.scenes) {
    const last = Math.max(...Object.values(s.cues), 0);
    const frames = [s.from + Math.round(s.durationInFrames * 0.45), s.from + Math.min(s.durationInFrames - 14, last + 26)];
    for (const f of frames) {
      await renderStill({ composition: comp, serveUrl, output: `out/review/${v}-${s.id}-${String(f).padStart(4, '0')}.png`, frame: f });
    }
  }
  console.log(v, 'done');
}
