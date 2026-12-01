// Review stills: node scripts/review.mjs [A|B ...] [--frames 120,480]
//   -> out/review/<V>-<scene>-<frame>.png, two per scene (mid-scene and just before it ends), bundling once.
// Open every still: centering on x 540, safe zones, overlaps with captions (Y 1480), highlight on the right thing.
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const fi = args.indexOf('--frames');
const fixed = fi >= 0 ? args[fi + 1].split(',').map(Number) : null;
const which = args.filter((a, i) => ['A', 'B'].includes(a) && args[i - 1] !== '--frames');
const scenes = JSON.parse(fs.readFileSync('src/data/scenes.json', 'utf8'));
const serveUrl = await bundle({ entryPoint: path.resolve('src/index.ts') });
fs.mkdirSync('out/review', { recursive: true });
for (const v of which.length ? which : ['A']) {
  const composition = await selectComposition({ serveUrl, id: v === 'A' ? 'YvnalvworksReel' : 'YvnalvworksReelB' });
  const shots = fixed
    ? fixed.map((f) => ['f', f])
    : scenes.flatMap((s) => {
        const a = Math.round(s.start * 30);
        const b = Math.round(s.end * 30);
        return [[s.id, Math.round((a + b) / 2)], [s.id, b - 8]];
      });
  for (const [id, frame] of shots) {
    const f = Math.min(frame, composition.durationInFrames - 1);
    await renderStill({ composition, serveUrl, frame: f, output: `out/review/${v}-${id}-${String(f).padStart(4, '0')}.png` });
  }
  console.log(v, shots.length, 'stills in out/review');
}
