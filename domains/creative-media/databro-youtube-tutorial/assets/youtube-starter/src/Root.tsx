import React from 'react';
import { Composition, Still } from 'remotion';
import './fonts';
import { TOTAL_FRAMES, Tutorial } from './Tutorial';
import { PostThumbnail } from './post';
import { timeline } from './timeline';

export const Root: React.FC = () => (
  <>
    <Composition id="Tutorial" component={Tutorial} defaultProps={{ withCaptions: true }} durationInFrames={TOTAL_FRAMES} fps={timeline.fps} width={1920} height={1080} />
    <Still id="Thumbnail" component={PostThumbnail} width={1280} height={720} />
  </>
);
