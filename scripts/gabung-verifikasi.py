#!/usr/bin/env python3
"""Gabung frame dari artifact GitHub + frame lucky, verifikasi lengkap.

Pemakaian:
  gabung-verifikasi.py --total 2461 --langkah 2 --keluar frame-gabung \
      shard-0/ shard-1/ ... frame-lucky/
Tiap folder sumber berisi NNNN.jpg dan boleh berisi manifest-sha256.txt
(format sha256sum). Skrip memeriksa: semua frame langkah-N ada tepat sekali
(duplikat identik boleh, duplikat beda isi = gagal), manifest cocok,
lalu menyalin ke folder keluar + menulis manifest gabungan.
"""
import argparse, hashlib, os, shutil, sys

p = argparse.ArgumentParser()
p.add_argument("--total", type=int, required=True)
p.add_argument("--langkah", type=int, default=2)
p.add_argument("--keluar", required=True)
p.add_argument("sumber", nargs="+")
a = p.parse_args()

def sha(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for b in iter(lambda: f.read(1 << 20), b""):
            h.update(b)
    return h.hexdigest()

diharap = {f"{f:04d}.jpg" for f in range(0, a.total, a.langkah)}
ditemukan = {}   # nama -> (path, sha)
masalah = []
for folder in a.sumber:
    manifest = os.path.join(folder, "manifest-sha256.txt")
    tercatat = {}
    if os.path.exists(manifest):
        for baris in open(manifest):
            baris = baris.strip()
            if baris:
                h, nama = baris.split(None, 1)
                tercatat[os.path.basename(nama.lstrip("*"))] = h
    for nama in sorted(os.listdir(folder)):
        if not nama.endswith(".jpg"):
            continue
        path = os.path.join(folder, nama)
        h = sha(path)
        if nama in tercatat and tercatat[nama] != h:
            masalah.append(f"manifest tidak cocok: {path}")
        if nama in ditemukan and ditemukan[nama][1] != h:
            masalah.append(f"duplikat beda isi: {nama} ({ditemukan[nama][0]} vs {path})")
        ditemukan.setdefault(nama, (path, h))

hilang = sorted(diharap - ditemukan.keys())
lebih = sorted(ditemukan.keys() - diharap)
if hilang:
    masalah.append(f"hilang {len(hilang)} frame: {hilang[:10]}{'...' if len(hilang) > 10 else ''}")
if lebih:
    masalah.append(f"lebih {len(lebih)} frame di luar rentang: {lebih[:10]}")
if masalah:
    print("GAGAL:\n- " + "\n- ".join(masalah))
    sys.exit(1)

os.makedirs(a.keluar, exist_ok=True)
with open(os.path.join(a.keluar, "manifest-sha256-gabungan.txt"), "w") as mf:
    for nama in sorted(diharap):
        path, h = ditemukan[nama]
        shutil.copy2(path, os.path.join(a.keluar, nama))
        mf.write(f"{h}  {nama}\n")
print(f"OK: {len(diharap)} frame lengkap, manifest gabungan di {a.keluar}/manifest-sha256-gabungan.txt")
