// Tes kecepatan render animasi asli di runner GitHub (atau lokal).
// Render satu potongan film 24 detik: frame genap 0..718 (langkah 2, 360 frame,
// adegan S1 hook petir sampai S5), ukuran penuh 1080x1920, --jendela 3.
// Ukur: waktu total, startup (sampai frame pertama jadi), detik/frame murni sesudahnya,
// lalu perkiraan batch penuh 1.231 frame (1 job dan 8 job paralel).
// Hasil: hasil/potongan-24-detik/*.jpg, hasil/log-tes.txt,
//        hasil/ringkasan-tes.json, hasil/ringkasan-tes.md
// Mesin render (tools/render.mjs) tidak diubah; skrip ini hanya memanggilnya dan mengukur.
// Untuk uji asap lokal kecil: TES_FRAME="0,1300,2460" TES_JENDELA=1 node scripts/tes-render.mjs
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const AKAR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const HASIL = path.join(AKAR, 'hasil');
const KE = path.join(HASIL, 'potongan-24-detik');
fs.rmSync(KE, { recursive: true, force: true });
fs.mkdirSync(KE, { recursive: true });

const AWAL = 0, AKHIR = 718; // 24 detik @30fps, langkah 2 -> 360 frame
const frames = process.env.TES_FRAME
  ? process.env.TES_FRAME.split(',').map(Number)
  : Array.from({ length: (AKHIR - AWAL) / 2 + 1 }, (_, i) => AWAL + i * 2);
const jendela = Number(process.env.TES_JENDELA || 3);

const ukuranJpeg = (p) => {
  const b = fs.readFileSync(p);
  for (let i = 2; i < b.length - 9;) {
    if (b[i] !== 0xff) { i++; continue; }
    const m = b[i + 1], len = b.readUInt16BE(i + 2);
    if (m === 0xc0 || m === 0xc2) return { tinggi: b.readUInt16BE(i + 5), lebar: b.readUInt16BE(i + 7) };
    i += 2 + len;
  }
  return null;
};

const args = ['tools/render.mjs', '--cek', frames.join(','), '--ukuran', 'penuh', '--jendela', String(jendela), '--ke', KE];
console.log(`Tes potongan: ${frames.length} frame genap ${frames[0]}..${frames[frames.length - 1]}, --jendela ${jendela}\nnode ${args.join(' ')}`);
const t0 = Date.now();
let tFramePertama = 0, log = '';
const pantau = setInterval(() => {
  if (!tFramePertama && fs.readdirSync(KE).some((f) => f.endsWith('.jpg'))) tFramePertama = Date.now();
}, 250);
const p = spawn('node', args, { cwd: AKAR, env: process.env });
p.stdout.on('data', (d) => { log += d; process.stdout.write(d); });
p.stderr.on('data', (d) => { log += d; process.stderr.write(d); });
const kode = await new Promise((r) => { p.on('error', () => r(1)); p.on('exit', r); });
clearInterval(pantau);
const totalDetik = (Date.now() - t0) / 1000;
fs.writeFileSync(path.join(HASIL, 'log-tes.txt'), log);
if (kode !== 0) { console.error(`Render gagal, kode keluar ${kode}. Lihat hasil/log-tes.txt`); process.exit(1); }

const berkas = fs.readdirSync(KE).filter((f) => f.endsWith('.jpg')).sort();
const dims = berkas.map((f) => ({ berkas: f, ...ukuranJpeg(path.join(KE, f)), byte: fs.statSync(path.join(KE, f)).size }));
const startup = tFramePertama ? (tFramePertama - t0) / 1000 : 0;
// Murni: sesudah frame pertama, sisa frame dibagi sisa waktu (throughput gabungan --jendela).
const murni = berkas.length > 1 ? (totalDetik - startup) / (berkas.length - 1) : totalDetik;
const kotor = totalDetik / berkas.length;
const gpu = ((/GPU\s*:\s*(.+)/.exec(log) || [])[1] || '').trim();

const TOTAL = 1231, JOB = 8, perJob = Math.ceil(TOTAL / JOB);
const ringkas = {
  waktu: new Date().toISOString(), node: process.version, platform: `${process.platform} ${process.arch}`,
  gpu, jendela, frameDiminta: frames.length, frameJadi: berkas.length,
  rentang: `${frames[0]}..${frames[frames.length - 1]} langkah 2`,
  totalDetik: +totalDetik.toFixed(1), startupDetik: +startup.toFixed(1),
  detikPerFrameMurni: +murni.toFixed(2), detikPerFrameKotor: +kotor.toFixed(2),
  dimensiUnik: [...new Set(dims.map((d) => `${d.lebar}x${d.tinggi}`))],
  byteMin: Math.min(...dims.map((d) => d.byte)), byteMax: Math.max(...dims.map((d) => d.byte)),
  perkiraan: {
    totalFrame: TOTAL, job: JOB, framePerJob: perJob,
    satuJobMenit: +((startup + murni * TOTAL) / 60).toFixed(1),
    delapanJobMenit: +((startup + murni * perJob) / 60).toFixed(1),
    catatan: 'Perkiraan render saja; tambah ±1 menit/job untuk checkout/setup/upload artifact.',
  },
};
fs.writeFileSync(path.join(HASIL, 'ringkasan-tes.json'), JSON.stringify(ringkas, null, 1));

const md = `# Ringkasan tes render potongan 24 detik

- Waktu: ${ringkas.waktu}
- Node: ${ringkas.node} (${ringkas.platform}), --jendela ${jendela}
- GPU/renderer: ${gpu || '(tidak tercatat di log)'}
- Frame: ${berkas.length}/${frames.length} (genap ${ringkas.rentang}), dimensi ${ringkas.dimensiUnik.join(', ')}

| Ukuran | Nilai |
|---|---|
| Waktu total | ${totalDetik.toFixed(1)} dtk (${(totalDetik / 60).toFixed(1)} menit) |
| Startup (frame pertama jadi) | ±${startup.toFixed(1)} dtk |
| **Detik/frame murni** | **${murni.toFixed(2)}** |
| Detik/frame kotor (total/frame) | ${kotor.toFixed(2)} |

## Perkiraan batch penuh ${TOTAL} frame (langkah 2)

- 1 job: **±${ringkas.perkiraan.satuJobMenit} menit**
- ${JOB} job paralel (${perJob} frame/job): **±${ringkas.perkiraan.delapanJobMenit} menit**

${ringkas.perkiraan.catatan}
`;
fs.writeFileSync(path.join(HASIL, 'ringkasan-tes.md'), md);
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, md);
console.log('\n' + md);
