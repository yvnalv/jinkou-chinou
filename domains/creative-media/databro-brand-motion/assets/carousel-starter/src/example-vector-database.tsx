/**
 * WORKED EXAMPLE: "Apa itu Vector Database?" (Databro, 2026-11-22), the approved Ink & Fill reference post.
 * Copy patterns from here; replace copy, numbers and scene objects for a new topic.
 *
 *   CoverSceneA    cover, Option A (scene: phone + headphones on the scribble and table)
 *   CoverBoardB    cover, Option B (board: the core idea drawn on a cream board)
 *   both take format="reel" for the 9:16 reel cover
 *   Slide02-07     inner slides: object cards + Tile table (02), map on canvas (03), angle diagrams + number cards (04),
 *                  layers on canvas (05), code window (06), takeaways + quote card (07)
 *   Slide08        CTA end slide (fixed layout, topic headline)
 */
import React from 'react';
import { LuDatabase, LuHeadphones, LuQuote, LuSearch, LuTable2, LuX } from 'react-icons/lu';
import { Body, C, F, Headline, Hi, Slide, W } from './theme';
import { CREAM, CREAM_DIM, INK, InkBadge, InkCard, InkCodeWindow, InkDot, InkFilters, InkNote, InkPill, InkTile } from './ink';
import { FloatNote, Headphones, InkBoard, InkPhone, InkTable, Sparkle } from './scene';
import type { CoverFormat } from './scene';
import { Cover } from './cover';
import { CtaSlide } from './cta';
import { TileTable } from './tables';

/** Inner slide = brand Slide (lockup, handle, content column) + ink filters. */
const InkSlide: React.FC<{ children: React.ReactNode; top?: number }> = ({ children, top }) => (
  <Slide top={top}>
    <InkFilters />
    {children}
  </Slide>
);

const Small: React.FC<{ children: React.ReactNode; color?: string; mt?: number; align?: 'left' | 'right' }> = ({
  children,
  color = C.muted,
  mt = 8,
  align = 'left',
}) => <div style={{ fontFamily: F.ui, fontSize: 16, color, marginTop: mt, textAlign: align }}>{children}</div>;

/* ------------------------------------------------------------------ */
/* Cover, Option A: scene                                              */
/* ------------------------------------------------------------------ */

const PhoneRow: React.FC<{ tile: string; score: string; w1: number; w2: number; dim?: boolean }> = ({ tile, score, w1, w2, dim }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 16, opacity: dim ? 0.5 : 1 }}>
    <InkTile c={tile} size={62} />
    <div style={{ flex: 1 }}>
      <div style={{ width: w1, height: 12, borderRadius: 6, background: CREAM }} />
      <div style={{ width: w2, height: 10, borderRadius: 5, background: '#6B6B6B', marginTop: 10 }} />
    </div>
    <InkPill bg={dim ? '#5E5E5E' : C.teal} size={18}>
      {score}
    </InkPill>
  </div>
);

const PhoneScreen: React.FC = () => (
  <>
    <div style={{ fontFamily: F.ui, fontWeight: 700, fontSize: 23, color: CREAM, lineHeight: 1.2 }}>
      Rekomendasi
      <br />
      buat kamu
    </div>
    <div style={{ fontFamily: F.ui, fontSize: 15, color: C.muted, marginTop: 4 }}>paling mirip sama selera kamu</div>
    <PhoneRow tile={C.lime} score="0,96" w1={130} w2={90} />
    <PhoneRow tile={C.teal} score="0,91" w1={110} w2={100} />
    <PhoneRow tile={C.lav} score="0,88" w1={140} w2={70} />
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 22 }}>
      <div style={{ flex: 1, height: 0, borderTop: '2px dashed #4A4A4A' }} />
      <span style={{ fontFamily: F.ui, fontSize: 14, color: C.muted }}>nggak cocok</span>
      <div style={{ flex: 1, height: 0, borderTop: '2px dashed #4A4A4A' }} />
    </div>
    <PhoneRow tile="#6E6E6E" score="0,14" w1={100} w2={80} dim />
    <div
      style={{
        position: 'absolute',
        left: 18,
        right: 18,
        bottom: 26,
        height: 66,
        borderRadius: 16,
        background: C.lav,
        border: `3px solid ${INK}`,
        display: 'flex',
        alignItems: 'center',
        padding: '0 16px',
        gap: 12,
      }}
    >
      <div style={{ width: 0, height: 0, borderTop: '13px solid transparent', borderBottom: '13px solid transparent', borderLeft: `20px solid ${INK}` }} />
      <div style={{ flex: 1, height: 8, borderRadius: 4, background: INK, opacity: 0.35 }}>
        <div style={{ width: '58%', height: '100%', borderRadius: 4, background: INK }} />
      </div>
    </div>
  </>
);

