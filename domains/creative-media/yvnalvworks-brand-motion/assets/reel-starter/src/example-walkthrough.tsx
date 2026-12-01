/**
 * Example WALKTHROUGH reel (Roadmap Listicle) in both treatments from one config:
 *   A panel frame: HStepRail + StepTitle + BrowserPanel (real capture) + PillRow
 *   B full flow:   StepProgress + FlowWindow (real capture) with CamPill callouts glued to the page
 * The hook shows the payoff from frame 0 (the whole path), capture steps zoom to the proof on the spoken
 * word, illustrated steps cover what has no page to show, and the recap closes before the end card.
 *
 * To use: record the captures (capture/scenes.mjs -> public/capture/<id>.mp4 + src/data/capture/<id>.json),
 * edit HOOK and STEPS (scene numbers follow src/data/reel.json), then in post.tsx:
 *   export { SCENES, sfx } from './example-walkthrough';
 * The bundled event logs (cap-readme, cap-l01) come from a signed-out recording of a public GitHub repo;
 * their MP4s are not bundled, so record them (or your own) before rendering.
 */
import React from 'react';
import { Sequence, useCurrentFrame } from 'remotion';
import { BookOpen, Bot, Brain, Code, FileText, MessageSquare, Puzzle, Sparkles, Star } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { C, CENTER_X, MONO } from './theme';
import { at, CUES, ease, pop, sceneEnd, sceneStart, voiceStart, wordAt } from './timing';
import { AppTile } from './components/Base';
import type { CapData } from './capture/CaptureView';
import { frameAtClipTime, MarkBox, findEvent } from './capture/CaptureView';
import { BrowserPanel, CamPill, fit, FlowWindow, HStepRail, LAYOUT_A, markWindow, PillRow, ProofPill, StepProgress, StepTitle, STAGE } from './capture/Walkthrough';
import type { SfxCue } from './sfx';
import { payoffHit } from './sfx';
import type { Variant } from './variant';
import { SceneFrame, useVariant } from './variant';
import capReadme from './data/capture/cap-readme.json';
import capL01 from './data/capture/cap-l01.json';

/** A pill pops on its capture mark (same index in capture.marks), else on its spoken `word`, else staggered after the voice starts. */
type Pill = { icon: LucideIcon; text: string; word?: string; lime?: boolean };
type Capture = { data: CapData; t0: number; t1: number; url: string; marks: string[] };
type Step = { scene: number; icon: LucideIcon; label: string; kicker: string; title: React.ReactNode; pills: Pill[]; capture?: Capture; payoffWord?: string };

const Lime: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: C.lime }}>{children}</span>;

// ---- per-post config ------------------------------------------------------------------------
const HOOK = { scene: 1, title: <>Learn <Lime>generative AI</Lime><br />in 5 steps</>, recapScene: 8 };
const STEPS: Step[] = [
  { scene: 2, icon: BookOpen, label: '21 free lessons', kicker: 'THE COURSE', title: <>21 lessons, <Lime>one order</Lime></>,
    // pills pair with capture.marks in order: pill 1 pops on the 'stars' mark, pill 2 on 'lessons'
    pills: [{ icon: Star, text: '124k stars' }, { icon: BookOpen, text: '21 free lessons', lime: true }],
    capture: { data: capReadme as CapData, t0: 3.6, t1: 16.4, url: 'github.com/microsoft/generative-ai-for-beginners', marks: ['stars', 'lessons'] } },
  { scene: 3, icon: Brain, label: 'Understand LLMs', kicker: 'STEP 01 / 05', title: <>How an <Lime>LLM</Lime> works</>,
    pills: [{ icon: Puzzle, text: 'Next token' }, { icon: Brain, text: 'Lesson 01', lime: true }],
    capture: { data: capL01 as CapData, t0: 1.0, t1: 17.5, url: 'github.com/.../01-introduction-to-genai', marks: ['how-llm', 'tokenizer'] } },
  { scene: 4, icon: MessageSquare, label: 'Prompting', kicker: 'STEP 02 / 05', title: <>Seven <Lime>prompting</Lime> tricks</>,
    pills: [{ icon: Sparkles, text: 'Lessons 04 + 05', lime: true }] },
  { scene: 5, icon: Code, label: 'Your first app', kicker: 'STEP 03 / 05', title: <>Your <Lime>first app</Lime></>,
    pills: [{ icon: Code, text: 'Python + TypeScript', lime: true }] },
  { scene: 6, icon: FileText, label: 'Your own docs', kicker: 'STEP 04 / 05', title: <>RAG on <Lime>your docs</Lime></>,
    pills: [{ icon: FileText, text: 'Lessons 08 + 15', lime: true }] },
  { scene: 7, icon: Bot, label: 'Agents', kicker: 'STEP 05 / 05', title: <>Then it <Lime>acts</Lime></>,
    pills: [{ icon: Bot, text: 'Lessons 11 + 17', lime: true }] },
];
// ----------------------------------------------------------------------------------------------

