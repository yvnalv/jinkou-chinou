// Director: drives one headed GitHub walkthrough, records the page with the
// Chrome screencast (sharp JPEG frames at device pixel ratio 2), and logs every
// cursor move, click, typing burst, scroll and marked region so Remotion can
// place auto-zooms, overlays and SFX on the real moments.
import fs from 'node:fs';
import path from 'node:path';

// 16:9 tutorial geometry: 1280 x 720 CSS px at 1.5x = 1920 x 1080 frames (record.mjs passes the same scale)
export const VIEW = { width: 1280, height: 720 };
export const DPR = 1.5;

const now = () => Date.now() / 1000;
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

// Databro cursor (cream arrow, ink edge) and a lime click ripple, injected into
// every GitHub page so they show live in the window and in the recording.
export const CURSOR_INIT = `(() => {
  const install = () => {
    if (document.getElementById('__dbCursor')) return;
    const st = document.createElement('style');
    st.textContent = \`
      html { scrollbar-width: none; scroll-behavior: auto !important; }
      ::-webkit-scrollbar { display: none; }
      #__dbCursor { position: fixed; left: 0; top: 0; width: 28px; height: 34px; pointer-events: none;
        z-index: 2147483647; transform: translate(-3px, -2px); }
      .__dbRipple { position: fixed; width: 14px; height: 14px; margin: -7px 0 0 -7px; border: 3px solid #C1FF72;
        border-radius: 50%; pointer-events: none; z-index: 2147483646; animation: __dbR .55s ease-out forwards; }
      @keyframes __dbR { from { transform: scale(.4); opacity: 1 } to { transform: scale(4); opacity: 0 } }\`;
    document.documentElement.appendChild(st);
    const c = document.createElement('div');
    c.id = '__dbCursor';
    c.innerHTML = '<svg viewBox="0 0 34 40" width="28" height="34"><path d="M4 3 L4 31 L11.5 24.5 L16.5 36 L22 33.5 L17 22.5 L27 22.5 Z" fill="#F2EFEB" stroke="#121212" stroke-width="3" stroke-linejoin="round"/></svg>';
    const p = JSON.parse(sessionStorage.getItem('__dbPos') || '[300,560]');
    c.style.left = p[0] + 'px';
    c.style.top = p[1] + 'px';
    document.documentElement.appendChild(c);
  };
  document.addEventListener('mousemove', (e) => {
    const c = document.getElementById('__dbCursor');
    if (c) { c.style.left = e.clientX + 'px'; c.style.top = e.clientY + 'px'; }
    sessionStorage.setItem('__dbPos', JSON.stringify([e.clientX, e.clientY]));
  }, true);
  document.addEventListener('mousedown', (e) => {
    const r = document.createElement('div');
    r.className = '__dbRipple';
    r.style.left = e.clientX + 'px';
    r.style.top = e.clientY + 'px';
    document.documentElement.appendChild(r);
    setTimeout(() => r.remove(), 700);
  }, true);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', install);
  else install();
})();`;

export class Director {
  constructor(page, cdp, dir) {
    this.page = page;
    this.cdp = cdp;
    this.dir = dir;
    this.events = [];
    this.frames = [];
    this.pos = { x: 300, y: 560 };
  }

  log(kind, extra = {}) {
    const e = { kind, t: now(), ...extra };
    this.events.push(e);
    console.log(`  · ${kind}${extra.name ? ` ${extra.name}` : ''}${extra.text ? ` "${extra.text}"` : ''}`);
    return e;
  }

  // Deliberate pacing for the video (not a test wait): holds give the edit room to breathe.
  hold(ms) {
    return new Promise((r) => setTimeout(r, ms));
  }

  async startRecording() {
    fs.mkdirSync(path.join(this.dir, 'frames'), { recursive: true });
    this.cdp.on('Page.screencastFrame', ({ data, metadata, sessionId }) => {
      const file = path.join(this.dir, 'frames', `f${String(this.frames.length).padStart(5, '0')}.jpg`);
      fs.writeFileSync(file, Buffer.from(data, 'base64'));
      this.frames.push({ file: path.basename(file), t: metadata.timestamp ?? now() });
      this.cdp.send('Page.screencastFrameAck', { sessionId }).catch(() => {});
    });
    await this.cdp.send('Page.startScreencast', {
      format: 'jpeg', quality: 92, maxWidth: VIEW.width * DPR, maxHeight: VIEW.height * DPR, everyNthFrame: 1,
    });
    this.log('start');
  }

  async stopRecording() {
    this.log('end');
    await this.cdp.send('Page.stopScreencast').catch(() => {});
  }

  async goto(url) {
    await this.page.goto(url, { waitUntil: 'domcontentloaded' });
    await this.page.waitForLoadState('networkidle').catch(() => {});
    this.log('nav', { url });
  }

  async rect(locator) {
    const b = await locator.boundingBox();
    if (!b) throw new Error('element not visible for rect');
    return { x: b.x, y: b.y, w: b.width, h: b.height };
  }

