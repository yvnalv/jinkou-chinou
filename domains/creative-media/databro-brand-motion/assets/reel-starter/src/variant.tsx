/**
 * A/B variants of the same reel (same voiceover, captions, cover and CTA):
 *   A "Databro + capture": illustrated hook, setup and takeaway; real GitHub captures inside an Ink browser frame.
 *   B "Full flow": the real capture carries the whole reel; Databro elements are overlays; zoom-through transitions.
 */
import React, { createContext, useContext } from 'react';
import { AbsoluteFill } from 'remotion';
import type { TransitionPresentation, TransitionPresentationComponentProps } from '@remotion/transitions';

export type Variant = 'A' | 'B';
export const VariantContext = createContext<Variant>('A');
export const useVariant = () => useContext(VariantContext);

type NoProps = Record<string, never>;

/** Zoom-through: the old scene pushes toward the viewer and blurs out, the new one settles in from slightly small. */
const ZoomThrough: React.FC<TransitionPresentationComponentProps<NoProps>> = ({ children, presentationDirection, presentationProgress }) => {
  const p = presentationProgress;
  const style: React.CSSProperties =
    presentationDirection === 'exiting'
      ? { transform: `scale(${1 + 0.22 * p})`, opacity: 1 - p, filter: `blur(${8 * p}px)` }
      : { transform: `scale(${0.9 + 0.1 * p})`, opacity: Math.min(1, p * 1.6) };
  return <AbsoluteFill style={style}>{children}</AbsoluteFill>;
};

export const zoomThrough = (): TransitionPresentation<NoProps> => ({ component: ZoomThrough, props: {} as NoProps });
