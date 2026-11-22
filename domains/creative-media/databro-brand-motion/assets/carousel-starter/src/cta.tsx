/**
 * Databro CTA end slide (last slide of every carousel). Fixed layout built from the
 * brand assets in public/: glitch chevrons, glowing avatar ring, neon grid floor.
 * Only the headline changes per topic: a short question or invitation, 2 lines at most.
 * The glow and gradient in these assets are the one allowed exception to the flat-color rule.
 */
import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { FaComment, FaHeart, FaUser } from 'react-icons/fa6';
import { C, F, Lockup } from './theme';
import { CREAM, INK } from './ink';

const Overlay: React.FC<{ file: string }> = ({ file }) => (
  <Img src={staticFile(file)} style={{ position: 'absolute', inset: 0, width: 1080, height: 1350 }} />
);

const Bookmark: React.FC = () => (
  <div style={{ width: 50, height: 60, background: CREAM, clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 64%, 0 100%)' }} />
);

export const CtaSlide: React.FC<{ headline: string }> = ({ headline }) => (
  <AbsoluteFill style={{ background: C.bg }}>
    <Lockup />
    <Overlay file="cta-chevrons.png" />
    <Overlay file="cta-avatar-glow.png" />
    <Overlay file="cta-grid.png" />
    <div
      style={{
        position: 'absolute',
        top: 878,
        left: 90,
        right: 90,
        textAlign: 'center',
        fontFamily: F.ui,
        fontWeight: 700,
        fontSize: 52,
        lineHeight: 1.22,
        color: CREAM,
      }}
    >
      {headline}
    </div>
    <div style={{ position: 'absolute', top: 1132, left: 40, right: 40, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <div style={{ position: 'relative' }}>
          <div style={{ background: CREAM, borderRadius: 10, padding: '10px 18px', display: 'flex', gap: 22 }}>
            <FaComment size={24} color={INK} />
            <FaHeart size={24} color={INK} />
            <FaUser size={24} color={INK} />
          </div>
          <div
            style={{
              position: 'absolute',
              left: 70,
              bottom: -10,
              width: 0,
              height: 0,
              borderLeft: '10px solid transparent',
              borderRight: '10px solid transparent',
              borderTop: `11px solid ${CREAM}`,
            }}
          />
        </div>
        <span style={{ fontFamily: F.ui, fontSize: 21, color: CREAM }}>Like, comment, & share konten ini bro!</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <span style={{ fontFamily: F.ui, fontSize: 21, color: CREAM }}>Simpan biar ngga lupa!</span>
        <Bookmark />
      </div>
    </div>
  </AbsoluteFill>
);
