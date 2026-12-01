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

/* ------------------------------------------------------------------------------------------
 * 9:16 grounds (2026-12-01). On reel covers the full-length InkTable becomes a flat purple slab
 * down to the frame edge, so 9:16 covers use one of these grounds instead (feed covers keep
 * InkTable). The scribble stays visible below. The five approved alternatives, first rendered for
 * the "Siap jadi AI Engineer di 2027?" cover: 1 ShortDesk (lavender), 2 GroundShadow + BookStack,
 * 3 GroundShadow + a bigger hero with cards popping out of the screen, 4 DeskMat, 5 ShortDesk dark.
 * ------------------------------------------------------------------------------------------ */

const LAV_DEEP = '#7E52C4';

/** Hatch strokes in a band (desk tops, mats). Deterministic. */
const Hatch: React.FC<{ x0: number; x1: number; y0: number; y1: number; color: string; n?: number; seed?: number }> = ({ x0, x1, y0, y1, color, n = 14, seed = 5 }) => {
  const r = rng(seed);
  return (
    <>
      {Array.from({ length: n }, (_, i) => {
        const y = y0 + r() * (y1 - y0);
        const x = x0 + r() * (x1 - x0 - 120);
        const len = 50 + r() * 140;
        return <line key={i} x1={x} y1={y} x2={x + len} y2={y + 2} stroke={color} strokeWidth={3} strokeLinecap="round" />;
      })}
    </>
  );
};

/** Short desk in perspective: top surface (back edge `top`), front face, two legs. Lavender by default; pass charcoal colors for the dark variant. */
export const ShortDesk: React.FC<{ top?: number; depth?: number; surface?: string; front?: string; hatch?: string }> = ({
  top = 1150,
  depth = 150,
  surface = C.lav,
  front = LAV_DEEP,
  hatch = LAV_DARK,
}) => {
  const B = top + depth;
  const dx = (depth * 85) / 202;
  const xl = 175;
  const xr = 905;
  return (
    <svg width={1080} height={B + 300} style={{ position: 'absolute', left: 0, top: 0, filter: 'url(#rough)' }}>
      <rect x={xl - dx + 40} y={B + 30} width={34} height={230} fill={front} stroke={INK} strokeWidth={5} />
      <rect x={xr + dx - 74} y={B + 30} width={34} height={230} fill={front} stroke={INK} strokeWidth={5} />
      <path d={`M ${xl - dx} ${B} L ${xr + dx} ${B} L ${xr + dx} ${B + 38} L ${xl - dx} ${B + 38} Z`} fill={front} stroke={INK} strokeWidth={5.5} strokeLinejoin="round" />
      <path d={`M ${xl - dx} ${B} L ${xl} ${top} L ${xr} ${top} L ${xr + dx} ${B} Z`} fill={surface} stroke={INK} strokeWidth={5.5} strokeLinejoin="round" />
      <Hatch x0={xl} x1={xr} y0={top + 30} y1={B - 14} color={hatch} />
    </svg>
  );
};

/** Small mat under the hero only (back edge `top`). */
export const DeskMat: React.FC<{ top?: number; color?: string }> = ({ top = 1120, color = C.lav }) => (
  <svg width={1080} height={top + 200} style={{ position: 'absolute', left: 0, top: 0, filter: 'url(#rough)' }}>
    <path d={`M 210 ${top} L 880 ${top} L 960 ${top + 130} L 130 ${top + 130} Z`} fill={color} stroke={INK} strokeWidth={5.5} strokeLinejoin="round" />
    <path d={`M 130 ${top + 130} L 960 ${top + 130} L 960 ${top + 152} L 130 ${top + 152} Z`} fill={LAV_DEEP} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <Hatch x0={220} x1={880} y0={top + 30} y1={top + 118} color={LAV_DARK} n={10} seed={11} />
  </svg>
);

/** Soft ink ground shadow so a hero can stand on the scribble without any table. */
export const GroundShadow: React.FC<{ cx?: number; cy?: number; rx?: number; ry?: number }> = ({ cx = 520, cy = 1200, rx = 420, ry = 44 }) => (
  <svg width={1080} height={cy + ry + 10} style={{ position: 'absolute', left: 0, top: 0 }}>
    <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={INK} opacity={0.55} />
  </svg>
);

/** Stack of three filled books (learning, resources). */
export const BookStack: React.FC<{ left: number; top: number }> = ({ left, top }) => (
  <svg width={260} height={190} style={{ position: 'absolute', left, top, filter: 'url(#roughSoft)' }}>
    <rect x={20} y={120} width={220} height={52} rx={8} fill={C.lav} stroke={INK} strokeWidth={5} />
    <rect x={34} y={128} width={192} height={10} fill={CREAM} />
    <rect x={6} y={66} width={226} height={52} rx={8} fill={C.teal} stroke={INK} strokeWidth={5} />
    <rect x={18} y={74} width={200} height={10} fill={CREAM} />
    <rect x={30} y={12} width={200} height={52} rx={8} fill={CREAM} stroke={INK} strokeWidth={5} />
    <rect x={44} y={22} width={60} height={12} rx={6} fill={C.lime} stroke={INK} strokeWidth={3} />
  </svg>
);

/** Cream mug (supporting object). */
export const Mug: React.FC<{ left: number; top: number }> = ({ left, top }) => (
  <svg width={150} height={150} style={{ position: 'absolute', left, top, filter: 'url(#roughSoft)' }}>
    <path d="M 104 46 C 142 46 142 104 104 104" fill="none" stroke={INK} strokeWidth={16} />
    <path d="M 104 46 C 132 46 132 104 104 104" fill="none" stroke={CREAM} strokeWidth={7} />
    <path d="M 14 22 L 112 22 L 102 138 L 24 138 Z" fill={CREAM} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <rect x={34} y={60} width={58} height={14} rx={7} fill={C.teal} stroke={INK} strokeWidth={3} />
  </svg>
);

/** Cream laptop hero with a dark screen; the wobble sits on the frame layer only, so screen text stays crisp. */
export const InkLaptop: React.FC<{ width: number; children?: React.ReactNode; style?: React.CSSProperties }> = ({ width, children, style }) => {
  const h = Math.round(width * 0.62);
  return (
    <div style={{ position: 'absolute', width, ...style }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width, height: h, background: CREAM, border: `6px solid ${INK}`, borderRadius: 26, boxSizing: 'border-box', filter: 'url(#roughSoft)' }} />
      <div style={{ position: 'relative', width, height: h, padding: 16, boxSizing: 'border-box' }}>
        <div style={{ width: '100%', height: '100%', background: '#161616', border: `4px solid ${INK}`, borderRadius: 14, boxSizing: 'border-box', padding: 18, overflow: 'hidden', fontFamily: F.ui }}>
          {children}
        </div>
      </div>
      <svg width={width + 80} height={44} style={{ position: 'absolute', left: -40, top: h - 4, filter: 'url(#roughSoft)' }}>
        <path d={`M 40 2 L ${width + 40} 2 L ${width + 78} 40 L 2 40 Z`} fill="#D9D5CF" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      </svg>
    </div>
  );
};
