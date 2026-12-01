import React from 'react';
import { Composition, Still } from 'remotion';
import './fonts';
import { Reel } from './Reel';
import { PostCover } from './post';
import { timeline } from './timeline';

export const Root: React.FC = () => (
  <>
    <Composition id="Reel" component={Reel} defaultProps={{ withCaptions: true }} durationInFrames={timeline.totalFrames} fps={timeline.fps} width={1080} height={1920} />
    <Composition id="ReelNoCC" component={Reel} defaultProps={{ withCaptions: false }} durationInFrames={timeline.totalFrames} fps={timeline.fps} width={1080} height={1920} />
    {/* Version B of an A/B test (src/variant.tsx): same voice and captions, full-flow capture scenes, zoom-through transitions */}
    <Composition id="ReelB" component={Reel} defaultProps={{ withCaptions: true, variant: 'B' as const }} durationInFrames={timeline.totalFrames} fps={timeline.fps} width={1080} height={1920} />
    <Still id="ReelCover" component={PostCover} width={1080} height={1920} />
  </>
);
