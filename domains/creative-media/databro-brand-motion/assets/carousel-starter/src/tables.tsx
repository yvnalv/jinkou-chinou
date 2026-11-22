/**
 * Databro table styles (Ink & Fill compatible). Every table is a real grid with a filled header.
 *   GridTable      A  teal header, 2px white cell borders (the published Databro table)
 *   TileTable      B  every cell a filled rounded tile, no lines
 *   PaperTable     C  printed on a cream ink card (table as an object)
 *   DataFrameTable D  notebook zebra rows, mono numbers, one highlighted row
 *   MetricTable    E  grid with filled bars and a lime pill for the best value
 *   CheckMatrix    F  filled check / cross / not-applicable badges
 */
import React from 'react';
import { LuCheck, LuMinus, LuX } from 'react-icons/lu';
import { C, F } from './theme';
import { CREAM, CREAM_DIM, INK, InkCard, InkPill } from './ink';

type Cell = React.ReactNode;
const cellFont = (size = 19, weight = 500): React.CSSProperties => ({ fontFamily: F.ui, fontSize: size, fontWeight: weight, lineHeight: 1.3 });

/* ---------------- A: Grid ---------------- */
export const GridTable: React.FC<{ head: string[]; rows: Cell[][]; colW?: string }> = ({ head, rows, colW = '180px 1fr 1fr' }) => (
  <div style={{ display: 'grid', gridTemplateColumns: colW, border: `2px solid ${C.white}` }}>
    {head.map((h, i) => (
      <div
        key={`h${i}`}
        style={{
          ...cellFont(19, 700),
          background: i === 0 && !h ? 'transparent' : C.teal,
          color: INK,
          padding: '14px 16px',
          borderRight: i < head.length - 1 ? `2px solid ${C.white}` : undefined,
          borderBottom: `2px solid ${C.white}`,
        }}
      >
        {h}
      </div>
    ))}
    {rows.map((r, ri) =>
      r.map((c, ci) => (
        <div
          key={`${ri}-${ci}`}
          style={{
            ...cellFont(19, ci === 0 ? 700 : 500),
            color: ci === 0 ? C.lav : C.white,
            padding: '14px 16px',
            borderRight: ci < r.length - 1 ? `2px solid ${C.white}` : undefined,
            borderBottom: ri < rows.length - 1 ? `2px solid ${C.white}` : undefined,
          }}
        >
          {c}
        </div>
      )),
    )}
  </div>
);

/* ---------------- B: Tile ---------------- */
export const TileTable: React.FC<{ head: { label: string; bg: string }[]; rows: Cell[][]; winCol?: number; colW?: string }> = ({
  head,
  rows,
  winCol,
  colW = '180px 1fr 1fr',
}) => (
  <div style={{ display: 'grid', gridTemplateColumns: colW, gap: 8 }}>
    <div />
    {head.map((h) => (
      <div key={h.label} style={{ ...cellFont(19, 700), background: h.bg, color: INK, borderRadius: 12, padding: '12px 16px' }}>
        {h.label}
      </div>
    ))}
    {rows.map((r, ri) =>
      r.map((c, ci) => (
        <div
          key={`${ri}-${ci}`}
          style={{
            ...cellFont(19, ci === 0 ? 700 : 500),
            background: ci === 0 ? C.lav : ci === winCol ? 'rgba(3, 218, 198, 0.18)' : '#1E1E1E',
            color: ci === 0 ? INK : C.white,
            borderRadius: 12,
            padding: '14px 16px',
          }}
        >
          {c}
        </div>
      )),
    )}
  </div>
);

