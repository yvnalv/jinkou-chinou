# Databro reel starter (Ink & Fill, 9:16)

Remotion project for Databro Reels / TikTok / Shorts: Ink & Fill scenes inside `DatabroBaseCanvas` (lockup, `@databro.id`, captions locked at Y 1480), the fixed CTA end card, the reel cover, and the recorded-voiceover pipeline (order takes, transcribe, denoise, forced-align, speed up 1.1x, -14 LUFS, re-time captions, verify), plus the walkthrough capture kit (`capture/`, `src/capture/CaptureView.tsx`) for reels built from real screen recordings. The full procedure, the one-time tool setup, and the scene design rules are in `references/reel-production-guide.md` of the skill.

It ships the approved reference reel "Gate KAI Kenal Wajah Kamu, Gimana Caranya?" (2026-11-23) with an estimate timeline and no voice, so a fresh copy renders immediately.

## Use it

1. Copy this folder to a working location outside OneDrive (for example `jinkou-chinou/outputs/databro-<topic>-reels/`), then `npm install`.
2. Write `src/data/script.json` (scene ids, labels, `transitionIn`, `vo`, caption `chunks` with optional cue `key`s) and run `python scripts/build_timeline.py` for an estimate timeline.
3. Write `src/post.tsx` (replace the re-export) following `src/example-face-recognition.tsx`: one component per scene id, `sfx()`, `CTA_HEADLINE`, `CTA_DISCLAIMER`, `PostCover`.
4. `npm run typecheck`, `node scripts/stills.mjs` (cover + one frame per scene after its last reveal into `out/review/`), open every PNG, fix, repeat.
5. When the takes are recorded: `prepare_takes.py`, `transcribe.py`, correct `script.json` to the spoken words, `sync_voiceover.py`, `build_timeline.py --alignment src/data/alignment.json`, stills again.
6. `npm run render`, `npm run render:nocc`, `npm run cover`, `verify_sync.py out/reel.mp4` (must print PASS), then `write_deliverables.py` into the delivery folder.

## Files

