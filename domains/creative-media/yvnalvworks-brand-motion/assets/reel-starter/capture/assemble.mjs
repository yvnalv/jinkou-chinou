// Joins recorded screencast frames into a 30 fps CFR H.264 clip using each frame's real timestamp.
// Usage: node assemble.mjs <scene-id> ...
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

// Remotion's bundled ffmpeg (any platform), then ffmpeg on PATH.
const FFMPEG = (() => {
  const base = path.resolve('../node_modules/@remotion');
  const dir = fs.existsSync(base) ? fs.readdirSync(base).find((d) => d.startsWith('compositor-')) : undefined;
  if (dir) for (const exe of ['ffmpeg.exe', 'ffmpeg']) if (fs.existsSync(path.join(base, dir, exe))) return path.join(base, dir, exe);
  return 'ffmpeg';
})();

export function assemble(dir, id) {
  const { t0, end, frames } = JSON.parse(fs.readFileSync(path.join(dir, 'frames.json'), 'utf8'));
  const lines = [];
  frames.forEach((f, i) => {
    const next = i + 1 < frames.length ? frames[i + 1].t : end;
    lines.push(`file 'frames/${f.file}'`, `duration ${Math.max(0.001, next - f.t).toFixed(4)}`);
  });
  lines.push(`file 'frames/${frames.at(-1).file}'`);
  fs.writeFileSync(path.join(dir, 'concat.txt'), lines.join('\n'));
  const out = path.join(dir, `${id}.mp4`);
  execFileSync(FFMPEG, ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', 'concat.txt',
    '-fps_mode', 'cfr', '-r', '30', '-vf', 'scale=in_range=full:out_range=tv,format=yuv420p', '-color_range', 'tv', '-c:v', 'libx264', '-crf', '14', '-preset', 'slow', `${id}.mp4`], { cwd: dir });
  return { out, seconds: end - t0 };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  for (const id of process.argv.slice(2)) {
    const { out, seconds } = assemble(path.resolve('clips', id), id);
    console.log(`${id}: ${seconds.toFixed(1)} s -> ${out}`);
  }
}
