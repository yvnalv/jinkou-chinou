/**
 * Generic Databro reel: DatabroBaseCanvas (lockup, handle, captions at Y 1480, voiceover, SFX) around a
 * TransitionSeries of the post's scenes, with the CTA end card over the last scene. Do not edit per
 * post; everything topic-specific lives in src/post.tsx and src/data/.
 */
import React from 'react';
import { Easing, Sequence } from 'remotion';
import { TransitionSeries, linearTiming } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { slide } from '@remotion/transitions/slide';
import { DatabroBaseCanvas } from './brand/DatabroBaseCanvas';
import { timeline } from './timeline';
import { CtaCard } from './cta-reel';
import { CTA_DISCLAIMER, CTA_HEADLINE, SCENES, sfx } from './post';

const presentation = (kind: string) => {
  if (kind === 'slide-from-right') return slide({ direction: 'from-right' });
  if (kind === 'slide-from-bottom') return slide({ direction: 'from-bottom' });
  return fade();
};

export const Reel: React.FC<{ withCaptions: boolean }> = ({ withCaptions }) => {
  const T = timeline.transitionFrames;
  const last = timeline.scenes[timeline.scenes.length - 1];
  const voiceoverCues = timeline.scenes.filter((s) => s.clip).map((s) => ({ frame: s.voFrom, src: s.clip as string }));
  return (
    <DatabroBaseCanvas
      aspectRatio="9:16"
      enableBgm={false}
      captions={withCaptions ? timeline.captions : []}
      soundCues={sfx()}
      voiceoverCues={voiceoverCues}
      overlay={
        <Sequence from={last.from} durationInFrames={last.durationInFrames}>
          <CtaCard sceneId={last.id} headline={CTA_HEADLINE} disclaimer={CTA_DISCLAIMER} />
        </Sequence>
      }
    >
      <TransitionSeries>
        {timeline.scenes.map((s, i) => {
          const Scene = SCENES[s.id];
          if (!Scene) throw new Error(`src/post.tsx SCENES has no component for scene "${s.id}" (see src/data/script.json)`);
          return (
            <React.Fragment key={s.id}>
              {i > 0 && (
                <TransitionSeries.Transition
                  presentation={presentation(s.transitionIn)}
                  timing={linearTiming({ durationInFrames: T, easing: Easing.inOut(Easing.cubic) })}
                />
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
