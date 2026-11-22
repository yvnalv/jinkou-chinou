/**
 * Databro chart kit (static 4:5 carousel charts on the #121212 canvas).
 *
 * Method: dataviz skill (form first, color by job, validated palette, thin marks, surface gaps,
 * selective direct labels, legend for 2+ series, text never in data color, no dual axis).
 * Post-scale specs: a 1080px slide is seen at ~400px on a phone, so dashboard specs are doubled:
 * lines 4px, markers r >= 7 with a 3px surface ring, bars <= 48px with a 6px rounded data-end and a
 * square baseline, 4px surface gaps between touching fills, 2px solid gridlines one step off the canvas.
 *
 * Color jobs (validated against #121212: teal/lavender adjacent CVD dE 15, normal dE 28, contrast >= 3:1;
 * the bright brand steps sit above the lightness band, accepted as a brand exception and covered by
 * legend + direct labels):
 *   categorical order  teal -> lavender -> lime (max 3 series; fold the rest into "Lainnya" grey)
 *   emphasis           one lime mark, the rest teal (single series) or grey (de-emphasised)
 *   sequential         one hue: dark teal -> teal
 *   diverging          coral (negative) <- grey -> teal (positive)
 *   status             teal good / coral bad, always with an icon or label
 */
import React from 'react';
import { C, F } from './theme';
import { CREAM, INK } from './ink';

export const CH = {
  surface: C.bg,
  grid: '#2A2A2A',
  axis: '#5E5E5E',
  text: CREAM,
  muted: '#9A9A9A',
  s1: C.teal,
  s2: C.lav,
  s3: C.lime,
  other: '#5E5E5E',
  hi: C.lime,
  neg: C.coral,
};

const T: React.FC<{ x: number; y: number; children: React.ReactNode; size?: number; color?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number }> = ({
  x,
  y,
  children,
  size = 17,
  color = CH.muted,
  anchor = 'start',
  weight = 500,
}) => (
  <text x={x} y={y} fill={color} fontFamily="Poppins" fontWeight={weight} fontSize={size} textAnchor={anchor}>
    {children}
  </text>
);

/** Legend row (for 2+ series): swatch + name in text color. */
export const Legend: React.FC<{ items: { name: string; color: string; kind?: 'line' | 'box' }[]; vertical?: boolean }> = ({ items, vertical }) => (
  <div style={{ display: 'flex', flexDirection: vertical ? 'column' : 'row', gap: vertical ? 14 : 28, marginBottom: 14 }}>
    {items.map((it) => (
      <div key={it.name} style={{ display: 'flex', alignItems: 'center', gap: 10, fontFamily: F.ui, fontSize: 18, fontWeight: 500, color: CREAM }}>
        {it.kind === 'line' ? (
          <div style={{ width: 28, height: 5, borderRadius: 3, background: it.color }} />
        ) : (
          <div style={{ width: 18, height: 18, borderRadius: 5, background: it.color }} />
        )}
        {it.name}
      </div>
    ))}
  </div>
);

/** Annotation pill (filled, ink edge): the one callout a chart gets. */
const Callout: React.FC<{ x: number; y: number; text: string; bg?: string; w?: number }> = ({ x, y, text, bg = CH.hi, w }) => {
  const width = w ?? text.length * 10.5 + 28;
  return (
    <g>
      <rect x={x} y={y} width={width} height={34} rx={17} fill={bg} stroke={INK} strokeWidth={3} />
      <T x={x + width / 2} y={y + 23} size={17} color={INK} anchor="middle" weight={700}>
        {text}
      </T>
    </g>
  );
};

const id = (s: string) => s;
const fmtID = (v: number, d = 0) => v.toFixed(d).replace('.', ',');

