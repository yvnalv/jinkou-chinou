/**
 * Databro reel kit (Ink & Fill, 9:16): motion helpers and stage pieces for reel scenes.
 * Scenes draw inside the content stage of DatabroBaseCanvas: 900 x 1180 px at x 90 / y 250 of the
 * 1080 x 1920 frame, so captions at Y 1480 never cover content. Every shape is filled with a thick
 * ink edge; the wobble filter sits on drawings, never on text.
 */
import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig, Easing } from 'remotion';
import type { IconType } from 'react-icons';
import { C, F } from './theme';
import { CREAM, CREAM_DIM, INK } from './ink';

export const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
export const GREY = '#8E8E93';
export const GREY_DARK = '#2A2A2A';

/** 0..1 spring from local frame `at`. */
export const useSpr = (at: number, damping = 14) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - at, fps, config: { damping, stiffness: 170, mass: 0.7 } });
};

/** 0..1 eased ramp from `at` over `len` frames. */
export const useRamp = (at: number, len = 14) => {
  const frame = useCurrentFrame();
  return interpolate(frame, [at, at + len], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
};

/** Pops its children in (scale + fade) at local frame `at`. */
export const Pop: React.FC<{ at: number; children: React.ReactNode; style?: React.CSSProperties; dy?: number; origin?: string }> = ({
  at,
  children,
  style,
  dy = 18,
  origin = 'center',
}) => {
  const s = useSpr(at);
  return (
    <div
      style={{
        position: 'absolute',
        opacity: Math.min(1, s * 1.4),
        transform: `translateY(${(1 - s) * dy}px) scale(${0.86 + 0.14 * s})`,
        transformOrigin: origin,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/** Lavender scene headline (Open Sans 700) with a short slide-in. */
export const SceneTitle: React.FC<{ children: React.ReactNode; top?: number; size?: number; at?: number }> = ({
  children,
  top = 92,
  size = 56,
  at = 2,
}) => {
  const r = useRamp(at, 12);
  return (
    <div
      style={{
        position: 'absolute',
        left: 10,
        top,
        width: 880,
        fontFamily: F.head,
        fontWeight: 700,
        fontSize: size,
        lineHeight: 1.16,
        letterSpacing: '-0.01em',
        color: C.lav,
        opacity: r,
        transform: `translateX(${(1 - r) * -24}px)`,
      }}
    >
      {children}
    </div>
  );
};

export const Lime: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: C.lime }}>{children}</span>;

/** Filled pill with ink edge (labels on the canvas). */
export const Pill: React.FC<{ children: React.ReactNode; bg?: string; color?: string; size?: number; icon?: IconType; ink?: boolean }> = ({
  children,
  bg = C.lime,
  color = INK,
  size = 24,
  icon: Icon,
  ink = true,
}) => (
  <span
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      background: bg,
      border: ink ? `3px solid ${INK}` : 'none',
      borderRadius: 999,
      padding: `${Math.round(size * 0.24)}px ${Math.round(size * 0.8)}px`,
      fontFamily: F.ui,
      fontWeight: 700,
      fontSize: size,
      color,
      whiteSpace: 'nowrap',
    }}
  >
    {Icon ? <Icon size={Math.round(size * 1.1)} color={color} strokeWidth={2.6} /> : null}
    {children}
  </span>
);

/** Card with a wobbly ink frame (frame layer only, content stays crisp). */
export const Card: React.FC<{ children?: React.ReactNode; bg?: string; style?: React.CSSProperties; pad?: string | number; radius?: number; border?: number }> = ({
  children,
  bg = CREAM,
  style,
  pad = '18px 24px',
  radius = 22,
  border = 4,
}) => (
  <div style={{ position: 'absolute', ...style }}>
    <div style={{ position: 'absolute', inset: 0, background: bg, border: `${border}px solid ${INK}`, borderRadius: radius, filter: 'url(#roughSoft)' }} />
    <div style={{ position: 'relative', padding: pad, height: '100%', boxSizing: 'border-box' }}>{children}</div>
  </div>
);

/** Cream connector arrow on the dark canvas (filled head). */
export const Arrow: React.FC<{ x1: number; y1: number; x2: number; y2: number; p?: number; color?: string; w?: number }> = ({
  x1,
  y1,
  x2,
  y2,
  p = 1,
  color = CREAM,
  w = 6,
}) => {
  const ex = x1 + (x2 - x1) * p;
  const ey = y1 + (y2 - y1) * p;
  const a = Math.atan2(y2 - y1, x2 - x1);
  const h = 22;
  const pts = [
    [ex, ey],
    [ex - h * Math.cos(a - 0.5), ey - h * Math.sin(a - 0.5)],
    [ex - h * Math.cos(a + 0.5), ey - h * Math.sin(a + 0.5)],
  ];
  return (
    <svg style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }} width={1} height={1}>
      <line x1={x1} y1={y1} x2={ex} y2={ey} stroke={color} strokeWidth={w} strokeLinecap="round" opacity={p > 0 ? 1 : 0} />
      {p > 0.05 ? <polygon points={pts.map((q) => q.join(',')).join(' ')} fill={color} /> : null}
    </svg>
  );
};

