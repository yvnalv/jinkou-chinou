/**
 * The fixed Databro CTA end card at 9:16, drawn full-frame over the last scene (DatabroBaseCanvas
 * `overlay`), so the lockup and captions stay on top. Built only from the three brand assets in public/
 * (never redrawn): chevrons + avatar glow shifted to top 110, grid floor at the bottom.
 * Optional cue keys on the last scene: 'disc' (shows the disclaimer), 'save' and 'share' (bump the row).
 */
import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { FaComment, FaHeart, FaUser } from 'react-icons/fa6';
import { C, F } from './theme';
import { CREAM, INK } from './ink';
import { sceneById, timeline } from './timeline';

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

const Overlay: React.FC<{ file: string; top: number }> = ({ file, top }) => (
  <Img src={staticFile(file)} style={{ position: 'absolute', left: 0, top, width: 1080, height: 1350 }} />
);

export const CtaCard: React.FC<{ sceneId: string; headline: string; disclaimer?: string }> = ({ sceneId, headline, disclaimer }) => {
  const frame = useCurrentFrame();
  const cues = sceneById(sceneId).cues;
  const fadeIn = interpolate(frame, [0, timeline.transitionFrames], [0, 1], clamp);
  const disc = cues.disc === undefined ? 1 : interpolate(frame, [cues.disc, cues.disc + 10], [0, 1], clamp);
  const bump = (k: string) => {
    if (cues[k] === undefined) return 1;
    const f = cues[k] + 6;
    return 1 + 0.12 * interpolate(frame, [f, f + 5, f + 12], [0, 1, 0], clamp);
  };
  return (
    <AbsoluteFill style={{ background: C.bg, opacity: fadeIn }}>
      <Overlay file="cta-chevrons.png" top={110} />
      <Overlay file="cta-avatar-glow.png" top={110} />
      <Overlay file="cta-grid.png" top={570} />
      <div style={{ position: 'absolute', top: 988, left: 90, right: 90, textAlign: 'center', fontFamily: F.ui, fontWeight: 700, fontSize: 52, lineHeight: 1.22, color: CREAM }}>
        {headline}
      </div>
      {disclaimer ? (
        <div style={{ position: 'absolute', top: 1150, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: disc }}>
          <span style={{ background: '#2A2A2A', borderRadius: 999, padding: '6px 20px', fontFamily: F.ui, fontSize: 20, color: CREAM }}>{disclaimer}</span>
        </div>
      ) : null}
      <div style={{ position: 'absolute', top: 1250, left: 40, right: 40, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, transform: `scale(${bump('share')})`, transformOrigin: 'left center' }}>
          <div style={{ position: 'relative' }}>
            <div style={{ background: CREAM, borderRadius: 10, padding: '10px 18px', display: 'flex', gap: 22 }}>
              <FaComment size={24} color={INK} />
              <FaHeart size={24} color={INK} />
              <FaUser size={24} color={INK} />
            </div>
            <div style={{ position: 'absolute', left: 70, bottom: -10, width: 0, height: 0, borderLeft: '10px solid transparent', borderRight: '10px solid transparent', borderTop: `11px solid ${CREAM}` }} />
          </div>
          <span style={{ fontFamily: F.ui, fontSize: 21, color: CREAM }}>Like, comment, & share konten ini bro!</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, transform: `scale(${bump('save')})`, transformOrigin: 'right center' }}>
          <span style={{ fontFamily: F.ui, fontSize: 21, color: CREAM }}>Simpan biar ngga lupa!</span>
          <div style={{ width: 50, height: 60, background: CREAM, clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 64%, 0 100%)' }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
