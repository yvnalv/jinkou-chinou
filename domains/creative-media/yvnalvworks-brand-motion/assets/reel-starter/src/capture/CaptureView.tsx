/**
 * Real screen-capture player with Screen-Studio-style auto-zoom (yvnalvworks styling).
 *
 * The capture (public/capture/<id>.mp4) was recorded by capture/record.mjs with an event log
 * (src/data/capture/<id>.json): clicks, typing, scrolls, and marked regions in viewport CSS px.
 * A scene plays one or more segments of the clip (each with its own speed) and the camera
 * zooms toward each click, typing box, and marked region, then eases back out on scroll/navigation.
 * Overlays (highlight boxes, click rings, callouts) are positioned with `project()` so they stay
 * glued to the page while the camera moves.
 */
import React from 'react';
import { Easing, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { C } from '../theme';

const EDGE = C.bg; // dark outline that keeps lime readable on light pages

export type Rect = { x: number; y: number; w: number; h: number };
export type CapEvent = {
  kind: string;
  t: number;
  t1?: number;
  name?: string;
  text?: string;
  rect?: Rect;
  x?: number;
  y?: number;
};
export type CapData = {
  id: string;
  viewport: { width: number; height: number };
  dpr: number;
  duration: number;
  events: CapEvent[];
};
/** A piece of the clip: clip seconds [from, to) played at `speed`; `frames` pins its exact length. */
export type Segment = { from: number; to: number; speed: number; frames?: number };

/** Segment that fills scene-local frames [f0, f1) with clip seconds [t0, t1) (speed derived). */
export const seg = (f0: number, f1: number, t0: number, t1: number, fps = 30): Segment => ({
  from: t0,
  to: t1,
  frames: f1 - f0,
  speed: (t1 - t0) / ((f1 - f0) / fps),
});

type Shot = { t: number; s: number; fx: number; fy: number; d: number };

const clampOpt = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const easeCam = Easing.bezier(0.65, 0, 0.35, 1);

export const segFrames = (sg: Segment, fps: number) => sg.frames ?? Math.round(((sg.to - sg.from) / sg.speed) * fps);
export const totalFrames = (segs: Segment[], fps: number) => segs.reduce((a, s) => a + segFrames(s, fps), 0);

/** Clip time (seconds) shown at a scene-local frame. */
export const clipTimeAt = (frame: number, segs: Segment[], fps: number): number => {
  let start = 0;
  for (const s of segs) {
    const n = segFrames(s, fps);
    if (frame < start + n) return s.from + ((frame - start) / fps) * s.speed;
    start += n;
  }
  const last = segs[segs.length - 1];
  return last.to;
};

/** Scene-local frame where clip time `t` is shown, or null if that moment is cut out. */
export const frameAtClipTime = (t: number, segs: Segment[], fps: number): number | null => {
  let start = 0;
  for (const s of segs) {
    if (t >= s.from && t < s.to) return Math.round(start + ((t - s.from) / s.speed) * fps);
    start += segFrames(s, fps);
  }
  return null;
};

/** Local frames where each segment starts (for cut SFX and flashes). */
export const segmentStarts = (segs: Segment[], fps: number) => {
  const out: number[] = [];
  let start = 0;
  for (const s of segs) {
    out.push(start);
    start += segFrames(s, fps);
  }
  return out;
};

export const findEvent = (d: CapData, kind: string, name?: string) => {
  const e = d.events.find((x) => x.kind === kind && (name === undefined || x.name === name));
  if (!e) throw new Error(`capture ${d.id}: no ${kind} ${name ?? ''}`);
  return e;
};

const center = (r: Rect) => ({ x: r.x + r.w / 2, y: r.y + r.h / 2 });

/** Camera shots from the event log. Zoom levels are relative to the fit-to-width view. */
export const buildShots = (d: CapData, zoom = 1): Shot[] => {
  const W = d.viewport.width;
  const H = d.viewport.height;
  const wide = (t: number): Shot => ({ t, s: 1, fx: W / 2, fy: H / 2, d: 0.7 });
  // zoom in as far as `max`, but never so far that the region stops fitting (with a margin)
  const fit = (r: Rect, max: number) => Math.max(1, Math.min(max, (W * 0.86) / r.w, (H * 0.6) / r.h)) * zoom;
  const shots: Shot[] = [wide(-1)];
  for (const e of d.events) {
    const c = e.rect ? center(e.rect) : null;
    if (e.kind === 'click' && e.x !== undefined && e.y !== undefined) shots.push({ t: e.t - 0.45, s: 1.75 * zoom, fx: e.x, fy: e.y, d: 0.5 });
    else if (e.kind === 'type' && e.rect) shots.push({ t: e.t - 0.15, s: 1.7 * zoom, fx: e.rect.x + 100, fy: c!.y, d: 0.45 });
    else if (['results', 'repo', 'nav', 'scroll'].includes(e.kind)) shots.push(wide(e.t));
    else if (e.kind === 'mark' && c) shots.push({ t: e.t - 0.55, s: fit(e.rect!, 1.6), fx: c.x, fy: c.y, d: 0.55 });
    else if (e.kind === 'select' && c) shots.push({ t: e.t - 0.3, s: fit(e.rect!, 1.7), fx: c.x, fy: c.y, d: 0.55 });
  }
  return shots.sort((a, b) => a.t - b.t);
};

type Cam = { s: number; fx: number; fy: number };

/** Camera at clip time t: each shot eases from wherever the camera was when it started. */
export const cameraAt = (shots: Shot[], t: number): Cam => {
  const mix = (a: Cam, b: Cam, k: number): Cam => ({ s: a.s + (b.s - a.s) * k, fx: a.fx + (b.fx - a.fx) * k, fy: a.fy + (b.fy - a.fy) * k });
  let from: Cam = shots[0];
  let target = shots[0];
  for (let i = 1; i < shots.length && shots[i].t <= t; i++) {
    const k = easeCam(Math.min(1, Math.max(0, (shots[i].t - target.t) / target.d)));
    from = mix(from, target, k);
    target = shots[i];
  }
  const k = easeCam(Math.min(1, Math.max(0, (t - target.t) / target.d)));
  return mix(from, target, k);
};

export type CamApi = {
  /** Clip time (s) on screen now. */
  t: number;
  /** Viewport CSS px -> box px. */
  project: (x: number, y: number) => { x: number; y: number };
  /** Box px per CSS px right now (base scale x zoom). */
  scale: number;
};

export const CaptureView: React.FC<{
  data: CapData;
  segments: Segment[];
  width: number;
  height: number;
  zoom?: number;
  overlay?: (cam: CamApi) => React.ReactNode;
}> = ({ data, segments, width, height, zoom = 1, overlay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const W = data.viewport.width;
  const H = data.viewport.height;
  const k = width / W;
  const shots = React.useMemo(() => buildShots(data, zoom), [data, zoom]);
  const t = clipTimeAt(frame, segments, fps);
  const cam = cameraAt(shots, t);
  // keep the visible window inside the page
  const vw = W / cam.s;
  const vh = height / (k * cam.s);
  const fx = vw >= W ? W / 2 : Math.min(W - vw / 2, Math.max(vw / 2, cam.fx));
  const fy = vh >= H ? H / 2 : Math.min(H - vh / 2, Math.max(vh / 2, cam.fy));
  const sc = k * cam.s;
  const tx = width / 2 - fx * sc;
  const ty = height / 2 - fy * sc;
  const project = (x: number, y: number) => ({ x: tx + x * sc, y: ty + y * sc });
  const starts = segmentStarts(segments, fps);

  return (
    <div style={{ position: 'relative', width, height, overflow: 'hidden', background: '#0d1117' }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: W * k, height: H * k, transformOrigin: '0 0', transform: `translate(${tx}px, ${ty}px) scale(${cam.s})` }}>
        {segments.map((s, i) => (
          <Sequence key={i} from={starts[i]} durationInFrames={segFrames(s, fps)} layout="none">
            <OffthreadVideo
              src={staticFile(`capture/${data.id}.mp4`)}
              trimBefore={Math.round(s.from * fps)}
              playbackRate={s.speed}
              muted
              style={{ position: 'absolute', left: 0, top: 0, width: W * k, height: H * k }}
            />
          </Sequence>
        ))}
      </div>
      <ClickRings data={data} t={t} project={project} scale={sc} />
      {overlay ? overlay({ t, project, scale: sc }) : null}
    </div>
  );
};

/** Lime ring that bursts from each real click (on top of the in-page ripple, camera-aware). */
const ClickRings: React.FC<{ data: CapData; t: number; project: CamApi['project']; scale: number }> = ({ data, t, project, scale }) => (
  <>
    {data.events
      .filter((e) => e.kind === 'click' && t >= e.t && t < e.t + 0.6)
      .map((e) => {
        const p = (t - e.t) / 0.6;
        const c = project(e.x!, e.y!);
        const r = (10 + 34 * Easing.out(Easing.cubic)(p)) * (scale / 1.5);
        return (
          <div
            key={e.t}
            style={{
              position: 'absolute',
              left: c.x - r,
              top: c.y - r,
              width: r * 2,
              height: r * 2,
              borderRadius: '50%',
              border: `${5 * (1 - p) + 2}px solid ${C.lime}`,
              boxShadow: `0 0 0 2px ${EDGE}`,
              opacity: 1 - p,
            }}
          />
        );
      })}
  </>
);

/** Lime highlight box that draws onto a marked region (stays glued to the page). `at`/`until` are clip seconds. */
export const MarkBox: React.FC<{ cam: CamApi; rect: Rect; at: number; until?: number; pad?: number; color?: string }> = ({
  cam,
  rect,
  at,
  until = Infinity,
  pad = 6,
  color = C.lime,
}) => {
  const inP = interpolate(cam.t, [at, at + 0.35], [0, 1], { ...clampOpt, easing: Easing.out(Easing.back(1.6)) });
  const outP = Number.isFinite(until) ? interpolate(cam.t, [until, until + 0.25], [1, 0], clampOpt) : 1;
  if (inP <= 0 || outP <= 0) return null;
  const a = cam.project(rect.x - pad, rect.y - pad);
  const b = cam.project(rect.x + rect.w + pad, rect.y + rect.h + pad);
  const w = b.x - a.x;
  const h = b.y - a.y;
  return (
    <div
      style={{
        position: 'absolute',
        left: a.x + (w * (1 - inP)) / 2,
        top: a.y + (h * (1 - inP)) / 2,
        width: w * inP,
        height: h * inP,
        border: `4px solid ${color}`,
        borderRadius: 12,
        boxShadow: `0 0 0 2px ${EDGE}, inset 0 0 0 2px ${EDGE}, 0 0 36px rgba(193,255,114,0.30)`,
        background: 'rgba(193,255,114,0.08)',
        opacity: outP,
        boxSizing: 'border-box',
      }}
    />
  );
};
