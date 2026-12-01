# Live-Coding Capture Guide (local JupyterLab, headed Playwright)

How to record live coding for a Databro YouTube tutorial: a local JupyterLab driven by Playwright in a visible window, typing code like a person, running cells, and logging every moment so the edit can zoom and annotate on the spoken words.

**Contents:** 1. Consent · 2. Environment · 3. Recording geometry · 4. First run (verify the helpers) · 5. Writing segments · 6. Recording · 7. Editing · 8. Pitfalls

---

## 1. Consent (hard rules)

* **Ask before every install** (Playwright in `capture/`, a JupyterLab venv, Chromium) with the exact command, folder and size, and wait for a yes.
* **Ask before every recording session**, saying which notebooks, which code, and which data. Record **headed** so the creator watches; headless only for dry runs.
* The default environment is a **local JupyterLab with no account**. If a tutorial truly needs the creator's account (Colab, GitHub), use a dedicated browser profile they sign into by hand (`node record.mjs --login --profile <dir>`), record only with their yes for that recording (`--profile <dir> --confirmed`), never type credentials, and never click account actions unasked.
* **No secrets on screen**: API keys come from environment variables (`os.environ["..."]`) and are never printed; the workspace holds only the tutorial's files.

## 2. Environment

1. JupyterLab in its own venv, installed only after the creator's yes:
   `python -m venv .venv-lab` then `.venv-lab/Scripts/pip install jupyterlab pandas matplotlib` (plus what the tutorial needs).
2. A workspace folder with the notebook(s) and the dataset only, for example `<project>/workspace/`. Start notebooks empty (or with the cells that come before the segment), and check that every cell runs top to bottom first.
3. Start JupyterLab for recording: `python scripts/start_jupyterlab.py workspace --python .venv-lab/Scripts/python.exe` (run it in the background). It listens on 127.0.0.1 only, with no token, and uses `capture/jupyter-settings/` (dark theme, 17 px code, line numbers, no bracket auto-closing, no news popup) without touching the creator's own settings.
4. Playwright: `cd capture && npm install` (pinned version; reuse a cached Chromium when the revision matches).

## 3. Recording geometry

| Setting | Value |
|---|---|
| Viewport | 1280 x 720 CSS px |
| Device pixels | 1.5x (`--force-device-scale-factor=1.5`), frames 1920 x 1080 |
| Code font | 17 px (readable at 1080p and on a phone in landscape) |
| Cursor | Databro cursor and lime click ripple, injected into the page |

## 4. First run (verify the helpers)

`capture/jupyter.mjs` was written for JupyterLab 4 (CodeMirror 6) and has not yet been run against a real JupyterLab on the creator's machine. On the first tutorial:

1. Dry run one segment headless: `node record.mjs <segment> --headless`.
2. Open the clip and `events.json`: the code must appear exactly as written (indentation, brackets), each `runCell` must log a `mark` with a non-null `rect`, and the output must be visible.
3. If a selector changed in the installed JupyterLab version, fix it in `jupyter.mjs` (and in this skill), then record headed.

## 5. Writing segments (`capture/scenes.mjs`)

| Helper (`capture/jupyter.mjs`) | Does |
|---|---|
| `openNotebook(d, url)` | opens `http://127.0.0.1:<port>/lab/tree/<notebook>.ipynb` and waits for the cells |
| `focusCell(d)` | visible click into the active cell (edit mode) |
| `newCell(d)` | adds a cell below (Escape, b) and focuses it |
| `typeCode(d, code)` | types the code character by character with `insertText` (no auto-indent or bracket closing), pauses at line ends; logs `type` |
| `runCell(d, {name})` | Shift+Enter, waits until the prompt shows a number, logs a `mark` on the output area |
| `scrollToOutput(d, nth)` | eased scroll of the notebook panel to a cell's output; logs `scroll` |

Plus the Director basics (`d.hold`, `d.moveTo`, `d.click`, `d.mark`, `d.selectText`). Keep code per segment short enough to read: 3 to 12 lines per cell. Type it, pause, run it, hold on the output for 2 to 3 s so the edit has room for the explanation.

## 6. Recording

1. Restart the kernel and clear outputs before each segment that starts fresh (or keep the earlier cells if the segment continues the notebook).
2. Ask the creator, then `node record.mjs <segment ids>` (headed). Each segment writes `clips/<id>/<id>.mp4` (1920 x 1080, TV-range `yuv420p`) and `events.json`.
3. Extract frames at the logged marks and look at them: code exactly as intended, output visible, no private path or token on screen.
4. Copy clips to `public/capture/<id>.mp4` and events to `src/data/capture/<id>.json`.

## 7. Editing

Inside a segment component, put the capture in the frame and cut it to the voice:

```tsx
<CaptureFrame url="localhost:8899/lab/tree/analisis.ipynb">
  <CaptureView data={data} segments={[seg(0, 140, 3.0, 9.5), seg(140, 300, 11.0, 18.0)]} width={1280} height={704} zoom={0.9} />
</CaptureFrame>
```

* `seg(f0, f1, t0, t1)`: segment-local frames `[f0, f1)` play clip seconds `[t0, t1)`. Typing can play up to about 2x; runs and outputs play at 1x or slower so the viewer can read them.
* The camera zooms to typing, runs and outputs from the event log; on 16:9 a gentler zoom (`zoom={0.9}`, about 1.5x) keeps more code readable.
* Side notes (`SideNote`) and the chapter rail sit in the right column; highlight boxes (`MarkBox`) on the output land on the word that explains it.
* SFX: typing during `type` events (0.3), a soft pop on side notes (0.24), whoosh on chapter cards (0.18). Keep everything under the voice.

## 8. Pitfalls

| Symptom | Fix |
|---|---|
| Typed code gets extra indentation or doubled brackets | Use `typeCode` (`insertText`), never `keyboard.type`, and keep `autoClosingBrackets: false` in `jupyter-settings`. |
| `runCell` times out | The kernel was still starting or the cell is slow; raise `timeout`, or warm the kernel with a first cell before recording. |
| Output not visible after a run | The notebook did not scroll; call `scrollToOutput` before the hold. |
| Clip crashes Remotion with "Output changed" | The clip is full-range; rebuild it with `capture/assemble.mjs`. |
| Text too small in the video | Raise the code font in `jupyter-settings` (17 px default) or zoom the camera on that segment. |
| Render runs out of memory | `--concurrency=1 --offthreadvideo-cache-size-in-bytes=134217728` (the default render script uses concurrency 1). |