/* ------------------------------------------------------------------ 1. Line */
export const LineChart: React.FC<{
  w?: number;
  h?: number;
  x: string[];
  series: { name: string; color: string; values: number[] }[];
  yMax: number;
  yStep: number;
  fmt?: (v: number) => string;
  note?: { series: number; index: number; text: string };
}> = ({ w = 864, h = 470, x, series, yMax, yStep, fmt = (v) => String(v), note }) => {
  const L = 56;
  const R = 150;
  const Tp = 20;
  const B = 44;
  const pw = w - L - R;
  const ph = h - Tp - B;
  const px = (i: number) => L + (i * pw) / (x.length - 1);
  const py = (v: number) => Tp + ph - (v / yMax) * ph;
  const ticks = Array.from({ length: Math.floor(yMax / yStep) + 1 }, (_, i) => i * yStep);
  return (
    <div>
      {series.length > 1 ? <Legend items={series.map((s) => ({ name: s.name, color: s.color, kind: 'line' }))} /> : null}
      <svg width={w} height={h}>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={L} x2={L + pw} y1={py(t)} y2={py(t)} stroke={t === 0 ? CH.axis : CH.grid} strokeWidth={2} />
            <T x={L - 12} y={py(t) + 6} anchor="end">
              {fmt(t)}
            </T>
          </g>
        ))}
        {x.map((lab, i) => (
          <T key={lab} x={px(i)} y={h - 12} anchor="middle">
            {lab}
          </T>
        ))}
        {series.map((s) => (
          <polyline
            key={s.name}
            points={s.values.map((v, i) => `${px(i)},${py(v)}`).join(' ')}
            fill="none"
            stroke={s.color}
            strokeWidth={4}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        ))}
        {series.map((s) => {
          const i = s.values.length - 1;
          return (
            <g key={`e${s.name}`}>
              <circle cx={px(i)} cy={py(s.values[i])} r={9} fill={s.color} stroke={CH.surface} strokeWidth={3} />
              <T x={px(i) + 18} y={py(s.values[i]) - 4} size={17} color={CH.text} weight={700}>
                {fmt(s.values[i])}
              </T>
              <T x={px(i) + 18} y={py(s.values[i]) + 18} size={15}>
                {s.name}
              </T>
            </g>
          );
        })}
        {note ? (
          <g>
            <circle cx={px(note.index)} cy={py(series[note.series].values[note.index])} r={9} fill={CH.hi} stroke={CH.surface} strokeWidth={3} />
            <Callout x={px(note.index) - 70} y={py(series[note.series].values[note.index]) + 22} text={note.text} />
          </g>
        ) : null}
      </svg>
    </div>
  );
};

/* ------------------------------------------------------------------ 2. Area */
export const AreaChart: React.FC<{ w?: number; h?: number; x: string[]; values: number[]; yMax: number; yStep: number; fmt?: (v: number) => string; peakText: string }> = ({
  w = 864,
  h = 470,
  x,
  values,
  yMax,
  yStep,
  fmt = (v) => String(v),
  peakText,
}) => {
  const L = 64;
  const R = 24;
  const Tp = 60;
  const B = 44;
  const pw = w - L - R;
  const ph = h - Tp - B;
  const px = (i: number) => L + (i * pw) / (values.length - 1);
  const py = (v: number) => Tp + ph - (v / yMax) * ph;
  const ticks = Array.from({ length: Math.floor(yMax / yStep) + 1 }, (_, i) => i * yStep);
  const pts = values.map((v, i) => `${px(i)},${py(v)}`).join(' ');
  const peak = values.indexOf(Math.max(...values));
  return (
    <svg width={w} height={h}>
      {ticks.map((t) => (
        <g key={t}>
          <line x1={L} x2={L + pw} y1={py(t)} y2={py(t)} stroke={t === 0 ? CH.axis : CH.grid} strokeWidth={2} />
          <T x={L - 12} y={py(t) + 6} anchor="end">
            {fmt(t)}
          </T>
        </g>
      ))}
      {x.map((lab, i) =>
        i % 2 === 0 ? (
          <T key={lab} x={px(i)} y={h - 12} anchor="middle">
            {lab}
          </T>
        ) : null,
      )}
      <polygon points={`${px(0)},${py(0)} ${pts} ${px(values.length - 1)},${py(0)}`} fill={CH.s1} fillOpacity={0.16} />
      <polyline points={pts} fill="none" stroke={CH.s1} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={px(peak)} cy={py(values[peak])} r={9} fill={CH.hi} stroke={CH.surface} strokeWidth={3} />
      <Callout x={Math.min(px(peak) - 80, w - R - (peakText.length * 10.5 + 28))} y={py(values[peak]) - 56} text={peakText} />
    </svg>
  );
};

/* ------------------------------------------------------------------ bars helpers */
const vBar = (x: number, y: number, bw: number, bh: number, r = 6) =>
  bh <= r ? `M${x},${y + bh}V${y}H${x + bw}V${y + bh}Z` : `M${x},${y + bh}V${y + r}Q${x},${y} ${x + r},${y}H${x + bw - r}Q${x + bw},${y} ${x + bw},${y + r}V${y + bh}Z`;