const TITLE = {
  tag: 'KONSEP DASAR',
  topic: 'Vector Database',
  rest: ['dan Cara Spotify', 'Nebak Selera Kamu'],
  subline: (
    <>
      Satu konsep di balik rekomendasi lagu,
      <br />
      semantic search, sampai RAG.
    </>
  ),
};

export const CoverSceneA: React.FC<{ format?: CoverFormat }> = ({ format = 'feed' }) => (
  <Cover format={format} {...TITLE}>
    <InkTable />
    <Headphones />
    <InkPhone>
      <PhoneScreen />
    </InkPhone>
    <FloatNote x={640} y={700} size={64} rot={12} />
    <FloatNote x={760} y={770} size={46} rot={-10} two color={C.lav} />
    <FloatNote x={140} y={790} size={52} rot={-14} two />
    <Sparkle x={600} y={650} />
  </Cover>
);

/* ------------------------------------------------------------------ */
/* Cover, Option B: board                                              */
/* ------------------------------------------------------------------ */

const MAP_W = 680;
const SX = MAP_W / 720;
const ME = { x: 220 * SX, y: 165 };
const near = [
  { x: 108 * SX, y: 88, r: 28, c: C.teal },
  { x: 345 * SX, y: 238, r: 28, c: C.teal },
  { x: 112 * SX, y: 252, r: 24, c: C.teal },
];
const far = [
  { x: 520 * SX, y: 62, r: 28, c: C.lav },
  { x: 596 * SX, y: 112, r: 22, c: '#9A6BD6' },
  { x: 660 * SX, y: 52, r: 20, c: '#D1B0FF' },
  { x: 690 * SX, y: 150, r: 24, c: C.lav },
  { x: 560 * SX, y: 178, r: 17, c: '#9A6BD6' },
  { x: 535 * SX, y: 282, r: 24, c: '#8E8E93' },
  { x: 612 * SX, y: 300, r: 19, c: '#6E6E6E' },
  { x: 685 * SX, y: 258, r: 26, c: '#8E8E93' },
];
const legend = ['#8E8E93', '#9A6BD6', C.lav, C.teal, C.lime];