/* ---------------- C: Paper ---------------- */
export const PaperTable: React.FC<{ head: string[]; rows: Cell[][]; colW?: string; title?: string }> = ({ head, rows, colW = '170px 1fr 1fr', title }) => (
  <InkCard pad="18px 20px 20px">
    {title ? <div style={{ ...cellFont(20, 700), color: INK, marginBottom: 12 }}>{title}</div> : null}
    <div style={{ display: 'grid', gridTemplateColumns: colW, border: `2.5px solid ${INK}`, borderRadius: 10, overflow: 'hidden' }}>
      {head.map((h, i) => (
        <div
          key={`h${i}`}
          style={{
            ...cellFont(18, 700),
            background: i === 0 ? CREAM_DIM : C.teal,
            color: INK,
            padding: '12px 14px',
            borderRight: i < head.length - 1 ? `2.5px solid ${INK}` : undefined,
            borderBottom: `2.5px solid ${INK}`,
          }}
        >
          {h}
        </div>
      ))}
      {rows.map((r, ri) =>
        r.map((c, ci) => (
          <div
            key={`${ri}-${ci}`}
            style={{
              ...cellFont(18, ci === 0 ? 700 : 500),
              color: INK,
              padding: '12px 14px',
              borderRight: ci < r.length - 1 ? `2.5px solid ${INK}` : undefined,
              borderBottom: ri < rows.length - 1 ? `2.5px solid ${INK}` : undefined,
            }}
          >
            {c}
          </div>
        )),
      )}
    </div>
  </InkCard>
);

/* ---------------- D: DataFrame ---------------- */
const DF = { body: '#1F1F1E', alt: '#191918', head: '#262624', rule: '#3B3B39', text: '#FAF9F5' };
export const DataFrameTable: React.FC<{
  head: string[];
  rows: (string | number)[][];
  numeric?: number[];
  highlight?: number;
  caption?: string;
  colW: string;
}> = ({ head, rows, numeric = [], highlight, caption, colW }) => (
  <div>
    <div style={{ border: `2px solid ${DF.rule}`, borderRadius: 14, overflow: 'hidden' }}>
      <div style={{ display: 'grid', gridTemplateColumns: colW, background: DF.head }}>
        {['', ...head].map((h, i) => (
          <div
            key={i}
            style={{
              fontFamily: F.mono,
              fontWeight: 700,
              fontSize: 17,
              color: DF.text,
              padding: '12px 14px',
              textAlign: numeric.includes(i - 1) ? 'right' : 'left',
              borderBottom: `2px solid ${DF.rule}`,
            }}
          >
            {h}
          </div>
        ))}
      </div>
      {rows.map((r, ri) => {
        const hl = ri === highlight;
        return (
          <div
            key={ri}
            style={{
              display: 'grid',
              gridTemplateColumns: colW,
              background: hl ? 'rgba(193, 255, 114, 0.12)' : ri % 2 ? DF.alt : DF.body,
              borderBottom: ri < rows.length - 1 ? `1.5px solid ${DF.rule}` : undefined,
              boxShadow: hl ? `inset 6px 0 0 ${C.lime}` : undefined,
            }}
          >
            {[ri, ...r].map((c, ci) => (
              <div
                key={ci}
                style={{
                  fontFamily: F.mono,
                  fontWeight: ci === 0 ? 400 : 500,
                  fontSize: 17,
                  color: ci === 0 ? '#8E8E93' : hl ? C.lime : DF.text,
                  padding: '11px 14px',
                  textAlign: numeric.includes(ci - 1) ? 'right' : 'left',
                  fontVariantLigatures: 'none',
                }}
              >
                {c}
              </div>
            ))}
          </div>
        );
      })}
    </div>
    {caption ? <div style={{ fontFamily: F.mono, fontSize: 15, color: '#8E8E93', marginTop: 10 }}>{caption}</div> : null}
  </div>
);