const PATH = STEPS.filter((s) => s.kicker.startsWith('STEP'));
const RAIL = PATH.map((s) => s.icon);
const stepIndex = (s: Step) => PATH.indexOf(s);

/** Hook (and recap): the whole path is on screen from frame 0, rows pulse in order; recap checks them all. */
const PathList: React.FC<{ start: number; end: number; recap?: boolean }> = ({ start, end, recap }) => {
  const f = useCurrentFrame();
  const out = ease(f, end - 8, 8);
  if (f >= end || f < start - 1) return null;
  const local = f - start;
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: 1 - out }}>
      <div style={{ position: 'absolute', left: STAGE.left, top: 330, width: STAGE.width, fontWeight: 700, fontSize: 76, lineHeight: 1.02, letterSpacing: '-0.04em', color: C.white }}>
        {recap ? <>One step <Lime>a week</Lime></> : HOOK.title}
      </div>
      {PATH.map((s, i) => {
        const y = 600 + i * 150;
        const pulse = recap ? 0 : Math.max(0, 1 - Math.abs(local - (12 + i * 14)) / 10);
        const last = i === PATH.length - 1;
        const on = recap || last;
        return (
          <div key={i} style={{ position: 'absolute', left: STAGE.left, top: y, width: STAGE.width, height: 120, borderRadius: 26, background: C.card,
            border: `2px solid ${on ? C.lime : C.border}`, display: 'flex', alignItems: 'center', gap: 26, padding: '0 30px', boxSizing: 'border-box',
            transform: `scale(${(recap ? pop(f, start + i * 4) : 1) * (1 + 0.04 * pulse)})`, boxShadow: on ? '0 0 40px rgba(193,255,114,0.22)' : 'none' }}>
            <div style={{ fontFamily: MONO, fontSize: 28, color: on ? C.lime : C.muted, width: 46 }}>{String(i + 1).padStart(2, '0')}</div>
            <s.icon size={44} color={on ? C.lime : C.ivory} strokeWidth={2} />
            <div style={{ fontSize: 40, fontWeight: 600, color: C.white, letterSpacing: '-0.02em' }}>{s.label}</div>
          </div>
        );
      })}
    </div>
  );
};

const HookScene: React.FC = () => <PathList start={-1} end={sceneEnd(HOOK.scene)} />;
const RecapScene: React.FC = () => <PathList start={sceneStart(HOOK.recapScene)} end={at(CUES.length) - 2} recap />;

/** Frame (scene-local) of each pill: its mark in the capture, its spoken word, or staggered after the voice starts. */
const pillFrames = (s: Step, frames: number) =>
  s.pills.map((p, i) => {
    if (s.capture && s.capture.marks[i]) {
      const f = frameAtClipTime(findEvent(s.capture.data, 'mark', s.capture.marks[i]).t, fit(frames, s.capture.t0, s.capture.t1), 30);
      if (f !== null) return f + 4;
    }
    if (p.word) return wordAt(s.scene, p.word) - sceneStart(s.scene);
    return voiceStart(s.scene) - sceneStart(s.scene) + 12 + i * 14;
  });

/** Illustrated step (no page to show): a big lime tile that pops in (scene-local frame). */
const StepTile: React.FC<{ s: Step; top: number }> = ({ s, top }) => (
  <AppTile icon={s.icon} label={s.label} size={250} color={C.lime} border={C.lime} glow scale={pop(useCurrentFrame(), 4)} style={{ left: CENTER_X - 125, top }} />
);

