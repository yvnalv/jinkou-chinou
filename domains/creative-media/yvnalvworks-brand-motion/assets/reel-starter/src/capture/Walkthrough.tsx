/**
 * yvnalvworks walkthrough kit: the frames and overlays around a real capture (CaptureView).
 *
 * Layout (9:16, content x 120 to 960, captions at Y 1480, lockup at y 168):
 *   A "panel frame": HStepRail (y 300) -> kicker + title (y 360) -> BrowserPanel (y 500, 840 x 780) -> pill row (y 1300)
 *   B "full flow":   StepProgress (y 268) -> FlowWindow (y 300, 840 x 1080) with CamPill callouts glued to the page
 * Everything is Poppins, Lucide 2px monoline, one lime accent; no third-party logos are drawn (the page itself may show them).
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Check, ChevronLeft, ChevronRight, Lock, RotateCw } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { C, CENTER_X, CONTENT_LEFT, CONTENT_RIGHT, MONO } from '../theme';
import { ease, FPS, pop } from '../timing';
import type { CamApi, CapData, Segment } from './CaptureView';
import { CaptureView, findEvent, seg } from './CaptureView';

export const STAGE = { left: CONTENT_LEFT, width: CONTENT_RIGHT - CONTENT_LEFT } as const;
export const LAYOUT_A = { railY: 300, titleY: 360, panelY: 500, panelH: 780, pillsY: 1300 } as const;
export const LAYOUT_B = { progressY: 268, windowY: 300, windowH: 1080 } as const;
const BAR = 58; // browser bar height

/** One segment that stretches clip seconds [t0, t1) over `frames` scene frames (the simplest cut). */
export const fit = (frames: number, t0: number, t1: number): Segment[] => [seg(0, frames, t0, t1, FPS)];

/** Scene-local frame where a marked region appears, for one `fit` segment: lands pills and SFX on it. */
export const markFrame = (data: CapData, name: string, frames: number, t0: number, t1: number) =>
  Math.round(((findEvent(data, 'mark', name).t - t0) / (t1 - t0)) * frames);

/**
 * A marked region and how long its highlight may stay: from the mark until the page next moves (scroll, nav,
 * click, results) or the next mark, whichever is first. A box left up while the page scrolls drifts off its target.
 */
export const markWindow = (data: CapData, name: string) => {
  const m = findEvent(data, 'mark', name);
  const next = data.events.find((e) => e.t > m.t && ['scroll', 'nav', 'click', 'repo', 'results', 'mark'].includes(e.kind));
  return { rect: m.rect!, at: m.t, until: next ? next.t - 0.05 : Infinity };
};

/** Monoline browser bar: back/forward/reload, a lock and the URL in mono. */
const BrowserBar: React.FC<{ url: string; width: number }> = ({ url, width }) => (
  <div style={{ height: BAR, width, display: 'flex', alignItems: 'center', gap: 14, padding: '0 20px', borderBottom: `2px solid ${C.border}`, boxSizing: 'border-box' }}>
    {[ChevronLeft, ChevronRight, RotateCw].map((I, i) => <I key={i} size={22} color={C.muted} strokeWidth={2} />)}
    <div style={{ flex: 1, height: 36, borderRadius: 999, background: C.bg, border: `2px solid ${C.border}`, display: 'flex', alignItems: 'center', gap: 10, padding: '0 16px', overflow: 'hidden' }}>
      <Lock size={16} color={C.lime} strokeWidth={2} />
      <div style={{ fontFamily: MONO, fontSize: 18, color: C.ivory, whiteSpace: 'nowrap' }}>{url}</div>
    </div>
  </div>
);

type FrameProps = {
  data: CapData;
  segments: Segment[];
  url: string;
  zoom?: number;
  overlay?: (cam: CamApi) => React.ReactNode;
};

