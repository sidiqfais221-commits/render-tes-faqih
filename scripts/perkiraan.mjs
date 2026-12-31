// Hitung perkiraan waktu batch penuh dari hasil tes 24 frame.
// Pemakaian:
//   node scripts/perkiraan.mjs <detik/frame murni> [startup detik] [total frame] [jumlah job]
// Contoh (angka contoh, ganti dengan hasil tes):
//   node scripts/perkiraan.mjs 2.5 20
//   node scripts/perkiraan.mjs 2.5 20 1231 8
const [perFrame, startup = 20, total = 1231, job = 8] = process.argv.slice(2).map(Number);
if (!perFrame || !(perFrame > 0)) {
  console.error('Pemakaian: node scripts/perkiraan.mjs <detik/frame murni> [startup detik] [total frame] [jumlah job]');
  process.exit(1);
}
const overheadPerJob = 60; // checkout + setup Node/Chrome + upload artifact, perkiraan kasar (detik)
const fmt = (detik) => detik < 90 ? `${detik.toFixed(0)} dtk` : `${(detik / 60).toFixed(1)} menit`;
console.log(`Input: ${perFrame} dtk/frame murni, startup ${startup} dtk, total ${total} frame`);
console.log(`1 job            : ${fmt(startup + perFrame * total)} render (+${fmt(overheadPerJob)} overhead)`);
for (const j of [...new Set([2, 4, 8, job])].sort((a, b) => a - b)) {
  const per = Math.ceil(total / j);
  console.log(`${j} job paralel   : ${per} frame/job, ${fmt(startup + perFrame * per)} render (+${fmt(overheadPerJob)} overhead)`);
}
console.log('Catatan: job paralel berjalan bersamaan, jadi waktu dinding = job terlama, bukan jumlahnya.');
