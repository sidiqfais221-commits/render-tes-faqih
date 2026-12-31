#!/usr/bin/env python3
"""Bagi frame langkah-N jadi rentang per job GitHub Actions.

Contoh: bagi-rentang.py --total 2461 --langkah 2 --job 8
Hasil JSON matrix: [{"shard":0,"mulai":0,"akhir":298,"jumlah":150}, ...]
Frame yang dirender: mulai, mulai+langkah, ... <= akhir (semua genap utk langkah 2).
"""
import argparse, json, math

p = argparse.ArgumentParser()
p.add_argument("--total", type=int, required=True, help="total frame film @30fps (film.json: total)")
p.add_argument("--langkah", type=int, default=2)
p.add_argument("--job", type=int, default=8)
a = p.parse_args()

frames = list(range(0, a.total, a.langkah))
per = math.ceil(len(frames) / a.job)
matrix = []
for i in range(a.job):
    chunk = frames[i * per:(i + 1) * per]
    if not chunk:
        break
    matrix.append({"shard": i, "mulai": chunk[0], "akhir": chunk[-1], "jumlah": len(chunk)})
assert sum(m["jumlah"] for m in matrix) == len(frames)
print(json.dumps({"include": matrix}))