/**
 * Geometric illustration face (not a real person): cream head, ink hair, filled shirt.
 * variant "a" = the registered passenger (Arnold in our experiment), "b" / "c" = other people.
 */
export const FaceIllo: React.FC<{ size?: number; variant?: 'a' | 'b' | 'c'; shirt?: string; skin?: string; style?: React.CSSProperties }> = ({
  size = 200,
  variant = 'a',
  shirt = C.lav,
  skin = CREAM,
  style,
}) => {
  const hair =
    variant === 'a'
      ? 'M 22 50 Q 18 12 52 14 Q 84 14 79 48 Q 72 28 54 30 Q 36 26 22 50 Z'
      : variant === 'b'
        ? 'M 21 62 Q 14 10 50 12 Q 88 12 80 64 Q 80 34 60 28 Q 44 40 26 36 Q 22 46 21 62 Z'
        : 'M 24 40 Q 30 14 52 16 Q 76 16 78 40 Q 64 30 50 32 Q 36 30 24 40 Z';
  return (
    <svg width={size} height={size * 1.2} viewBox="0 0 100 120" style={{ overflow: 'visible', filter: 'url(#roughSoft)', ...style }}>
      <path d="M 8 121 Q 8 92 50 89 Q 92 92 92 121 Z" fill={shirt} stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
      <rect x={42} y={76} width={16} height={16} fill={skin} stroke={INK} strokeWidth={3} />
      <ellipse cx={50} cy={52} rx={27} ry={33} fill={skin} stroke={INK} strokeWidth={3.4} />
      <path d={hair} fill={INK} />
      <circle cx={40} cy={56} r={3.2} fill={INK} />
      <circle cx={60} cy={56} r={3.2} fill={INK} />
      <path d="M 34 47 L 45 46" stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
      <path d="M 55 46 L 66 47" stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
      <path d="M 50 59 L 47 69 L 52 69" fill="none" stroke={INK} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 42 76 Q 50 82 58 76" fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
    </svg>
  );
};

/** Lime scan brackets around a box (camera lock-on). */
export const ScanBrackets: React.FC<{ x: number; y: number; w: number; h: number; color?: string; t?: number }> = ({ x, y, w, h, color = C.lime, t = 8 }) => {
  const L = Math.min(w, h) * 0.26;
  const seg = (d: string, k: number) => <path key={k} d={d} fill="none" stroke={color} strokeWidth={t} strokeLinecap="round" />;
  return (
    <svg style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }} width={1} height={1}>
      {seg(`M ${x} ${y + L} L ${x} ${y} L ${x + L} ${y}`, 0)}
      {seg(`M ${x + w - L} ${y} L ${x + w} ${y} L ${x + w} ${y + L}`, 1)}
      {seg(`M ${x} ${y + h - L} L ${x} ${y + h} L ${x + L} ${y + h}`, 2)}
      {seg(`M ${x + w - L} ${y + h} L ${x + w} ${y + h} L ${x + w} ${y + h - L}`, 3)}
    </svg>
  );
};

/** Grayscale pixel grid from a 0..1 matrix. `reveal` 0..1 fills rows top to bottom. */
export const PixelGrid: React.FC<{ data: number[][]; cell: number; reveal?: number; gap?: number; tint?: (v: number) => string }> = ({
  data,
  cell,
  reveal = 1,
  gap = 0,
  tint,
}) => {
  const h = data.length;
  const w = data[0].length;
  const rows = Math.ceil(reveal * h);
  const color = tint ?? ((v: number) => {
    const g = Math.round(30 + v * 215);
    return `rgb(${g},${g},${Math.round(g * 0.97)})`;
  });
  return (
    <svg width={w * cell} height={h * cell} style={{ display: 'block' }}>
      {data.slice(0, rows).flatMap((row, y) =>
        row.map((v, x) => <rect key={`${x}-${y}`} x={x * cell} y={y * cell} width={cell - gap} height={cell - gap} fill={color(v)} />),
      )}
    </svg>
  );
};

export type RailStep = { label: string; icon: IconType };

/** Pipeline rail across the top of the stage: done steps teal, the active step lime, upcoming dark grey.
 *  active = -1 shows all upcoming, steps.length shows all done. Keep labels short (5 steps fit 880 px). */
export const Rail: React.FC<{ steps: RailStep[]; active: number; at?: number }> = ({ steps, active, at = 0 }) => {
  const pop = useSpr(at + 4, 10);
  return (
    <div style={{ position: 'absolute', left: 10, top: 0, width: 880, display: 'flex', gap: 8 }}>
      {steps.map((s, i) => {
        const done = i < active;
        const cur = i === active;
        const bg = cur ? C.lime : done ? C.teal : GREY_DARK;
        const fg = cur || done ? INK : GREY;
        const Icon = s.icon;
        return (
          <div
            key={s.label}
            style={{
              flex: 1,
              height: 54,
              borderRadius: 27,
              background: bg,
              border: cur || done ? `3px solid ${INK}` : 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 7,
              fontFamily: F.ui,
              fontWeight: 700,
              fontSize: 19,
              color: fg,
              transform: cur ? `scale(${0.9 + 0.1 * pop})` : undefined,
            }}
          >
            <Icon size={21} color={fg} strokeWidth={2.6} />
            {s.label}
          </div>
        );
      })}
    </div>
  );
};
