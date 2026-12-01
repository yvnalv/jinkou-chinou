/**
 * EXAMPLE tutorial (replace per video): "Analisis Data Pertama Kamu di JupyterLab", 4 segments.
 * A post exports: SCENES (segment id -> component, ids = src/data/script.json), sfx(), END_HEADLINE, PostThumbnail.
 *
 * Real videos show the live-coding capture instead of the simulated notebook in s3: record it with
 * capture/record.mjs, copy the clip to public/capture/<id>.mp4 and its events to src/data/capture/<id>.json,
 * then put <CaptureView data={...} segments={[seg(...)]} width={1280} height={704} /> inside <CaptureFrame>
 * (references/livecoding-capture-guide.md). Every reveal is keyed to a spoken cue.
 */
import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { LuBookOpen, LuChartColumn, LuCode, LuFileSpreadsheet, LuFlag, LuPlay, LuSparkles } from 'react-icons/lu';
import { C, F } from './theme';
import { CREAM, INK } from './ink';
import { Lime, Pop, clamp } from './kit';
import { InkLaptop } from './scene';
import { cue, sceneById, timeline } from './timeline';
import { DatabroSoundCue } from './brand/databro.brand';
import { CaptureFrame, Chapter, ChapterCard, ChapterRail, SideNote, Stage16 } from './yt-kit';
import { Thumbnail } from './thumbnail';

const CHAPTERS: Chapter[] = [
  { label: 'Intro', icon: LuPlay },
  { label: 'Siapkan notebook', icon: LuBookOpen },
  { label: 'Baca dan rangkum data', icon: LuFileSpreadsheet },
  { label: 'Penutup', icon: LuFlag },
];

const CODE = ['import pandas as pd', '', "df = pd.read_csv('penjualan_contoh.csv')", 'df.describe()'];
const TABLE = [
  ['', 'harga', 'jumlah'],
  ['mean', '48.250', '3,1'],
  ['min', '12.000', '1,0'],
  ['max', '95.000', '9,0'],
];