const hBar = (x: number, y: number, bw: number, bh: number, r = 6) =>
  `M${x},${y}H${x + bw - r}Q${x + bw},${y} ${x + bw},${y + r}V${y + bh - r}Q${x + bw},${y + bh} ${x + bw - r},${y + bh}H${x}Z`;

/* ------------------------------------------------------------------ 3. Column */
export const ColumnChart: React.FC<{ w?: number; h?: number; data: { label: string; value: number }[]; yMax: number; yStep: number; hi?: number; fmt?: (v: number) => string }> = ({
  w = 864,
  h = 470,
  data,
  yMax,
  yStep,
  hi,
  fmt = (v) => String(v),
}) => {
  const L = 56;
  const Tp = 30;
  const B = 48;
  const pw = w - L - 10;
  const ph = h - Tp - B;
  const slot = pw / data.length;
  const bw = Math.min(48, slot * 0.55);
  const py = (v: number) => Tp + ph - (v / yMax) * ph;
  const ticks = Array.from({ length: Math.floor(yMax / yStep) + 1 }, (_, i) => i * yStep);
  return (
    <svg width={w} height={h}>
      {ticks.map((t) => (
        <g key={t}>
          <line x1={L} x2={w - 10} y1={py(t)} y2={py(t)} stroke={t === 0 ? CH.axis : CH.grid} strokeWidth={2} />
          <T x={L - 12} y={py(t) + 6} anchor="end">
            {fmt(t)}
          </T>
        </g>
      ))}
      {data.map((d, i) => {
        const x = L + i * slot + (slot - bw) / 2;
        const y = py(d.value);
        return (
          <g key={d.label}>
            <path d={vBar(x, y, bw, py(0) - y)} fill={i === hi ? CH.hi : CH.s1} />
            <T x={x + bw / 2} y={y - 12} anchor="middle" color={CH.text} weight={i === hi ? 700 : 500}>
              {fmt(d.value)}
            </T>
            <T x={x + bw / 2} y={h - 14} anchor="middle">
              {d.label}
            </T>
          </g>
        );
      })}
    </svg>
  );
};

/* ------------------------------------------------------------------ 4. Ranking (horizontal bars) */
export const RankBars: React.FC<{ w?: number; data: { label: string; value: number }[]; max: number; fmt?: (v: number) => string; hi?: number }> = ({
  w = 864,
  data,
  max,
  fmt = (v) => String(v),
  hi = 0,
}) => {
  const labelW = 240;
  const valW = 90;
  const rowH = 62;
  const bh = 34;
  const pw = w - labelW - valW;
  const sorted = [...data].sort((a, b) => b.value - a.value);
  return (
    <svg width={w} height={sorted.length * rowH}>
      <line x1={labelW} x2={labelW} y1={0} y2={sorted.length * rowH} stroke={CH.axis} strokeWidth={2} />
      {sorted.map((d, i) => {
        const y = i * rowH + (rowH - bh) / 2;
        const bw = (d.value / max) * pw;
        return (
          <g key={d.label}>
            <T x={labelW - 16} y={y + bh / 2 + 6} anchor="end" color={CH.text} size={18}>
              {d.label}
            </T>
            <path d={hBar(labelW, y, bw, bh)} fill={i === hi ? CH.hi : CH.s1} />
            <T x={labelW + bw + 12} y={y + bh / 2 + 6} color={CH.text} weight={i === hi ? 700 : 500} size={18}>
              {fmt(d.value)}
            </T>
          </g>
        );
      })}
    </svg>
  );
};

