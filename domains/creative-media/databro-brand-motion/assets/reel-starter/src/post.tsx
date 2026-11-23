/**
 * The reel being built. Replace this re-export with your own scenes, following
 * src/example-face-recognition.tsx (the approved reference reel). Required exports:
 *   SCENES          Record<sceneId, React.FC>; ids match src/data/script.json scenes, in order
 *   sfx             () => DatabroSoundCue[]; SFX keyed to cue frames (sceneById(id).cues[key])
 *   CTA_HEADLINE    the CTA end card question (at most 2 lines at 52 px)
 *   CTA_DISCLAIMER  short line under the headline, or '' for none
 *   PostCover       the Ink & Fill reel cover (<Cover format="reel" ...>), rotated scene/board option
 */
export { SCENES, sfx, CTA_HEADLINE, CTA_DISCLAIMER, PostCover } from './example-face-recognition';
