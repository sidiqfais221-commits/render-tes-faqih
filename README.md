# Render Gurita Mimik — GitHub Actions 8 job

Paket siap push ke repo publik. JANGAN push/picu sebelum sheet QC pra-batch
(output/sheet-qc-pra-batch-gurita.jpg) + thumbnail dinilai hope/faqih.

- Film: Kenapa Gurita Ini Berubah Jadi Ular Laut? (Fakta Seru)
- Total 2,518 frame @30fps, langkah 2 (efektif 15fps)
  = 1,259 frame genap 0..2516
- 8 job matrix, tiap shard ±158 frame
- Workflow mode --cek daftar frame genap per shard --ukuran penuh.
  JANGAN ganti ke --rentang: mode itu memeriksa ffmpeg dan mati di runner
  ubuntu-latest tanpa ffmpeg (pelajaran Danau Nyos).

Langkah (setelah sheet disetujui):
1. Push isi paket ini ke repo publik (root repo = isi paket).
2. Actions -> render-frame -> Run workflow. Default: total 2518,
   langkah 2, job 8, jendela 3, project "project".
3. Unduh 8 artifact frame-shard-*, ekstrak ke shard-0/ ... shard-7/.
4. Gabung+verifikasi di lucky:
   python3 scripts/gabung-verifikasi.py --total 2518 --langkah 2 \
     --keluar frame-gabung shard-0 shard-1 shard-2 shard-3 shard-4 shard-5 shard-6 shard-7
5. Hapus artifact sesudah verifikasi (kuota artifact Free 500 MB).
6. Hope rakit final + QC akhir + upload. Lucky tidak upload.
