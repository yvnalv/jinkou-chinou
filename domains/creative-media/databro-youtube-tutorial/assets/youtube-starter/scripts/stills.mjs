// Bundle once, render the thumbnail and review frames: node scripts/stills.mjs [frame ...]
// Default frames: one per segment just after its last cue, plus the end screen.
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
import fs from 'node:fs';
import path from 'node:path';
const tl = JSON.parse(fs.readFileSync('src/data/timeline.json', 'utf8'));
const serveUrl = await bundle({ entryPoint: path.resolve('src/index.ts') });
fs.mkdirSync('out/review', { recursive: true });
const thumb = await selectComposition({ serveUrl, id: 'Thumbnail' });
await renderStill({ composition: thumb, serveUrl, output: 'out/thumbnail.png' });
console.log('out/thumbnail.png');
const comp = await selectComposition({ serveUrl, id: 'Tutorial' });
let frames = process.argv.slice(2).map(Number);
if (!frames.length) {
  frames = tl.scenes.map((s) => s.from + Math.min(s.durationInFrames - 14, Math.max(...Object.values(s.cues), 0) + 26));
  frames.push(tl.totalFrames + 60);
}
for (const f of frames) {
  const out = `out/review/f${String(f).padStart(5, '0')}.png`;
  await renderStill({ composition: comp, serveUrl, output: out, frame: f });
  console.log(out);
}