| Path | Purpose |
|---|---|
| `src/post.tsx` | The reel being built: exports `SCENES`, `sfx`, `CTA_HEADLINE`, `CTA_DISCLAIMER`, `PostCover`. Re-exports the example until replaced. |
| `src/example-face-recognition.tsx` | Approved reference reel: 9 scenes, a topic illustration (`GateIllo`), SFX cues, CTA text, Option A reel cover. Copy patterns; do not edit. |
| `src/kit.tsx` | Reel kit: `useSpr`, `useRamp`, `Pop`, `SceneTitle`, `Lime`, `Pill`, `Card`, `Arrow`, `FaceIllo` (geometric person, never a real face), `ScanBrackets`, `PixelGrid`, `Rail`. |
| `src/cta-reel.tsx` | `CtaCard`: the fixed CTA end card at 9:16 from the three brand assets. |
| `src/Reel.tsx` | Generic composition: base canvas, TransitionSeries of `SCENES`, voiceover clips, SFX, CTA overlay; `variant` prop (A/B) provided to scenes, passed to `sfx()`, zoom-through transitions for B. Not edited per post. |
| `src/variant.tsx` | `VariantContext` / `useVariant()` for A/B versions of one reel, and the `zoomThrough()` transition. |
| `src/capture/CaptureView.tsx` | Real-capture player: plays `seg(f0, f1, t0, t1)` segments of `public/capture/<id>.mp4`, auto-zooms from the event log (`src/data/capture/<id>.json`), click rings, `MarkBox` highlights, `frameAtClipTime()` for SFX. |
| `src/Root.tsx`, `src/index.ts`, `src/fonts.ts` | Compositions `Reel` (version A), `ReelNoCC`, `ReelB` (version B of an A/B test), `ReelCover`; entry point; caption and lockup fonts. |
| `src/timeline.ts` | Reads `src/data/timeline.json`; `cue(sceneId, key)` gives the local frame of a spoken-word cue. |
| `src/theme.tsx`, `src/ink.tsx`, `src/scene.tsx`, `src/cover.tsx` | Same Ink & Fill kit and `Cover` template as the carousel starter (`Cover` takes an optional `title`; `scene.tsx` has the 9:16 grounds `ShortDesk`, `DeskMat`, `GroundShadow`, `BookStack`, `Mug` and the `InkLaptop` hero). |
| `src/brand/` | `DatabroBaseCanvas` (with the `overlay` slot), `DatabroCaptions`, `DatabroLogoLockup`, `databro.brand.ts` tokens and presets. |
| `src/data/script.json` | Example scenes and caption chunks (as spoken in the recording). |
| `src/data/timeline.json` | Example timeline in estimate mode (no voice clips). |
| `src/data/visual.json` | Example data: real PCA eigenfaces and the illustration face grid. |
| `scripts/media.py` | Shared helpers: find ffmpeg (Remotion's bundled one first), WAV peak and length. |
| `scripts/prepare_takes.py` | Orders the takes by file number, skips near-silent ones, writes `vo/raw/s<N>.wav` + `-48k.wav` and `vo/takes.json`. |
| `scripts/transcribe.py` | whisper.cpp transcript per take, only to learn the spoken words. |
| `scripts/indo_text.py` | Spells numbers and reads terms aloud for alignment (`_SAY` map: add new terms here). |
| `scripts/denoise.py` | `<venv python> scripts/denoise.py`: removes steady fan / AC noise from `vo/raw/` takes (spectral gating, numpy), keeps the originals as `*.orig.wav`, prints the noise floor before and after. Run after `prepare_takes.py`. |
| `scripts/score_variants.py` | `<venv python> scripts/score_variants.py variants.json`: scores candidate wordings of a take by forced alignment (what was actually said). |
| `scripts/sync_voiceover.py` | Forced alignment (MMS), silence and long-pause trim, `atempo` 1.1x (`--speed`), loudness -14 LUFS (`--lufs`, `--tp`), writes `public/vo/` and `src/data/alignment.json`. |
| `scripts/build_timeline.py` | Scene frames, cue frames, caption frames: estimate, or from `--alignment`. |
| `scripts/verify_sync.py` | Re-aligns the final MP4 and checks every caption start; exit 0 only on PASS. |
| `scripts/stills.mjs` | Renders `out/cover.png` and review frames into `out/review/`. |
| `scripts/review.mjs` | `node scripts/review.mjs [A] [B]`: cover plus two review frames per scene for each variant (`out/review/<V>-<scene>-<frame>.png`). |
| `scripts/make_sfx.py` | Regenerates `public/sfx/riser.wav`, `impact.wav`, `swish.wav` (numpy, deterministic). |
| `scripts/write_deliverables.py` | Copies the captioned render (no-caption only with `--with-nocc`; A/B variants with `--extra-video NAME=out/file.mp4`) and writes `caption.txt`, `voiceover-script.md`, `reels-script.txt`, `content-spec.json`, `captions.srt`. |
| `capture/` | Walkthrough capture kit with its own `package.json` (Playwright 1.65.1): `record.mjs` (headed recording; `--login`/`--profile --confirmed` for a granted session), `director.mjs` (cursor, typing, scrolling, marks, event log), `scenes.mjs` (example GitHub scenes + helpers), `assemble.mjs` (frames to TV-range 30 fps MP4), `sheet.mjs` (contact sheets of PNGs). See the skill's `references/walkthrough-capture-guide.md`. |
| `public/` | Brand assets: avatar, teal scribble, CTA overlays, `brand-kit/logos/`, `brand-kit/audio/sfx/` (6 SFX), `sfx/` (riser, impact, swish). |
| `package.json`, `tsconfig.json`, `remotion.config.ts` | Pinned Remotion 4.0.542, React 18.3.1, react-icons 5.4.0, transitions. |

Tested on 2026-11-23: a clean copy type-checks and renders the example cover byte-identical to the approved one; on the real takes, `prepare_takes.py` ordered 9 takes with a numbering gap, `sync_voiceover.py` reproduced the approved `alignment.json` byte for byte, `verify_sync.py` printed PASS (mean caption offset 0.010 s), and `write_deliverables.py` reproduced the delivered scene breakdown and SRT.

Tested on 2026-12-01 (0.11.0 additions): a clean copy type-checks; the example cover and two example reel frames render byte-identical to the previous starter; `ReelB` renders; `capture/record.mjs` recorded a GitHub scene headless into a 1200x1360 TV-range clip with its marks; the `--profile` gate exits 2 without `--confirmed`; `denoise.py` reproduced the delivered reel's denoised takes byte for byte; `make_sfx.py` reproduced the bundled SFX; `write_deliverables.py` delivered captioned-only plus a `--extra-video` variant. Not tested: a granted-session recording (`--login` / `--profile`), which needs the creator.
