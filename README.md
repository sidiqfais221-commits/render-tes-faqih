# Render Danau Nyos — GitHub Actions 8 job

Paket siap push ke repo publik. JANGAN push/picu sebelum sheet QC pra-batch
(output/sheet-qc-pra-batch-nyos.jpg) dinilai hope/faqih.

- Film: Kenapa Danau Ini Mengeluarkan Gas Mematikan?
- Total 2.244 frame @30fps, langkah 2 (efektif 15fps) = 1.122 frame genap 0..2242
- 8 job matrix, shard 0-6 = 141 frame, shard 7 = 135 frame
  (0-280, 282-562, 564-844, 846-1126, 1128-1408, 1410-1690, 1692-1972, 1974-2242)
- Perkiraan dari laju tes ±6,8 dtk/frame: shard terbesar ±16 menit render
  murni, ±18-20 menit termasuk checkout/startup/upload artifact.

Langkah (setelah sheet disetujui):
1. Push isi folder ini ke repo publik (root repo = folder ini).
2. Actions -> render-frame -> Run workflow. Default sudah Nyos:
   total 2244, langkah 2, job 8, jendela 3, project "project".
3. Unduh 8 artifact frame-shard-*, ekstrak ke shard-0/ ... shard-7/.
4. Gabung+verifikasi di lucky:
   python3 scripts/gabung-verifikasi.py --total 2244 --langkah 2 \
     --keluar frame-gabung shard-0 shard-1 shard-2 shard-3 shard-4 shard-5 shard-6 shard-7
5. Hapus artifact sesudah verifikasi (kuota artifact Free 500 MB).
   Frame 1.122 x ±300 KB = ±340 MB.
