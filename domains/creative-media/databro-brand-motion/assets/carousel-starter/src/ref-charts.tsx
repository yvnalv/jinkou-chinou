/** Reference slides for the Databro chart kit (one 4:5 slide per chart type). */
import React from 'react';
import { Body, C, F, Headline, Slide } from './theme';
import { InkFilters } from './ink';
import {
  AreaChart,
  BoxPlots,
  CH,
  ColumnChart,
  ConfusionMatrix,
  CorrHeatmap,
  Donut,
  GroupedColumns,
  Histogram,
  Legend,
  LineChart,
  NormalCurve,
  RankBars,
  RocCurve,
  Scatter,
  SegmentBars,
  StatTile,
  pearson,
  rocAuc,
} from './charts';

const Ref: React.FC<{ n: string; name: string; when: string; spec: string; source?: string; children: React.ReactNode }> = ({ n, name, when, spec, source = 'data ilustrasi', children }) => (
  <Slide>
    <InkFilters />
    <div style={{ fontFamily: F.ui, fontWeight: 700, fontSize: 18, letterSpacing: '0.08em', color: C.teal }}>GRAFIK {n}</div>
    <Headline>{name}</Headline>
    <Body size={25}>
      <b style={{ color: C.lime }}>Kapan dipakai:</b> {when}
    </Body>
    <div style={{ marginTop: 30 }}>{children}</div>
    <div style={{ fontFamily: F.ui, fontSize: 15, color: CH.muted, marginTop: 10 }}>{source}</div>
    <div style={{ fontFamily: F.ui, fontSize: 16, lineHeight: 1.5, color: CH.muted, marginTop: 18 }}>{spec}</div>
  </Slide>
);

const pct = (v: number) => `${v}%`;
const id2 = (v: number) => v.toFixed(2).replace('.', ',');

export const Chart01: React.FC = () => (
  <Ref
    n="01"
    name="Line"
    when="perubahan dari waktu ke waktu atau per langkah (epoch, bulan, versi); maksimal 3 garis."
    spec="Garis 4px · titik akhir r9 dengan cincin canvas · label nilai di ujung garis · legenda untuk 2+ seri · satu callout lime untuk momen penting."
  >
    <LineChart
      x={['1', '2', '3', '4', '5', '6', '7', '8', '9', '10']}
      series={[
        { name: 'Train', color: CH.s1, values: [62, 71, 78, 83, 87, 90, 93, 95, 97, 98] },
        { name: 'Validation', color: CH.s2, values: [60, 68, 74, 78, 80, 81, 80, 78, 76, 74] },
      ]}
      yMax={100}
      yStep={25}
      fmt={pct}
      note={{ series: 1, index: 5, text: 'mulai overfit' }}
    />
  </Ref>
);

export const Chart02: React.FC = () => (
  <Ref n="02" name="Area" when="satu seri volume dari waktu ke waktu (pengguna, transaksi, traffic) saat yang penting itu besarnya, bukan cuma arahnya." spec="Garis teal 4px + wash 16% di bawahnya · tanpa legenda (satu seri) · titik puncak lime + callout.">
    <AreaChart
      x={['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']}
      values={[12, 14, 13, 17, 19, 18, 22, 26, 24, 29, 34, 41]}
      yMax={50}
      yStep={10}
      fmt={(v) => `${v}rb`}
      peakText="41rb pengguna"
    />
  </Ref>
);

export const Chart03: React.FC = () => (
  <Ref n="03" name="Column" when="membandingkan jumlah antar kategori yang sedikit (2 sampai 7), misalnya missing value per kolom." spec="Bar maks 48px, ujung data membulat 6px, dasar datar · satu warna teal · satu bar penting jadi lime · nilai di atas bar.">
    <ColumnChart
      data={[
        { label: 'usia', value: 12 },
        { label: 'kota', value: 5 },
        { label: 'gaji', value: 340 },
        { label: 'email', value: 88 },
        { label: 'telepon', value: 410 },
      ]}
      yMax={500}
      yStep={100}
      hi={4}
    />
  </Ref>
);

export const Chart04: React.FC = () => (
  <Ref n="04" name="Ranking" when="urutan dari terbesar ke terkecil, label panjang, misalnya feature importance atau top tools." spec="Bar horizontal diurutkan · label kiri, nilai di ujung bar · peringkat 1 lime, sisanya teal · 4 sampai 10 baris.">
    <RankBars
      data={[
        { label: 'tenure', value: 0.31 },
        { label: 'monthly_charges', value: 0.24 },
        { label: 'contract_type', value: 0.18 },
        { label: 'support_calls', value: 0.12 },
        { label: 'age', value: 0.08 },
        { label: 'gender', value: 0.02 },
      ]}
      max={0.35}
      fmt={id2}
    />
  </Ref>
);

