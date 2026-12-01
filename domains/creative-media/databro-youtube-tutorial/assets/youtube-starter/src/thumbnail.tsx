/**
 * Databro YouTube thumbnail (1280x720, Ink & Fill). Thumbnails are read small, so: at most 5 big words,
 * one lime keyword, the topic's real screen as the hero (a laptop with the notebook or chart), the
 * hand-made teal scribble at the bottom, avatar + handle small in a corner. No captions, no clutter.
 *
 *   tag      ALL CAPS teal outlined pill (TUTORIAL, LIVE CODING)
 *   lines    2 or 3 title lines; wrap the keyword in <Lime>
 *   hero     children drawn in the right half (laptop with screen content)
 */
import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { C, F } from './theme';
import { CREAM, InkFilters } from './ink';

export const Thumbnail: React.FC<{ tag: string; lines: React.ReactNode[]; children: React.ReactNode }> = ({ tag, lines, children }) => (
  <AbsoluteFill style={{ background: C.bg, overflow: 'hidden' }}>
    <InkFilters />
    <Img src={staticFile('teal-scribble.png')} style={{ position: 'absolute', left: 0, top: -150, width: 1280, height: 1100 }} />
    <div style={{ position: 'absolute', left: 56, top: 48, display: 'flex', alignItems: 'center', gap: 12 }}>
      <Img src={staticFile('databro-avatar.jpg')} style={{ width: 52, height: 52, borderRadius: 26, border: `3px solid ${CREAM}` }} />
      <span style={{ fontFamily: F.ui, fontWeight: 600, fontSize: 24, color: CREAM }}>@databro.id</span>
    </div>
    <div style={{ position: 'absolute', left: 56, top: 140, width: 640 }}>
      <div style={{ display: 'inline-block', border: `3.5px solid ${C.teal}`, borderRadius: 12, padding: '3px 22px', fontFamily: F.ui, fontWeight: 700, fontSize: 22, color: C.teal }}>{tag}</div>
      <div style={{ marginTop: 18, fontFamily: F.ui, fontWeight: 800, fontSize: 92, lineHeight: 1.02, letterSpacing: '-0.02em', color: CREAM }}>
        {lines.map((l, i) => (
          <div key={i}>{l}</div>
        ))}
      </div>
    </div>
    <div style={{ position: 'absolute', left: 0, top: 0, width: 1280, height: 720 }}>{children}</div>
  </AbsoluteFill>
);