/** Version A: the capture inside a yvnalvworks card with a browser bar. Use inside a scene <Sequence>. */
export const BrowserPanel: React.FC<FrameProps & { top?: number; height?: number }> = ({ data, segments, url, zoom, overlay, top = LAYOUT_A.panelY, height = LAYOUT_A.panelH }) => {
  const f = useCurrentFrame();
  const p = pop(f, 0, 16);
  const w = STAGE.width;
  return (
    <div style={{ position: 'absolute', left: STAGE.left, top, width: w, height, borderRadius: 28, background: C.card, border: `2px solid ${C.border}`, overflow: 'hidden',
      boxShadow: '0 40px 110px rgba(0,0,0,0.55)', opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * 50}px) scale(${0.95 + 0.05 * p})` }}>
      <BrowserBar url={url} width={w - 4} />
      <CaptureView data={data} segments={segments} width={w - 4} height={height - BAR - 4} zoom={zoom} overlay={overlay} />
    </div>
  );
};

/** Version B: a tall capture window that carries the scene; overlays ride on the page (see CamPill). */
export const FlowWindow: React.FC<FrameProps & { top?: number; height?: number }> = ({ data, segments, url, zoom, overlay, top = LAYOUT_B.windowY, height = LAYOUT_B.windowH }) => {
  const w = STAGE.width;
  return (
    <div style={{ position: 'absolute', left: STAGE.left, top, width: w, height, borderRadius: 30, background: C.card, border: `2px solid ${C.borderHi}`, overflow: 'hidden',
      boxShadow: '0 0 0 6px rgba(193,255,114,0.10), 0 40px 120px rgba(0,0,0,0.6)' }}>
      <BrowserBar url={url} width={w - 4} />
      <CaptureView data={data} segments={segments} width={w - 4} height={height - BAR - 4} zoom={zoom ?? 1.05} overlay={overlay} />
    </div>
  );
};

/** Horizontal step rail (version A): done steps get a lime check, the active one glows. */
export const HStepRail: React.FC<{ icons: LucideIcon[]; active: number; top?: number; size?: number }> = ({ icons, active, top = LAYOUT_A.railY, size = 66 }) => {
  const f = useCurrentFrame();
  const n = icons.length;
  const x0 = STAGE.left + size / 2 + 20;
  const x1 = STAGE.left + STAGE.width - size / 2 - 20;
  const xs = icons.map((_, i) => (n === 1 ? CENTER_X : x0 + ((x1 - x0) * i) / (n - 1)));
  const fill = active <= 0 ? 0 : xs[Math.min(active, n - 1)] - x0;
  return (
    <>
      <div style={{ position: 'absolute', left: x0, top: top - 2, width: x1 - x0, height: 4, borderRadius: 2, background: C.border }} />
      <div style={{ position: 'absolute', left: x0, top: top - 2, width: fill * ease(f, 0, 18), height: 4, borderRadius: 2, background: C.lime }} />
      {icons.map((Icon, i) => {
        const on = i === active;
        const done = i < active;
        return (
          <div key={i} style={{ position: 'absolute', left: xs[i] - size / 2, top: top - size / 2, width: size, height: size, transform: `scale(${pop(f, i * 3) * (on ? 1.12 : 1)})` }}>
            <div style={{ width: size, height: size, borderRadius: '50%', background: C.card, border: `${on ? 4 : 2}px solid ${on ? C.lime : done ? C.borderHi : C.border}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: on ? '0 0 40px rgba(193,255,114,0.35)' : 'none', boxSizing: 'border-box' }}>
              <Icon size={size * 0.44} color={on ? C.lime : done ? C.ivory : C.muted} strokeWidth={2} />
            </div>
            {done ? (
              <div style={{ position: 'absolute', right: -5, bottom: -5, width: 26, height: 26, borderRadius: '50%', background: C.lime, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Check size={17} color={C.bg} strokeWidth={3} />
              </div>
            ) : null}
          </div>
        );
      })}
    </>
  );
};

