# Render Mary Celeste — GitHub Actions 8 job

Paket siap push ke repo publik. JANGAN push/picu sebelum sheet QC pra-batch
(output/sheet-qc-pra-batch-mary.jpg) dinilai hope/faqih.

- Film: Why Was This Ship Sailing With No One Aboard? (Weird Facts Daily)
- Total 2.431 frame @30fps (81,04 dtk), langkah 2 (efektif 15fps)
  = 1.216 frame genap 0..2430
- 8 job matrix, tiap shard 152 frame
  (0-302, 304-606, 608-910, 912-1214, 1216-1518, 1520-1822, 1824-2126, 2128-2430)
- Workflow mode --cek daftar frame genap per shard --ukuran penuh.
  JANGAN ganti ke --rentang: mode itu memeriksa ffmpeg dan mati di runner
  ubuntu-latest tanpa ffmpeg (pelajaran Danau Nyos run 52986130059/52989829293).

Langkah (setelah sheet disetujui):
1. Push isi folder ini ke repo publik (root repo = folder ini).
2. Actions -> render-frame -> Run workflow. Default sudah Mary Celeste:
   total 2431, langkah 2, job 8, jendela 3, project "project".
3. Unduh 8 artifact frame-shard-*, ekstrak ke shard-0/ ... shard-7/.
4. Gabung+verifikasi di lucky:
   python3 scripts/gabung-verifikasi.py --total 2431 --langkah 2 \
     --keluar frame-gabung shard-0 shard-1 shard-2 shard-3 shard-4 shard-5 shard-6 shard-7
5. Hapus artifact sesudah verifikasi (kuota artifact Free 500 MB).
