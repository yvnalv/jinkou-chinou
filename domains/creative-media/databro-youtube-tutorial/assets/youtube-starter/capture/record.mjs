// Records walkthrough scenes in a visible (headed) Chromium window and writes, per scene:
//   clips/<id>/frames/*.jpg  (Chrome screencast, 2x device pixels)
//   clips/<id>/events.json   (clicks, typing, scrolls, marked regions; viewport CSS px, seconds from frame 0)
//   clips/<id>/<id>.mp4      (30 fps CFR, TV-range yuv420p, see assemble.mjs)
//
// Usage
//   node record.mjs <scene-id> [<scene-id> ...] [--headless]
//       Fresh, signed-out browser (default; public pages only). --headless only for dry runs.
//   node record.mjs --login --profile <dir> [--url <start url>]
//       Granted session, step 1: opens a dedicated browser profile, records nothing. The creator signs
//       in by hand (the agent never types credentials), then closes the window.
//   node record.mjs <scene-id> ... --profile <dir> --confirmed
//       Granted session, step 2: records inside that signed-in profile. Refuses to run without
//       --confirmed, which the agent may pass only after the creator said yes to this exact recording.
//
// Scenes live in scenes.mjs. Keep profile folders out of git and out of any delivery folder.
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { Director, VIEW, DPR, CURSOR_INIT } from './director.mjs';
import { SCENES } from './scenes.mjs';
import { assemble } from './assemble.mjs';

const argv = process.argv.slice(2);
const flag = (n) => argv.includes(n);
const value = (n) => {
  const i = argv.indexOf(n);
  return i >= 0 ? argv[i + 1] : undefined;
};
const profile = value('--profile');
const ids = argv.filter((a, i) => !a.startsWith('--') && !['--profile', '--url'].includes(argv[i - 1]));
const headless = flag('--headless') || !!process.env.HEADLESS;
// Real device pixels: in headed mode the emulated deviceScaleFactor alone gives 1x screencast frames
const launchArgs = [`--force-device-scale-factor=${DPR}`, '--window-size=1300,860', '--window-position=20,20'];
const ctxOpts = { viewport: VIEW, deviceScaleFactor: DPR, colorScheme: 'dark', locale: 'en-US' };

if (flag('--login')) {
  if (!profile) {
    console.error('error: --login needs --profile <dir>');
    process.exit(1);
  }
  const ctx = await chromium.launchPersistentContext(path.resolve(profile), { headless: false, ...ctxOpts, args: launchArgs });
  const page = ctx.pages()[0] ?? (await ctx.newPage());
  await page.goto(value('--url') ?? 'about:blank');
  console.log('Sign in by hand in the opened window (nothing is recorded), then close the window.');
  await new Promise((resolve) => ctx.on('close', resolve));
  process.exit(0);
}

if (!ids.length || ids.some((id) => !SCENES[id])) {
  console.error(`scene ids: ${Object.keys(SCENES).join(', ')}`);
  process.exit(1);
}
if (profile && !flag('--confirmed')) {
  console.error("error: --profile records the creator's signed-in session. Ask the creator first, then add --confirmed.");
  process.exit(2);
}

let browser = null;
let persistent = null;
if (profile) {
  persistent = await chromium.launchPersistentContext(path.resolve(profile), { headless, ...ctxOpts, args: launchArgs });
  await persistent.addInitScript(CURSOR_INIT);
} else {
  browser = await chromium.launch({ headless, args: launchArgs });
}

for (const id of ids) {
  console.log(`\n▶ ${id}`);
  const dir = path.resolve('clips', id);
  fs.rmSync(dir, { recursive: true, force: true });
  let ctx = persistent;
  if (!ctx) {
    ctx = await browser.newContext(ctxOpts);
    await ctx.addInitScript(CURSOR_INIT);
  }
  const page = await ctx.newPage();
  const cdp = await ctx.newCDPSession(page);
  const d = new Director(page, cdp, dir);
  await d.startRecording();
  try {
    await SCENES[id](d);
  } finally {
    await d.stopRecording();
  }
  const meta = d.save({ id, recordedAt: new Date().toISOString(), session: profile ? 'granted-profile' : 'signed-out' });
  const { out, seconds } = assemble(dir, id);
  console.log(`  ✓ ${meta.frameCount} frames, ${seconds.toFixed(1)} s → ${path.relative(process.cwd(), out)}`);
  await page.close();
  if (!persistent) await ctx.close();
}
if (persistent) await persistent.close();
if (browser) await browser.close();