export const Chart05: React.FC = () => (
  <Ref n="05" name="Grouped Column" when="dua atau tiga ukuran per kategori yang mau dibandingkan berdampingan, misalnya akurasi train vs test per model." spec="Seri berurutan teal, lavender, lime · celah 4px antar bar dalam grup · legenda wajib · nilai kecil di atas tiap bar.">
    <GroupedColumns
      groups={['LogReg', 'Random Forest', 'XGBoost', 'Neural Net']}
      series={[
        { name: 'Train', color: CH.s1, values: [86, 99, 95, 97] },
        { name: 'Test', color: CH.s2, values: [84, 81, 90, 85] },
      ]}
      yMax={100}
      yStep={25}
      fmt={pct}
    />
  </Ref>
);

export const Chart06: React.FC = () => (
  <Ref n="06" name="100% Segmented" when="komposisi bagian dari satu keseluruhan, terutama yang dibandingkan antar baris (split train/val/test, proporsi kelas)." spec="Blok terisi tinggi 56px, celah 4px · persen di dalam blok kalau muat (teks ink), kalau nggak muat cukup di legenda · maks 6 bagian.">
    <SegmentBars
      parts={[
        { name: 'Train', color: CH.s1 },
        { name: 'Validation', color: CH.s2 },
        { name: 'Test', color: CH.s3 },
      ]}
      rows={[
        { label: 'Umum', values: [70, 15, 15] },
        { label: 'Data kecil', values: [60, 20, 20] },
        { label: 'Data besar', values: [98, 1, 1] },
      ]}
    />
  </Ref>
);

export const Chart07: React.FC = () => (
  <Ref n="07" name="Donut" when="satu keseluruhan dengan 3 sampai 5 bagian yang bedanya jelas; kalau nilainya mirip, pakai Ranking. Dua bagian aja? Pakai stat tile." spec="Celah 5px antar irisan · angka total di tengah · legenda kanan dengan persen · maks 5 irisan, sisanya 'Lainnya' abu-abu.">
    <Donut
      parts={[
        { name: 'Positif', value: 46, color: CH.s1 },
        { name: 'Netral', value: 31, color: CH.s2 },
        { name: 'Negatif', value: 23, color: CH.s3 },
      ]}
      center="12.400"
      centerLabel="ulasan"
    />
  </Ref>
);

const histBins = [3, 9, 18, 26, 21, 14, 8, 5, 3, 2];
const histMean = histBins.reduce((a, c, i) => a + c * (5 + i * 2), 0) / histBins.reduce((a, b) => a + b, 0);
export const Chart08: React.FC = () => (
  <Ref n="08" name="Histogram" when="bentuk sebaran satu variabel angka: miring, normal, ada ekor panjang." spec="Bin rapat dengan celah 4px · satu warna teal · garis referensi lime putus-putus untuk mean atau median + callout · label sumbu x wajib.">
    <Histogram bins={histBins} x0={4} step={2} yMax={30} yStep={10} mean={histMean} meanText={`mean ${histMean.toFixed(1).replace('.', ',')} jt`} xLabel="Gaji per bulan (juta Rp)" />
  </Ref>
);

export const Chart09: React.FC = () => (
  <Ref n="09" name="Box Plot" when="membandingkan sebaran, median, dan outlier antar 2 sampai 5 kelompok." spec="Kotak terisi warna kategori, garis median warna canvas 5px · whisker cream 4px · outlier titik terisi dengan cincin canvas.">
    <BoxPlots
      yLabel="Lama kirim (hari)"
      yMin={0}
      yMax={10}
      yStep={2}
      groups={[
        { name: 'Kurir A', color: CH.s1, min: 1, q1: 2, med: 2.6, q3: 3.4, max: 4.6, out: [6.2, 7] },
        { name: 'Kurir B', color: CH.s2, min: 1.5, q1: 3, med: 4, q3: 5, max: 7.2, out: [9] },
        { name: 'Kurir C', color: CH.s3, min: 0.8, q1: 1.6, med: 2, q3: 2.6, max: 3.8, out: [5.4] },
      ]}
    />
  </Ref>
);

const rng = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};
const r = rng(21);
const scatterPts: [number, number][] = Array.from({ length: 42 }, () => {
  const x = 30 + r() * 170;
  const y = 120 + x * 7.5 + (r() - 0.5) * 520;
  return [Math.round(x), Math.round(y)];
});
const rVal = pearson(scatterPts);
export const Chart10: React.FC = () => (
  <Ref n="10" name="Scatter + Trend" when="hubungan dua variabel angka, korelasi, atau sebelum regresi." spec="Titik teal r8 dengan cincin canvas 3px · garis tren lime 4px · nilai r dihitung dari datanya sendiri, bukan ditebak.">
    <Scatter pts={scatterPts} xMax={210} yMax={2000} xStep={50} yStep={500} xLabel="Luas bangunan (m²)" yLabel="Harga (juta Rp)" rText={`r = ${rVal.toFixed(2).replace('.', ',')}`} />
  </Ref>
);