const StepScene: React.FC<{ s: Step }> = ({ s }) => {
  const v = useVariant();
  const start = sceneStart(s.scene);
  const end = sceneEnd(s.scene);
  const frames = end - start;
  const pf = pillFrames(s, frames);
  const idx = stepIndex(s);
  const cap = s.capture;
  const segs = cap ? fit(frames, cap.t0, cap.t1) : [];
  const marks = cap ? cap.marks.map((m) => markWindow(cap.data, m)) : [];

  const header = v === 'A'
    ? <>{idx >= 0 ? <HStepRail icons={RAIL} active={idx} /> : null}<StepTitle kicker={s.kicker} title={s.title} /></>
    : <StepProgress steps={PATH.length} active={Math.max(0, idx)} progress={idx >= 0 ? 1 : 0} />;

  let body: React.ReactNode;
  if (cap && v === 'A') {
    body = (
      <>
        <BrowserPanel data={cap.data} segments={segs} url={cap.url}
          overlay={(cam) => marks.map((m, i) => <MarkBox key={i} cam={cam} rect={m.rect} at={m.at} until={m.until} />)} />
        <PillRow>{s.pills.map((p, i) => <ProofPill key={i} icon={p.icon} text={p.text} at={pf[i]} lime={p.lime} />)}</PillRow>
      </>
    );
  } else if (cap) {
    body = (
      <FlowWindow data={cap.data} segments={segs} url={cap.url}
        overlay={(cam) => (
          <>
            {marks.map((m, i) => <MarkBox key={i} cam={cam} rect={m.rect} at={m.at} until={m.until} />)}
            {marks.map((m, i) => (s.pills[i] && cam.t < m.until ? <CamPill key={`p${i}`} cam={cam} x={m.rect.x + 8} y={m.rect.y + m.rect.h + 30} t={m.at + 0.15} icon={s.pills[i].icon} text={s.pills[i].text} /> : null))}
          </>
        )} />
    );
  } else {
    body = (
      <>
        <StepTile s={s} top={v === 'A' ? 640 : 560} />
        <PillRow top={v === 'A' ? LAYOUT_A.pillsY - 160 : 1080}>{s.pills.map((p, i) => <ProofPill key={i} icon={p.icon} text={p.text} at={pf[i]} lime={p.lime} />)}</PillRow>
        {v === 'B' ? <StepTitle kicker={s.kicker} title={s.title} top={330} /> : null}
      </>
    );
  }
  return (
    <SceneFrame start={start} end={end}>
      <Sequence from={start} durationInFrames={frames + 12} layout="none">
        {header}
        {body}
      </Sequence>
    </SceneFrame>
  );
};

export const SCENES: React.FC[] = [HookScene, ...STEPS.map((s) => () => <StepScene s={s} />), RecapScene];

/** SFX from the config and the capture event logs: whoosh per scene, click/typing from the capture, ding + pop per mark, the payoff hit. */
export const sfx = (variant: Variant): SfxCue[] => {
  const out: SfxCue[] = [];
  for (const s of STEPS) {
    const start = sceneStart(s.scene);
    const frames = sceneEnd(s.scene) - start;
    out.push({ frame: start - 4, name: 'whoosh' });
    if (variant === 'B') out.push({ frame: start - 2, name: 'swish' });
    pillFrames(s, frames).forEach((f) => out.push({ frame: start + f, name: 'pop' }));
    if (s.capture) {
      const segs = fit(frames, s.capture.t0, s.capture.t1);
      for (const e of s.capture.data.events) {
        const f = frameAtClipTime(e.t, segs, 30);
        if (f === null) continue;
        if (e.kind === 'click') out.push({ frame: start + f, name: 'click' });
        if (e.kind === 'type' && e.t1) out.push({ frame: start + f, name: 'typing', frames: Math.max(6, (frameAtClipTime(e.t1, segs, 30) ?? f + 30) - f) });
        if (e.kind === 'mark' && s.capture.marks.includes(e.name ?? '')) out.push({ frame: start + f, name: 'ding' });
      }
    }
  }
  const payoff = STEPS.find((s) => s.payoffWord);
  if (payoff) out.push(...payoffHit(wordAt(payoff.scene, payoff.payoffWord!)));
  else out.push(...payoffHit(voiceStart(STEPS[STEPS.length - 1].scene)));
  return out;
};
