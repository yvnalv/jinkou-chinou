# databro-youtube-tutorial

Databro 16:9 YouTube tutorials (8 to 30 min) built from headed live-coding captures in a local JupyterLab plus the creator's recorded voiceover.

Domain: `creative-media` · Type: `specialized` (`extends: the-motion-designer`)

## When to use

Invoke with `/databro-youtube-tutorial`, or let Claude pick it up automatically when you ask for things like:

- "Bikin video YouTube Databro, tutorial pandas live coding 15 menit"
- "Rekam live coding di Jupyter buat tutorial YouTube, lengkap sama chapter dan thumbnail"
- "Buat tutorial panjang analisis data dari nol sampai grafik"

For Reels, TikTok, Shorts and carousels use `/databro-brand-motion`; for short-form ideas and scripts use `/databro-content-ideas`.

## Structure

```text
databro-youtube-tutorial/
├── SKILL.md                                  # Workflow with gates, consent rules, Databro identity at 16:9, definition of done
├── README.md
├── config/
│   └── skill.yaml                            # Manifest + policy (gates, lengths, voice, capture, YouTube packaging)
├── references/
│   ├── youtube-tutorial-guide.md             # Plan, structure, segments and takes, 16:9 layout, thumbnail, render, deliver
│   └── livecoding-capture-guide.md           # Consent, local JupyterLab, geometry, first-run checks, recording, editing, pitfalls
├── scripts/
│   └── check_text.py                         # Lint: em/en dashes, banned pronouns, caption chunk length
├── assets/
│   └── youtube-starter/                      # Remotion 16:9 project: Tutorial + Thumbnail compositions, yt-kit, CaptureView,
│                                             #   voiceover pipeline, start_jupyterlab.py, write_youtube_deliverables.py,
│                                             #   capture/ kit (record, director 1280x720 at 1.5x, jupyter helpers, settings)
└── evals/
    └── evals.json
```

## Changelog

### 0.1.1 - 2026-12-01

* Voice sync fixes, found while porting the pipeline to yvnalvworks:
  * `prepare_takes.py` now clears old `s*.wav` and `.orig` files first. A re-prepare after `denoise.py` used to reuse the old `.orig` copy, which is the wrong take.
  * `transcribe.py` skips the `.orig` copies.
  * `sync_voiceover.py` runs ffmpeg with `-nostdin` and one filter thread, and retries a crash. The bundled ffmpeg 7.1 failed intermittently with "Assertion best_input >= 0" while torch was loaded.

### 0.1.0 - 2026-12-01

- Initial version, built from the Databro reel tooling (brand-motion 0.11.0) for long-form YouTube: 16:9 starter with chapter rail, chapter cards, capture frame, side notes, 12 s end screen and 1280x720 thumbnail; local JupyterLab launcher with recording settings; Jupyter live-coding helpers (typing with insertText so indentation and brackets stay exact, run and wait, output marks); delivery script with YouTube chapters and chapter checks; the same voiceover pipeline (denoise, 1.1x, -14 LUFS).
- Consent rules: asks before every install and recording session, local JupyterLab by default, signed-in sessions only through a profile the creator signs into by hand plus `--confirmed`.
- Tested on a clean copy: typecheck, thumbnail and review stills, a full render of the example (31.9 s), the delivery folder with chapters (and the warnings for the example's short chapters), the JupyterLab launcher's dry run and its missing-JupyterLab error.
- Not tested yet: `capture/jupyter.mjs` against a real JupyterLab (not installed on the creator's machine); verify it on the first tutorial (`references/livecoding-capture-guide.md`, section 4).