export const Chart11: React.FC = () => (
  <Ref n="11" name="Correlation Heatmap" when="korelasi antar banyak variabel sekaligus, sebelum feature selection." spec="Diverging: coral (negatif), abu-abu (nol), teal (positif) · angka di tiap sel (teks ink di sel terang) · legenda skala wajib.">
    <CorrHeatmap
      cell={100}
      labels={['luas', 'kamar', 'umur', 'jarak', 'harga']}
      m={[
        [1, 0.82, -0.1, 0.05, 0.87],
        [0.82, 1, -0.05, 0.02, 0.71],
        [-0.1, -0.05, 1, 0.3, -0.42],
        [0.05, 0.02, 0.3, 1, -0.58],
        [0.87, 0.71, -0.42, -0.58, 1],
      ]}
    />
  </Ref>
);

export const Chart12: React.FC = () => (
  <Ref
    n="12"
    name="Confusion Matrix"
    when="hasil model klasifikasi: berapa yang benar, salah alarm, dan kelewat."
    spec="Tile terisi: teal benar, coral salah (selalu dengan label TN/FP/FN/TP) · angka besar format Indonesia · tambahkan precision dan recall di bawahnya."
    source="Data asli: Credit Card Fraud (ULB, Kaggle), Logistic Regression, test 25% (seri Precision vs Recall Databro)"
  >
    <ConfusionMatrix tn={71065} fp={14} fn={47} tp={76} neg="normal" pos="fraud" />
    <div style={{ display: 'flex', gap: 14, marginTop: 20, marginLeft: 210 }}>
      <span style={{ fontFamily: F.ui, fontWeight: 700, fontSize: 18, color: '#111', background: C.lime, border: '3px solid #111', borderRadius: 999, padding: '3px 14px' }}>Precision 84,4%</span>
      <span style={{ fontFamily: F.ui, fontWeight: 700, fontSize: 18, color: '#111', background: C.lime, border: '3px solid #111', borderRadius: 999, padding: '3px 14px' }}>Recall 61,8%</span>
    </div>
  </Ref>
);

export const Chart13: React.FC = () => (
  <Ref n="13" name="Distribution Curve" when="konsep distribusi (normal, z-score, interval) dan area di bawah kurva." spec="Kurva cream 4px · area berlapis: ±1σ teal, ±2σ lavender · label persen pakai pill · sumbu pakai μ dan σ." source="Fundamental statistik: 68,3% data dalam ±1σ, 95,4% dalam ±2σ">
    <NormalCurve />
  </Ref>
);

const models = [
  { name: 'Model A', color: CH.s1, a: 0.15 },
  { name: 'Model B', color: CH.s2, a: 0.4 },
];
export const Chart14: React.FC = () => (
  <Ref n="14" name="ROC / PR Curve" when="membandingkan model klasifikasi di semua threshold; untuk data imbalanced, versi PR curve." spec="Kurva 4px per model · garis acak abu-abu putus-putus · legenda dengan AUC (dihitung dari kurvanya) · area plot persegi.">
    <div style={{ display: 'flex', gap: 30, alignItems: 'flex-start' }}>
      <RocCurve models={models} />
      <div style={{ paddingTop: 40 }}>
        <Legend vertical items={models.map((m) => ({ name: `${m.name} · AUC ${rocAuc(m.a).toFixed(2).replace('.', ',')}`, color: m.color, kind: 'line' as const }))} />
        <div style={{ fontFamily: F.ui, fontSize: 17, lineHeight: 1.5, color: CH.muted, marginTop: 30, width: 250 }}>
          Garis putus-putus = tebak acak (AUC 0,50). Makin dekat ke pojok kiri atas, makin bagus.
        </div>
      </div>
    </div>
  </Ref>
);

export const Chart15: React.FC = () => (
  <Ref n="15" name="Stat Tiles" when="satu angka yang jadi cerita (KPI, metrik utama); juga pengganti pie 2 bagian atau bar tunggal." spec="Angka besar Poppins 700 · pill perubahan: teal kalau membaik, coral kalau memburuk (arah + label, bukan warna saja) · sparkline abu-abu, titik terakhir lime.">
    <div style={{ display: 'flex', gap: 30 }}>
      <StatTile label="Akurasi model" value="94,2%" delta="1,8 poin" up good trend={[88, 89, 90, 90.5, 91, 92, 92.4, 93, 93.6, 94.2]} />
      <StatTile label="Latency p95" value="120 ms" delta="35 ms" up={false} good trend={[190, 182, 176, 170, 160, 151, 140, 133, 125, 120]} />
      <StatTile label="Data drift" value="0,21" delta="0,06" up good={false} trend={[0.1, 0.11, 0.1, 0.12, 0.13, 0.15, 0.16, 0.18, 0.2, 0.21]} />
    </div>
  </Ref>
);

export const CHARTS = [Chart01, Chart02, Chart03, Chart04, Chart05, Chart06, Chart07, Chart08, Chart09, Chart10, Chart11, Chart12, Chart13, Chart14, Chart15];
