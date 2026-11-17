// Verify aligned captions against the final voiceover before rendering.
//   - cues in order, none of zero length
//   - no cue starts inside a pause (ffmpeg silencedetect, -38 dB, 0.25 s), the classic sign of a caption
//     that will flash up before the words
//   - optional: start gap to Whisper's word times (rough, Whisper smears words; use it as a sanity check only)
// Usage (from the reel project):
//   node scripts/verify_captions.mjs vo-out/captions.json vo/final-16k.wav [vo/final-16k.words.json]
// Exit code 1 when a problem is found.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const [capsPath, audioPath, wordsPath] = process.argv.slice(2);
if (!capsPath || !audioPath) {
  console.error('Usage: node scripts/verify_captions.mjs <captions.json> <final audio> [whisper words.json]');
  process.exit(2);
}
const ffmpeg = path.resolve('node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe');
const run = spawnSync(ffmpeg, ['-hide_banner', '-i', path.resolve(audioPath), '-af', 'aformat=channel_layouts=mono,silencedetect=noise=-38dB:d=0.25', '-f', 'null', '-'], { encoding: 'utf8' });
if (run.status !== 0) {
  console.error(run.stderr?.slice(-600) ?? 'ffmpeg failed');
  process.exit(2);
}
const sil = [];
let s = null;
for (const [, kind, val] of run.stderr.matchAll(/silence_(start|end): (-?[\d.]+)/g)) {
  if (kind === 'start') s = +val;
  else if (s !== null) {
    sil.push([s, +val]);
    s = null;
  }
}

const caps = JSON.parse(fs.readFileSync(capsPath, 'utf8'));
const problems = [];
caps.forEach((c, i) => {
  if (i && c.start < caps[i - 1].start) problems.push(`cue ${c.id} starts before cue ${caps[i - 1].id}`);
  if (c.end <= c.start) problems.push(`cue ${c.id} has zero length`);
  const inside = sil.find(([a, b]) => c.start > a + 0.05 && c.start < b - 0.05);
  if (inside) problems.push(`cue ${c.id} starts at ${c.start} inside the pause ${inside[0].toFixed(2)}-${inside[1].toFixed(2)}: "${c.text}"`);
});

const result = { cues: caps.length, pauses: sil.length, problems: problems.length ? problems : 'none' };
if (wordsPath) {
  const norm = (t) => t.toLowerCase().replace(/[^a-z0-9']/g, '');
  const words = JSON.parse(fs.readFileSync(wordsPath, 'utf8')).filter((w) => /[a-z0-9]/i.test(w.text));
  const gaps = [];
  let j = 0;
  for (const c of caps) {
    const first = norm(c.text.split(' ')[0]);
    for (let k = j; k < Math.min(j + 25, words.length); k++) {
      if (norm(words[k].text) === first && Math.abs(words[k].start - c.start) < 2) {
        gaps.push(Math.abs(words[k].start - c.start));
        j = k + 1;
        break;
      }
    }
  }
  gaps.sort((a, b) => a - b);
  if (gaps.length) {
    result.whisperMatched = gaps.length;
    result.whisperMedianGap = +gaps[Math.floor(gaps.length / 2)].toFixed(3);
  }
}
console.log(JSON.stringify(result, null, 1));
process.exit(problems.length ? 1 : 0);
