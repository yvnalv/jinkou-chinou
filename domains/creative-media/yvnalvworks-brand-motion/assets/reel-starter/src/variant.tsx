/**
 * Two treatments of the same reel (same voice, captions, cover and end card), chosen per content type or
 * rendered both for an A/B test:
 *   A "panel frame": scenes are yvnalvworks Panels; a real capture sits inside a BrowserPanel with a
 *     horizontal step rail, a title and Lucide pills under it. Default for lists and roadmaps.
 *   B "full flow": the real capture carries the reel in a tall FlowWindow; titles and pills are overlays
 *     glued to the page; scenes change with a zoom-through. For live demos and flows across pages.
 */
import React, { createContext, useContext } from 'react';
import { useCurrentFrame } from 'remotion';
import { Panel } from './components/Patterns';
import { ease } from './timing';

export type Variant = 'A' | 'B';
export const VariantContext = createContext<Variant>('A');
export const useVariant = () => useContext(VariantContext);

/** Zoom-through window: settles in from slightly small, then pushes toward the viewer and blurs out. */
export const ZoomScene: React.FC<{ start: number; end: number; children: React.ReactNode }> = ({ start, end, children }) => {
  const f = useCurrentFrame();
  if (f < start - 1 || f > end + 1) return null;
  const pin = ease(f, start, 12);
  const pout = ease(f, end - 10, 10);
  const scale = (0.9 + 0.1 * pin) * (1 + 0.22 * pout);
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: Math.min(1, pin * 1.6) * (1 - pout), transform: `scale(${scale})`, filter: pout > 0 ? `blur(${8 * pout}px)` : undefined }}>
      {children}
    </div>
  );
};

/** Scene container that follows the variant: A slides a Panel in and out, B zooms through. */
export const SceneFrame: React.FC<{ start: number; end: number; children: React.ReactNode }> = ({ start, end, children }) =>
  useVariant() === 'B' ? <ZoomScene start={start} end={end}>{children}</ZoomScene> : <Panel start={start} end={end}>{children}</Panel>;