/* ---------------- E: Metric ---------------- */
export const MetricTable: React.FC<{ head: string[]; rows: { label: string; values: number[] }[]; best: number[]; fmt?: (v: number) => string }> = ({
  head,
  rows,
  best,
  fmt = (v) => `${Math.round(v * 100)}%`,
}) => {
  const cols = head.length;
  const colW = `200px repeat(${cols - 1}, 1fr)`;
  return (
    <div style={{ display: 'grid', gridTemplateColumns: colW, border: `2px solid ${C.white}` }}>
      {head.map((h, i) => (
        <div
          key={i}
          style={{
            ...cellFont(19, 700),
            background: i === 0 ? 'transparent' : C.teal,
            color: i === 0 ? C.white : INK,
            padding: '14px 16px',
            borderRight: i < cols - 1 ? `2px solid ${C.white}` : undefined,
            borderBottom: `2px solid ${C.white}`,
          }}
        >
          {h}
        </div>
      ))}
      {rows.map((r, ri) => (
        <React.Fragment key={r.label}>
          <div
            style={{
              ...cellFont(19, 700),
              color: C.lav,
              padding: '14px 16px',
              borderRight: `2px solid ${C.white}`,
              borderBottom: ri < rows.length - 1 ? `2px solid ${C.white}` : undefined,
              display: 'flex',
              alignItems: 'center',
            }}
          >
            {r.label}
          </div>
          {r.values.map((v, vi) => {
            const isBest = best[vi] === ri;
            return (
              <div
                key={vi}
                style={{
                  padding: '12px 16px',
                  borderRight: vi < r.values.length - 1 ? `2px solid ${C.white}` : undefined,
                  borderBottom: ri < rows.length - 1 ? `2px solid ${C.white}` : undefined,
                }}
              >
                <div style={{ height: 40, display: 'flex', alignItems: 'center' }}>
                  {isBest ? (
                    <InkPill bg={C.lime} size={18}>
                      {fmt(v)}
                    </InkPill>
                  ) : (
                    <span style={{ ...cellFont(19, 600), color: C.white }}>{fmt(v)}</span>
                  )}
                </div>
                <div style={{ height: 10, borderRadius: 5, background: '#2A2A2A', marginTop: 10 }}>
                  <div style={{ width: `${v * 100}%`, height: '100%', borderRadius: 5, background: isBest ? C.lime : C.teal }} />
                </div>
              </div>
            );
          })}
        </React.Fragment>
      ))}
    </div>
  );
};

/* ---------------- F: Check matrix ---------------- */
type Mark = 'yes' | 'no' | 'na';
const Badge: React.FC<{ m: Mark }> = ({ m }) => {
  const s = { yes: { bg: C.teal, Icon: LuCheck }, no: { bg: C.coral, Icon: LuX }, na: { bg: '#5E5E5E', Icon: LuMinus } }[m];
  return (
    <div
      style={{
        width: 44,
        height: 44,
        borderRadius: 22,
        background: s.bg,
        border: `3px solid ${INK}`,
        boxSizing: 'border-box',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <s.Icon size={24} color={INK} strokeWidth={3.2} />
    </div>
  );
};

export const CheckMatrix: React.FC<{ head: { label: string; bg: string }[]; rows: { label: string; marks: Mark[] }[]; colW?: string }> = ({
  head,
  rows,
  colW = '260px repeat(3, 1fr)',
}) => (
  <div style={{ display: 'grid', gridTemplateColumns: colW, gap: 8 }}>
    <div />
    {head.map((h) => (
      <div
        key={h.label}
        style={{ ...cellFont(18, 700), background: h.bg, color: INK, borderRadius: 12, padding: '12px 10px', textAlign: 'center' }}
      >
        {h.label}
      </div>
    ))}
    {rows.map((r) => (
      <React.Fragment key={r.label}>
        <div style={{ ...cellFont(18, 700), background: C.lav, color: INK, borderRadius: 12, padding: '14px 16px', display: 'flex', alignItems: 'center' }}>
          {r.label}
        </div>
        {r.marks.map((m, i) => (
          <div key={i} style={{ background: '#1E1E1E', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '10px 0' }}>
            <Badge m={m} />
          </div>
        ))}
      </React.Fragment>
    ))}
  </div>
);

export { CREAM };