const TasteMap: React.FC = () => (
  <>
    <div style={{ position: 'relative', width: MAP_W, height: 320, marginTop: 12 }}>
      <div
        style={{
          position: 'absolute',
          left: ME.x - 160,
          top: ME.y - 150,
          width: 320,
          height: 300,
          borderRadius: '50%',
          background: 'rgba(3, 218, 198, 0.32)',
          border: `3px solid ${INK}`,
          boxSizing: 'border-box',
        }}
      />
      <svg width={MAP_W} height={320} style={{ position: 'absolute', inset: 0 }}>
        {near.map((n, i) => (
          <line key={i} x1={ME.x} y1={ME.y} x2={n.x} y2={n.y} stroke={INK} strokeWidth={4} strokeLinecap="round" />
        ))}
      </svg>
      {far.map((d, i) => (
        <InkDot key={`f${i}`} {...d} />
      ))}
      {near.map((d, i) => (
        <InkDot key={`n${i}`} {...d} />
      ))}
      <InkDot x={ME.x} y={ME.y} r={42} c={C.lime} icon={LuHeadphones} />
      <InkPill bg={C.lime} style={{ position: 'absolute', left: ME.x + 50, top: ME.y - 20 }}>
        Lagu kamu
      </InkPill>
      <InkPill bg={C.teal} style={{ position: 'absolute', left: ME.x, top: 286, transform: 'translateX(-50%)' }}>
        Direkomendasiin
      </InkPill>
      <InkPill bg={CREAM_DIM} style={{ position: 'absolute', left: 392, top: 198 }}>
        Vibe-nya jauh beda
      </InkPill>
    </div>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginTop: 18 }}>
      <span style={{ fontFamily: F.ui, fontWeight: 600, fontSize: 19, color: INK, marginRight: 4 }}>Jauh</span>
      {legend.map((c) => (
        <div key={c} style={{ width: 28, height: 28, borderRadius: 7, background: c, border: `3px solid ${INK}` }} />
      ))}
      <span style={{ fontFamily: F.ui, fontWeight: 600, fontSize: 19, color: INK, marginLeft: 4 }}>Dekat</span>
    </div>
  </>
);

export const CoverBoardB: React.FC<{ format?: CoverFormat }> = ({ format = 'feed' }) => (
  <Cover format={format} {...TITLE}>
    <InkTable />
    <InkBoard title="Peta selera musik kamu">
      <TasteMap />
    </InkBoard>
    <Headphones left={812} top={1002} scale={0.66} />
    <FloatNote x={905} y={690} size={58} rot={12} />
    <FloatNote x={975} y={800} size={42} rot={-10} two color={C.lav} />
    <Sparkle x={870} y={640} size={40} />
  </Cover>
);

/* ------------------------------------------------------------------ */
/* Slide 2 : regular database vs vector database                       */
/* ------------------------------------------------------------------ */

const SongRow: React.FC<{ tile: string; name: string; score: string }> = ({ tile, name, score }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 10 }}>
    <InkTile c={tile} size={40} />
    <span style={{ flex: 1, fontFamily: F.ui, fontWeight: 600, fontSize: 19, color: INK }}>{name}</span>
    <InkPill bg={C.teal} size={16}>
      {score}
    </InkPill>
  </div>
);

const rows: [string, string, string][] = [
  ['Yang disimpan', 'Baris dan kolom: judul, artis, tahun', 'Vector + data asli + metadata'],
  ['Cara nyari', 'WHERE / LIKE, kata harus sama persis', 'Cari vector yang posisinya paling dekat'],
  ['Cocok buat', 'Harga, tanggal, ID, nomor invoice', 'Rekomendasi, semantic search, RAG'],
];

