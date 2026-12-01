/**
 * Databro 16:9 tutorial kit (1920x1080). Every visual follows Ink & Fill: filled shapes, ink edges,
 * icons inside shapes, filled pills. The content stage is set in Tutorial.tsx (STAGE below):
 * 1760 x 760 at x 80 / y 140; captions sit at Y 940 under it; lockup and @databro.id above it.
 *
 *   ChapterRail    vertical list of chapters (done teal, current lime, next grey), right column
 *   CaptureFrame   cream Ink browser frame around a live-coding capture (1280 x 720 display)
 *   ChapterCard    full-stage chapter opener: big number badge, lavender title, one-line goal
 *   SideNote       filled pill note in the right column, popping on a cue
 *   EndScreen      last 12 s: avatar, subscribe pill, two empty slots for YouTube end-screen elements
 */
import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import type { IconType } from 'react-icons';
import { LuBell, LuPlay } from 'react-icons/lu';
import { C, F } from './theme';
import { CREAM, INK, InkBadge, InkFilters } from './ink';
import { GREY, GREY_DARK, clamp, useSpr } from './kit';

export const STAGE = { left: 80, top: 140, width: 1760, height: 760 };
export const CAPTURE = { width: 1280, height: 720 };

export const Stage16: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill>
    <InkFilters />
    {children}
  </AbsoluteFill>
);

export type Chapter = { label: string; icon: IconType };

/** Vertical chapter list for the right column (x 1320 to 1760 of the stage). */
export const ChapterRail: React.FC<{ chapters: Chapter[]; active: number; top?: number }> = ({ chapters, active, top = 20 }) => (
  <div style={{ position: 'absolute', left: 1320, top, width: 440, display: 'flex', flexDirection: 'column', gap: 12 }}>
    {chapters.map((c, i) => {
      const done = i < active;
      const cur = i === active;
      const Icon = c.icon;
      return (
        <div
          key={c.label}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            height: 58,
            borderRadius: 29,
            padding: '0 22px',
            background: cur ? C.lime : done ? C.teal : GREY_DARK,
            border: cur || done ? `3px solid ${INK}` : 'none',
            fontFamily: F.ui,
            fontWeight: 700,
            fontSize: 22,
            color: cur || done ? INK : GREY,
          }}
        >
          <Icon size={24} strokeWidth={2.6} />
          <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {i + 1}. {c.label}
          </span>
        </div>
      );
    })}
  </div>
);

/** Cream Ink browser frame (URL pill + three dots) holding a capture or any screen content. */
export const CaptureFrame: React.FC<{ url: string; children: React.ReactNode; left?: number; top?: number }> = ({ url, children, left = 0, top = 0 }) => (
  <div style={{ position: 'absolute', left, top, width: CAPTURE.width + 28, height: CAPTURE.height + 84 }}>
    <div style={{ position: 'absolute', inset: 0, background: CREAM, border: `5px solid ${INK}`, borderRadius: 22, filter: 'url(#roughSoft)' }} />
    <div style={{ position: 'relative', padding: 14 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, height: 44 }}>
        {[C.coral, C.lime, C.teal].map((c) => (
          <div key={c} style={{ width: 18, height: 18, borderRadius: 9, background: c, border: `3px solid ${INK}` }} />
        ))}
        <div style={{ marginLeft: 8, flex: 1, height: 36, borderRadius: 18, background: INK, display: 'flex', alignItems: 'center', padding: '0 16px', fontFamily: F.mono, fontSize: 18, color: CREAM }}>
          {url}
        </div>
      </div>
      <div style={{ marginTop: 12, width: CAPTURE.width, height: CAPTURE.height - 16, borderRadius: 12, border: `4px solid ${INK}`, overflow: 'hidden', boxSizing: 'border-box', background: '#111' }}>
        {children}
      </div>
    </div>
  </div>
);

/** Full-stage chapter opener. */
export const ChapterCard: React.FC<{ n: number; title: React.ReactNode; goal: string; at?: number }> = ({ n, title, goal, at = 0 }) => {
  const s = useSpr(at + 2);
  const g = useSpr(at + 10);
  return (
    <div style={{ position: 'absolute', left: 0, top: 160, width: 1280 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 32, opacity: Math.min(1, s * 1.4), transform: `translateX(${(1 - s) * -40}px)` }}>
        <InkBadge n={n} size={150} />
        <div style={{ fontFamily: F.ui, fontWeight: 700, fontSize: 84, lineHeight: 1.05, color: C.lav }}>{title}</div>
      </div>
      <div style={{ marginTop: 40, fontFamily: F.ui, fontSize: 36, color: CREAM, opacity: g, transform: `translateY(${(1 - g) * 20}px)` }}>{goal}</div>
    </div>
  );
};

/** Filled pill note in the right column. */
export const SideNote: React.FC<{ at: number; top: number; bg?: string; icon?: IconType; children: React.ReactNode }> = ({ at, top, bg = C.lime, icon: Icon, children }) => {
  const s = useSpr(at);
  if (s <= 0.001) return null;
  return (
    <div style={{ position: 'absolute', left: 1320, top, width: 440, opacity: Math.min(1, s * 1.4), transform: `scale(${0.85 + 0.15 * s})`, transformOrigin: 'left center' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, background: bg, border: `4px solid ${INK}`, borderRadius: 22, padding: '16px 22px', fontFamily: F.ui, fontWeight: 700, fontSize: 26, lineHeight: 1.25, color: INK }}>
        {Icon ? <Icon size={32} strokeWidth={2.6} style={{ flexShrink: 0 }} /> : null}
        <span>{children}</span>
      </div>
    </div>
  );
};

/** End screen for the last 12 s: leave the two slots empty; YouTube places the video / playlist elements there. */
export const EndScreen: React.FC<{ headline: string; startFrame?: number }> = ({ headline, startFrame = 0 }) => {
  const frame = useCurrentFrame();
  const a = interpolate(frame, [startFrame, startFrame + 15], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: C.bg, opacity: a }}>
      <InkFilters />
      <div style={{ position: 'absolute', left: 96, top: 170, width: 900, fontFamily: F.ui, fontWeight: 700, fontSize: 64, lineHeight: 1.12, color: C.lav }}>{headline}</div>
      <div style={{ position: 'absolute', left: 96, top: 420, display: 'flex', alignItems: 'center', gap: 28 }}>
        <Img src={staticFile('databro-avatar.jpg')} style={{ width: 150, height: 150, borderRadius: 75, border: `5px solid ${INK}`, boxShadow: `0 0 0 5px ${CREAM}` }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: C.lime, border: `4px solid ${INK}`, borderRadius: 999, padding: '14px 30px', fontFamily: F.ui, fontWeight: 700, fontSize: 34, color: INK }}>
          <LuBell size={36} strokeWidth={2.6} />
          Subscribe Databro
        </div>
      </div>
      {[0, 1].map((i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: 1100,
            top: 170 + i * 370,
            width: 640,
            height: 330,
            borderRadius: 22,
            border: `4px dashed ${GREY}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: GREY,
            fontFamily: F.ui,
            fontSize: 24,
            gap: 10,
          }}
        >
          <LuPlay size={28} />
          {i === 0 ? 'video berikutnya' : 'playlist'}
        </div>
      ))}
    </AbsoluteFill>
  );
};
