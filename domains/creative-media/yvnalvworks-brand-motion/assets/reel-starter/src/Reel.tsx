/**
 * Generic yvnalvworks reel shell: grain background, the post's scenes, end card, persistent lockup, voice,
 * SFX and burned-in captions. Not edited per post; everything topic-specific lives in src/post.tsx.
 * `variant` (A panel frame, B full flow) is provided to scenes through VariantContext (src/variant.tsx).
 */
import React from 'react';
import { AbsoluteFill, Audio, staticFile } from 'remotion';
import { C, POPPINS } from './theme';
import { Background, Captions, TopLockup } from './components/Base';
import { EndCard } from './components/Patterns';
import { SCENES, sfx } from './post';
import { SfxTrack } from './sfx';
import { Variant, VariantContext } from './variant';
import { VOICEOVER_FILE } from './voiceover';

export const Reel: React.FC<{ showCaptions: boolean; variant?: Variant }> = ({ showCaptions, variant = 'A' }) => (
  <VariantContext.Provider value={variant}>
    <AbsoluteFill style={{ backgroundColor: C.bg, fontFamily: POPPINS, color: C.ivory }}>
      <Background />
      {VOICEOVER_FILE ? <Audio src={staticFile(VOICEOVER_FILE)} /> : null}
      <SfxTrack cues={sfx(variant)} />
      {SCENES.map((Scene, i) => <Scene key={i} />)}
      <EndCard />
      <TopLockup />
      {showCaptions ? <Captions /> : null}
    </AbsoluteFill>
  </VariantContext.Provider>
);