export const Slide02: React.FC = () => (
  <InkSlide>
    <Headline>Kenapa database biasa nggak bisa begini?</Headline>
    <Body>
      Database biasa nyari pakai kata yang persis sama, jadi kalau kamu ketik kalimat ini, yang ketemu cuma lagu yang
      judulnya kebetulan mengandung kata-kata itu.
    </Body>
    <InkCard bg={C.lav} style={{ marginTop: 22 }} pad="12px 20px">
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <LuSearch size={30} color={INK} strokeWidth={2.6} />
        <span style={{ fontFamily: F.ui, fontWeight: 700, fontSize: 25, color: INK }}>lagu santai buat nyetir malam</span>
      </div>
    </InkCard>
    <div style={{ display: 'flex', gap: 32, marginTop: 18 }}>
      <InkCard style={{ width: 416, height: 236 }}>
        <InkPill bg={CREAM_DIM} size={16} icon={LuTable2}>
          DATABASE BIASA
        </InkPill>
        <div
          style={{
            marginTop: 14,
            background: C.code,
            border: `3px solid ${INK}`,
            borderRadius: 10,
            padding: '8px 12px',
            fontFamily: F.mono,
            fontSize: 16,
            lineHeight: 1.45,
            color: C.syn.text,
            fontVariantLigatures: 'none',
          }}
        >
          WHERE judul LIKE
          <br />
          '%nyetir malam%'
        </div>
        <InkPill bg={C.coral} size={24} icon={LuX} style={{ marginTop: 18 }}>
          0 hasil
        </InkPill>
      </InkCard>
      <InkCard style={{ width: 416, height: 236 }}>
        <InkPill bg={C.teal} size={16} icon={LuDatabase}>
          VECTOR DATABASE
        </InkPill>
        <div style={{ marginTop: 4 }}>
          <SongRow tile={C.lime} name="Indie akustik pelan" score="0,91" />
          <SongRow tile={C.teal} name="Lo-fi instrumental" score="0,88" />
          <SongRow tile={C.lav} name="City pop santai" score="0,85" />
        </div>
      </InkCard>
    </div>
    <Small align="right">skor kemiripan: ilustrasi</Small>
    <div style={{ marginTop: 22 }}>
      <TileTable
        head={[
          { label: 'Database biasa', bg: CREAM_DIM },
          { label: 'Vector database', bg: C.teal },
        ]}
        rows={rows}
        winCol={2}
      />
    </div>
  </InkSlide>
);

/* ------------------------------------------------------------------ */
/* Slide 3 : how data gets a position                                  */
/* ------------------------------------------------------------------ */

const ME3 = { x: 190, y: 140 };
export const Slide03: React.FC = () => (
  <InkSlide>
    <Headline>Gimana data bisa punya posisi?</Headline>
    <Body>
      Setiap data diubah jadi <Hi>vector</Hi>, yaitu deretan angka yang mewakili maknanya, jadi data yang mirip dapat angka
      yang mirip dan posisinya berdekatan. Spotify bikin vector lagu dari pola dengar user-nya, sedangkan buat teks kita
      pakai <Hi>embedding model</Hi>.
    </Body>
    <div style={{ marginTop: 24, height: 300 }}>
      <div style={{ position: 'relative', width: W, height: 300 }}>
        <div
          style={{
            position: 'absolute',
            left: ME3.x - 150,
            top: ME3.y - 112,
            width: 300,
            height: 224,
            borderRadius: '50%',
            background: 'rgba(3, 218, 198, 0.2)',
          }}
        />
        <svg width={W} height={300} style={{ position: 'absolute', inset: 0 }}>
          {[
            [92, 92],
            [290, 192],
            [110, 200],
          ].map(([x, y], i) => (
            <line key={i} x1={ME3.x} y1={ME3.y} x2={x} y2={y} stroke={CREAM} strokeOpacity={0.85} strokeWidth={4} strokeLinecap="round" />
          ))}
        </svg>
        <InkDot x={92} y={92} r={24} c={C.teal} />
        <InkDot x={290} y={192} r={24} c={C.teal} />
        <InkDot x={110} y={200} r={21} c={C.teal} />
        <InkDot x={ME3.x} y={ME3.y} r={36} c={C.lime} icon={LuHeadphones} />
        <InkPill bg={C.lime} size={16} style={{ position: 'absolute', left: ME3.x + 42, top: ME3.y - 52 }}>
          lagu favorit kamu
        </InkPill>
        <InkPill bg={C.teal} size={16} style={{ position: 'absolute', left: 92, top: 252 }}>
          rekomendasi baru
        </InkPill>

        <InkDot x={560} y={70} r={24} c={C.lav} />
        <InkDot x={630} y={110} r={20} c="#9A6BD6" />
        <InkDot x={700} y={64} r={22} c="#D1B0FF" />
        <InkPill bg={C.lav} size={16} style={{ position: 'absolute', left: 600, top: 146 }}>
          dance pop, house
        </InkPill>

        <InkDot x={520} y={236} r={22} c="#8E8E93" />
        <InkDot x={600} y={262} r={18} c="#6E6E6E" />
        <InkPill bg={CREAM_DIM} size={16} style={{ position: 'absolute', left: 640, top: 226 }}>
          metal, rock keras
        </InkPill>
        <span style={{ position: 'absolute', right: 0, top: 0, fontFamily: F.ui, fontSize: 15, color: C.muted }}>
          ilustrasi 2 dimensi
        </span>
      </div>
    </div>
    <InkCodeWindow title="embedding" mt={22}>
      <span>"lagu santai buat nyetir malam"</span>
      {'\n'}
      <span style={{ color: C.syn.comment }}>{'->'} </span>[<span style={{ color: C.syn.number }}>0.021</span>,{' '}
      <span style={{ color: C.syn.number }}>-0.013</span>, <span style={{ color: C.syn.number }}>0.047</span>, ... ]{'\n'}
      <span style={{ color: C.syn.comment }}># 1.536 angka (text-embedding-3-small), nilainya ilustrasi</span>
    </InkCodeWindow>
    <InkNote source="Sumber: README spotify/annoy di GitHub">
      Analogi Spotify ini beneran kejadian: mereka bikin library open-source Annoy buat nyari lagu yang vector-nya
      berdekatan di antara jutaan lagu.
    </InkNote>
  </InkSlide>
);

