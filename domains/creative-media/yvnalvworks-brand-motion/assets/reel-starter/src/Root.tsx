import React from 'react';
import { Composition } from 'remotion';
import { Reel } from './Reel';
import { FPS, TOTAL_FRAMES } from './timing';
import { H, W } from './theme';

// Deliver the captioned renders: YvnalvworksReel (version A, panel frame) and, for walkthroughs or an A/B test,
// YvnalvworksReelB (version B, full flow). YvnalvworksReelClean (no captions) only when Yovan asks for it.
export const Root: React.FC = () => (
  <>
    <Composition id="YvnalvworksReel" component={Reel} durationInFrames={TOTAL_FRAMES} fps={FPS} width={W} height={H} defaultProps={{ showCaptions: true }} />
    <Composition id="YvnalvworksReelB" component={Reel} durationInFrames={TOTAL_FRAMES} fps={FPS} width={W} height={H} defaultProps={{ showCaptions: true, variant: 'B' as const }} />
    <Composition id="YvnalvworksReelClean" component={Reel} durationInFrames={TOTAL_FRAMES} fps={FPS} width={W} height={H} defaultProps={{ showCaptions: false }} />
  </>
);
