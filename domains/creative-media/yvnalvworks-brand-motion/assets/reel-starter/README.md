# yvnalvworks Reel Starter (Remotion)

A ready-to-run 9:16 Remotion project in the yvnalvworks style. It covers story reels (animated beats keyed to the voice) and walkthrough reels (real screen captures with auto-zoom, versions A and B). Read `references/reels-motion-system.md` in this skill before building scenes, and `references/walkthrough-capture-guide.md` before a capture.

## Set up a new reel

1. Copy this folder to `C:\yvnalv\yvnalvworks\remotion-demos\<reel-name>\`. Never put it inside OneDrive: `node_modules` must not sync.
2. Copy the brand assets into `public/`:
   - `assets/brand-kit/backgrounds/yvnalvworks-grain-bg.png`
   - `assets/brand-kit/logos/yovan-avatar-color.png`
3. Copy the reel's `reel.json` (from `/yvnalvworks-content-ideas`) to `src/data/reel.json`, then run `npm run timeline` to estimate the timing until the voice is recorded.
4. `npm install`, then `npm run studio` to preview.
5. Write `src/post.tsx`:
   - story reel: start from `src/example-story.tsx`;
   - walkthrough reel: start from `src/example-walkthrough.tsx`.

## Files

| File | Role |
|---|---|
| `src/theme.ts` | Fonts (Poppins, JetBrains Mono), color tokens, centered layout constants |
| `src/timing.ts` | `at(id)` / `until(id)` cue frames; `sceneStart(n)`, `sceneEnd(n)`, `voiceStart(n)`, `wordAt(n, word)`; `pop`, `ease`, `span`, `mix`, `rand` |
| `src/data/reel.json` | The script from content-ideas (scenes with `spoken`, `cues`, `beat`, `capture`) |
| `src/data/captions.json`, `src/data/scenes.json` | Written by `scripts/build_timeline.py` (estimate, or the real voice) |
| `src/components/Base.tsx` | Background, TopLockup, Captions, Wipe, AppTile, Tag |
| `src/components/Patterns.tsx` | Panel, StepHeading, PhoneFrame, LineChart, Meter, StepRail, EndCard, morph |
| `src/Reel.tsx` | Generic shell (background, scenes, end card, lockup, voice, SFX, captions); not edited per post |
| `src/post.tsx` | The reel being built: `SCENES` and `sfx(variant)` |
| `src/example-story.tsx` | Example story reel (98% model, factory camera): Panels, AppTiles, chart, meter, wipe |
| `src/example-walkthrough.tsx` | Example Roadmap Listicle with real captures in versions A and B from one config |
| `src/variant.tsx` | `VariantContext`, `useVariant()`, `SceneFrame` (A Panel slide / B zoom-through), `ZoomScene` |
| `src/sfx.tsx` | The yvnalvworks SFX set, `SfxTrack`, `payoffHit(frame)` |
| `src/capture/CaptureView.tsx` | Real-capture player: `seg()`, auto-zoom from the event log, click rings, `MarkBox`, `frameAtClipTime()` |
| `src/capture/Walkthrough.tsx` | `BrowserPanel` (A), `FlowWindow` (B), `HStepRail`, `StepProgress`, `StepTitle`, `ProofPill`, `PillRow`, `CamPill`, `fit()`, `markWindow()` |
| `src/data/capture/*.json` | Capture event logs (the two bundled ones belong to the example; their MP4s are recorded, not bundled) |
| `src/Root.tsx` | `YvnalvworksReel` (A, captions), `YvnalvworksReelB` (B, captions), `YvnalvworksReelClean` (only when asked) |
| `src/voiceover.ts` | `VOICEOVER_FILE`, written by `build_timeline.py` |
| `capture/` | Headed Playwright recorder (separate `npm install`): `record.mjs`, `director.mjs` (yvnalvworks cursor), `scenes.mjs` (example), `assemble.mjs`, `sheet.mjs` |
| `public/sfx/*.wav` | typing, click, pop, ding, whoosh, swish, riser, impact (from `scripts/make_sfx.py`) |
| `scripts/prepare_takes.py` | Takes (any format, one per scene) -> `vo/raw/s<N>.wav` 16 kHz + 48 kHz; clears stale takes; checks the count |
| `scripts/denoise.py` | Fan and AC noise removal (spectral gating, numpy) |
| `scripts/transcribe.py` | whisper.cpp transcript per take (what was said; never for timing) |
| `scripts/score_variants.py` | Which wording was actually said (MMS alignment score per variant) |
| `scripts/check_takes.py` | Optional: cut-off endings and skipped words per take |
| `scripts/en_text.py` | Written English to spoken words for the aligner (numbers, acronyms, `SAY`) |
| `scripts/sync_voiceover.py` | Per take: forced alignment, pause trim, 1.1x, -14 LUFS -> `public/vo/s<N>.wav`, `src/data/alignment.json` |
| `scripts/build_timeline.py` | Scenes end to end -> captions.json, scenes.json; with `--alignment` also `public/voiceover.wav` and `VOICEOVER_FILE` |
| `scripts/verify_sync.py` | Caption sync on the rendered MP4 (PASS: mean under 0.1 s, max under 0.25 s) |
| `scripts/review.mjs` | Review stills for A and B (two per scene, or `--frames`) |
| `scripts/write_deliverables.py` | Copies the captioned MP4s, aligned captions and final voice to the OneDrive folder, updates `reel.json` |
| `scripts/make_sfx.py`, `scripts/media.py` | SFX generator; shared ffmpeg and WAV helpers |

## Voiceover (after Yovan records)

Full guide: `references/voiceover-sync.md` in this skill.

```text
# <venv> = C:/yvnalv/yvnalvworks/remotion-demos/.venv-omnivoice/Scripts/python.exe
# set YVNALVWORKS_ALIGN_MODEL=C:/yvnalv/yvnalvworks/remotion-demos/models/mms-fa (and the whisper paths)
python scripts/prepare_takes.py "<reel folder>/voiceover" [--order ...]
"<venv>" scripts/denoise.py
python scripts/transcribe.py
"<venv>" scripts/sync_voiceover.py                    # 1.1x, -14 LUFS
npm run timeline:voice
npm run typecheck && npm run render [&& npm run render:b]
"<venv>" scripts/verify_sync.py out/reel-captions.mp4
python scripts/write_deliverables.py --dest "<reel folder>" --slug <topic> [--extra-video <topic>-b-flow=out/reel-b.mp4]
```

## Render

```text
npm run typecheck
npm run render          # out/reel-captions.mp4 (version A)
npm run render:b        # out/reel-b.mp4 (version B)
npm run render:lowmem   # same as render, with --concurrency=1 and a 128 MB OffthreadVideo cache (captures with ~3 GB free RAM)
node scripts/review.mjs A B
```

Render the cover separately with `scripts/render_carousel.py` and the reel's `cover-spec.json` (`reel-cover.png`).