/* ------------------------------------------------------------------ */
/* Slide 4 : cosine similarity, and why scale hurts                    */
/* ------------------------------------------------------------------ */

const AngleCard: React.FC<{ deg: number; a: string; b: string; score: string; verdict: string; fill: string }> = ({
  deg,
  a,
  b,
  score,
  verdict,
  fill,
}) => {
  const ox = 40;
  const oy = 196;
  const len = 196;
  const base = 8;
  const pt = (d: number, r: number) => [ox + r * Math.cos((d * Math.PI) / 180), oy - r * Math.sin((d * Math.PI) / 180)];
  const [x1, y1] = pt(base, len);
  const [x2, y2] = pt(base + deg, len);
  const [ax, ay] = pt(base, 110);
  const [bx, by] = pt(base + deg, 110);
  const wedge = `M ${ox} ${oy} L ${ax} ${ay} A 110 110 0 0 0 ${bx} ${by} Z`;
  return (
    <div style={{ width: 416 }}>
      <svg width={380} height={226}>
        <defs>
          <marker id={`cr${deg}`} markerUnits="userSpaceOnUse" markerWidth="20" markerHeight="20" refX="15" refY="10" orient="auto">
            <path d="M0,0 L20,10 L0,20 z" fill={CREAM} />
          </marker>
        </defs>
        <path d={wedge} fill={fill} />
        <line x1={ox} y1={oy} x2={x1} y2={y1} stroke={CREAM} strokeWidth={5} strokeLinecap="round" markerEnd={`url(#cr${deg})`} />
        <line x1={ox} y1={oy} x2={x2} y2={y2} stroke={CREAM} strokeWidth={5} strokeLinecap="round" markerEnd={`url(#cr${deg})`} />
        <text x={x1 - 150} y={oy + 26} fill={CREAM} fontFamily="Poppins" fontWeight={600} fontSize={18}>
          {a}
        </text>
        <text x={deg > 45 ? x2 + 16 : x2 - 120} y={deg > 45 ? y2 + 18 : y2 - 16} fill={CREAM} fontFamily="Poppins" fontWeight={600} fontSize={18}>
          {b}
        </text>
      </svg>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <InkPill bg={fill} size={26}>
          {score}
        </InkPill>
        <span style={{ fontFamily: F.ui, fontWeight: 600, fontSize: 20, color: C.white }}>{verdict}</span>
      </div>
    </div>
  );
};

