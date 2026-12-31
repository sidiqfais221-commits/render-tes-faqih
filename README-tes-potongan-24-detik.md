# Tes render potongan 24 detik di GitHub Actions

Tujuan: mengukur kecepatan render animasi asli (project Petir Catatumbo) di runner
GitHub, sebelum memutuskan batch penuh 1.231 frame jalan di sana atau tidak.
Tesnya satu potongan saja, tidak banyak-banyak: **24 detik pertama film,
frame genap 0..718 langkah 2 = 360 frame, ukuran penuh 1080×1920, `--jendela 3`**
(adegan S1 hook petir sampai S5). Mesin render tidak diubah.

Repo tujuan: `sidiqfais221-commits/render-tes-faqih` (publik).
Tidak ada token/rahasia di paket ini, dan token jangan pernah dikirim lewat chat.

## Isi paket (semua file ini yang di-push, struktur dipertahankan)

```
.github/workflows/render-tes-animasi.yml   workflow tes (jalan manual)
.gitignore
film.json  qc.json  cast.js  main-character.js
tools/render.mjs                            mesin render (tidak diubah)
web/                                        seluruh isi project (story, world, tekstur, font)
scripts/tes-render.mjs                      render potongan + ukur waktu + ringkasan
scripts/perkiraan.mjs                       hitung perkiraan dari detik/frame hasil tes
README-tes-potongan-24-detik.md             file ini
```

Ukuran paket ±11 MB, wajar untuk push biasa. Folder `hasil/` jangan di-push
(sudah masuk `.gitignore`); hasil tes datang sebagai artifact dari GitHub.

## Langkah push — salin-tempel satu per satu

Jalankan di komputer yang sudah login GitHub sebagai pemilik repo
(cek dulu: `gh auth status` harus menunjukkan akun `sidiqfais221-commits`;
kalau belum login, jalankan `gh auth login` dan ikuti petunjuk di layar —
login lewat browser, bukan token di chat).

1. Masuk ke folder paket ini (folder yang berisi `.github`, `web`, `tools`):

   ```
   cd tes-potongan-24-detik
   ```

2. Jadikan repo git dan commit semua file:

   ```
   git init -b main
   git add .
   git commit -m "Tes render potongan 24 detik Catatumbo"
   ```

3. Sambungkan ke repo tujuan dan push:

   ```
   git remote add origin https://github.com/sidiqfais221-commits/render-tes-faqih.git
   git push -u origin main
   ```

   Kalau repo di GitHub sudah berisi file (mis. README bawaan) dan push ditolak,
   tarik dulu lalu push lagi:

   ```
   git pull --rebase origin main
   git push -u origin main
   ```

Alternatif tanpa git: buka repo di github.com → **Add file → Upload files** →
seret semua isi folder paket (termasuk folder `.github`) → **Commit changes**.
Catatan: upload lewat web kadang melewatkan folder yang diawali titik;
pastikan `.github/workflows/render-tes-animasi.yml` benar-benar ada di repo,
kalau tidak, buat manual lewat **Add file → Create new file**, ketik nama
`.github/workflows/render-tes-animasi.yml`, lalu tempel isi file workflow-nya.

## Cara menjalankan tes

1. Buka repo `sidiqfais221-commits/render-tes-faqih` di github.com.
2. Klik tab **Actions**.
3. Di daftar kiri, klik **Tes render potongan 24 detik**.
4. Klik tombol **Run workflow** → **Run workflow** (branch `main`).
5. Tunggu sampai run selesai (tanda centang hijau). Lamanya tergantung
   kecepatan runner — justru itu yang diukur; batas job 120 menit.

Workflow-nya: checkout → setup Node 20 → cek Chrome runner (kalau tidak ada,
pasang Chromium) → `node scripts/tes-render.mjs` → upload artifact.

## Cara membaca hasil

1. Klik run yang selesai di tab **Actions**.
2. Di halaman run, bagian **Summary** langsung menampilkan ringkasan:
   waktu total, startup, **detik/frame murni**, dan perkiraan batch penuh
   1.231 frame untuk 1 job dan 8 job paralel.
3. Di bagian bawah halaman run ada artifact **`frame-tes-potongan-24-detik`**
   (retensi 3 hari, unduh sebelum lewat). Isinya:
   - `hasil/potongan-24-detik/` — 360 frame JPG 1080×1920 hasil render,
   - `hasil/log-tes.txt` — log render mentah (termasuk baris GPU/renderer),
   - `hasil/ringkasan-tes.md` dan `hasil/ringkasan-tes.json` — angka yang sama
     dengan Summary, untuk dihitung ulang.

Hitung perkiraan sendiri dari detik/frame murni hasil tes:

```
node scripts/perkiraan.mjs <detik/frame murni> <startup detik>
```

Contoh bentuk perintahnya (angkanya contoh, ganti dengan hasil tes):
`node scripts/perkiraan.mjs 2.5 20` → 1 job ±51,6 menit, 8 job ±6,8 menit.

## Catatan jujur

- "Startup" di ringkasan = waktu sampai frame pertama jadi, jadi termasuk
  render frame pertama itu sendiri; detik/frame murni dihitung dari sisa
  frame sesudahnya, jadi sedikit konservatif (perkiraan cenderung aman).
- Pembanding lokal di lucky (3 frame saja, `--jendela 1`, CPU 1,5 core,
  SwiftShader): total 107,2 dtk, startup ±62,3 dtk, murni ±22,5 dtk/frame.
  Runner GitHub diharapkan jauh lebih cepat; tes ini yang membuktikannya.
- Repo publik: siapa pun bisa melihat isi paket (kode animasi + tekstur).
  Tidak ada kredensial di dalamnya. Artifact hasil tes juga bisa diunduh
  siapa pun yang membuka halaman run selama retensi 3 hari.
