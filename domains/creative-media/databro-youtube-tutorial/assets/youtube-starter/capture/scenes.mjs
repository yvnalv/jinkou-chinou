// One function per recorded segment (EXAMPLE: the starter's "Analisis Data Pertama Kamu" tutorial).
// One segment = one voiceover take = one capture clip. Record segments separately so each clip maps to
// one take. Start JupyterLab first with scripts/start_jupyterlab.py (local, no account), and ask the
// creator before every recording session.
import { focusCell, newCell, openNotebook, runCell, typeCode } from './jupyter.mjs';

const LAB = process.env.LAB_URL ?? 'http://127.0.0.1:8899/lab/tree';

export const SCENES = {
  // Segment s3-code: read the CSV and describe it (the notebook starts empty; the CSV sits next to it).
  's3-code': async (d) => {
    await openNotebook(d, `${LAB}/analisis-pertama.ipynb`);
    await focusCell(d);
    await typeCode(d, "import pandas as pd\n\ndf = pd.read_csv('penjualan_contoh.csv')\ndf.describe()", { name: 'read-describe' });
    await d.hold(500);
    await runCell(d, { name: 'describe-output' });
    await d.hold(2500);
    await newCell(d);
    await typeCode(d, "df['harga'].max()", { name: 'max' });
    await runCell(d, { name: 'max-output' });
    await d.hold(2000);
  },
};