const MathBox: React.FC<{ big: string; small: string; bg?: string; size?: number }> = ({ big, small, bg = CREAM, size = 38 }) => (
  <InkCard bg={bg} style={{ width: 236, height: 116 }} pad={0}>
    <div style={{ height: 116, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <span style={{ fontFamily: F.ui, fontWeight: 700, fontSize: size, color: INK, lineHeight: 1.1 }}>{big}</span>
      <span style={{ fontFamily: F.ui, fontWeight: 500, fontSize: 16, color: '#2E2E2E', marginTop: 4, textAlign: 'center' }}>{small}</span>
    </div>
  </InkCard>
);

const Op: React.FC<{ s: string }> = ({ s }) => (
  <div style={{ width: 78, textAlign: 'center', fontFamily: F.ui, fontWeight: 600, fontSize: 44, color: CREAM }}>{s}</div>
);

export const Slide04: React.FC = () => (
  <InkSlide>
    <Headline>Gimana cara ngukur dua data itu mirip?</Headline>
    <Body>
      Yang paling sering dipakai namanya <Hi>cosine similarity</Hi>, yang ngukur sudut antara dua vector, jadi makin searah
      arahnya, makin mirip maknanya.
    </Body>
    <div style={{ display: 'flex', gap: 32, marginTop: 24 }}>
      <AngleCard deg={16} a="akustik santai" b="lo-fi santai" score="0,96" verdict="searah, mirip" fill={C.teal} />
      <AngleCard deg={82} a="akustik santai" b="metal" score="0,14" verdict="beda arah" fill="#8E8E93" />
    </div>
    <Small mt={8} align="right">
      skor = cos(sudut), ilustrasi
    </Small>
    <div style={{ fontFamily: F.head, fontWeight: 700, fontSize: 32, color: C.lime, marginTop: 18 }}>Masalahnya ada di skala</div>
    <div style={{ display: 'flex', alignItems: 'center', marginTop: 14 }}>
      <MathBox big="1 juta" small="data" />
      <Op s="×" />
      <MathBox big="1.536" small="angka per vector" />
      <Op s="=" />
      <MathBox big="±1,5 miliar" small="perkalian per pencarian" bg={C.teal} size={32} />
    </div>
    <Body mt={20} size={26}>
      Itu baru buat satu pertanyaan, dan vector-nya sendiri sudah makan sekitar 6 GB memori (float32).
    </Body>
  </InkSlide>
);

/* ------------------------------------------------------------------ */
/* Slide 5 : HNSW, the layered shortcut map                            */
/* ------------------------------------------------------------------ */

const bands = [
  { y: 58, label: 'Lapisan atas: sedikit titik, loncatan jauh', bg: '#E4D2FF', xs: [120, 450, 740] },
  { y: 158, label: 'Lapisan tengah', bg: '#D1B0FF', xs: [70, 210, 380, 540, 680, 790] },
  { y: 258, label: 'Lapisan bawah: semua data', bg: '#B98AF5', xs: [45, 120, 195, 270, 345, 420, 490, 560, 625, 700, 775] },
];
const hop: [number, number][] = [
  [120, 58],
  [450, 58],
  [450, 158],
  [540, 158],
  [540, 258],
  [625, 258],
];
const HnswBoard: React.FC = () => (
  <div style={{ marginTop: 26, height: 346 }}>
    <div style={{ position: 'relative', width: W, height: 346 }}>
      {bands.map((b) => (
        <div
          key={b.y}
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: b.y - 36,
            height: 72,
            background: b.bg,
            border: `3px solid ${INK}`,
            borderRadius: 14,
          }}
        >
          <span style={{ position: 'absolute', left: 12, top: 4, fontFamily: F.ui, fontWeight: 600, fontSize: 14, color: INK }}>
            {b.label}
          </span>
        </div>
      ))}
      <svg width={W} height={346} style={{ position: 'absolute', inset: 0 }}>
        {hop.slice(1).map(([x, y], i) => {
          const [px, py] = hop[i];
          return (
            <g key={i}>
              <line x1={px} y1={py} x2={x} y2={y} stroke={INK} strokeWidth={11} strokeLinecap="round" />
              <line x1={px} y1={py} x2={x} y2={y} stroke={C.lime} strokeWidth={5} strokeLinecap="round" />
            </g>
          );
        })}
      </svg>
      {bands.map((b) =>
        b.xs.map((x) => {
          const target = b.y === 258 && x === 625;
          const onPath = hop.some(([hx, hy]) => hx === x && hy === b.y);
          return <InkDot key={`${b.y}-${x}`} x={x} y={b.y + 6} r={target ? 17 : 12} c={target ? C.lime : onPath ? C.teal : CREAM} />;
        }),
      )}
      <InkPill bg={C.lime} size={15} style={{ position: 'absolute', left: 560, top: 304 }}>
        tetangga terdekat
      </InkPill>
    </div>
  </div>
);

