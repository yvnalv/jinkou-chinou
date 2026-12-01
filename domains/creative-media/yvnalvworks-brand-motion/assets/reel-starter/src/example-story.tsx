import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Camera, FlaskConical, Laptop, Sun, Vibrate, Wind } from 'lucide-react';
import { C, CENTER_X } from './theme';
import { at, ease, mix, pop } from './timing';
import { AppTile, Wipe } from './components/Base';
import { LineChart, Meter, Panel, StepHeading } from './components/Patterns';
import type { SfxCue } from './sfx';
import { payoffHit } from './sfx';
import type { Variant } from './variant';

// Example STORY reel wired to src/data/reel.json (the content-ideas reel.starter.json story) and the
// captions.json / scenes.json that scripts/build_timeline.py writes from it. Pure animation, no capture.
// For a walkthrough reel, copy the patterns in example-walkthrough.tsx instead.
// Every beat starts at a caption cue via at(id) (or a spoken word via wordAt(scene, word)).
// Cues: hook 1-2, setup 3-6, discovery 7-11, payoff 12-16, CTA 17. The hook is on screen from frame 0.

const MomentScene: React.FC = () => {
  const f = useCurrentFrame();
  const pGood = ease(f, -10, 10); // hook: the 98% chart is already drawn on frame 0
  const pBad = ease(f, at(2) - 4, 20); // ...and crashes on "half the defects"
  const value = pBad > 0 ? Math.round(mix(98, 51, pBad)) : Math.round(mix(60, 98, pGood));
  return (
    <Panel start={-12} end={at(7)}>
      <AppTile icon={Laptop} label="Lab" size={150} scale={pop(f, -10)} style={{ left: CENTER_X - 220, top: 360 }} />
      <AppTile icon={Camera} label="Factory camera" size={150} color={C.lime} border={C.lime} glow scale={pop(f, at(4))} style={{ left: CENTER_X + 70, top: 360 }} />
      <LineChart good={[60, 72, 85, 93, 98]} bad={[98, 74, 51]} pGood={pGood} pBad={pBad} width={560} height={230} label="Defects caught" value={`${value}%`} style={{ position: 'absolute', left: CENTER_X - 304, top: 640, width: 608 }} />
    </Panel>
  );
};

const TurnScene: React.FC = () => {
  const f = useCurrentFrame();
  const tiles = [
    { icon: Sun, label: 'Glare', t: at(8) },
    { icon: Wind, label: 'Dust', t: at(9) },
    { icon: Vibrate, label: 'Shake', t: at(10) },
  ];
  return (
    <Panel start={at(7)} end={at(12)}>
      <StepHeading kicker="WHAT CHANGED" title={<>The lab never saw <span style={{ color: C.lime }}>the glare.</span></>} left={120} width={840} />
      {tiles.map((t, i) => (
        <AppTile key={t.label} icon={t.icon} label={t.label} size={180} color={C.danger} border={C.borderHi} scale={pop(f, t.t)} style={{ left: CENTER_X - 300 - 90 + i * 300, top: 640 }} />
      ))}
    </Panel>
  );
};

const LessonScene: React.FC = () => {
  const f = useCurrentFrame();
  const v = mix(1, 5, ease(f, at(14), 30));
  return (
    <Panel start={at(12)} end={at(17)}>
      <StepHeading kicker="THE LESSON" title={<>Test the slice, <span style={{ color: C.lime }}>not the average.</span></>} left={120} width={840} />
      <AppTile icon={Camera} label="Real frames" size={170} color={C.lime} border={C.lime} scale={pop(f, at(13))} style={{ left: CENTER_X - 85, top: 620 }} />
      <Meter icon={FlaskConical} label="Glare slice tests passing" value={v} total={5} left={120} top={980} width={840} opacity={ease(f, at(14), 10)} />
    </Panel>
  );
};

/** Scenes in draw order; the shell (Reel.tsx) adds background, lockup, voice, SFX, end card and captions. */
export const SCENES: React.FC[] = [MomentScene, TurnScene, LessonScene, () => <Wipe t={at(7)} />];

/** Sound for this post. Story reels stay light: a pop per tile, a whoosh per scene change, the payoff hit. */
export const sfx = (_variant: Variant): SfxCue[] => [
  { frame: at(4), name: 'pop' },
  { frame: at(7) - 6, name: 'whoosh' },
  { frame: at(8), name: 'pop' },
  { frame: at(9), name: 'pop' },
  { frame: at(10), name: 'pop' },
  { frame: at(12) - 6, name: 'whoosh' },
  ...payoffHit(at(14)),
];
