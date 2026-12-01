/**
 * Databro cover template (carousel slide 1 and every reel / video cover).
 *
 *   tag      outlined teal category pill, ALL CAPS (KONSEP DASAR, STUDI KASUS, TUTORIAL...)
 *   topic    the topic term, lavender, first title line
 *   rest     1 or 2 cream title lines that finish the promise
 *   subline  cream sentence, at most 2 lines
 *   title    optional custom lines replacing topic + rest: a short question such as
 *            Siap jadi / AI Engineer / di 2027? with the topic term in lavender
 *   children the scene, in 1080x1350 scene-box coordinates (see scene.tsx)
 *
 * format "feed" renders 1080x1350; "reel" renders 1080x1920 with the same scene shifted
 * down and the scribble stretched, keeping title and hero inside the Y 380 to 1500 safe area.
 */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { C, F, Lockup } from './theme';
import { CREAM, InkFilters, ScribbleBackdrop } from './ink';
import { CoverFormat, SceneFormat } from './scene';

export const Cover: React.FC<{
  format?: CoverFormat;
  tag: string;
  topic: string;
  rest: string[];
  subline: React.ReactNode;
  children: React.ReactNode;
  /** Optional custom title lines replacing topic + rest, e.g. a short question with one lavender line. */
  title?: React.ReactNode;
}> = ({ format = 'feed', tag, topic, rest, subline, children, title }) => {
  const reel = format === 'reel';
  return (
    <AbsoluteFill style={{ background: C.bg, overflow: 'hidden' }}>
      <InkFilters />
      {reel ? <Lockup top={108} side={100} /> : <Lockup />}

      <div style={{ position: 'absolute', left: reel ? 100 : 108, top: reel ? 360 : 198, width: 880 }}>
        <div
          style={{
            display: 'inline-block',
            border: `3.5px solid ${C.teal}`,
            borderRadius: 12,
            padding: '3px 28px',
            fontFamily: F.ui,
            fontWeight: 700,
            fontSize: 19,
            letterSpacing: '0.02em',
            color: C.teal,
          }}
        >
          {tag}
        </div>
        <div style={{ fontFamily: F.ui, fontWeight: 700, fontSize: 80, lineHeight: 1.04, letterSpacing: '-0.015em', marginTop: 22 }}>
          {title ?? (
            <>
              <div style={{ color: C.lav }}>{topic}</div>
              {rest.map((line) => (
                <div key={line} style={{ color: CREAM }}>
                  {line}
                </div>
              ))}
            </>
          )}
        </div>
        <div style={{ fontFamily: F.ui, fontWeight: 400, fontSize: 31, lineHeight: 1.3, color: CREAM, marginTop: 24 }}>{subline}</div>
      </div>

      <SceneFormat.Provider value={format}>
        <div style={{ position: 'absolute', left: 0, top: reel ? 250 : 0, width: 1080, height: reel ? 1670 : 1350 }}>
          <ScribbleBackdrop height={reel ? 1670 : 1350} />
          {children}
        </div>
      </SceneFormat.Provider>
    </AbsoluteFill>
  );
};
