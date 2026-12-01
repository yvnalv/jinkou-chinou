// JupyterLab helpers for live-coding captures (JupyterLab 4, CodeMirror 6 editor).
// Code is typed with keyboard.insertText one character at a time: it looks like typing, but it skips
// the editor's auto-indent and bracket auto-closing, so the code on screen is exactly the code you wrote
// (indentation included). Selectors were written for JupyterLab 4.x; verify them on the first dry run
// (references/livecoding-capture-guide.md, section 4) and fix them here if the UI changed.

const NOTEBOOK = '.jp-NotebookPanel:not(.lm-mod-hidden) .jp-Notebook';
const ACTIVE = `${NOTEBOOK} .jp-Cell.jp-mod-active`;

/** Open a notebook (URL from start_jupyterlab.py, for example http://127.0.0.1:8899/lab/tree/demo.ipynb). */
export async function openNotebook(d, url) {
  await d.goto(url);
  await d.page.locator(`${NOTEBOOK} .jp-Cell`).first().waitFor({ state: 'visible', timeout: 60000 });
  await d.hold(1500); // let the kernel start; the first run waits for the prompt anyway
  d.log('notebook', { url });
}

/** Focus the active cell's editor (edit mode) with a visible click. */
export async function focusCell(d) {
  const editor = d.page.locator(`${ACTIVE} .cm-content`).first();
  await d.click(editor, { name: 'cell editor', ms: 600 });
  return editor;
}

/** Add a new code cell below the active one and enter edit mode. */
export async function newCell(d) {
  await d.page.keyboard.press('Escape');
  await d.page.keyboard.press('b');
  await d.hold(250);
  return focusCell(d);
}

/** Type code into the focused cell like a person (about 45 to 100 ms per character, pauses at line ends). */
export async function typeCode(d, code, { name = 'code' } = {}) {
  const editor = d.page.locator(`${ACTIVE} .cm-content`).first();
  const e = d.log('type', { name, text: code.split('\n')[0].slice(0, 60), rect: await d.rect(editor) });
  for (const ch of code) {
    await d.page.keyboard.insertText(ch);
    await d.hold(ch === '\n' ? 260 : ch === ' ' ? 90 : 45 + Math.random() * 55);
  }
  e.t1 = Date.now() / 1000;
}

/** Run the active cell (Shift+Enter), wait until its prompt shows a number, and mark its output. */
export async function runCell(d, { name = 'output', timeout = 120000 } = {}) {
  const cell = await d.page.locator(ACTIVE).first().elementHandle();
  d.log('key', { text: 'Shift+Enter' });
  await d.page.keyboard.press('Shift+Enter');
  await d.page.waitForFunction(
    (el) => /\[\d+\]/.test(el.querySelector('.jp-InputPrompt')?.textContent || ''),
    cell,
    { timeout },
  );
  await d.hold(400);
  const out = await cell.$('.jp-OutputArea');
  const b = out ? await out.boundingBox() : null;
  if (b && b.height > 4) d.log('mark', { name, rect: { x: b.x, y: b.y, w: b.width, h: b.height } });
  else d.log('mark', { name, rect: null });
}

/** Scroll the notebook panel (JupyterLab scrolls inside its own panel, not the window) so a cell's output sits near the top. */
export async function scrollToOutput(d, nth, { offset = 120, ms = 900, name = 'output' } = {}) {
  const out = d.page.locator(`${NOTEBOOK} .jp-Cell`).nth(nth).locator('.jp-OutputArea');
  const e = d.log('scroll', { name, ms });
  await out.evaluate((el, [off, dur]) => new Promise((res) => {
    let p = el.parentElement;
    while (p && p.scrollHeight <= p.clientHeight + 2) p = p.parentElement;
    if (!p) return res();
    const y0 = p.scrollTop;
    const y1 = y0 + el.getBoundingClientRect().top - p.getBoundingClientRect().top - off;
    const t0 = performance.now();
    const ez = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const step = (n) => {
      const k = Math.min(1, (n - t0) / dur);
      p.scrollTop = y0 + (y1 - y0) * ez(k);
      if (k < 1) requestAnimationFrame(step); else requestAnimationFrame(() => requestAnimationFrame(res));
    };
    requestAnimationFrame(step);
  }), [offset, ms]);
  e.t1 = Date.now() / 1000;
}
