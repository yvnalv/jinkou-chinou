/**
 * Generic Databro reel: DatabroBaseCanvas (lockup, handle, captions at Y 1480, voiceover, SFX) around a
 * TransitionSeries of the post's scenes, with the CTA end card over the last scene. Do not edit per
 * post; everything topic-specific lives in src/post.tsx and src/data/. `variant` selects the A/B treatment
 * (src/variant.tsx): post scenes read it from context, sfx() receives it, and B uses zoom-through transitions.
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
import { Variant, VariantContext, zoomThrough } from './variant';
import type { DatabroSoundCue } from './brand/databro.brand';

// sfx() may ignore the variant (older posts declare it with no parameter)
const sfxFor = sfx as (variant?: Variant) => DatabroSoundCue[];

const presentation = (kind: string, variant: Variant) => {
  if (variant === 'B') return zoomThrough() as unknown as ReturnType<typeof fade>;
  if (kind === 'slide-from-right') return slide({ direction: 'from-right' });
  if (kind === 'slide-from-bottom') return slide({ direction: 'from-bottom' });
  return fade();
};

export const Reel: React.FC<{ withCaptions: boolean; variant?: Variant }> = ({ withCaptions, variant = 'A' }) => {
  const T = timeline.transitionFrames;
  const last = timeline.scenes[timeline.scenes.length - 1];
  const voiceoverCues = timeline.scenes.filter((s) => s.clip).map((s) => ({ frame: s.voFrom, src: s.clip as string }));
  return (
    <VariantContext.Provider value={variant}>
    <DatabroBaseCanvas
      aspectRatio="9:16"
      enableBgm={false}
      captions={withCaptions ? timeline.captions : []}
      soundCues={sfxFor(variant)}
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
                  presentation={presentation(s.transitionIn, variant)}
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
    </VariantContext.Provider>
  );
};
