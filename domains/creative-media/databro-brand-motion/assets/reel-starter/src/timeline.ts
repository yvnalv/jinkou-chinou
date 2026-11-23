import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import timelineJson from './data/timeline.json';
import { databroBrand } from './brand/databro.brand';

export interface SceneTiming {
  id: string;
  from: number;
  durationInFrames: number;
  voFrom: number;
  voFrames: number;
  clip: string | null;
  transitionIn: string;
  cues: Record<string, number>;
}

export interface Timeline {
  fps: number;
  transitionFrames: number;
  totalFrames: number;
  source: 'estimate' | 'alignment';
  scenes: SceneTiming[];
  captions: { text: string; startFrame: number; endFrame: number }[];
}

export const timeline = timelineJson as unknown as Timeline;

export const sceneById = (id: string): SceneTiming => {
  const s = timeline.scenes.find((x) => x.id === id);
  if (!s) throw new Error(`Unknown scene ${id}`);
  return s;
};

/** Local frame (scene-relative) of a reveal cue, so reveals land on the spoken word. */
export const cue = (sceneId: string, key: string): number => {
  const f = sceneById(sceneId).cues[key];
  if (f === undefined) throw new Error(`Unknown cue ${sceneId}.${key}`);
  return f;
};

/** 0..1 spring that starts at `start` (local frame). */
export const useSpringAt = (start: number, config = databroBrand.motion.springs.snappy) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - start, fps, config });
};

/** 0..1 linear ramp from `start` over `len` frames. */
export const useRamp = (start: number, len = 12) => {
  const frame = useCurrentFrame();
  return interpolate(frame, [start, start + len], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
};

/** Indonesian number format: 71065 -> "71.065", 99.91 -> "99,91". */
export const fmtId = (n: number, decimals = 0): string => {
  const fixed = n.toFixed(decimals);
  const [int, dec] = fixed.split('.');
  const grouped = int.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return dec ? `${grouped},${dec}` : grouped;
};