const MiniCard: React.FC<{ title: string; bg: string; rows: string[] }> = ({ title, bg, rows }) => (
  <InkCard bg={bg} style={{ width: 416 }} pad="14px 20px 16px">
    <div style={{ fontFamily: F.ui, fontWeight: 700, fontSize: 21, letterSpacing: '0.04em', color: INK }}>{title}</div>
    {rows.map((r) => (
      <div key={r} style={{ fontFamily: F.head, fontWeight: 600, fontSize: 20, lineHeight: 1.36, color: INK, marginTop: 6 }}>
        {r}
      </div>
    ))}
  </InkCard>
);

export const Slide05: React.FC = () => (
  <InkSlide>
    <Headline>Biar nggak ngecek satu per satu</Headline>
    <Body>
      Vector database pakai index <Hi>ANN</Hi> (approximate nearest neighbor), dan yang paling populer namanya{' '}
      <Hi>HNSW</Hi>. Cara kerjanya mirip kamu nyari alamat: lewat jalan tol dulu, pindah ke jalan besar, baru masuk gang
      sampai ketemu tujuannya.
    </Body>
    <HnswBoard />
    <div style={{ display: 'flex', gap: 32, marginTop: 18 }}>
      <MiniCard title="EXACT SEARCH" bg={CREAM_DIM} rows={['Bandingin ke semua data', 'Recall sempurna', 'Makin lambat kalau datanya jutaan']} />
      <MiniCard title="HNSW" bg={C.teal} rows={['Loncat lewat graf berlapis', 'Recall sedikit di bawah sempurna', 'Jauh lebih cepat, butuh memori lebih']} />
    </div>
    <InkNote mt={20}>Paper RAG asli (Lewis dkk., 2020) pakai FAISS + HNSW buat nyari di 21 juta potongan Wikipedia.</InkNote>
  </InkSlide>
);

/* ------------------------------------------------------------------ */
/* Slide 6 : try it in PostgreSQL with pgvector                        */
/* ------------------------------------------------------------------ */

const K: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: C.syn.keyword }}>{children}</span>;
const N: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: C.syn.number }}>{children}</span>;
const Cm: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: C.syn.comment }}>{children}</span>;

const Explain: React.FC<{ code: string; children: React.ReactNode }> = ({ code, children }) => (
  <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginTop: 14 }}>
    <InkPill bg={C.lime} size={17} style={{ fontFamily: F.mono, fontVariantLigatures: 'none', fontFeatureSettings: '"liga" 0, "calt" 0' }}>
      {code}
    </InkPill>
    <span style={{ fontFamily: F.head, fontSize: 21, lineHeight: 1.36, color: C.white }}>{children}</span>
  </div>
);