/** Slim segmented progress bar (version B): one segment per step, the active one fills lime. */
export const StepProgress: React.FC<{ steps: number; active: number; progress: number; top?: number }> = ({ steps, active, progress, top = LAYOUT_B.progressY }) => {
  const gap = 10;
  const w = (STAGE.width - gap * (steps - 1)) / steps;
  return (
    <>
      {Array.from({ length: steps }, (_, i) => (
        <div key={i} style={{ position: 'absolute', left: STAGE.left + i * (w + gap), top, width: w, height: 8, borderRadius: 4, background: C.border, overflow: 'hidden' }}>
          <div style={{ width: `${(i < active ? 1 : i === active ? progress : 0) * 100}%`, height: '100%', background: C.lime }} />
        </div>
      ))}
    </>
  );
};

/** Kicker ("STEP 01 / 05") + Poppins Bold title with one lime phrase. Version A, above the panel. */
export const StepTitle: React.FC<{ kicker: string; title: React.ReactNode; top?: number }> = ({ kicker, title, top = LAYOUT_A.titleY }) => {
  const f = useCurrentFrame();
  const p = ease(f, 2, 14);
  return (
    <div style={{ position: 'absolute', left: STAGE.left, top, width: STAGE.width, opacity: p, transform: `translateY(${(1 - p) * 16}px)` }}>
      <div style={{ fontFamily: MONO, fontSize: 21, color: C.lime, letterSpacing: '0.06em' }}>{kicker}</div>
      <div style={{ marginTop: 8, fontWeight: 700, fontSize: 46, lineHeight: 1.06, letterSpacing: '-0.035em', color: C.white, whiteSpace: 'nowrap' }}>{title}</div>
    </div>
  );
};

/** Lucide pill (icon + short text). `at` is the scene frame it pops on (its SFX: pop). */
export const ProofPill: React.FC<{ icon: LucideIcon; text: string; at: number; lime?: boolean; style?: React.CSSProperties }> = ({ icon: Icon, text, at, lime, style }) => {
  const f = useCurrentFrame();
  const p = pop(f, at, 13);
  if (f < at) return null;
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, padding: '12px 22px', borderRadius: 999, background: lime ? C.lime : C.card,
      border: `2px solid ${lime ? C.lime : C.borderHi}`, color: lime ? C.bg : C.ivory, fontSize: 27, fontWeight: 600, whiteSpace: 'nowrap',
      transform: `scale(${p})`, transformOrigin: 'center', boxShadow: '0 14px 30px rgba(0,0,0,0.35)', ...style }}>
      <Icon size={26} color={lime ? C.bg : C.lime} strokeWidth={2} /> {text}
    </div>
  );
};

/** Row of pills centered under the panel (version A). */
export const PillRow: React.FC<{ children: React.ReactNode; top?: number }> = ({ children, top = LAYOUT_A.pillsY }) => (
  <div style={{ position: 'absolute', left: STAGE.left, top, width: STAGE.width, display: 'flex', justifyContent: 'center', gap: 16 }}>{children}</div>
);

/**
 * Callout glued to a point on the page (version B): it follows the camera. `x`, `y` are viewport CSS px
 * (e.g. the right edge of a marked rect); `t` is the clip second it appears.
 */
export const CamPill: React.FC<{ cam: CamApi; x: number; y: number; t: number; icon: LucideIcon; text: string; side?: 'left' | 'right' }> = ({ cam, x, y, t, icon: Icon, text, side = 'right' }) => {
  if (cam.t < t) return null;
  const p = Math.min(1, (cam.t - t) / 0.3);
  const k = 1 - Math.pow(1 - p, 3);
  const at = cam.project(x, y);
  return (
    <div style={{ position: 'absolute', left: at.x, top: at.y, transform: `translate(${side === 'right' ? 14 : -14}px, -50%) translateX(${side === 'right' ? 0 : -100}%) scale(${0.6 + 0.4 * k})`,
      transformOrigin: side === 'right' ? 'left center' : 'right center', opacity: k, display: 'flex', alignItems: 'center', gap: 8, padding: '10px 18px', borderRadius: 999,
      background: C.lime, color: C.bg, fontSize: 25, fontWeight: 600, whiteSpace: 'nowrap', boxShadow: `0 0 0 2px ${C.bg}, 0 12px 28px rgba(0,0,0,0.45)` }}>
      <Icon size={24} color={C.bg} strokeWidth={2} /> {text}
    </div>
  );
};