/* ------------------------------------------------------------------ 5. Grouped columns */
export const GroupedColumns: React.FC<{
  w?: number;
  h?: number;
  groups: string[];
  series: { name: string; color: string; values: number[] }[];
  yMax: number;
  yStep: number;
  fmt?: (v: number) => string;
}> = ({ w = 864, h = 440, groups, series, yMax, yStep, fmt = (v) => String(v) }) => {
  const L = 56;
  const Tp = 30;
  const B = 48;
  const pw = w - L - 10;
  const ph = h - Tp - B;
  const slot = pw / groups.length;
  const bw = 44;
  const gap = 4;
  const py = (v: number) => Tp + ph - (v / yMax) * ph;
  const ticks = Array.from({ length: Math.floor(yMax / yStep) + 1 }, (_, i) => i * yStep);
  return (
    <div>
      <Legend items={series.map((s) => ({ name: s.name, color: s.color }))} />
      <svg width={w} height={h}>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={L} x2={w - 10} y1={py(t)} y2={py(t)} stroke={t === 0 ? CH.axis : CH.grid} strokeWidth={2} />
            <T x={L - 12} y={py(t) + 6} anchor="end">
              {fmt(t)}
            </T>
          </g>
        ))}
        {groups.map((g, gi) => {
          const total = series.length * bw + (series.length - 1) * gap;
          const x0 = L + gi * slot + (slot - total) / 2;
          return (
            <g key={g}>
              {series.map((s, si) => {
                const x = x0 + si * (bw + gap);
                const y = py(s.values[gi]);
                return (
                  <g key={s.name}>
                    <path d={vBar(x, y, bw, py(0) - y)} fill={s.color} />
                    <T x={x + bw / 2} y={y - 10} anchor="middle" color={CH.text} size={15}>
                      {fmt(s.values[gi])}
                    </T>
                  </g>
                );
              })}
              <T x={L + gi * slot + slot / 2} y={h - 14} anchor="middle">
                {g}
              </T>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

/* ------------------------------------------------------------------ 6. 100% segmented bars */
export const SegmentBars: React.FC<{
  w?: number;
  parts: { name: string; color: string; ink?: boolean }[];
  rows: { label: string; values: number[] }[];
}> = ({ w = 864, parts, rows }) => {
  const labelW = 170;
  const bh = 56;
  const rowH = 92;
  const pw = w - labelW;
  return (
    <div>
      <Legend items={parts.map((p) => ({ name: p.name, color: p.color }))} />
      <svg width={w} height={rows.length * rowH}>
        {rows.map((r, ri) => {
          const total = r.values.reduce((a, b) => a + b, 0);
          let x = labelW;
          const y = ri * rowH + 10;
          return (
            <g key={r.label}>
              <T x={0} y={y + bh / 2 + 6} color={CH.text} size={18} weight={600}>
                {r.label}
              </T>
              {r.values.map((v, vi) => {
                const segW = (v / total) * pw - (vi < r.values.length - 1 ? 4 : 0);
                const pct = `${Math.round((v / total) * 100)}%`;
                const el = (
                  <g key={vi}>
                    <rect x={x} y={y} width={segW} height={bh} rx={6} fill={parts[vi].color} />
                    {segW > 64 ? (
                      <T x={x + 14} y={y + bh / 2 + 7} size={19} color={INK} weight={700}>
                        {pct}
                      </T>
                    ) : null}
                  </g>
                );
                x += segW + 4;
                return el;
              })}
            </g>
          );
        })}
      </svg>
    </div>
  );
};

/* ------------------------------------------------------------------ 7. Donut */
export const Donut: React.FC<{ size?: number; parts: { name: string; value: number; color: string }[]; center: string; centerLabel: string }> = ({
  size = 380,
  parts,
  center,
  centerLabel,
}) => {
  const r = size / 2 - 10;
  const rIn = r * 0.6;
  const cx = size / 2;
  const total = parts.reduce((a, b) => a + b.value, 0);
  let a0 = -Math.PI / 2;
  const arc = (a: number, rad: number) => [cx + rad * Math.cos(a), cx + rad * Math.sin(a)];
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 44 }}>
      <svg width={size} height={size}>
        {parts.map((p) => {
          const a1 = a0 + (p.value / total) * Math.PI * 2;
          const large = a1 - a0 > Math.PI ? 1 : 0;
          const [x0, y0] = arc(a0, r);
          const [x1, y1] = arc(a1, r);
          const [x2, y2] = arc(a1, rIn);
          const [x3, y3] = arc(a0, rIn);
          const d = `M${x0},${y0}A${r},${r} 0 ${large} 1 ${x1},${y1}L${x2},${y2}A${rIn},${rIn} 0 ${large} 0 ${x3},${y3}Z`;
          a0 = a1;
          return <path key={p.name} d={d} fill={p.color} stroke={CH.surface} strokeWidth={5} strokeLinejoin="round" />;
        })}
        <T x={cx} y={cx + 6} anchor="middle" size={46} color={CH.text} weight={700}>
          {center}
        </T>
        <T x={cx} y={cx + 40} anchor="middle" size={17}>
          {centerLabel}
        </T>
      </svg>
      <div>
        {parts.map((p) => (
          <div key={p.name} style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 18 }}>
            <div style={{ width: 22, height: 22, borderRadius: 6, background: p.color }} />
            <div>
              <div style={{ fontFamily: F.ui, fontWeight: 700, fontSize: 24, color: CREAM }}>{`${Math.round((p.value / total) * 100)}%`}</div>
              <div style={{ fontFamily: F.ui, fontSize: 17, color: CH.muted }}>{p.name}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ 8. Histogram */
export const Histogram: React.FC<{ w?: number; h?: number; bins: number[]; x0: number; step: number; yMax: number; yStep: number; mean: number; meanText: string; xLabel: string }> = ({
  w = 864,
  h = 450,
  bins,
  x0,
  step,
  yMax,
  yStep,
  mean,
  meanText,
  xLabel,
}) => {
  const L = 56;
  const Tp = 56;
  const B = 70;
  const pw = w - L - 10;
  const ph = h - Tp - B;
  const bw = pw / bins.length;
  const py = (v: number) => Tp + ph - (v / yMax) * ph;
  const xv = (v: number) => L + ((v - x0) / (step * bins.length)) * pw;
  const ticks = Array.from({ length: Math.floor(yMax / yStep) + 1 }, (_, i) => i * yStep);
  return (
    <svg width={w} height={h}>
      {ticks.map((t) => (
        <g key={t}>
          <line x1={L} x2={w - 10} y1={py(t)} y2={py(t)} stroke={t === 0 ? CH.axis : CH.grid} strokeWidth={2} />
          <T x={L - 12} y={py(t) + 6} anchor="end">
            {t}
          </T>
        </g>
      ))}
      {bins.map((b, i) => (
        <path key={i} d={vBar(L + i * bw + 2, py(b), bw - 4, py(0) - py(b), 4)} fill={CH.s1} />
      ))}
      {bins.map((_, i) =>
        i % 2 === 0 ? (
          <T key={`t${i}`} x={L + i * bw} y={h - 40} anchor="middle">
            {x0 + i * step}
          </T>
        ) : null,
      )}
      <T x={L + pw / 2} y={h - 8} anchor="middle" size={16}>
        {xLabel}
      </T>
      <line x1={xv(mean)} x2={xv(mean)} y1={Tp - 8} y2={py(0)} stroke={CH.hi} strokeWidth={4} strokeDasharray="10 8" strokeLinecap="round" />
      <Callout x={xv(mean) + 10} y={Tp - 50} text={meanText} />
    </svg>
  );
};

/* ------------------------------------------------------------------ 9. Box plot */
export const BoxPlots: React.FC<{
  w?: number;
  h?: number;
  groups: { name: string; color: string; min: number; q1: number; med: number; q3: number; max: number; out: number[] }[];
  yMin: number;
  yMax: number;
  yStep: number;
  yLabel: string;
}> = ({ w = 864, h = 470, groups, yMin, yMax, yStep, yLabel }) => {
  const L = 70;
  const Tp = 44;
  const B = 50;
  const pw = w - L - 10;
  const ph = h - Tp - B;
  const slot = pw / groups.length;
  const bw = 110;
  const py = (v: number) => Tp + ph - ((v - yMin) / (yMax - yMin)) * ph;
  const ticks = Array.from({ length: Math.floor((yMax - yMin) / yStep) + 1 }, (_, i) => yMin + i * yStep);
  return (
    <svg width={w} height={h}>
      {ticks.map((t) => (
        <g key={t}>
          <line x1={L} x2={w - 10} y1={py(t)} y2={py(t)} stroke={CH.grid} strokeWidth={2} />
          <T x={L - 12} y={py(t) + 6} anchor="end">
            {t}
          </T>
        </g>
      ))}
      <T x={0} y={14} size={15}>
        {yLabel}
      </T>
      {groups.map((g, i) => {
        const cx = L + i * slot + slot / 2;
        return (
          <g key={g.name}>
            <line x1={cx} x2={cx} y1={py(g.max)} y2={py(g.q3)} stroke={CREAM} strokeWidth={4} strokeLinecap="round" />
            <line x1={cx} x2={cx} y1={py(g.q1)} y2={py(g.min)} stroke={CREAM} strokeWidth={4} strokeLinecap="round" />
            <line x1={cx - 28} x2={cx + 28} y1={py(g.max)} y2={py(g.max)} stroke={CREAM} strokeWidth={4} strokeLinecap="round" />
            <line x1={cx - 28} x2={cx + 28} y1={py(g.min)} y2={py(g.min)} stroke={CREAM} strokeWidth={4} strokeLinecap="round" />
            <rect x={cx - bw / 2} y={py(g.q3)} width={bw} height={py(g.q1) - py(g.q3)} rx={8} fill={g.color} />
            <line x1={cx - bw / 2} x2={cx + bw / 2} y1={py(g.med)} y2={py(g.med)} stroke={CH.surface} strokeWidth={5} />
            {g.out.map((o, oi) => (
              <circle key={oi} cx={cx} cy={py(o)} r={8} fill={g.color} stroke={CH.surface} strokeWidth={3} />
            ))}
            <T x={cx} y={h - 16} anchor="middle" color={CH.text} size={18} weight={600}>
              {g.name}
            </T>
          </g>
        );
      })}
    </svg>
  );
};

/* ------------------------------------------------------------------ 10. Scatter + trend */
export const Scatter: React.FC<{ w?: number; h?: number; pts: [number, number][]; xMax: number; yMax: number; xStep: number; yStep: number; xLabel: string; yLabel: string; rText: string }> = ({
  w = 864,
  h = 480,
  pts,
  xMax,
  yMax,
  xStep,
  yStep,
  xLabel,
  yLabel,
  rText,
}) => {
  const L = 64;
  const Tp = 48;
  const B = 70;
  const pw = w - L - 16;
  const ph = h - Tp - B;
  const px = (v: number) => L + (v / xMax) * pw;
  const py = (v: number) => Tp + ph - (v / yMax) * ph;
  const n = pts.length;
  const mx = pts.reduce((a, p) => a + p[0], 0) / n;
  const my = pts.reduce((a, p) => a + p[1], 0) / n;
  const sxy = pts.reduce((a, p) => a + (p[0] - mx) * (p[1] - my), 0);
  const sxx = pts.reduce((a, p) => a + (p[0] - mx) ** 2, 0);
  const slope = sxy / sxx;
  const icpt = my - slope * mx;
  const yt = Array.from({ length: Math.floor(yMax / yStep) + 1 }, (_, i) => i * yStep);
  const xt = Array.from({ length: Math.floor(xMax / xStep) + 1 }, (_, i) => i * xStep);
  return (
    <svg width={w} height={h}>
      {yt.map((t) => (
        <g key={t}>
          <line x1={L} x2={L + pw} y1={py(t)} y2={py(t)} stroke={t === 0 ? CH.axis : CH.grid} strokeWidth={2} />
          <T x={L - 12} y={py(t) + 6} anchor="end">
            {t}
          </T>
        </g>
      ))}
      {xt.map((t) => (
        <T key={t} x={px(t)} y={h - 40} anchor="middle">
          {t}
        </T>
      ))}
      <T x={L + pw / 2} y={h - 8} anchor="middle" size={16}>
        {xLabel}
      </T>
      <T x={0} y={14} size={15}>
        {yLabel}
      </T>
      {pts.map(([x, y], i) => (
        <circle key={i} cx={px(x)} cy={py(y)} r={8} fill={CH.s1} stroke={CH.surface} strokeWidth={3} />
      ))}
      <line x1={px(0)} y1={py(icpt)} x2={px(xMax)} y2={py(icpt + slope * xMax)} stroke={CH.hi} strokeWidth={4} strokeLinecap="round" />
      <Callout x={L + 20} y={Tp + 6} text={rText} />
    </svg>
  );
};

/** Pearson r of points (for honest annotations). */
export const pearson = (pts: [number, number][]) => {
  const n = pts.length;
  const mx = pts.reduce((a, p) => a + p[0], 0) / n;
  const my = pts.reduce((a, p) => a + p[1], 0) / n;
  let sxy = 0;
  let sxx = 0;
  let syy = 0;
  for (const [x, y] of pts) {
    sxy += (x - mx) * (y - my);
    sxx += (x - mx) ** 2;
    syy += (y - my) ** 2;
  }
  return sxy / Math.sqrt(sxx * syy);
};

/* ------------------------------------------------------------------ 11. Correlation heatmap (diverging) */
const lerp = (a: number[], b: number[], t: number) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
const hex = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const rgb = (c: number[]) => `rgb(${c.join(',')})`;
export const divColor = (v: number) => {
  const mid = hex('#2E2E2E');
  return rgb(v >= 0 ? lerp(mid, hex(C.teal), Math.min(1, v)) : lerp(mid, hex(C.coral), Math.min(1, -v)));
};
export const CorrHeatmap: React.FC<{ labels: string[]; m: number[][]; cell?: number }> = ({ labels, m, cell = 112 }) => {
  const labelW = 150;
  return (
    <div style={{ display: 'flex', gap: 34, alignItems: 'flex-start' }}>
      <svg width={labelW + labels.length * cell} height={labels.length * cell + 40}>
        {labels.map((l, i) => (
          <T key={`r${l}`} x={labelW - 14} y={i * cell + cell / 2 + 6} anchor="end" color={CH.text} size={17}>
            {l}
          </T>
        ))}
        {labels.map((l, j) => (
          <T key={`c${l}`} x={labelW + j * cell + cell / 2} y={labels.length * cell + 28} anchor="middle" size={16}>
            {l}
          </T>
        ))}
        {m.map((row, i) =>
          row.map((v, j) => {
            const strong = Math.abs(v) >= 0.55;
            return (
              <g key={`${i}-${j}`}>
                <rect x={labelW + j * cell + 2} y={i * cell + 2} width={cell - 4} height={cell - 4} rx={8} fill={divColor(v)} />
                <T x={labelW + j * cell + cell / 2} y={i * cell + cell / 2 + 7} anchor="middle" size={20} weight={700} color={strong ? INK : CREAM}>
                  {fmtID(v, 2)}
                </T>
              </g>
            );
          }),
        )}
      </svg>
      <div>
        <div style={{ width: 30, height: 300, borderRadius: 8, background: `linear-gradient(${C.teal}, #2E2E2E, ${C.coral})` }} />
      </div>
      <div style={{ height: 300, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', fontFamily: F.ui, fontSize: 16, color: CH.muted }}>
        <span>+1 searah</span>
        <span>0</span>
        <span>-1 berlawanan</span>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ 12. Confusion matrix */
export const ConfusionMatrix: React.FC<{ tn: number; fp: number; fn: number; tp: number; neg: string; pos: string }> = ({ tn, fp, fn, tp, neg, pos }) => {
  const cell = 300;
  const nf = (v: number) => v.toLocaleString('de-DE');
  const tile = (v: number, tag: string, good: boolean) => (
    <div
      style={{
        width: cell,
        height: 200,
        borderRadius: 16,
        background: good ? C.teal : C.coral,
        border: `3px solid ${INK}`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div style={{ fontFamily: F.ui, fontWeight: 700, fontSize: 52, color: INK, lineHeight: 1 }}>{nf(v)}</div>
      <div style={{ fontFamily: F.ui, fontWeight: 700, fontSize: 18, color: INK, marginTop: 8 }}>{tag}</div>
    </div>
  );
  const head: React.CSSProperties = { fontFamily: F.ui, fontWeight: 600, fontSize: 18, color: CREAM, textAlign: 'center' };
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `200px ${cell}px ${cell}px`, gap: 10, alignItems: 'center' }}>
      <div />
      <div style={head}>Prediksi: {neg}</div>
      <div style={head}>Prediksi: {pos}</div>
      <div style={{ ...head, textAlign: 'right' }}>Aktual: {neg}</div>
      {tile(tn, 'TN · benar', true)}
      {tile(fp, 'FP · salah alarm', false)}
      <div style={{ ...head, textAlign: 'right' }}>Aktual: {pos}</div>
      {tile(fn, 'FN · kelewat', false)}
      {tile(tp, 'TP · ketangkep', true)}
    </div>
  );
};

/* ------------------------------------------------------------------ 13. Normal distribution */
export const NormalCurve: React.FC<{ w?: number; h?: number }> = ({ w = 864, h = 430 }) => {
  const L = 20;
  const pw = w - 40;
  const Tp = 70;
  const B = 60;
  const ph = h - Tp - B;
  const pdf = (z: number) => Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI);
  const px = (z: number) => L + ((z + 3.5) / 7) * pw;
  const py = (y: number) => Tp + ph - (y / pdf(0)) * ph;
  const path = (a: number, b: number) => {
    const pts: string[] = [];
    for (let z = a; z <= b + 1e-9; z += 0.05) pts.push(`${px(z)},${py(pdf(z))}`);
    return pts;
  };
  const band = (a: number, b: number) => `M${px(a)},${py(0)}L${path(a, b).join('L')}L${px(b)},${py(0)}Z`;
  return (
    <svg width={w} height={h}>
      <path d={band(-2, 2)} fill={CH.s2} fillOpacity={0.35} />
      <path d={band(-1, 1)} fill={CH.s1} fillOpacity={0.55} />
      <polyline points={path(-3.5, 3.5).join(' ')} fill="none" stroke={CREAM} strokeWidth={4} strokeLinejoin="round" />
      <line x1={L} x2={L + pw} y1={py(0)} y2={py(0)} stroke={CH.axis} strokeWidth={2} />
      {[-3, -2, -1, 0, 1, 2, 3].map((z) => (
        <T key={z} x={px(z)} y={h - 28} anchor="middle" color={z === 0 ? CH.text : CH.muted} weight={z === 0 ? 700 : 500}>
          {z === 0 ? 'μ' : `${z > 0 ? '+' : ''}${z}σ`}
        </T>
      ))}
      <Callout x={px(0) - 62} y={py(pdf(0)) - 56} text="68,3%" bg={C.teal} />
      <Callout x={px(2.05)} y={py(pdf(1.2)) - 30} text="95,4% (±2σ)" bg={C.lav} />
    </svg>
  );
};

/* ------------------------------------------------------------------ 14. ROC curve */
export const RocCurve: React.FC<{ w?: number; h?: number; models: { name: string; color: string; a: number }[] }> = ({ w = 560, h = 520, models }) => {
  const L = 64;
  const Tp = 20;
  const B = 70;
  const ps = Math.min(w - L - 20, h - Tp - B);
  const px = (v: number) => L + v * ps;
  const py = (v: number) => Tp + ps - v * ps;
  const ticks = [0, 0.25, 0.5, 0.75, 1];
  return (
    <svg width={w} height={h}>
      {ticks.map((t) => (
        <g key={t}>
          <line x1={L} x2={L + ps} y1={py(t)} y2={py(t)} stroke={t === 0 ? CH.axis : CH.grid} strokeWidth={2} />
          <T x={L - 12} y={py(t) + 6} anchor="end">
            {fmtID(t, 2)}
          </T>
          <T x={px(t)} y={Tp + ps + 30} anchor="middle">
            {fmtID(t, 2)}
          </T>
        </g>
      ))}
      <T x={L + ps / 2} y={h - 6} anchor="middle" size={16}>
        False positive rate
      </T>
      <line x1={px(0)} y1={py(0)} x2={px(1)} y2={py(1)} stroke={CH.axis} strokeWidth={3} strokeDasharray="10 9" />
      {models.map((m) => {
        const pts: string[] = [];
        for (let x = 0; x <= 1.0001; x += 0.01) pts.push(`${px(x)},${py(Math.pow(x, m.a))}`);
        return <polyline key={m.name} points={pts.join(' ')} fill="none" stroke={m.color} strokeWidth={4} strokeLinejoin="round" />;
      })}
    </svg>
  );
};
export const rocAuc = (a: number) => 1 / (a + 1);

/* ------------------------------------------------------------------ 15. KPI stat tiles */
export const StatTile: React.FC<{ label: string; value: string; delta: string; up: boolean; good: boolean; trend: number[] }> = ({ label, value, delta, up, good, trend }) => {
  const w = 268;
  const sh = 60;
  const mn = Math.min(...trend);
  const mx = Math.max(...trend);
  const pts = trend.map((v, i) => `${(i / (trend.length - 1)) * (w - 40)},${sh - 6 - ((v - mn) / (mx - mn || 1)) * (sh - 12)}`);
  const last = pts[pts.length - 1].split(',').map(Number);
  return (
    <div style={{ width: w, background: '#1C1C1C', borderRadius: 18, padding: '22px 20px 18px', boxSizing: 'border-box' }}>
      <div style={{ fontFamily: F.ui, fontSize: 17, color: CH.muted }}>{label}</div>
      <div style={{ fontFamily: F.ui, fontWeight: 700, fontSize: 52, color: CREAM, lineHeight: 1.1, marginTop: 6 }}>{value}</div>
      <div style={{ display: 'inline-flex', marginTop: 10, background: good ? C.teal : C.coral, border: `3px solid ${INK}`, borderRadius: 999, padding: '2px 12px', fontFamily: F.ui, fontWeight: 700, fontSize: 16, color: INK }}>
        {up ? '▲' : '▼'} {delta}
      </div>
      <svg width={w - 40} height={sh} style={{ marginTop: 14, display: 'block' }}>
        <polyline points={pts.join(' ')} fill="none" stroke={CH.other} strokeWidth={3} strokeLinejoin="round" strokeLinecap="round" />
        <circle cx={last[0]} cy={last[1]} r={7} fill={C.lime} stroke="#1C1C1C" strokeWidth={3} />
      </svg>
    </div>
  );
};

export { id };