export const Slide06: React.FC = () => (
  <InkSlide>
    <Headline>Coba sendiri di PostgreSQL</Headline>
    <Body>
      Kalau kamu sudah pakai Postgres, kamu nggak perlu database baru, karena extension <Hi>pgvector</Hi> bikin tabel biasa
      bisa nyimpen dan nyari vector.
    </Body>
    <InkCodeWindow title="vector_search.sql" size={19}>
      <K>CREATE EXTENSION</K> vector;{'\n\n'}
      <K>CREATE TABLE</K> docs ({'\n'}
      {'  '}id <K>bigserial PRIMARY KEY</K>,{'\n'}
      {'  '}content <K>text</K>,{'\n'}
      {'  '}embedding vector(<N>1536</N>){'\n'}
      );{'\n\n'}
      <Cm>-- index HNSW untuk cosine distance</Cm>
      {'\n'}
      <K>CREATE INDEX ON</K> docs{'\n'}
      {'  '}
      <K>USING</K> hnsw (embedding vector_cosine_ops);{'\n\n'}
      <Cm>-- 5 data yang maknanya paling dekat</Cm>
      {'\n'}
      <K>SELECT</K> content <K>FROM</K> docs{'\n'}
      <K>ORDER BY</K> embedding {'<=>'} <N>'[0.021, -0.013, ...]'</N>
      {'\n'}
      <K>LIMIT</K> <N>5</N>;
    </InkCodeWindow>
    <Explain code="vector(1536)">Dimensinya harus sama dengan output embedding model kamu.</Explain>
    <Explain code="<=>">Operator cosine distance, makin kecil makin mirip.</Explain>
    <Explain code="hnsw">Tanpa index ini, pgvector pakai exact search.</Explain>
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 20, flexWrap: 'wrap' }}>
      <span style={{ fontFamily: F.ui, fontSize: 17, color: C.muted, marginRight: 4 }}>Pilihan lain:</span>
      {['Qdrant', 'Milvus', 'Weaviate', 'Pinecone', 'Chroma'].map((t) => (
        <InkPill key={t} bg={CREAM} size={15}>
          {t}
        </InkPill>
      ))}
    </div>
  </InkSlide>
);

/* ------------------------------------------------------------------ */
/* Slide 7 : takeaway                                                  */
/* ------------------------------------------------------------------ */

const Point: React.FC<{ n: number; title: string; children: React.ReactNode }> = ({ n, title, children }) => (
  <div style={{ display: 'flex', gap: 20, marginTop: 34 }}>
    <InkBadge n={n} />
    <div>
      <div style={{ fontFamily: F.head, fontWeight: 700, fontSize: 30, color: C.lime, lineHeight: 1.25 }}>{title}</div>
      <Body mt={6} size={27}>
        {children}
      </Body>
    </div>
  </div>
);

export const Slide07: React.FC = () => (
  <InkSlide>
    <Headline>Biar vector database kamu nggak salah cari</Headline>
    <Point n={1} title="Satu embedding model buat semua data">
      Data dan pertanyaan wajib di-embed pakai model yang sama, karena vector dari model berbeda nggak bisa dibandingkan.
    </Point>
    <Point n={2} title="Simpan data asli dan metadata">
      Vector cuma dipakai buat nyari, yang ditampilkan ke user tetap data aslinya, lengkap dengan sumbernya.
    </Point>
    <Point n={3} title="Pilih index sesuai skala">
      Kalau datanya masih sedikit, exact search sudah cukup, dan begitu datanya jutaan baru pasang index ANN kayak HNSW.
    </Point>
    <InkCard style={{ marginTop: 48 }} pad="26px 30px 28px 30px">
      <div style={{ position: 'absolute', left: -14, top: -22 }}>
        <InkBadge n={<LuQuote size={26} color={INK} strokeWidth={2.8} />} bg={C.lav} size={56} />
      </div>
      <div style={{ fontFamily: F.serif, fontSize: 31, lineHeight: 1.45, color: INK }}>
        Database biasa nyari yang sama persis, vector database nyari yang paling mirip, persis kayak Spotify nebak selera musik
        kamu.
      </div>
    </InkCard>
  </InkSlide>
);

/* ------------------------------------------------------------------ */
/* Slide 8 : CTA                                                       */
/* ------------------------------------------------------------------ */

export const Slide08: React.FC = () => <CtaSlide headline="Pernah kaget sama rekomendasi yang pas banget, bro?" />;