/** Simulated notebook (stands in for a real capture in this example only). */
const NotebookMock: React.FC<{ typed: number; showOutput: number; size?: number }> = ({ typed, showOutput, size = 26 }) => {
  const text = CODE.join('\n');
  const shown = text.slice(0, Math.round(typed * text.length));
  return (
    <div style={{ width: '100%', height: '100%', background: '#1a1b1e', padding: 28, boxSizing: 'border-box', fontFamily: F.mono, fontSize: size, color: '#E1E4E8' }}>
      <div style={{ display: 'flex', gap: 18 }}>
        <span style={{ color: '#6A737D' }}>[1]:</span>
        <pre style={{ margin: 0, fontFamily: F.mono, whiteSpace: 'pre' }}>{shown}</pre>
      </div>
      <div style={{ marginTop: 30, marginLeft: 70, opacity: showOutput }}>
        {TABLE.map((r, i) => (
          <div key={i} style={{ display: 'flex', fontWeight: i === 0 ? 700 : 400 }}>
            {r.map((c, j) => (
              <div key={j} style={{ width: j === 0 ? 120 : 200, padding: '6px 0', borderBottom: '1px solid #333' }}>
                {c}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

const Hook: React.FC = () => {
  const id = 's1-hook';
  return (
    <Stage16>
      <div style={{ position: 'absolute', left: 0, top: 60, width: 760, fontFamily: F.ui, fontWeight: 700, fontSize: 80, lineHeight: 1.06, color: C.lav }}>
        Dari CSV jadi <Lime>insight</Lime> pertama
      </div>
      <Pop at={cue(id, 'csv')} style={{ left: 0, top: 380 }}>
        <div style={{ display: 'flex', gap: 16 }}>
          <SideNoteInline icon={LuFileSpreadsheet}>penjualan_contoh.csv</SideNoteInline>
        </div>
      </Pop>
      <Pop at={cue(id, 'lab') - 6} style={{ left: 860, top: 70 }}>
        <div style={{ position: 'relative', width: 860, height: 600 }}>
          <InkLaptop width={860}>
            <NotebookMock typed={1} showOutput={1} size={20} />
          </InkLaptop>
        </div>
      </Pop>
    </Stage16>
  );
};

const SideNoteInline: React.FC<{ icon: typeof LuCode; children: React.ReactNode }> = ({ icon: Icon, children }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: CREAM, border: `4px solid ${INK}`, borderRadius: 999, padding: '12px 26px', fontFamily: F.mono, fontSize: 28, color: INK }}>
    <Icon size={30} strokeWidth={2.6} />
    {children}
  </div>
);

const Chapter1: React.FC = () => (
  <Stage16>
    <ChapterCard n={1} title={<>Siapkan <Lime>notebook</Lime></>} goal="Notebook kosong + impor pandas, cukup itu dulu." at={cue('s2-chapter1', 'start')} />
    <ChapterRail chapters={CHAPTERS} active={1} />
  </Stage16>
);

const Code: React.FC = () => {
  const id = 's3-code';
  const frame = useCurrentFrame();
  const typed = interpolate(frame, [cue(id, 'read') - 10, cue(id, 'describe') + 10], [0, 1], clamp);
  const out = interpolate(frame, [cue(id, 'mean') - 6, cue(id, 'mean') + 6], [0, 1], clamp);
  return (
    <Stage16>
      <CaptureFrame url="localhost:8888/lab/tree/analisis-pertama.ipynb">
        <NotebookMock typed={typed} showOutput={out} />
      </CaptureFrame>
      <ChapterRail chapters={CHAPTERS} active={2} />
      <SideNote at={cue(id, 'mean')} top={330} icon={LuChartColumn}>
        describe() = ringkasan tiap kolom
      </SideNote>
      <SideNote at={cue(id, 'minmax')} top={470} bg={C.teal} icon={LuSparkles}>
        min dan max: cek data aneh
      </SideNote>
    </Stage16>
  );
};

const Outro: React.FC = () => (
  <Stage16>
    <ChapterRail chapters={CHAPTERS} active={3} />
    <SideNote at={cue('s4-outro', 'try')} top={330} icon={LuFileSpreadsheet}>
      Ulangi pakai data kamu sendiri
    </SideNote>
    <div style={{ position: 'absolute', left: 0, top: 80, width: 1200, fontFamily: F.ui, fontWeight: 700, fontSize: 76, lineHeight: 1.08, color: C.lav }}>
      Sekarang giliran <Lime>data kamu</Lime>
    </div>
  </Stage16>
);

export const SCENES: Record<string, React.FC> = {
  's1-hook': Hook,
  's2-chapter1': Chapter1,
  's3-code': Code,
  's4-outro': Outro,
};

export const END_HEADLINE = 'Lanjut: bikin grafik pertama kamu dari data ini';

export const sfx = (): DatabroSoundCue[] => {
  const out: DatabroSoundCue[] = [];
  const at = (sceneId: string, key: string, sfxKey: string, volume = 0.26, offset = 0, durationInFrames?: number) =>
    out.push({ frame: sceneById(sceneId).from + cue(sceneId, key) + offset, sfx: sfxKey, volume, durationInFrames });
  timeline.scenes.slice(1).forEach((s) => out.push({ frame: s.from, sfx: 'whoosh-transition', volume: 0.18 }));
  at('s1-hook', 'csv', 'pop-up');
  at('s1-hook', 'lab', 'pop-up', 0.24, -6);
  at('s2-chapter1', 'start', 'callout-ding', 0.22);
  at('s3-code', 'read', 'keyboard-typing', 0.3, -10, cue('s3-code', 'describe') - cue('s3-code', 'read') + 20);
  at('s3-code', 'mean', 'pop-up', 0.26);
  at('s3-code', 'minmax', 'pop-up', 0.26);
  at('s4-outro', 'try', 'pop-up', 0.24);
  return out.sort((a, b) => a.frame - b.frame);
};

export const PostThumbnail: React.FC = () => (
  <Thumbnail tag="LIVE CODING" lines={['CSV jadi', <Lime key="k">insight</Lime>, 'di Jupyter']}>
    <div style={{ position: 'absolute', left: 640, top: 150, width: 600, height: 420 }}>
      <InkLaptop width={600}>
        <NotebookMock typed={1} showOutput={1} size={15} />
      </InkLaptop>
    </div>
  </Thumbnail>
);
