/**
 * Generic Databro 16:9 tutorial: DatabroBaseCanvas (lockup, @databro.id, captions at Y 940, voiceover clips, SFX)
 * around a TransitionSeries of the post's segments, then a 12 s end screen for YouTube's end-screen elements.
 * Not edited per video; everything topic-specific lives in src/post.tsx and src/data/.
 */
import React from 'react';
import { Easing, Sequence } from 'remotion';
import { TransitionSeries, linearTiming } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { slide } from '@remotion/transitions/slide';
import { DatabroBaseCanvas } from './brand/DatabroBaseCanvas';
import { DATABRO_CANVAS_PRESETS, DatabroCanvasPreset } from './brand/databro.brand';
import { timeline } from './timeline';
import { EndScreen, STAGE } from './yt-kit';
import { END_HEADLINE, SCENES, sfx } from './post';

export const END_HOLD = 12 * 30; // frames after the last spoken line, for YouTube end-screen elements
export const TOTAL_FRAMES = timeline.totalFrames + END_HOLD;

/** The 16:9 preset with the tutorial stage (wider than the default) and captions under it. */
const PRESET: DatabroCanvasPreset = {
  ...DATABRO_CANVAS_PRESETS['16:9'],
  contentStage: { top: STAGE.top, bottom: 1080 - STAGE.top - STAGE.height, left: STAGE.left, right: 1920 - STAGE.left - STAGE.width },
  closedCaption: { ...DATABRO_CANVAS_PRESETS['16:9'].closedCaption, y: 940 },
};

const presentation = (kind: string) => {
  if (kind === 'slide-from-right') return slide({ direction: 'from-right' });
  if (kind === 'slide-from-bottom') return slide({ direction: 'from-bottom' });
  return fade();
};

export const Tutorial: React.FC<{ withCaptions: boolean }> = ({ withCaptions }) => {
  const T = timeline.transitionFrames;
  const voiceoverCues = timeline.scenes.filter((s) => s.clip).map((s) => ({ frame: s.voFrom, src: s.clip as string }));
  return (
    <DatabroBaseCanvas
      aspectRatio="16:9"
      presetOverride={PRESET}
      enableBgm={false}
      captions={withCaptions ? timeline.captions : []}
      soundCues={sfx()}
      voiceoverCues={voiceoverCues}
      overlay={
        <Sequence from={timeline.totalFrames} durationInFrames={END_HOLD}>
          <EndScreen headline={END_HEADLINE} />
        </Sequence>
      }
    >
      <TransitionSeries>
        {timeline.scenes.map((s, i) => {
          const Scene = SCENES[s.id];
          if (!Scene) throw new Error(`src/post.tsx SCENES has no component for segment "${s.id}" (see src/data/script.json)`);
          return (
            <React.Fragment key={s.id}>
              {i > 0 && (
                <TransitionSeries.Transition presentation={presentation(s.transitionIn)} timing={linearTiming({ durationInFrames: T, easing: Easing.inOut(Easing.cubic) })} />
              )}
              <TransitionSeries.Sequence durationInFrames={s.durationInFrames}>
                <Scene />
              </TransitionSeries.Sequence>
            </React.Fragment>
          );
        })}
      </TransitionSeries>
    </DatabroBaseCanvas>
  );
};
