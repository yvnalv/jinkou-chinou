/**
 * Databro "Ink & Fill" kit.
 *
 * Every visual is a FILLED shape with a thick black ink edge and a slight hand-drawn
 * wobble: cream objects, brand-color fills, icons inside shapes, filled pills for labels.
 * Never outline-only shapes on the dark canvas.
 *
 * Mount <InkFilters /> once per slide (the wobble filters are referenced by id).
 * The wobble is applied to frames only, never to text, so copy stays crisp.
 */
import React from 'react';
import { Img, staticFile } from 'remotion';
import type { IconType } from 'react-icons';
import { LuMusic } from 'react-icons/lu';
import { C, F } from './theme';

export const INK = '#111111';
export const CREAM = '#F2EFEB';
export const CREAM_DIM = '#D9D5CF';

/** Hand-drawn wobble filters. `rough` for scenery, `roughSoft` for cards and devices. */
export const InkFilters: React.FC = () => (
  <svg width={0} height={0} style={{ position: 'absolute' }}>
    <defs>
      <filter id="rough" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves={2} seed={4} result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale={6} xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <filter id="roughSoft" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves={2} seed={9} result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale={3} xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </defs>
  </svg>
);

/**
 * The hand-made teal scribble backdrop (brand asset, transparent PNG, 1080x1350, teal from y = 880).
 * On 9:16 reel covers the Cover template stretches it to `height` 1670 so the teal reaches the bottom.
 */
export const ScribbleBackdrop: React.FC<{ height?: number }> = ({ height = 1350 }) => (
  <Img src={staticFile('teal-scribble.png')} style={{ position: 'absolute', left: 0, top: 0, width: 1080, height }} />
);

/**
 * A filled card with an inked, wobbly frame. The frame is its own layer so the
 * wobble never touches the content.
 */
export const InkCard: React.FC<{
  children?: React.ReactNode;
  bg?: string;
  border?: number;
  radius?: number;
  pad?: string | number;
  style?: React.CSSProperties;
}> = ({ children, bg = CREAM, border = 4, radius = 20, pad = '18px 22px', style }) => (
  <div style={{ position: 'relative', ...style }}>
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: bg,
        border: `${border}px solid ${INK}`,
        borderRadius: radius,
        filter: 'url(#roughSoft)',
      }}
    />
    <div style={{ position: 'relative', padding: pad, height: '100%', boxSizing: 'border-box' }}>{children}</div>
  </div>
);

/** Filled label pill with an ink edge and ink text. */
export const InkPill: React.FC<{
  children: React.ReactNode;
  bg?: string;
  size?: number;
  icon?: IconType;
  style?: React.CSSProperties;
}> = ({ children, bg = C.teal, size = 18, icon: Icon, style }) => (
  <span
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      background: bg,
      border: `3px solid ${INK}`,
      borderRadius: 999,
      padding: `${Math.round(size * 0.22)}px ${Math.round(size * 0.85)}px`,
      fontFamily: F.ui,
      fontWeight: 700,
      fontSize: size,
      color: INK,
      whiteSpace: 'nowrap',
      ...style,
    }}
  >
    {Icon ? <Icon size={Math.round(size * 1.1)} color={INK} strokeWidth={2.6} /> : null}
    {children}
  </span>
);

/** Filled circle with ink edge and an ink icon inside (song, item, data point). */
export const InkDot: React.FC<{ x: number; y: number; r: number; c: string; icon?: IconType }> = ({
  x,
  y,
  r,
  c,
  icon: Icon = LuMusic,
}) => (
  <div
    style={{
      position: 'absolute',
      left: x - r,
      top: y - r,
      width: r * 2,
      height: r * 2,
      borderRadius: r,
      background: c,
      border: `3.5px solid ${INK}`,
      boxSizing: 'border-box',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    {r >= 19 ? <Icon size={Math.round(r * 0.95)} color={INK} strokeWidth={2.6} /> : null}
  </div>
);

/** Filled square tile with an icon inside (album art, file, category). */
export const InkTile: React.FC<{ c: string; size?: number; icon?: IconType }> = ({ c, size = 44, icon: Icon = LuMusic }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: Math.round(size * 0.22),
      background: c,
      border: `3px solid ${INK}`,
      boxSizing: 'border-box',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    }}
  >
    <Icon size={Math.round(size * 0.55)} color={INK} strokeWidth={2.6} />
  </div>
);

/** Filled number badge for takeaway points and steps. */
export const InkBadge: React.FC<{ n: React.ReactNode; bg?: string; size?: number }> = ({ n, bg = C.lime, size = 52 }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: size / 2,
      background: bg,
      border: `3.5px solid ${INK}`,
      boxSizing: 'border-box',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: F.ui,
      fontWeight: 700,
      fontSize: Math.round(size * 0.46),
      color: INK,
      flexShrink: 0,
    }}
  >
    {n}
  </div>
);

/** Lime callout card for facts and sources (replaces the old lime left-border note). */
export const InkNote: React.FC<{ children: React.ReactNode; source?: string; bg?: string; mt?: number }> = ({
  children,
  source,
  bg = C.lime,
  mt = 24,
}) => (
  <InkCard bg={bg} style={{ marginTop: mt }} pad="16px 22px">
    <div style={{ fontFamily: F.head, fontWeight: 700, fontSize: 22, lineHeight: 1.38, color: INK }}>{children}</div>
    {source ? <div style={{ fontFamily: F.ui, fontSize: 15, color: '#2E2E2E', marginTop: 6 }}>{source}</div> : null}
  </InkCard>
);

/** Code window: cream ink frame, three filled dots, dark code body. Ligatures off. */
export const InkCodeWindow: React.FC<{ title: string; children: React.ReactNode; size?: number; mt?: number }> = ({
  title,
  children,
  size = 19,
  mt = 24,
}) => (
  <InkCard bg={CREAM} pad="10px 12px 12px" style={{ marginTop: mt }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '2px 6px 10px' }}>
      {[C.coral, C.lime, C.teal].map((c) => (
        <div key={c} style={{ width: 16, height: 16, borderRadius: 8, background: c, border: `2.5px solid ${INK}` }} />
      ))}
      <span style={{ fontFamily: F.mono, fontSize: 16, color: INK, marginLeft: 8 }}>{title}</span>
    </div>
    <div
      style={{
        background: C.code,
        border: `3px solid ${INK}`,
        borderRadius: 12,
        padding: '16px 20px',
        fontFamily: F.mono,
        fontSize: size,
        lineHeight: 1.55,
        color: C.syn.text,
        whiteSpace: 'pre',
        fontVariantLigatures: 'none',
        fontFeatureSettings: '"liga" 0, "calt" 0',
      }}
    >
      {children}
    </div>
  </InkCard>
);