  async moveTo(x, y, ms = 650) {
    const from = { ...this.pos };
    const steps = Math.max(8, Math.round(ms / 16));
    this.log('move', { from, to: { x, y }, ms });
    for (let i = 1; i <= steps; i++) {
      const k = ease(i / steps);
      await this.page.mouse.move(from.x + (x - from.x) * k, from.y + (y - from.y) * k);
      await this.hold(ms / steps);
    }
    this.pos = { x, y };
  }

  async moveToEl(locator, ms, dx = 0.5, dy = 0.5) {
    const r = await this.rect(locator);
    await this.moveTo(r.x + r.w * dx, r.y + r.h * dy, ms);
    return r;
  }

  async click(locator, { name = '', ms = 650, settle = 220 } = {}) {
    const r = await this.moveToEl(locator, ms);
    await this.hold(settle);
    this.log('click', { name, x: this.pos.x, y: this.pos.y, rect: r });
    await this.page.mouse.down();
    await this.hold(70);
    await this.page.mouse.up();
  }

  async type(locator, text, { name = 'search' } = {}) {
    const r = await this.rect(locator);
    const e = this.log('type', { name, text, rect: r });
    for (const ch of text) {
      await this.page.keyboard.type(ch);
      await this.hold(ch === ' ' ? 140 : 70 + Math.random() * 70);
    }
    e.t1 = now();
  }

  async press(key) {
    this.log('key', { text: key });
    await this.page.keyboard.press(key);
  }

  async mark(name, locator) {
    const r = await this.rect(locator);
    this.log('mark', { name, rect: r });
    return r;
  }

  // Smooth eased scroll so the element's top lands at `offset` CSS px from the viewport top.
  async scrollToEl(locator, { offset = 160, ms = 1100, name = '' } = {}) {
    const target = await locator.evaluate((el, off) => el.getBoundingClientRect().top + window.scrollY - off, offset);
    await this.scrollTo(target, ms, name);
  }

  async scrollTo(y, ms = 1100, name = '') {
    const e = this.log('scroll', { name, ms, from: await this.page.evaluate(() => window.scrollY), to: y });
    await this.page.evaluate(([y, ms]) => new Promise((res) => {
      const y0 = window.scrollY;
      const t0 = performance.now();
      const ez = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
      const step = (n) => {
        const k = Math.min(1, (n - t0) / ms);
        window.scrollTo({ top: y0 + (y - y0) * ez(k), behavior: 'instant' });
        if (k < 1) requestAnimationFrame(step);
        else requestAnimationFrame(() => requestAnimationFrame(res));
      };
      requestAnimationFrame(step);
    }), [y, ms]);
    e.t1 = now();
  }

  // Drag-select a phrase inside an element, like a person highlighting it.
  async selectText(locator, phrase, { name = '', ms = 900 } = {}) {
    const box = await locator.evaluate((el, s) => {
      const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      let n;
      while ((n = w.nextNode())) {
        const i = n.data.indexOf(s);
        if (i < 0) continue;
        const r = document.createRange();
        r.setStart(n, i);
        r.setEnd(n, i + s.length);
        const rs = [...r.getClientRects()];
        const b = r.getBoundingClientRect();
        const a = rs[0];
        const z = rs[rs.length - 1];
        return { x: b.left, y: b.top, w: b.width, h: b.height,
          sx: a.left + 1, sy: a.top + a.height / 2, ex: z.right - 1, ey: z.top + z.height / 2 };
      }
      return null;
    }, phrase);
    if (!box) throw new Error(`phrase not found: ${phrase}`);
    await this.moveTo(box.sx, box.sy, 600);
    await this.hold(150);
    const e = this.log('select', { name, text: phrase, rect: { x: box.x, y: box.y, w: box.w, h: box.h } });
    await this.page.mouse.down();
    const steps = Math.round(ms / 16);
    for (let i = 1; i <= steps; i++) {
      const k = ease(i / steps);
      await this.page.mouse.move(box.sx + (box.ex - box.sx) * k, box.sy + (box.ey - box.sy) * k);
      await this.hold(ms / steps);
    }
    await this.page.mouse.up();
    this.pos = { x: box.ex, y: box.ey };
    e.t1 = now();
  }

  // Writes events.json with times relative to the first recorded frame.
  save(meta) {
    const t0 = this.frames.length ? this.frames[0].t : this.events[0].t;
    const rel = (t) => Math.round((t - t0) * 1000) / 1000;
    const events = this.events.map((e) => ({ ...e, t: rel(e.t), ...(e.t1 ? { t1: rel(e.t1) } : {}) }));
    const end = events.find((e) => e.kind === 'end')?.t ?? rel(this.frames.at(-1).t);
    const out = { ...meta, viewport: VIEW, dpr: DPR, frameSize: { width: VIEW.width * DPR, height: VIEW.height * DPR },
      duration: end, frameCount: this.frames.length, events };
    fs.writeFileSync(path.join(this.dir, 'events.json'), JSON.stringify(out, null, 2));
    fs.writeFileSync(path.join(this.dir, 'frames.json'), JSON.stringify({ t0, end: t0 + end, frames: this.frames }, null, 1));
    return out;
  }
}
