import { Easing, interpolate, spring } from 'remotion';
import cues from './data/captions.json';
import scenes from './data/scenes.json';

// Every beat is keyed to a caption cue or a spoken word, so re-syncing the voice
// (scripts/sync_voiceover.py + build_timeline.py) re-times the whole animation on the next render.
export const FPS = 30;
export type Cue = { id: number; start: number; end: number; text: string };
export const CUES = cues as Cue[];
export type Word = { w: string; start: number; end: number };
export type SceneTime = { id: string; name: string; beat: string; start: number; end: number; voStart: number; voEnd: number; clip: string | null; words: Word[] };
export const SCENE_TIMES = scenes as SceneTime[];

const scene = (n: number) => {
  const s = SCENE_TIMES[n - 1];
  if (!s) throw new Error(`scene ${n} is not in src/data/scenes.json (run scripts/build_timeline.py)`);
  return s;
};
/** First frame of scene `n` (1-based, reel.json order). */
export const sceneStart = (n: number) => Math.round(scene(n).start * FPS);
/** Frame where scene `n` ends (the next scene starts here). */
export const sceneEnd = (n: number) => Math.round(scene(n).end * FPS);
/** Frame where the voice of scene `n` starts. */
export const voiceStart = (n: number) => Math.round(scene(n).voStart * FPS);
/**
 * Frame where `word` (as spoken, lowercase letters, e.g. "seventeen" for "17") starts in scene `n`;
 * `occurrence` picks the 2nd, 3rd... Falls back to the scene's voice start before the voice is synced.
 */
export const wordAt = (n: number, word: string, occurrence = 1) => {
  const s = scene(n);
  const hits = s.words.filter((w) => w.w === word.toLowerCase());
  if (!s.words.length) return Math.round(s.voStart * FPS);
  const hit = hits[occurrence - 1];
  if (!hit) throw new Error(`scene ${n} has no spoken word "${word}" #${occurrence}; words: ${s.words.map((w) => w.w).join(' ')}`);
  return Math.round(hit.start * FPS);
};

/** First frame of caption cue `id` (1-based). */
export const at = (id: number) => Math.round(CUES[id - 1].start * FPS);
/** Last frame of caption cue `id`. */
export const until = (id: number) => Math.round(CUES[id - 1].end * FPS);
export const TOTAL_FRAMES = Math.round((CUES[CUES.length - 1].end + 2.2) * FPS);

export const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

/** Springy 0 -> 1 starting at frame `start`. */
export const pop = (f: number, start: number, damping = 14) =>
  spring({ frame: f - start, fps: FPS, config: { damping, stiffness: 170, mass: 0.8 } });

/** Smooth eased 0 -> 1 over `dur` frames from `start`. */
export const ease = (f: number, start: number, dur = 15) =>
  interpolate(f, [start, start + dur], [0, 1], { ...clamp, easing: Easing.bezier(0.22, 1, 0.36, 1) });

/** 0 -> 1 -> 0 visibility window with fades. */
export const span = (f: number, start: number, end: number, fadeIn = 10, fadeOut = 10) =>
  Math.min(ease(f, start, fadeIn), 1 - ease(f, end - fadeOut, fadeOut));

export const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Deterministic pseudo-random in [0, 1). */
export const rand = (seed: number) => {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
