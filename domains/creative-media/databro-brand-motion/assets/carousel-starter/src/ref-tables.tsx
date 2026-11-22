/** Reference slides for the six Databro table styles (one 4:5 slide each). */
import React from 'react';
import { Body, C, F, Headline, Slide } from './theme';
import { CREAM_DIM, InkFilters } from './ink';
import { CheckMatrix, DataFrameTable, GridTable, MetricTable, PaperTable, TileTable } from './tables';

const Ref: React.FC<{ id: string; name: string; when: string; spec: string; children: React.ReactNode }> = ({ id, name, when, spec, children }) => (
  <Slide>
    <InkFilters />
    <div style={{ fontFamily: F.ui, fontWeight: 700, fontSize: 18, letterSpacing: '0.08em', color: C.teal }}>TABEL {id}</div>
    <Headline>{name}</Headline>
    <Body size={25}>
      <b style={{ color: C.lime }}>Kapan dipakai:</b> {when}
    </Body>
    <div style={{ marginTop: 34 }}>{children}</div>
    <div style={{ fontFamily: F.ui, fontSize: 16, lineHeight: 1.5, color: C.muted, marginTop: 30 }}>{spec}</div>
  </Slide>
);

const CMP: React.ReactNode[][] = [
  ['Yang disimpan', 'Baris dan kolom: judul, artis, tahun', 'Vector + data asli + metadata'],
  ['Cara nyari', 'WHERE / LIKE, kata harus sama persis', 'Cari vector yang posisinya paling dekat'],
  ['Cocok buat', 'Harga, tanggal, ID, nomor invoice', 'Rekomendasi, semantic search, RAG'],
];

export const TableA: React.FC = () => (
  <Ref
    id="A"
    name="Grid"
    when="default buat perbandingan teks 2 sampai 4 kolom, definisi, dan ringkasan."
    spec="Header teal #03DAC6 + teks ink bold · garis sel 2px putih · kolom label lavender bold · teks isi putih Poppins 19px."
  >
    <GridTable head={['', 'Database biasa', 'Vector database']} rows={CMP} />
  </Ref>
);

export const TableB: React.FC = () => (
  <Ref
    id="B"
    name="Tile"
    when="perbandingan pendek gaya versus, terutama kalau ada satu kolom pemenang yang mau ditonjolkan."
    spec="Tiap sel jadi tile terisi, gap 8px, tanpa garis · header tile dim cream vs teal · label tile lavender · kolom pemenang tint teal."
  >
    <TileTable
      head={[
        { label: 'Database biasa', bg: CREAM_DIM },
        { label: 'Vector database', bg: C.teal },
      ]}
      rows={CMP}
      winCol={2}
    />
  </Ref>
);

export const TableC: React.FC = () => (
  <Ref
    id="C"
    name="Paper"
    when="tabel yang berperan sebagai objek: lembar kerja, dokumen, hasil cetak, atau tabel di dalam scene."
    spec="Kartu cream dengan tepi ink wobble · grid ink 2.5px · header teal, kolom pertama dim cream · semua teks ink."
  >
    <PaperTable head={['Aspek', 'Database biasa', 'Vector database']} rows={CMP} />
  </Ref>
);

export const TableD: React.FC = () => (
  <Ref
    id="D"
    name="DataFrame"
    when="data asli atau contoh dataset (df.head()), angka banyak, dan satu baris yang mau disorot."
    spec="Gaya notebook: header #262624, baris selang-seling #1F1F1E / #191918, garis #3B3B39 · JetBrains Mono, angka rata kanan · baris sorotan lime."
  >
    <DataFrameTable
      colW="56px 1.6fr 1.1fr 0.9fr 0.9fr"
      head={['judul', 'genre', 'tempo', 'skor']}
      numeric={[2, 3]}
      rows={[
        ['Indie akustik pelan', 'indie', 92, '0.91'],
        ['Lo-fi instrumental', 'lo-fi', 85, '0.88'],
        ['City pop santai', 'city pop', 104, '0.85'],
        ['Dance pop malam', 'dance', 124, '0.42'],
        ['Metal keras', 'metal', 168, '0.14'],
      ]}
      highlight={0}
      caption="5 rows × 4 columns · data ilustrasi"
    />
  </Ref>
);

export const TableE: React.FC = () => (
  <Ref
    id="E"
    name="Metric"
    when="angka hasil eksperimen atau benchmark: skor model, recall, akurasi, latency relatif."
    spec="Grid A + bar terisi teal di tiap sel · nilai terbaik per kolom jadi pill lime dan bar lime · selalu tulis sumber atau 'ilustrasi'."
  >
    <MetricTable
      head={['Model', 'Accuracy', 'Precision', 'Recall']}
      rows={[
        { label: 'Logistic Reg.', values: [0.91, 0.84, 0.62] },
        { label: 'Random Forest', values: [0.94, 0.9, 0.71] },
        { label: 'XGBoost', values: [0.95, 0.88, 0.78] },
      ]}
      best={[2, 1, 2]}
    />
    <div style={{ fontFamily: F.ui, fontSize: 15, color: C.muted, marginTop: 10 }}>angka ilustrasi</div>
  </Ref>
);

export const TableF: React.FC = () => (
  <Ref
    id="F"
    name="Check Matrix"
    when="fitur vs pilihan (tool, metode, library): bisa, nggak bisa, atau nggak relevan."
    spec="Tile seperti B · header warna per opsi · badge terisi: teal ✓ bisa, coral ✗ nggak, abu-abu (strip) nggak relevan · selalu ada legenda."
  >
    <CheckMatrix
      head={[
        { label: 'Exact search', bg: CREAM_DIM },
        { label: 'HNSW', bg: C.teal },
        { label: 'IVFFlat', bg: C.lav },
      ]}
      rows={[
        { label: 'Recall sempurna', marks: ['yes', 'no', 'no'] },
        { label: 'Cepat di jutaan data', marks: ['no', 'yes', 'yes'] },
        { label: 'Build index cepat', marks: ['na', 'no', 'yes'] },
        { label: 'Hemat memori', marks: ['na', 'no', 'yes'] },
      ]}
    />
    <div style={{ fontFamily: F.ui, fontSize: 15, color: C.muted, marginTop: 12 }}>
      Perbandingan HNSW vs IVFFlat dari README pgvector · exact search = tanpa index
    </div>
  </Ref>
);
