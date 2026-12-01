// The reel being built. Replace this re-export with the post's own scenes:
//   export const SCENES: React.FC[]                 scene components in draw order (absolute frames via at(id), sceneStart(n), wordAt(n, w))
//   export const sfx = (variant: Variant): SfxCue[]  sound cues (src/sfx.tsx)
// Story reels copy example-story.tsx; walkthrough reels (real screen captures, versions A and B) copy example-walkthrough.tsx.
export { SCENES, sfx } from './example-story';
