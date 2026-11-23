/** Databro tokens, fonts, lockup and the inner-slide text components. */
import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { loadFont as loadOpenSans } from '@remotion/google-fonts/OpenSans';
import { loadFont as loadPoppins } from '@remotion/google-fonts/Poppins';
import { loadFont as loadSerif } from '@remotion/google-fonts/NotoSerif';
import { loadFont as loadMono } from '@remotion/google-fonts/JetBrainsMono';

loadOpenSans('normal', { weights: ['400', '600', '700'], subsets: ['latin'] });
loadPoppins('normal', { weights: ['400', '500', '600', '700'], subsets: ['latin'] });
loadPoppins('italic', { weights: ['400'], subsets: ['latin'] });
loadSerif('normal', { weights: ['400'], subsets: ['latin'] });
loadMono('normal', { weights: ['400', '700'], subsets: ['latin'] });

export const C = {
  bg: '#121212',
  white: '#FFFFFF',
  cream: '#F2EFEB',
  creamCircle: '#F0ECE2',
  lav: '#BB86FC',
  teal: '#03DAC6',
  lime: '#C1FF72',
  coral: '#FF5757',
  grey: '#CCCCCC',
  muted: '#9A9A9A',
  dim: '#5E5E5E',
  line: '#2E2E2E',
  code: '#24292E',
  quote: '#CED3DA',
  syn: { keyword: '#F97583', number: '#79B8FF', text: '#E1E4E8', comment: '#6A737D' },
};

export const F = {
  head: '"Open Sans", sans-serif',
  ui: 'Poppins, sans-serif',
  serif: '"Noto Serif", serif',
  mono: '"JetBrains Mono", monospace',
};

/** Content column of the 1080x1350 canvas. */
export const X = 108;
export const W = 864;
export const TOP = 155;

/** Avatar + "Databro / Belajar Data Science" top-left and @databro.id top-right. */
export const Lockup: React.FC<{ top?: number; side?: number }> = ({ top = 34, side = 40 }) => (
  <>
    <div style={{ position: 'absolute', top, left: side, display: 'flex', alignItems: 'center', gap: 16 }}>
      <div
        style={{
          width: 64,
          height: 64,
          borderRadius: 32,
          overflow: 'hidden',
          background: C.creamCircle,
          border: `2px solid ${C.cream}`,
        }}
      >
        <Img src={staticFile('databro-avatar.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <span style={{ fontFamily: F.ui, fontWeight: 500, fontSize: 36, lineHeight: 1.05, color: C.cream }}>Databro</span>
        <span style={{ fontFamily: F.ui, fontWeight: 400, fontSize: 18, lineHeight: 1.3, color: C.cream }}>
          Belajar Data Science
        </span>
      </div>
    </div>
    <div
      style={{
        position: 'absolute',
        top: top + 15,
        right: side,
        fontFamily: F.ui,
        fontStyle: 'italic',
        fontSize: 26,
        lineHeight: 1.2,
        color: C.cream,
      }}
    >
      @databro.id
    </div>
  </>
);

/** Inner 4:5 slide: dark canvas, lockup, left content column. */
export const Slide: React.FC<{ children: React.ReactNode; top?: number }> = ({ children, top = TOP }) => (
  <AbsoluteFill style={{ background: C.bg }}>
    <Lockup />
    <div style={{ position: 'absolute', left: X, top, width: W }}>{children}</div>
  </AbsoluteFill>
);

/** Lavender question headline (Open Sans 700, 54px). */
export const Headline: React.FC<{ children: React.ReactNode; color?: string }> = ({ children, color = C.lav }) => (
  <div style={{ fontFamily: F.head, fontWeight: 700, fontSize: 54, lineHeight: 1.18, letterSpacing: '-0.01em', color }}>
    {children}
  </div>
);

/** White body copy (Open Sans 400, 29px). */
export const Body: React.FC<{ children: React.ReactNode; mt?: number; size?: number; color?: string }> = ({
  children,
  mt = 18,
  size = 29,
  color = C.white,
}) => <div style={{ fontFamily: F.head, fontWeight: 400, fontSize: size, lineHeight: 1.36, color, marginTop: mt }}>{children}</div>;

/** Inline highlight for a technical term inside body copy. */
export const Hi: React.FC<{ children: React.ReactNode; c?: string }> = ({ children, c = C.teal }) => (
  <span style={{ color: c, fontWeight: 700 }}>{children}</span>
);
