/**
 * Generic Ink & Fill scene pieces for covers. Coordinates are in the 1080x1350 scene box;
 * the Cover template shifts and stretches that box for 9:16 reel covers.
 *
 * Scene recipe: ScribbleBackdrop (added by Cover) -> InkTable -> one hero object
 * (InkPhone for Option A, InkBoard for Option B) -> a supporting object -> 2 or 3 accents.
 */
import React, { createContext, useContext } from 'react';
import { LuMusic, LuMusic2, LuSparkles } from 'react-icons/lu';
import { C, F } from './theme';
import { CREAM, INK } from './ink';

export type CoverFormat = 'feed' | 'reel';
export const SceneFormat = createContext<CoverFormat>('feed');

const LAV_DARK = '#9C6BE0';

/** Deterministic pseudo-random so every render is identical. */
export const rng = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};

/** Lavender table in perspective. Its bottom edge runs below the frame (longer on reels). */
export const InkTable: React.FC<{ color?: string; shade?: string }> = ({ color = C.lav, shade = LAV_DARK }) => {
  const format = useContext(SceneFormat);
  const bottom = format === 'reel' ? 1720 : 1420;
  const dx = ((bottom - 1168) * 85) / 202; // same slope as the approved cover
  const r = rng(5);
  const strokes = Array.from({ length: 14 }, () => ({ y: 1190 + r() * 150, x: 200 + r() * 600, len: 60 + r() * 160 }));
  return (
    <svg width={1080} height={bottom + 10} style={{ position: 'absolute', left: 0, top: 0, filter: 'url(#rough)' }}>
      <path d={`M ${235 - dx} ${bottom} L 235 1168 L 905 1168 L ${905 + dx} ${bottom} Z`} fill={color} stroke={INK} strokeWidth={5.5} strokeLinejoin="round" />
      <line x1={235} y1={1183} x2={905} y2={1183} stroke={INK} strokeWidth={2.4} />
      {strokes.map((s, i) => (
        <line key={i} x1={s.x} y1={s.y} x2={s.x + s.len} y2={s.y + 2} stroke={shade} strokeWidth={3} strokeLinecap="round" />
      ))}
    </svg>
  );
};

/** Cream phone with a dark screen; put the topic's UI inside (list, chat, chart). Option A hero. */
export const InkPhone: React.FC<{
  children: React.ReactNode;
  left?: number;
  top?: number;
  width?: number;
  height?: number;
  rotate?: number;
}> = ({ children, left = 232, top = 650, width = 360, height = 640, rotate = -7 }) => (
  <div style={{ position: 'absolute', left, top, width, height, transform: `rotate(${rotate}deg)`, filter: 'url(#roughSoft)' }}>
    <div style={{ width: '100%', height: '100%', background: CREAM, border: `6px solid ${INK}`, borderRadius: 52, padding: 18, boxSizing: 'border-box' }}>
      <div
        style={{
          width: '100%',
          height: '100%',
          background: '#161616',
          border: `4px solid ${INK}`,
          borderRadius: 34,
          padding: '34px 22px 0',
          boxSizing: 'border-box',
          position: 'relative',
        }}
      >
        <div style={{ position: 'absolute', top: 12, left: '50%', marginLeft: -36, width: 72, height: 12, borderRadius: 6, background: INK }} />
        {children}
      </div>
    </div>
  </div>
);

/** Cream board on two legs; draw the core idea on it as filled shapes. Option B hero. */
export const InkBoard: React.FC<{
  children: React.ReactNode;
  title: string;
  note?: string;
  left?: number;
  top?: number;
  width?: number;
  height?: number;
  rotate?: number;
}> = ({ children, title, note = 'ilustrasi', left = 92, top = 650, width = 744, height = 474, rotate = -2.5 }) => (
  <div style={{ position: 'absolute', left, top, width, height, transform: `rotate(${rotate}deg)`, filter: 'url(#roughSoft)' }}>
    <div style={{ position: 'absolute', left: 110, bottom: -70, width: 14, height: 90, background: INK, borderRadius: 4 }} />
    <div style={{ position: 'absolute', right: 110, bottom: -70, width: 14, height: 90, background: INK, borderRadius: 4 }} />
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: CREAM,
        border: `6px solid ${INK}`,
        borderRadius: 22,
        padding: '20px 26px 0',
        boxSizing: 'border-box',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontFamily: F.ui, fontWeight: 700, fontSize: 25, color: INK }}>{title}</span>
        {note ? <span style={{ fontFamily: F.ui, fontSize: 16, color: '#6E6E6E' }}>{note}</span> : null}
      </div>
      {children}
    </div>
  </div>
);

/** Over-ear headphones: an example supporting object (swap for a mug, laptop, notebook...). */
export const Headphones: React.FC<{ left?: number; top?: number; scale?: number }> = ({ left = 618, top = 842, scale = 1 }) => (
  <svg
    width={400}
    height={360}
    viewBox="0 0 400 360"
    style={{
      position: 'absolute',
      left,
      top,
      transform: `rotate(9deg) scale(${scale})`,
      transformOrigin: scale === 1 ? undefined : 'top left',
      filter: 'url(#rough)',
    }}
  >
    <path d="M 70 230 C 50 60, 350 60, 330 230" fill="none" stroke={INK} strokeWidth={40} strokeLinecap="round" />
    <path d="M 70 230 C 50 60, 350 60, 330 230" fill="none" stroke={CREAM} strokeWidth={26} strokeLinecap="round" />
    <path d="M 110 120 C 160 90, 240 90, 290 120" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
    {[
      { x: 28, flip: 1 },
      { x: 288, flip: -1 },
    ].map(({ x, flip }) => (
      <g key={x}>
        <rect x={x} y={190} width={86} height={140} rx={34} fill={INK} />
        <rect x={x + (flip > 0 ? 44 : 6)} y={204} width={36} height={112} rx={18} fill={CREAM} stroke={INK} strokeWidth={4} />
        <line x1={x + 18} y1={222} x2={x + 18} y2={298} stroke={CREAM} strokeWidth={3} strokeLinecap="round" strokeOpacity={0.7} />
      </g>
    ))}
  </svg>
);

/** Floating accent note (cream or lavender on the dark canvas, never ink). */
export const FloatNote: React.FC<{ x: number; y: number; size: number; rot: number; two?: boolean; color?: string }> = ({
  x,
  y,
  size,
  rot,
  two,
  color = CREAM,
}) => {
  const Icon = two ? LuMusic2 : LuMusic;
  return (
    <div style={{ position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg)` }}>
      <Icon size={size} color={color} strokeWidth={3} style={{ filter: 'url(#roughSoft)' }} />
    </div>
  );
};

/** Lime sparkle accent. */
export const Sparkle: React.FC<{ x: number; y: number; size?: number }> = ({ x, y, size = 44 }) => (
  <div style={{ position: 'absolute', left: x, top: y }}>
    <LuSparkles size={size} color={C.lime} strokeWidth={2.6} />
  </div>
);
