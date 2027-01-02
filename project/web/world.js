// world.js "Kenapa Tangan Ibu Kapalan?": background desa Indonesia (basis Bapak) + pasar + sumur + thumbnail + badge.
// Tokoh manusia digambar story.js; file ini hanya background + properti.
// Animasi objek lewat tiap() dengan waktu absolut s.t;
// T = detik mulai tiap shot (ditulis ulang buat-story.py dari timing.json).
import { alat, muatTekstur } from './world-tools.js';
export { muatTekstur };
const T = [0,3.98,7.99,12.46,16.51,20.68,24.35,28.23,31.37,34.88,39.95,43.4,47.54,51.67,56.48,59.78,65.54]; // TIMING

export function bangun(scene) {
  const A = alat(scene);
  latar(A);
  papanAngka(A, 'signKaleng', 'KALENG\nSEKOLAH', '#14532d', '#ffd92e');
  papanAngka(A, 'signPayung', 'HUJAN\nSORE', '#2a4a6a', '#ffffff');
  papanAngka(A, 'signLomba', 'JUARA\nKELAS', '#17365e', '#ffd92e');
  papanAngka(A, 'signJuara', 'JUARA\n1', '#7a1010', '#ffd92e');
  return A.selesai();
}

function papanAngka(A, nama, teks, latar, warna) {
  const { S, add, bx, cy, gab, pr, papan, pl } = A;
  const g = pr(nama);
  for (const sx of [-1, 1]) add(cy(0.07, 0.09, 3.6), S('kayu', '#6e4a2a', 0.9), sx * 1.15, 0.1, 0, g);
  add(bx(3.3, 1.7, 0.14, 2, 0.04), S('', latar, 0.7), 0, 2.15, 0, g);
  const muka = add(pl(3.15, 1.55), papan(teks, 1024, 512, latar, warna, 148, { tepi: warna }), 0, 2.15, 0.09, g);
  muka.castShadow = false;
  gab(g);
}

function latar(A) {
  const { S, add, bx, cy, sp, tor, gab, G, pr, papan, pl, rnd, tiap, THREE } = A;
  const K = (g, w, h, d, m, x, y, z, r) => add(bx(w, h, d, 2, 0.03), m, x, y, z, g, r);
  const bola = (g, m, x, y, z, sx, sy, sz, r) => { const q = add(sp(1, 24), m, x, y, z, g, r); q.scale.set(sx, sy, sz); q.castShadow = false; return q; };
  const clamp01 = v => Math.max(0, Math.min(1, v));
  const prog = (s, i) => clamp01((s.t - T[i]) / Math.max(0.1, T[i + 1] - T[i]));
  const unik = (c, op = 1, em, ei = 0.7) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.85,
    transparent: op < 1, opacity: op, depthWrite: op >= 1, ...(em ? { emissive: em, emissiveIntensity: ei } : {}) });
  const tali = (g, a, b, r = 0.03, c = '#2a2118') => {
    const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d);
    const q = add(cy(r, r, l, 16), S('', c, 0.9), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, g);
    q.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(...d).normalize());
    q.castShadow = false; return q;
  };

  // ---------- langit, matahari, gunung, kabut ----------
  const langit = (g, warna = ['#2e4a7a', '#7a5a8a', '#e8763a', '#ffb84a']) => {
    warna.forEach((c, i) => {
      const q = K(g, 190, 7.5, 0.4, S('', c, 1, { em: c, ei: 0.55 }), 0, 22.5 - i * 6.4, -62 - i);
      q.castShadow = false;
    });
    for (let i = 0; i < 9; i++) // awan tipis berlapis
      bola(g, S('', '#ffd9b8', 1, { tr: 0.4, em: '#ffb84a', ei: 0.35 }),
        -30 + rnd(i, 41) * 60, 10 + rnd(i, 42) * 7, -56, 3.5 + rnd(i, 43) * 4, 0.55, 0.8);
  };
  const matahari = (g, x = 9, y = 7.5, z = -54, r = 2.2) => {
    bola(g, S('', '#ff9a3a', 1, { tr: 0.16, em: '#ff8a2a', ei: 0.8 }), x, y, z - 1.2, r * 2.6, r * 2.6, 0.4);
    bola(g, S('', '#ffb84a', 1, { tr: 0.3, em: '#ffa03a', ei: 1 }), x, y, z - 0.6, r * 1.7, r * 1.7, 0.4);
    bola(g, S('', '#fff0b8', 0.4, { em: '#ffd92e', ei: 1.9 }), x, y, z, r, r, 0.5);
  };
  const bulan = (g, x = 9, y = 11, z = -52, r = 1.5) => {
    bola(g, S('', '#cfe0ff', 1, { tr: 0.14, em: '#a8c4ff', ei: 0.6 }), x, y, z - 0.6, r * 2.2, r * 2.2, 0.4);
    bola(g, S('', '#fff6d8', 0.4, { em: '#ffeeb8', ei: 1.2 }), x, y, z, r, r, 0.4);
    bola(g, S('', '#e6d9b4', 0.7, { tr: 0.55 }), x - r * 0.3, y + r * 0.25, z + 0.35, r * 0.2, r * 0.2, 0.15);
    bola(g, S('', '#e6d9b4', 0.7, { tr: 0.5 }), x + r * 0.35, y - r * 0.3, z + 0.35, r * 0.15, r * 0.15, 0.15);
  };
  const bintang = (g, n = 40) => { for (let i = 0; i < n; i++)
    bola(g, S('', '#ffffff', 0.3, { em: '#ffffff', ei: 1.5 }), -30 + rnd(i, 11) * 60, 7 + rnd(i, 12) * 12, -54 - rnd(i, 13) * 8, 0.13, 0.13, 0.13); };
  const gunung = (g, o = {}) => {
    const lapis = o.lapis || [['#5a6a9a', -52, 15], ['#46607a', -44, 11.5], ['#33523e', -36, 8.5]];
    lapis.forEach(([c, z, h], li) => {
      for (let i = 0; i < 4; i++) {
        const x = -26 + i * 16 + (li % 2) * 7, r = 11 + rnd(i + li * 7, 51) * 5;
        const q = add(cy(0.4, r, h, 30), S('', c, 0.95), x, h / 2 - 0.6, z, g, [0, rnd(i, 52) * 0.8, 0]);
        q.scale.z = 0.42; q.castShadow = false;
        bola(g, S('', '#e8eef7', 0.9, { tr: 0.75 }), x, h - 0.9, z + 0.6, r * 0.2, h * 0.13, 0.7);
      }
    });
    const lap = G(0, 0, 0, g); // kabut drift di kaki gunung
    for (let i = 0; i < 18; i++)
      bola(lap, S('', '#f2e4d8', 1, { tr: 0.16 + rnd(i, 25) * 0.14 }),
        -26 + rnd(i, 21) * 52, 1.6 + rnd(i, 22) * 3.4, -30 - rnd(i, 23) * 12,
        3.2 + rnd(i, 24) * 4.4, 0.55 + rnd(i, 26) * 0.5, 1.6);
    tiap(s => { if (!g.visible) return; lap.position.x = Math.sin(s.t * 0.1) * 2.2; });
    return lap;
  };

  // ---------- tanah / jalan basah ----------
  const jalanBasah = (g, o = {}) => {
    const tanah = K(g, 150, 0.12, 95, S('', o.tanah || '#4a6a34', 0.55), 0, -0.07, -34);
    tanah.castShadow = false; tanah.material.userData.lantai = 1;
    const jalan = K(g, o.lebar || 6.4, 0.14, 80, S('', o.jalan || '#6a4a30', 0.22, { m: 0.12 }), o.x || 0, -0.04, -30);
    jalan.castShadow = false; jalan.material.userData.lantai = 1;
    for (let i = 0; i < 9; i++) // garis pantulan langit jingga di jalan basah
      bola(g, S('', o.kilau || '#ff9a3a', 0.25, { tr: 0.5, em: o.kilau || '#ff8a2a', ei: 0.85 }),
        (o.x || 0) + (rnd(i, 61) - 0.5) * 3.6, 0.045, -3.5 - i * 3.4, 0.55 + rnd(i, 62) * 0.9, 0.035, 1.3 + rnd(i, 63) * 1.6);
    for (let i = 0; i < (o.genangan ?? 8); i++) { // genangan kilau
      const gx = (o.x || 0) + (rnd(i, 64) - 0.5) * 5.4, gz = -3 - rnd(i, 65) * 20;
      bola(g, S('', '#ffb84a', 0.15, { tr: 0.62, em: '#ff9a3a', ei: 1 }), gx, 0.05, gz, 0.6 + rnd(i, 66) * 0.8, 0.04, 0.42 + rnd(i, 67) * 0.4);
      const riak = add(tor(0.4, 0.025, Math.PI * 2, 32), S('', '#ffe0b8', 0.3, { tr: 0.5, em: '#ffb84a', ei: 0.7 }), gx, 0.07, gz, g, [Math.PI / 2, 0, 0]);
      riak.scale.y = 0.55; riak.castShadow = false;
    }
    for (let i = 0; i < 46; i++) { // rumput + bunga tepi jalan
      const sx = i % 2 ? 1 : -1, gx = (o.x || 0) + sx * (3.6 + rnd(i, 71) * 4.5), gz = -2.5 - rnd(i, 72) * 24;
      bola(g, S('', i % 3 ? '#3f7a34' : '#57a047', 0.9), gx, 0.16, gz, 0.34 + rnd(i, 73) * 0.3, 0.26, 0.3);
      if (i % 4 === 0) bola(g, S('', ['#ff5a7a', '#ffd92e', '#ff8ac2', '#ffffff'][i % 4], 0.6, { em: '#ff8ac2', ei: 0.25 }),
        gx + 0.2, 0.42, gz + 0.15, 0.11, 0.11, 0.11);
      if (i % 3 === 0) add(cy(0.02, 0.045, 0.55, 12), S('', '#4a8a3a', 0.9), gx - 0.18, 0.27, gz, g, [0.15, 0, 0.2]);
    }
    for (let i = 0; i < 16; i++) // batu kecil di jalan
      bola(g, S('', '#8a7a66', 0.8), (o.x || 0) + (rnd(i, 74) - 0.5) * 5.6, 0.05, -3 - rnd(i, 75) * 22, 0.14 + rnd(i, 76) * 0.16, 0.08, 0.12);
  };
  const sawah = (g, x, z, w = 13, d = 9) => {
    const q = G(x, 0, z, g);
    K(q, w, 0.3, d, S('', '#5a7a3a', 0.9), 0, 0.02, 0); // pematang
    const air = K(q, w - 0.7, 0.34, d - 0.7, S('', '#7ab8c8', 0.14, { m: 0.15, em: '#ff9a3a', ei: 0.28 }), 0, 0.05, 0);
    air.castShadow = false;
    for (let r = 0; r < 5; r++) for (let i = 0; i < 9; i++) { // bibit padi berbaris
      const bx2 = -w / 2 + 1 + i * (w - 2) / 8, bz = -d / 2 + 1 + r * (d - 2) / 4;
      add(cy(0.02, 0.13, 0.5, 14), S('', r % 2 ? '#57b047' : '#7ac74f', 0.85), bx2, 0.42, bz, q, [0.12, 0, (rnd(i + r * 9, 81) - 0.5) * 0.35]);
      bola(q, S('', '#8ad95f', 0.85), bx2, 0.68, bz, 0.17, 0.13, 0.17);
    }
    for (let i = 0; i < 5; i++) // kilau matahari di air sawah
      bola(q, S('', '#ffb84a', 0.2, { tr: 0.55, em: '#ff9a3a', ei: 0.9 }), (rnd(i, 82) - 0.5) * (w - 3), 0.24, (rnd(i, 83) - 0.5) * (d - 3), 0.8, 0.03, 0.3);
    return q;
  };
  const pagarBambu = (g, x, z, n = 9, ry = 0) => {
    const q = G(x, 0, z, g); q.rotation.y = ry;
    for (let i = 0; i < n; i++)
      add(cy(0.055, 0.065, 1.15 + (i % 3) * 0.14, 9), S('', i % 2 ? '#b49a5a' : '#c8b06a', 0.85), -n * 0.31 + i * 0.62, 0.58, 0, q, [0, 0, (rnd(i, 84) - 0.5) * 0.06]);
    for (const yy of [0.38, 0.92]) add(cy(0.04, 0.04, n * 0.62, 8), S('', '#9a7f45', 0.85), 0, yy, 0.09, q, [0, 0, Math.PI / 2]);
    return q;
  };
  const tiangListrik = (g, x, z, kabelKe) => {
    const q = G(x, 0, z, g);
    add(cy(0.11, 0.15, 7.6, 12), S('', '#5a5a60', 0.7), 0, 3.8, 0, q);
    K(q, 2.3, 0.16, 0.16, S('', '#4a4a50', 0.7), 0, 7.1, 0);
    K(q, 1.7, 0.14, 0.14, S('', '#4a4a50', 0.7), 0, 6.45, 0);
    for (const sx of [-1, 0, 1]) bola(q, S('', '#cfe0f7', 0.35), sx * 0.95, 7.32, 0, 0.13, 0.17, 0.13);
    K(q, 0.7, 0.95, 0.55, S('', '#3f4a52', 0.6, { m: 0.3 }), 0.42, 5.5, 0); // trafo
    if (kabelKe) for (const [dy, dx] of [[7.25, -0.95], [7.25, 0.95], [6.55, -0.7], [6.55, 0.7]]) {
      const mid = [(x + kabelKe[0]) / 2 + dx, dy - 0.85, (z + kabelKe[1]) / 2];
      tali(g, [x + dx, dy, z], mid, 0.022, '#1c1b20');
      tali(g, mid, [kabelKe[0] + dx, dy, kabelKe[1]], 0.022, '#1c1b20');
    }
    return q;
  };

  // ---------- vegetasi & hewan ----------
  const pohon = (g, x, z, sk = 1, warna = '#2f6a2e') => {
    const q = G(x, 0, z, g); q.scale.setScalar(sk);
    add(cy(0.22, 0.38, 3.4, 12), S('kayu', '#5e4030', 0.9), 0, 1.7, 0, q, [0, 0, 0.06]);
    tali(q, [0, 2.7, 0], [-1.3, 4.1, 0.2], 0.13, '#5e4030');
    tali(q, [0, 3.0, 0], [1.4, 4.4, -0.2], 0.12, '#5e4030');
    tali(q, [0, 3.3, 0], [0.2, 4.9, 0.3], 0.1, '#5e4030');
    const tajuk = G(0, 3.4, 0, q);
    const hijau = [warna, '#3f8a3a', '#57a047', '#2a5a2c', '#6ab84f'];
    for (let i = 0; i < 15; i++) {
      const a = i / 15 * Math.PI * 2, rr = 0.7 + rnd(i, 91) * 1.5;
      bola(tajuk, S('', hijau[i % 5], 0.92), Math.cos(a) * rr, 0.9 + rnd(i, 92) * 1.7, Math.sin(a) * rr * 0.55,
        0.85 + rnd(i, 93) * 0.65, 0.75 + rnd(i, 94) * 0.5, 0.8);
    }
    bola(tajuk, S('', hijau[1], 0.92), 0, 2.2, 0, 1.5, 1.15, 1.1);
    for (let i = 0; i < 6; i++) // buah kecil
      bola(tajuk, S('', '#ff8a3a', 0.6, { em: '#ff7a2a', ei: 0.3 }), (rnd(i, 95) - 0.5) * 3, 0.6 + rnd(i, 96) * 1.6, 0.95, 0.13, 0.13, 0.13);
    tiap(s => { if (!g.visible) return; tajuk.rotation.z = Math.sin(s.t * 0.9 + x) * 0.035; tajuk.rotation.x = Math.sin(s.t * 0.7 + z) * 0.02; });
    return q;
  };
  const pisang = (g, x, z, sk = 1) => {
    const q = G(x, 0, z, g); q.scale.setScalar(sk);
    add(cy(0.2, 0.34, 3.6, 12), S('', '#6aa84f', 0.85), 0, 1.8, 0, q, [0, 0, 0.05]);
    for (let i = 0; i < 4; i++) add(tor(0.27 - i * 0.02, 0.045, Math.PI * 2, 18), S('', '#578a3f', 0.85), 0.03 * i, 0.9 + i * 0.85, 0, q, [Math.PI / 2, 0, 0]);
    const daun = G(0, 3.6, 0, q);
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2 + 0.3;
      const d = bola(daun, S('', i % 2 ? '#3f9a3a' : '#57b84a', 0.88, { ds: 1 }),
        Math.cos(a) * 1.55, 0.75 - Math.abs(Math.sin(a)) * 0.25, Math.sin(a) * 0.85, 1.75, 0.13, 0.52, [0, -a, -0.42]);
      d.castShadow = false;
    }
    for (let i = 0; i < 7; i++) // tandan pisang
      bola(q, S('', '#ffd92e', 0.6), 0.42 + (i % 3) * 0.17, 2.85 - Math.floor(i / 3) * 0.24, 0.3, 0.1, 0.24, 0.1, [0.3, 0, -0.35]);
    bola(q, S('', '#8a2a4a', 0.7), 0.55, 2.25, 0.3, 0.2, 0.34, 0.2); // jantung pisang
    tiap(s => { if (!g.visible) return; daun.rotation.z = Math.sin(s.t * 1.05 + x * 2) * 0.05; });
    return q;
  };
  const ayam = (g, x, z, sk = 1, warna = '#f2e8d8', ry = 0.4) => {
    const q = G(x, 0, z, g); q.scale.setScalar(sk); q.rotation.y = ry;
    bola(q, S('', warna, 0.9), 0, 0.52, 0, 0.46, 0.4, 0.36);
    bola(q, S('', warna, 0.9), -0.12, 0.62, 0.3, 0.34, 0.28, 0.12); // sayap
    const kepala = G(0.42, 0.82, 0, q);
    bola(kepala, S('', warna, 0.9), 0, 0.14, 0, 0.21, 0.21, 0.2);
    add(cy(0.01, 0.09, 0.26, 10), S('', '#ff9a2a', 0.6), 0.26, 0.1, 0, kepala, [0, 0, -Math.PI / 2]); // paruh
    for (let i = 0; i < 3; i++) bola(kepala, S('', '#e02a2a', 0.6), -0.06 + i * 0.09, 0.36, 0, 0.08, 0.11, 0.05); // jengger
    bola(kepala, S('', '#1c1b20', 0.4), 0.13, 0.2, 0.17, 0.045, 0.045, 0.045);
    bola(kepala, S('', '#e02a2a', 0.6), 0.1, -0.06, 0, 0.07, 0.12, 0.06); // pial
    for (let i = 0; i < 4; i++) // ekor tegak
      bola(q, S('', i % 2 ? '#3a3a4a' : warna, 0.9), -0.48, 0.78 + i * 0.09, (i - 1.5) * 0.09, 0.42, 0.13, 0.09, [0, 0, 0.75]);
    for (const sz of [-1, 1]) {
      add(cy(0.03, 0.03, 0.4, 8), S('', '#ff9a2a', 0.7), 0.05, 0.2, sz * 0.16, q);
      for (let i = -1; i <= 1; i++) tali(q, [0.05, 0.03, sz * 0.16], [0.24, 0.02, sz * 0.16 + i * 0.11], 0.022, '#ff9a2a');
    }
    tiap(s => { if (!g.visible) return;
      kepala.rotation.z = Math.max(0, Math.sin(s.t * 2.6 + x * 3)) * -0.55; // mematuk
      q.position.x = x + Math.sin(s.t * 0.35 + z) * 0.35; });
    return q;
  };
  const burung = (g, n = 6, y0 = 10.5) => {
    const kawanan = G(0, 0, 0, g), ekor = [];
    for (let i = 0; i < n; i++) {
      const b = G((i % 3 - 1) * 2.6, (i % 2) * 0.9 - Math.floor(i / 3) * 0.5, -38 - (i % 3) * 2, kawanan);
      bola(b, S('', '#2a3242', 0.8), 0, 0, 0, 0.34, 0.2, 0.2);
      bola(b, S('', '#2a3242', 0.8), 0.36, 0.1, 0, 0.16, 0.15, 0.15);
      add(cy(0.01, 0.06, 0.24, 8), S('', '#ff9a2a', 0.6), 0.56, 0.08, 0, b, [0, 0, -Math.PI / 2]);
      const sayap = [];
      for (const sz of [-1, 1]) {
        const w = G(0, 0.1, sz * 0.12, b);
        bola(w, S('', '#3a465c', 0.85), -0.05, 0, sz * 0.55, 0.5, 0.06, 0.62);
        sayap.push([w, sz]);
      }
      bola(b, S('', '#2a3242', 0.8), -0.45, 0.02, 0, 0.3, 0.05, 0.24);
      ekor.push(sayap);
    }
    tiap(s => { if (!g.visible) return;
      const u = ((s.t * 0.045) % 1.3) - 0.15;
      kawanan.position.set(-30 + u * 62, y0 + Math.sin(s.t * 0.8) * 0.7, 0);
      ekor.forEach((sayap, i) => sayap.forEach(([w, sz]) => { w.rotation.x = sz * Math.sin(s.t * 9 + i * 1.4) * 0.75; }));
    });
    return kawanan;
  };

  // ---------- rumah genteng ----------
  const potBunga = (g, x, y, z, sk = 1, warna = '#ff5a7a') => {
    const q = G(x, y, z, g); q.scale.setScalar(sk);
    add(cy(0.3, 0.22, 0.44, 16), S('', '#b85a34', 0.85), 0, 0.22, 0, q);
    add(tor(0.3, 0.05, Math.PI * 2, 20), S('', '#9a4a2a', 0.85), 0, 0.45, 0, q, [Math.PI / 2, 0, 0]);
    bola(q, S('', '#3f8a3a', 0.9), 0, 0.66, 0, 0.36, 0.3, 0.36);
    for (let i = 0; i < 6; i++) { const a = i * 1.05;
      bola(q, S('', i % 2 ? warna : '#ffd92e', 0.55, { em: warna, ei: 0.3 }), Math.cos(a) * 0.3, 0.78 + (i % 2) * 0.14, Math.sin(a) * 0.3, 0.1, 0.1, 0.1); }
    return q;
  };
  const rumah = (g, x, z, sk = 1, o = {}) => {
    const q = G(x, 0, z, g); q.scale.setScalar(sk); if (o.ry) q.rotation.y = o.ry;
    const dinding = o.dinding || '#c8a878', atap = o.atap || '#8a4a2e';
    K(q, 6.4, 3.6, 4.6, S('kayu', dinding, 0.9), 0, 1.95, 0); // dinding kayu
    for (let i = 0; i < 7; i++) K(q, 6.44, 0.07, 4.64, S('', '#a8885c', 0.9), 0, 0.55 + i * 0.5, 0);
    K(q, 6.7, 0.35, 4.9, S('', '#8a7a66', 0.9), 0, 0.18, 0); // pondasi batu
    for (const sx of [-1, 1]) { // atap genteng dua sisi
      const sisi = K(q, 4.6, 0.24, 5.6, S('', atap, 0.85), sx * 1.95, 4.85, 0, [0, 0, sx * -0.62]);
      sisi.castShadow = false;
      for (let i = 0; i < 5; i++) K(q, 4.62, 0.09, 0.16, S('', '#6e3a24', 0.85), sx * (0.7 + i * 0.72), 5.62 - i * 0.44, 2.72, [0, 0, sx * -0.62]);
    }
    add(cy(0.2, 0.2, 5.7, 12), S('', '#6e3a24', 0.85), 0, 5.95, 0, q, [Math.PI / 2, 0, 0]); // bubungan
    for (const sz of [-1, 1]) { // segitiga gable
      K(q, 4.35, 2.0, 0.2, S('kayu', dinding, 0.9), 0, 4.55, sz * 2.18);
    }
    // pintu + jendela menyala
    K(q, 1.05, 2.25, 0.16, S('kayu', o.pintu || '#5e7a6a', 0.85), o.pintuX ?? -1.7, 1.32, 2.34);
    bola(q, S('', '#ffd92e', 0.35, { m: 0.6 }), (o.pintuX ?? -1.7) + 0.36, 1.32, 2.46, 0.07, 0.07, 0.07);
    for (const wx of (o.jendelaX || [0.4, 2.2])) {
      K(q, 1.25, 1.45, 0.16, S('kayu', '#5e4030', 0.88), wx, 2.35, 2.34);
      K(q, 1.02, 1.22, 0.1, S('', o.nyala === false ? '#3a4a5c' : '#ffd98a', 0.3,
        o.nyala === false ? {} : { em: '#ffb84a', ei: 1.7 }), wx, 2.35, 2.42);
      K(q, 0.08, 1.22, 0.12, S('kayu', '#5e4030', 0.88), wx, 2.35, 2.46);
      K(q, 1.02, 0.08, 0.12, S('kayu', '#5e4030', 0.88), wx, 2.35, 2.46);
      K(q, 1.4, 0.14, 0.4, S('kayu', '#6e4a2c', 0.88), wx, 1.56, 2.5); // ambang
      potBunga(q, wx - 0.35, 1.63, 2.55, 0.55, '#ff8ac2');
    }
    // teras: lantai, tiang, atap miring
    K(q, 6.6, 0.3, 2.1, S('kayu', '#9a7a52', 0.88), 0, 0.22, 3.35);
    for (const sx of [-3.05, -1.05, 1.05, 3.05])
      add(cy(0.1, 0.12, 2.9, 12), S('kayu', '#6e4a2c', 0.88), sx, 1.8, 4.25, q);
    K(q, 7.0, 0.18, 2.7, S('', atap, 0.85), 0, 3.42, 3.55, [0.3, 0, 0]);
    K(q, 6.6, 0.16, 0.5, S('kayu', '#7a5a38', 0.88), 0, 0.52, 4.32); // bangku teras
    for (const sx of [-2.6, 2.6]) potBunga(q, sx, 0.37, 4.05, 0.95, sx < 0 ? '#ff5a7a' : '#ff9a3a');
    // jemuran di samping teras
    const kain = [];
    if (o.jemuran !== false) {
      const jx = o.jemuranX ?? 4.6;
      add(cy(0.06, 0.08, 2.6, 10), S('kayu', '#6e4a2c', 0.88), jx, 1.3, 3.4, q);
      add(cy(0.06, 0.08, 2.6, 10), S('kayu', '#6e4a2c', 0.88), jx + 3.1, 1.3, 3.4, q);
      tali(q, [jx, 2.55, 3.4], [jx + 3.1, 2.45, 3.4], 0.022, '#e8e2d4');
      const warnaKain = ['#ffffff', '#3a7ac8', '#e02a4a', '#ffd92e', '#57b84a'];
      for (let i = 0; i < 5; i++) {
        const kq = G(jx + 0.45 + i * 0.58, 2.52 - i * 0.018, 3.4, q);
        K(kq, 0.48, 0.72 + (i % 2) * 0.25, 0.05, S('', warnaKain[i], 0.92, { ds: 1 }), 0, -0.42, 0);
        kain.push(kq);
      }
    }
    tiap(s => { if (!g.visible) return; kain.forEach((kq, i) => { kq.rotation.x = Math.sin(s.t * 1.7 + i * 1.2 + x) * 0.16; }); });
    return { g: q, kain };
  };

  // ---------- interior ----------
  const ruangan = (g, o = {}) => {
    const dinding = o.dinding || '#a8885c', lantaiW = o.lantai || '#8a6844';
    K(g, 34, 14, 0.5, S('kayu', dinding, 0.92), 0, 5.2, -15);
    for (const sx of [-1, 1]) {
      K(g, 0.5, 14, 24, S('kayu', dinding, 0.92), sx * 9.2, 5.2, -5);
      for (let i = 0; i < 4; i++) K(g, 0.36, 11, 0.36, S('kayu', '#5e4030', 0.9), sx * 8.8, 4.2, -12.5 + i * 4.8);
    }
    const lt = K(g, 34, 0.24, 26, S('kayu', lantaiW, 0.88), 0, -0.12, -3);
    lt.castShadow = false; lt.material.userData.lantai = 1;
    for (let i = 0; i < 7; i++) K(g, 34, 0.03, 0.13, S('', '#4e3822', 0.85), 0, 0.015, -13 + i * 3.6);
    for (let i = 0; i < 4; i++) K(g, 19, 0.45, 0.55, S('kayu', '#5e4030', 0.9), 0, 8.1, -13.5 + i * 4.6); // balok langit
    for (let i = 0; i < 8; i++) K(g, 0.32, 10.5, 0.26, S('kayu', '#7a5a38', 0.9), -8.4 + i * 2.4, 4.2, -14.68);
    if (o.jendela !== false) for (const wx of (o.jendelaX || [-4.8, 4.8])) {
      K(g, 1.9, 2.5, 0.2, S('kayu', '#5e4030', 0.9), wx, 5.0, -14.68);
      K(g, 1.62, 2.22, 0.1, S('', o.jendelaWarna || '#ffb84a', 0.3, { em: o.jendelaWarna || '#ff9a3a', ei: 0.95 }), wx, 5.0, -14.58);
      K(g, 0.1, 2.22, 0.12, S('kayu', '#5e4030', 0.9), wx, 5.0, -14.52);
      K(g, 1.62, 0.1, 0.12, S('kayu', '#5e4030', 0.9), wx, 5.0, -14.52);
      for (const sx of [-1, 1]) { // tirai bergelombang
        for (let i = 0; i < 3; i++)
          bola(g, S('', o.tirai || '#c84a5a', 0.92), wx + sx * (0.78 + i * 0.13), 5.05, -14.42, 0.17, 1.32, 0.12);
        K(g, 0.5, 0.16, 0.16, S('', o.tirai || '#c84a5a', 0.92), wx + sx * 0.92, 6.32, -14.42);
      }
      add(cy(0.04, 0.04, 2.7, 8), S('', '#8a5f34', 0.6, { m: 0.4 }), wx, 6.45, -14.42, g, [0, 0, Math.PI / 2]);
      potBunga(g, wx, 3.62, -14.35, 0.7, '#ff8ac2');
    }
    if (o.karpet) {
      K(g, 7.5, 0.06, 4.6, S('', o.karpet, 0.95), 0, 0.03, -7.5);
      K(g, 6.7, 0.07, 3.9, S('', '#e8dcc0', 0.95), 0, 0.035, -7.5);
      K(g, 5.9, 0.08, 3.2, S('', o.karpet, 0.95), 0, 0.04, -7.5);
    }
  };
  const meja = (g, x, y, z, sk = 1, ry = 0, warna = '#7a5230') => {
    const q = G(x, y, z, g); q.scale.setScalar(sk); q.rotation.y = ry;
    K(q, 3.3, 0.22, 1.8, S('kayu', warna, 0.85), 0, 1.36, 0);
    K(q, 3.0, 0.3, 1.5, S('kayu', '#5e3d24', 0.88), 0, 1.12, 0);
    for (const [lx, lz] of [[-1.45, -0.7], [1.45, -0.7], [-1.45, 0.7], [1.45, 0.7]])
      add(cy(0.11, 0.14, 1.3, 12), S('kayu', '#5e3d24', 0.88), lx, 0.65, lz, q);
    K(q, 2.9, 0.13, 1.35, S('kayu', '#5e3d24', 0.88), 0, 0.3, 0);
    return q;
  };
  const kursi = (g, x, y, z, sk = 1, ry = 0, warna = '#7a5230') => {
    const q = G(x, y, z, g); q.scale.setScalar(sk); q.rotation.y = ry;
    K(q, 0.88, 0.13, 0.82, S('kayu', warna, 0.88), 0, 0.86, 0);
    for (const sx of [-1, 1]) K(q, 0.12, 1.25, 0.12, S('kayu', warna, 0.88), sx * 0.36, 1.5, -0.36);
    K(q, 0.84, 0.3, 0.1, S('kayu', warna, 0.88), 0, 1.98, -0.36);
    K(q, 0.84, 0.2, 0.09, S('kayu', warna, 0.88), 0, 1.52, -0.36);
    for (const [lx, lz] of [[-0.35, -0.31], [0.35, -0.31], [-0.35, 0.31], [0.35, 0.31]])
      add(cy(0.06, 0.075, 0.86, 10), S('kayu', '#5e3d24', 0.88), lx, 0.43, lz, q);
    return q;
  };
  const lampuGantung = (g, x, y, z, sk = 1, warna = '#2e6a6a') => {
    const q = G(x, y, z, g); q.scale.setScalar(sk); // pivot di langit-langit
    add(cy(0.03, 0.03, 1.7, 8), S('', '#2a2118', 0.8), 0, -0.85, 0, q);
    add(cy(0.16, 0.72, 0.62, 24), S('', warna, 0.45, { m: 0.35, ds: 1 }), 0, -1.95, 0, q);
    const bohlamMat = unik('#ffd98a', 1, '#ffb84a', 2.3);
    const bohlam = add(sp(0.3, 20), bohlamMat, 0, -2.32, 0, q); bohlam.castShadow = false;
    bola(q, S('', '#ffb84a', 1, { tr: 0.16, em: '#ff9a3a', ei: 0.9 }), 0, -2.32, 0, 0.95, 0.95, 0.95);
    tiap(s => { if (!g.visible) return;
      q.rotation.z = Math.sin(s.t * 1.25 + x) * 0.07;
      q.rotation.x = Math.sin(s.t * 0.95 + z) * 0.045;
      bohlamMat.emissiveIntensity = 2.15 + Math.sin(s.t * 23 + x * 7) * 0.14 + (Math.sin(s.t * 3.7) > 0.96 ? -0.7 : 0); });
    return q;
  };
  const papanTeks = (g, x, y, z, skala, teks, bg, fg, ry = 0, px = 150) => {
    const q = G(x, y, z, g); q.scale.setScalar(skala); q.rotation.y = ry;
    K(q, 4.5, 1.95, 0.18, S('kayu', '#5e4030', 0.85), 0, 0, -0.06);
    K(q, 4.4, 1.85, 0.16, S('', bg, 0.7), 0, 0, 0);
    const muka = add(pl(4.25, 1.72), papan(teks, 1024, 440, bg, fg, px, { tepi: fg }), 0, 0, 0.11, q);
    muka.castShadow = false; gab(q); return q;
  };

  // ---------- properti cerita ----------
  const koin = (g, x, y, z, sk = 1, r = [Math.PI / 2.4, 0.3, 0]) => {
    const q = add(cy(0.19, 0.19, 0.055, 24), S('', '#ffd92e', 0.28, { m: 0.75, em: '#c9973f', ei: 0.45 }), x, y, z, g, r);
    q.scale.setScalar(sk); q.castShadow = false; return q;
  };
  const kaleng = (g, x, y, z, sk = 1, isi = 0.5) => {
    const q = G(x, y, z, g); q.scale.setScalar(sk);
    add(cy(0.52, 0.47, 1.25, 28), S('', '#2e7ac8', 0.35, { m: 0.45 }), 0, 0.63, 0, q);
    add(cy(0.54, 0.54, 0.14, 28), S('', '#c8d4de', 0.3, { m: 0.7 }), 0, 1.3, 0, q);
    add(tor(0.5, 0.045, Math.PI * 2, 32), S('', '#9ab4c8', 0.3, { m: 0.7 }), 0, 0.1, 0, q, [Math.PI / 2, 0, 0]);
    K(q, 0.52, 0.07, 0.2, S('', '#17365e', 0.6), 0, 1.38, 0); // lubang koin
    const label = add(pl(0.86, 0.52), papan('SEKOLAH', 512, 300, '#fff3d6', '#17365e', 96, { tepi: '#e02a4a' }), 0, 0.68, 0.5, q);
    label.castShadow = false;
    bola(q, S('', '#ffd92e', 0.5, { em: '#ffb92e', ei: 0.5 }), -0.3, 1.02, 0.44, 0.11, 0.11, 0.05);
    bola(q, S('', '#ff5a7a', 0.5), 0.3, 1.02, 0.44, 0.11, 0.11, 0.05);
    const n = Math.round(isi * 9);
    for (let i = 0; i < n; i++)
      koin(q, (rnd(i, 101) - 0.5) * 0.55, 1.42 + rnd(i, 102) * 0.16, (rnd(i, 103) - 0.5) * 0.4, 0.85);
    return q;
  };
  const payung = (g, x, y, z, sk = 1, warna = '#ffd92e', o = {}) => {
    const q = G(x, y, z, g); q.scale.setScalar(sk); if (o.rz) q.rotation.z = o.rz; if (o.rx) q.rotation.x = o.rx;
    if (o.tertutup) {
      add(cy(0.05, 0.34, 1.9, 36), S('', warna, 0.65), 0, 0.1, 0, q);
      for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3;
        tali(q, [0, 1.02, 0], [Math.cos(a) * 0.33, -0.82, Math.sin(a) * 0.33], 0.02, '#8a6c1e'); }
      add(cy(0.035, 0.035, 2.5, 10), S('', '#5e4030', 0.6), 0, -0.1, 0, q);
      add(tor(0.2, 0.045, Math.PI, 20), S('', '#5e4030', 0.6), 0.2, -1.35, 0, q, [0, 0, Math.PI]);
      bola(q, S('', '#c9973f', 0.35, { m: 0.6 }), 0, 1.14, 0, 0.09, 0.14, 0.09);
      return q;
    }
    const tudung = add(new THREE.CylinderGeometry(0.1, 1.62, 0.72, 288, 1, true), S('', warna, 0.6, { ds: 1 }), 0, 0.42, 0, q);
    tudung.castShadow = false;
    { const kubah = add(new THREE.SphereGeometry(1, 288, 96), S('', warna, 0.6), 0, 0.62, 0, q); kubah.scale.set(1.05, 0.3, 1.05); kubah.castShadow = false; }
    for (let i = 0; i < 10; i++) { // tepi bergelombang + jeruji
      const a = i / 10 * Math.PI * 2;
      bola(q, S('', warna, 0.6), Math.cos(a) * 1.58, 0.06, Math.sin(a) * 1.58, 0.17, 0.1, 0.17);
      tali(q, [0, 0.82, 0], [Math.cos(a) * 1.66, 0.02, Math.sin(a) * 1.66], 0.022, '#8a6c1e');
      bola(q, S('', '#fff3d6', 0.5), Math.cos(a) * 1.68, 0.0, Math.sin(a) * 1.68, 0.06, 0.06, 0.06);
    }
    add(cy(0.04, 0.04, 2.3, 10), S('', '#5e4030', 0.6), 0, -0.55, 0, q);
    add(tor(0.22, 0.05, Math.PI, 20), S('', '#5e4030', 0.6), 0.22, -1.7, 0, q, [0, 0, Math.PI]);
    bola(q, S('', '#c9973f', 0.35, { m: 0.6 }), 0, 0.95, 0, 0.09, 0.16, 0.09);
    return q;
  };
  const hujan = (g, n = 110, o = {}) => {
    const lap = G(0, 0, 0, g), tetes = [];
    const mat = unik('#cfe8ff', 0.55, '#8fb8dd', 0.5);
    for (let i = 0; i < n; i++) {
      const q = add(cy(0.016, 0.016, 0.85, 10), mat,
        (rnd(i, 111) - 0.5) * (o.lebar || 26), rnd(i, 112) * 11, (o.z ?? -9) - rnd(i, 113) * 13, lap, [0, 0, 0.22]);
      q.castShadow = false;
      tetes.push([q, q.position.x, q.position.y]);
    }
    tiap(s => { if (!g.visible) return;
      for (const [q, x0, y0] of tetes) {
        const yy = ((y0 - s.t * 8.5) % 11 + 11) % 11;
        q.position.y = yy; q.position.x = x0 + (11 - yy) * 0.22;
      } });
    return lap;
  };
  const uap = (g, x, y, z, sk = 1, n = 6) => {
    const lap = G(x, y, z, g); lap.scale.setScalar(sk);
    const kepul = [];
    for (let i = 0; i < n; i++) {
      const m = unik('#ffffff', 0.4, '#ffe9d8', 0.35);
      const q = bola(lap, m, 0, 0, 0, 0.2, 0.16, 0.2);
      kepul.push([q, m, i / n]);
    }
    tiap(s => { if (!g.visible) return;
      for (const [q, m, ph] of kepul) {
        const u = (s.t * 0.42 + ph) % 1;
        q.position.set(Math.sin((u * 5 + ph * 9)) * 0.16, u * 1.5, 0);
        const sc = 0.16 + u * 0.42; q.scale.set(sc, sc * 0.8, sc);
        m.opacity = 0.42 * (1 - u) * Math.min(1, u * 6);
      } });
    return lap;
  };
  const sepatu = (g, x, y, z, sk = 1, warna = '#2a2a32', ry = 0, o = {}) => {
    const q = G(x, y, z, g); q.scale.setScalar(sk); q.rotation.y = ry;
    K(q, 1.05, 0.16, 0.44, S('', o.sol || '#e8e2d4', 0.7), 0, 0.09, 0); // sol
    K(q, 1.0, 0.09, 0.4, S('', '#c84a3a', 0.65), 0, 0.2, 0);
    bola(q, S('', warna, o.kilap ? 0.18 : 0.6, o.kilap ? { m: 0.25 } : {}), 0.18, 0.34, 0, 0.52, 0.27, 0.24); // badan
    bola(q, S('', warna, o.kilap ? 0.18 : 0.6, o.kilap ? { m: 0.25 } : {}), -0.34, 0.44, 0, 0.3, 0.4, 0.23); // tumit
    bola(q, S('', o.ujung || warna, 0.5), 0.56, 0.26, 0, 0.22, 0.19, 0.22); // ujung
    if (o.bolong) bola(q, S('', '#14100c', 0.9), 0.62, 0.3, 0.1, 0.13, 0.11, 0.12); // lubang
    for (let i = 0; i < 4; i++) // tali sepatu
      tali(q, [0.28 - i * 0.16, 0.56 - i * 0.02, -0.17], [0.2 - i * 0.16, 0.58 - i * 0.02, 0.17], 0.028, o.tali || '#ffffff');
    K(q, 0.34, 0.12, 0.3, S('', o.ujung || warna, 0.6), -0.3, 0.8, 0, [0, 0, 0.25]); // lidah
    if (o.kilap) bola(q, S('', '#ffffff', 0.2, { tr: 0.55, em: '#ffffff', ei: 0.8 }), 0.3, 0.52, 0.14, 0.3, 0.07, 0.08);
    return q;
  };
  const buku = (g, x, y, z, sk = 1, warna = '#c84a3a', ry = 0) => {
    const q = G(x, y, z, g); q.scale.setScalar(sk); q.rotation.y = ry;
    K(q, 0.72, 0.16, 0.52, S('', warna, 0.7), 0, 0.08, 0);
    K(q, 0.66, 0.12, 0.47, S('', '#fff6e0', 0.9), 0.03, 0.09, 0);
    K(q, 0.72, 0.05, 0.52, S('', warna, 0.7), 0, 0.18, 0);
    K(q, 0.4, 0.03, 0.3, S('', '#ffd92e', 0.6), 0, 0.22, 0);
    return q;
  };
  const motor = (g, x, y, z, sk = 1, warna = '#c82a3a', arah = 1) => {
    const q = G(x, y, z, g); q.scale.set(arah * sk, sk, sk);
    const rodaM = [];
    for (const wx of [-0.95, 0.95]) {
      const w = G(wx, 0.48, 0, q);
      add(tor(0.42, 0.13, Math.PI * 2, 28), S('', '#1c1b20', 0.8), 0, 0, 0, w);
      add(cy(0.17, 0.17, 0.16, 18), S('', '#c8d4de', 0.3, { m: 0.7 }), 0, 0, 0, w, [Math.PI / 2, 0, 0]);
      for (let i = 0; i < 3; i++) K(w, 0.78, 0.07, 0.07, S('', '#8a99a8', 0.4, { m: 0.6 }), 0, 0, 0, [0, 0, i * Math.PI / 3]);
      rodaM.push(w);
    }
    K(q, 1.5, 0.42, 0.44, S('', warna, 0.35, { m: 0.2 }), -0.05, 0.82, 0, [0, 0, 0.06]); // bodi
    bola(q, S('', warna, 0.35, { m: 0.2 }), 0.62, 1.02, 0, 0.48, 0.34, 0.26);
    K(q, 0.95, 0.2, 0.46, S('', '#23232e', 0.7), -0.45, 1.18, 0, [0, 0, 0.08]); // jok
    K(q, 0.55, 0.5, 0.5, S('', '#3a3f47', 0.6), -1.18, 1.28, 0); // box belakang
    tali(q, [0.95, 0.48, 0], [0.78, 1.42, 0], 0.06, '#3a3f47');
    add(cy(0.045, 0.045, 0.95, 10), S('', '#2a2a32', 0.6), 0.72, 1.5, 0, q, [Math.PI / 2, 0, 0]); // setang
    for (const sz of [-1, 1]) {
      tali(q, [0.72, 1.52, sz * 0.4], [0.62, 1.82, sz * 0.52], 0.03, '#2a2a32');
      bola(q, S('', '#cfe8ff', 0.2, { m: 0.5 }), 0.6, 1.88, sz * 0.55, 0.13, 0.16, 0.05); // spion
    }
    bola(q, S('', '#fff0b8', 0.25, { em: '#ffd92e', ei: 1.8 }), 1.06, 1.12, 0, 0.17, 0.17, 0.2); // lampu depan
    bola(q, S('', '#e02a2a', 0.4, { em: '#e02a2a', ei: 1.2 }), -1.32, 0.95, 0, 0.1, 0.12, 0.16);
    add(cy(0.09, 0.11, 0.95, 12), S('', '#b8c4ce', 0.3, { m: 0.7 }), -0.62, 0.42, 0.3, q, [0, 0, Math.PI / 2.15]); // knalpot
    K(q, 0.7, 0.1, 0.52, S('', '#2a2a32', 0.7), 0.28, 0.42, 0); // pijakan
    q.userData.roda = rodaM;
    return q;
  };
  const desaFajar = (g, o = {}) => { // patokan: desa fajar berlapis lengkap
    langit(g, o.langit);
    matahari(g, o.matahariX ?? 10.5, 7.2, -54, 2.3);
    gunung(g, o.gunung);
    jalanBasah(g, o.jalan);
    sawah(g, -12.5, -19, 14, 10);
    sawah(g, 13.5, -24, 15, 10);
    rumah(g, -7.6, -15.5, 1.05, { jemuranX: -8.6 });
    rumah(g, 8.2, -17.5, 0.92, { dinding: '#b8c8b0', atap: '#7a3a2a', pintu: '#a85a2e', jemuran: false });
    rumah(g, -13.5, -25, 0.8, { dinding: '#d8b890', jemuran: false });
    rumah(g, 3.5, -28, 0.72, { dinding: '#c8b8d8', jemuran: false });
    pohon(g, -5.2, -11.5, 1.15);
    pohon(g, 6.4, -12.5, 0.95, '#3a7a34');
    pohon(g, 12.5, -14, 1.25);
    pisang(g, -10.8, -10.5, 1.05);
    pisang(g, 10.2, -9.5, 0.9);
    pisang(g, -4.6, -19, 0.85);
    pagarBambu(g, -6.8, -8.6, 8, 0.25);
    pagarBambu(g, 7.4, -9.2, 8, -0.3);
    tiangListrik(g, 5.6, -13, [11.5, -21]);
    tiangListrik(g, 11.5, -21, null);
    tiangListrik(g, -6.2, -20, null);
    ayam(g, -3.4, -6.2, 0.95, '#f2e8d8', 0.7);
    ayam(g, 4.1, -5.4, 0.8, '#c87a3a', -0.9);
    ayam(g, -2.6, -5.2, 0.55, '#ffd92e', 1.6);
    burung(g, 7, 11);
  };

  // S1 jalan subuh: jalan basah menuju desa, matahari baru naik
  { const g = pr('setJalanSubuh');
    langit(g, ['#24365e', '#6a4a7a', '#d85a3a', '#ff9a3a']);
    matahari(g, 6.5, 5.6, -54, 2.0);
    gunung(g);
    jalanBasah(g, { lebar: 7.2, genangan: 10 });
    sawah(g, -12, -18, 13, 9);
    rumah(g, -8.4, -16, 1.0, { jemuranX: -9.2 });
    rumah(g, 9.0, -19, 0.88, { dinding: '#b8c8b0', jemuran: false });
    pohon(g, -5.6, -11, 1.1); pohon(g, 6.8, -12, 1.0);
    pisang(g, 10.6, -10, 0.95); pisang(g, -11, -11, 1.0);
    pagarBambu(g, -6.6, -8.2, 8, 0.3); pagarBambu(g, 7.2, -8.8, 8, -0.25);
    tiangListrik(g, 5.8, -13.5, [11.8, -21.5]); tiangListrik(g, 11.8, -21.5, null);
    ayam(g, 3.6, -5.6, 0.9, '#c87a3a', -0.7);
    ayam(g, -3.8, -6.4, 0.95, '#f2e8d8', 0.8);
    burung(g, 6, 10.5);
    const lent = lampuGantung(g, -4.4, 5.6, -8.5, 0.8, '#8a4a2e'); // lampu jalan desa
    add(cy(0.07, 0.09, 5.6, 10), S('kayu', '#5e4030', 0.88), -4.4, 2.8, -8.5, g);
    tiap(s => { if (!g.visible) return; lent.rotation.z = Math.sin(s.t * 1.1) * 0.05; });
  }
  // S2 desa fajar patokan lengkap
  { const g = pr('setDesaFajar'); desaFajar(g); }
  // S3 dapur pagi: tungku, panci uap, kotak bekal, piring kosong, rak bumbu, kaleng
  { const g = pr('setDapur');
    ruangan(g, { dinding: '#b89a6a', lantai: '#8a6844', jendelaX: [-5.2, 5.2], jendelaWarna: '#ffb84a', tirai: '#3a8a7a', karpet: '#a83a3a' });
    lampuGantung(g, 0, 8.2, -8.5, 1.05, '#c85a2e');
    // tungku bata + api
    const tungku = G(-3.6, 0, -10.8, g);
    K(tungku, 2.6, 1.5, 2.0, S('', '#9a5a42', 0.9), 0, 0.75, 0);
    for (let i = 0; i < 4; i++) K(tungku, 2.64, 0.09, 2.04, S('', '#7a4230', 0.9), 0, 0.35 + i * 0.36, 0);
    bola(tungku, S('', '#1c1008', 0.95), 0, 0.62, 1.0, 0.62, 0.55, 0.18); // mulut tungku
    const api = [];
    for (let i = 0; i < 6; i++) {
      const f = bola(tungku, unik(i % 2 ? '#ff9a2a' : '#ffd92e', 0.85, '#ff7a1e', 1.9),
        (i - 2.5) * 0.2, 0.55, 1.12, 0.17, 0.42, 0.14);
      api.push(f);
    }
    for (const [lx, rz] of [[-0.4, 0.5], [0.35, -0.4], [0, 0.1]])
      add(cy(0.09, 0.11, 1.1, 10), S('kayu', '#4e3420', 0.9), lx, 0.34, 1.15, tungku, [Math.PI / 2.3, 0, rz]);
    add(cy(0.85, 0.72, 0.75, 24), S('', '#3a3f47', 0.35, { m: 0.6 }), 0, 1.9, 0, tungku); // panci besar
    add(tor(0.85, 0.06, Math.PI * 2, 28), S('', '#8a99a8', 0.3, { m: 0.7 }), 0, 2.28, 0, tungku, [Math.PI / 2, 0, 0]);
    bola(tungku, S('', '#fff6e0', 0.85), 0, 2.3, 0, 0.78, 0.16, 0.78); // nasi
    uap(g, -3.6, 2.45, -10.8, 1.25, 7);
    add(cy(0.22, 0.28, 3.6, 14), S('', '#8a7a66', 0.85), 0.95, 3.2, -0.6, tungku); // cerobong asap
    uap(g, -2.65, 5.1, -11.4, 1.5, 5);
    // meja dapur: kotak bekal biru beruap, piring kosong, teko
    meja(g, 2.6, 0, -9.6, 1.25);
    const bekal = G(1.7, 1.82, -9.4, g);
    K(bekal, 1.15, 0.42, 0.82, S('', '#2e7ac8', 0.4), 0, 0.21, 0);
    K(bekal, 1.22, 0.16, 0.88, S('', '#57b8e8', 0.4), 0, 0.5, 0);
    add(tor(0.34, 0.05, Math.PI, 20), S('', '#17365e', 0.5), 0, 0.58, 0, bekal);
    bola(bekal, S('', '#fff6e0', 0.85), -0.28, 0.6, 0, 0.3, 0.13, 0.3);
    bola(bekal, S('', '#57b84a', 0.8), 0.3, 0.6, 0.1, 0.24, 0.12, 0.24);
    bola(bekal, S('', '#ffb84a', 0.8), 0.28, 0.62, -0.22, 0.2, 0.12, 0.2);
    uap(g, 1.7, 2.55, -9.4, 0.95, 6);
    for (const [px, pz] of [[3.5, -9.2], [4.35, -9.9]]) { // piring kosong
      add(cy(0.52, 0.34, 0.12, 26), S('', '#f2ecd8', 0.35), px, 1.88, pz, g);
      add(tor(0.46, 0.035, Math.PI * 2, 28), S('', '#3a7ac8', 0.4), px, 1.95, pz, g, [Math.PI / 2, 0, 0]);
    }
    const teko = G(3.1, 1.82, -10.3, g);
    bola(teko, S('', '#c85a2e', 0.4, { m: 0.3 }), 0, 0.34, 0, 0.44, 0.38, 0.44);
    add(cy(0.05, 0.13, 0.55, 12), S('', '#c85a2e', 0.4), 0.48, 0.42, 0, teko, [0, 0, -0.8]);
    add(tor(0.3, 0.05, Math.PI, 18), S('', '#5e4030', 0.6), -0.42, 0.42, 0, teko, [0, 0, Math.PI / 2]);
    uap(g, 3.65, 2.6, -10.3, 0.6, 4);
    kaleng(g, 4.9, 1.82, -9.5, 0.85, 0.3);
    kursi(g, 1.2, 0, -7.6, 1.05, 0.25); kursi(g, 4.1, 0, -7.7, 1.05, -0.2);
    // rak bumbu di dinding
    const rak = G(0.2, 4.6, -14.35, g);
    for (let t = 0; t < 2; t++) {
      K(rak, 4.6, 0.16, 0.85, S('kayu', '#6e4a2c', 0.88), 0, t * 1.35, 0);
      const warnaBotol = ['#e02a2a', '#ffd92e', '#57b84a', '#ff8a3a', '#8a4a2e', '#c84a7a'];
      for (let i = 0; i < 6; i++) {
        const bx2 = -1.9 + i * 0.76;
        add(cy(0.2, 0.24, 0.72 + (i % 3) * 0.16, 16), S('', warnaBotol[(i + t * 3) % 6], 0.35), bx2, 0.45 + t * 1.35, 0, rak);
        add(cy(0.13, 0.13, 0.16, 12), S('', '#3a2a1a', 0.6), bx2, 0.9 + (i % 3) * 0.16 + t * 1.35, 0, rak);
        K(rak, 0.3, 0.3, 0.04, S('', '#fff3d6', 0.8), bx2, 0.45 + t * 1.35, 0.24);
      }
    }
    // gantungan panci + bawang
    tali(g, [-6.8, 6.4, -14.3], [-3.4, 6.4, -14.3], 0.04, '#5e4030');
    for (let i = 0; i < 3; i++) {
      const px = -6.3 + i * 1.15;
      add(cy(0.42, 0.36, 0.5, 20), S('', '#8a99a8', 0.3, { m: 0.65 }), px, 5.75, -14.3, g);
      add(cy(0.04, 0.04, 0.45, 8), S('', '#3a3f47', 0.5), px, 6.2, -14.3, g);
    }
    for (let i = 0; i < 5; i++) bola(g, S('', i % 2 ? '#e8d8f0' : '#c85a3a', 0.7), 6.6, 5.9 - i * 0.34, -14.25, 0.17, 0.2, 0.17);
    potBunga(g, -6.4, 0, -8.2, 1.1, '#ff5a7a');
    tiap(s => { if (!g.visible) return;
      api.forEach((f, i) => { const p = 1 + Math.sin(s.t * 11 + i * 1.9) * 0.3;
        f.scale.set(0.17 * p, 0.42 * (1 + Math.sin(s.t * 13 + i) * 0.35), 0.14); }); });
  }
  // S4 rak kaleng besar: koin jatuh, buku, foto keluarga
  { const g = pr('setRakKaleng');
    ruangan(g, { dinding: '#c8a878', jendelaX: [-6], jendelaWarna: '#ffb84a', tirai: '#c84a5a', karpet: '#2e6a6a' });
    lampuGantung(g, -2.5, 8.2, -8, 1.0, '#2e6a6a');
    // rak kayu besar tengah-belakang
    const rak = G(0.6, 0, -11.6, g);
    for (const sx of [-3.4, 3.4]) K(rak, 0.34, 6.4, 1.5, S('kayu', '#6e4a2c', 0.88), sx, 3.2, 0);
    for (let t = 0; t < 4; t++) K(rak, 7.1, 0.24, 1.6, S('kayu', '#7a5230', 0.88), 0, 0.35 + t * 1.85, 0);
    K(rak, 7.3, 0.3, 1.75, S('kayu', '#5e3d24', 0.88), 0, 6.55, 0);
    kaleng(rak, 0, 2.32, 0.25, 2.5, 0.55); // kaleng SEKOLAH besar tengah
    kaleng(rak, -2.55, 0.47, 0.2, 1.15, 0.25);
    kaleng(rak, 2.6, 0.47, 0.2, 1.15, 0.4);
    // buku-buku tegak di rak bawah & atas
    const warnaBuku = ['#c84a3a', '#2e7ac8', '#57b84a', '#ffd92e', '#8a4ac8', '#ff8a3a', '#2e6a6a'];
    for (let i = 0; i < 7; i++)
      K(rak, 0.34, 1.25 + (i % 3) * 0.14, 0.85, S('', warnaBuku[i], 0.75), -1.55 + i * 0.42, 1.1, 0.1, [0, 0, i === 6 ? -0.16 : 0]);
    for (let i = 0; i < 6; i++)
      K(rak, 0.32, 1.15 + (i % 2) * 0.2, 0.8, S('', warnaBuku[(i + 3) % 7], 0.75), 1.55 + i * 0.4, 4.75, 0.1);
    buku(rak, -2.5, 4.17, 0.25, 1.5, '#c84a3a', 0.2);
    buku(rak, -2.45, 4.45, 0.25, 1.35, '#2e7ac8', -0.12);
    // foto keluarga berbingkai di rak atas kiri + dinding kanan
    const foto = (parent, x, y, z, sk, ry = 0) => {
      const q = G(x, y, z, parent); q.scale.setScalar(sk); q.rotation.y = ry;
      K(q, 1.5, 1.15, 0.1, S('kayu', '#8a5f34', 0.7), 0, 0, 0);
      K(q, 1.3, 0.95, 0.06, S('', '#bfe0f7', 0.6, { em: '#ffb84a', ei: 0.25 }), 0, 0, 0.05);
      bola(q, S('', '#ffd92e', 0.5, { em: '#ffb92e', ei: 0.7 }), 0.42, 0.3, 0.1, 0.16, 0.16, 0.05);
      bola(q, S('', '#57b84a', 0.8), 0, -0.36, 0.09, 0.62, 0.16, 0.04);
      for (const [fx, fh, fc] of [[-0.32, 0.52, '#2e6a6a'], [0.02, 0.42, '#e02a4a'], [0.3, 0.3, '#ffd92e']]) {
        bola(q, S('', '#e8b88a', 0.7), fx, fh - 0.28, 0.11, 0.11, 0.11, 0.05);
        K(q, 0.2, fh * 0.72, 0.05, S('', fc, 0.7), fx, fh * 0.36 - 0.36, 0.11);
      }
      return q;
    };
    foto(rak, -2.45, 5.0, 0.35, 1.05);
    foto(g, 5.6, 5.6, -14.55, 1.7);
    foto(g, 5.6, 3.7, -14.55, 1.15);
    // koin jatuh ke kaleng besar (animasi prog shot 4 = indeks 3)
    const koinJatuh = [];
    for (let i = 0; i < 7; i++) koinJatuh.push(koin(g, 0.6, 7.6, -11.35, 1.5));
    const kilau = bola(g, S('', '#ffd92e', 0.3, { tr: 0.35, em: '#ffb92e', ei: 1.4 }), 0.6, 5.9, -11.2, 1.3, 0.5, 0.6);
    meja(g, -4.6, 0, -8.6, 1.1, 0.3);
    buku(g, -4.9, 1.6, -8.5, 1.3, '#57b84a', 0.4);
    kursi(g, -4.2, 0, -6.9, 1.05, 2.8);
    potBunga(g, 5.2, 0, -8.4, 1.2, '#ff8ac2');
    tiap(s => { if (!g.visible) return; const u = prog(s, 3);
      koinJatuh.forEach((k, i) => {
        const v = clamp01(u * 1.5 - i * 0.09);
        k.position.set(0.6 + Math.sin(i * 2.4) * 0.35 * (1 - v), 7.7 - v * v * 1.95, -11.35);
        k.rotation.set(Math.PI / 2.4 + s.t * 6 + i, 0.3 + s.t * 4, 0);
        const sc = v >= 1 ? Math.max(0.01, 1.5 - (u * 1.5 - i * 0.09 - 1) * 4) : 1.5;
        k.scale.setScalar(Math.max(0.01, sc));
      });
      const p = 1 + Math.sin(s.t * 5) * 0.18;
      kilau.scale.set(1.3 * p, 0.5 * p, 0.6); });
  }
  // S5 teras hujan: rumah besar, 3 payung warna goyang, hujan deras
  { const g = pr('setTerasHujan');
    langit(g, ['#2a3648', '#3f4f66', '#5a6d84', '#7a8a9a']);
    gunung(g, { lapis: [['#3f4f66', -52, 14], ['#33455a', -44, 11], ['#2a4038', -36, 8]] });
    jalanBasah(g, { tanah: '#35502c', jalan: '#54402c', kilau: '#bcd4ea', genangan: 12 });
    rumah(g, 0, -16.5, 1.35, { jemuranX: 5.6 });
    rumah(g, -12.5, -21, 0.9, { dinding: '#a8b8a0', jemuran: false });
    rumah(g, 12.8, -22, 0.85, { dinding: '#c8b8a8', jemuran: false });
    pohon(g, -7.2, -11.5, 1.2, '#2a5a34'); pohon(g, 7.6, -12, 1.05, '#2a5a34');
    pisang(g, -10.6, -10, 1.05); pisang(g, 10.8, -10.5, 0.95);
    pagarBambu(g, -6.4, -8.4, 8, 0.3); pagarBambu(g, 6.8, -8.6, 8, -0.3);
    tiangListrik(g, 5.9, -13.5, [12, -21]); tiangListrik(g, 12, -21, null);
    hujan(g, 150, { lebar: 30, z: -6 });
    const payungs = [
      payung(g, -3.3, 2.5, -8.6, 1.05, '#e02a4a', { rz: 0.14 }),
      payung(g, 3.5, 2.7, -8.9, 1.1, '#2e7ac8', { rz: -0.12 }),
      payung(g, 0.2, 3.1, -10.6, 0.95, '#57b84a', { rz: 0.08 }),
    ];
    const ciprat = [];
    for (let i = 0; i < 10; i++) {
      const q = add(tor(0.3, 0.03, Math.PI * 2, 26), unik('#d8ecff', 0.65, '#a8cce8', 0.6),
        (rnd(i, 121) - 0.5) * 9, 0.09, -4 - rnd(i, 122) * 7, g, [Math.PI / 2, 0, 0]);
      q.castShadow = false; ciprat.push(q);
    }
    tiap(s => { if (!g.visible) return;
      payungs.forEach((p, i) => { p.rotation.z = [0.14, -0.12, 0.08][i] + Math.sin(s.t * 2.2 + i * 2.1) * 0.09;
        p.position.y = [2.5, 2.7, 3.1][i] + Math.sin(s.t * 2.8 + i * 1.7) * 0.09; });
      ciprat.forEach((q, i) => { const u = (s.t * 1.6 + i * 0.37) % 1;
        q.scale.set(0.4 + u * 1.5, 0.55 * (0.4 + u * 1.5), 1); q.material.opacity = 0.65 * (1 - u); }); });
  }
  // S6 gerbang SEKOLAH DASAR + gedung + bendera + 2 motor lewat
  { const g = pr('setGerbangSekolah');
    langit(g, ['#3a6ab8', '#7ab8e8', '#c8e4f7', '#ffe0b8']);
    matahari(g, -11, 10.5, -54, 2.0);
    gunung(g, { lapis: [['#7a9ac8', -52, 13], ['#5a8a7a', -44, 10], ['#3f7a4a', -36, 7.5]] });
    jalanBasah(g, { tanah: '#57a047', jalan: '#9a8a76', kilau: '#fff0b8', genangan: 3 });
    // gedung sekolah dua lantai
    const sekolah = G(0, 0, -24, g);
    K(sekolah, 17, 7.6, 5.5, S('', '#f2e4c8', 0.9), 0, 3.8, 0);
    K(sekolah, 17.4, 0.7, 5.9, S('', '#c84a3a', 0.85), 0, 7.85, 0);
    for (const sx of [-1, 1]) K(sekolah, 9.8, 0.35, 6.6, S('', '#a83a2e', 0.85), sx * 4.35, 9.15, 0, [0, 0, sx * -0.34]);
    add(cy(0.24, 0.24, 6.8, 12), S('', '#8a2e24', 0.85), 0, 10.55, 0, sekolah, [Math.PI / 2, 0, 0]);
    K(sekolah, 17.2, 0.45, 5.7, S('', '#2e7ac8', 0.8), 0, 4.15, 0);
    for (let r = 0; r < 2; r++) for (let i = 0; i < 6; i++) {
      const wx = -6.9 + i * 2.76, wy = 2.3 + r * 3.5;
      if (r === 0 && i >= 2 && i <= 3) continue;
      K(sekolah, 1.6, 1.9, 0.18, S('', '#5e4030', 0.88), wx, wy, 2.8);
      K(sekolah, 1.36, 1.66, 0.1, S('', '#a8d8f0', 0.25, { em: '#c8ecff', ei: 0.55 }), wx, wy, 2.88);
      K(sekolah, 0.09, 1.66, 0.12, S('', '#5e4030', 0.88), wx, wy, 2.92);
      potBunga(sekolah, wx, wy - 1.25, 2.95, 0.55, '#ff5a7a');
    }
    K(sekolah, 2.6, 3.3, 0.22, S('kayu', '#5e7a6a', 0.85), 0, 1.65, 2.82); // pintu utama
    K(sekolah, 0.12, 3.3, 0.26, S('', '#3f5a4c', 0.85), 0, 1.65, 2.84);
    papanTeks(sekolah, 0, 6.35, 2.95, 1.05, 'SD NEGERI\nHARAPAN', '#17365e', '#ffffff', 0, 128);
    // gerbang: dua pilar + papan SEKOLAH DASAR + pagar besi
    for (const sx of [-1, 1]) {
      K(g, 0.95, 4.6, 0.95, S('', '#c84a3a', 0.85), sx * 4.3, 2.3, -13.5);
      K(g, 1.25, 0.4, 1.25, S('', '#f2e4c8', 0.85), sx * 4.3, 4.8, -13.5);
      bola(g, S('', '#ffd92e', 0.4, { m: 0.5 }), sx * 4.3, 5.3, -13.5, 0.34, 0.34, 0.34);
      for (let i = 0; i < 7; i++)
        add(cy(0.05, 0.05, 2.3, 8), S('', '#2e5a4a', 0.5, { m: 0.4 }), sx * (5.1 + i * 0.72), 1.15, -13.5, g);
      add(cy(0.045, 0.045, 4.6, 8), S('', '#2e5a4a', 0.5), sx * 7.25, 2.05, -13.5, g, [0, 0, Math.PI / 2]);
      add(cy(0.045, 0.045, 4.6, 8), S('', '#2e5a4a', 0.5), sx * 7.25, 0.55, -13.5, g, [0, 0, Math.PI / 2]);
      const daunPintu = G(sx * 3.8, 0, -13.5, g); daunPintu.rotation.y = sx * -0.55; // pintu gerbang terbuka
      for (let i = 0; i < 5; i++)
        add(cy(0.045, 0.045, 2.5, 8), S('', '#2e7ac8', 0.45, { m: 0.4 }), sx * (0.35 + i * 0.68), 1.25, 0, daunPintu);
      add(cy(0.04, 0.04, 3.2, 8), S('', '#2e7ac8', 0.45), sx * 1.7, 2.25, 0, daunPintu, [0, 0, Math.PI / 2]);
      add(cy(0.04, 0.04, 3.2, 8), S('', '#2e7ac8', 0.45), sx * 1.7, 0.4, 0, daunPintu, [0, 0, Math.PI / 2]);
    }
    papanTeks(g, 0, 5.35, -13.5, 1.25, 'SEKOLAH DASAR', '#14532d', '#ffd92e', 0, 118);
    // tiang bendera merah putih berkibar
    add(cy(0.07, 0.1, 9.2, 12), S('', '#e8e2d4', 0.4, { m: 0.5 }), 6.8, 4.6, -17, g);
    bola(g, S('', '#ffd92e', 0.3, { m: 0.7 }), 6.8, 9.35, -17, 0.18, 0.18, 0.18);
    K(g, 1.3, 0.8, 1.3, S('', '#c8bfae', 0.9), 6.8, 0.4, -17);
    const bendera = [];
    for (let i = 0; i < 6; i++) {
      const seg = G(6.88 + i * 0.52, 8.55, -17, g);
      K(seg, 0.54, 0.72, 0.05, S('', '#e02a2a', 0.85, { ds: 1 }), 0.26, 0.36, 0);
      K(seg, 0.54, 0.72, 0.05, S('', '#ffffff', 0.85, { ds: 1 }), 0.26, -0.36, 0);
      bendera.push(seg);
    }
    pohon(g, -8.6, -15, 1.2); pohon(g, 10.4, -16, 1.1);
    pisang(g, -11, -12, 0.95);
    pagarBambu(g, -7.6, -9, 7, 0.35);
    burung(g, 5, 12);
    // 2 motor lewat berlawanan (animasi prog shot 6 = indeks 5)
    const m1 = motor(g, -16, 0.05, -8.2, 1.05, '#c82a3a', 1);
    const m2 = motor(g, 16, 0.05, -10.4, 0.92, '#2e7ac8', -1);
    tiap(s => { if (!g.visible) return; const u = prog(s, 5);
      const v1 = clamp01(u * 1.25), v2 = clamp01(u * 1.25 - 0.22);
      m1.position.x = -16 + v1 * 33; m1.position.y = 0.05 + Math.abs(Math.sin(s.t * 14)) * 0.045;
      m2.position.x = 16 - v2 * 33; m2.position.y = 0.05 + Math.abs(Math.sin(s.t * 13 + 2)) * 0.045;
      m1.userData.roda.forEach(w => { w.rotation.z = -s.t * 11; });
      m2.userData.roda.forEach(w => { w.rotation.z = s.t * 11; });
      bendera.forEach((seg, i) => { seg.rotation.y = Math.sin(s.t * 4.2 - i * 0.85) * (0.12 + i * 0.07);
        seg.position.y = 8.55 + Math.sin(s.t * 4.2 - i * 0.85 + 1.2) * 0.07 * i; }); });
  }
  // S7 jalan hujan + payung kuning besar tengah atas + cipratan genangan
  { const g = pr('setJalanHujan');
    langit(g, ['#2e3c50', '#46586e', '#64788e', '#8a9aac']);
    gunung(g, { lapis: [['#46586e', -52, 14], ['#3a4f5e', -44, 11], ['#2e4a3c', -36, 8]] });
    jalanBasah(g, { tanah: '#35502c', jalan: '#4e3a28', kilau: '#ffe0a8', genangan: 14, lebar: 7.4 });
    rumah(g, -8.8, -17, 1.05, { jemuran: false });
    rumah(g, 9.2, -18.5, 0.95, { dinding: '#b8c8b0', jemuran: false });
    rumah(g, -13.5, -25, 0.8, { jemuran: false });
    pohon(g, -6, -11.5, 1.15, '#2a5a34'); pohon(g, 6.6, -12, 1.0, '#2a5a34');
    pisang(g, 10.8, -10.5, 1.0); pisang(g, -11.2, -10.5, 0.95);
    pagarBambu(g, -6.6, -8.4, 8, 0.3); pagarBambu(g, 7.0, -8.8, 8, -0.3);
    tiangListrik(g, 5.7, -13.5, [11.6, -21]); tiangListrik(g, 11.6, -21, null);
    hujan(g, 170, { lebar: 30, z: -5 });
    const payungBesar = payung(g, 0.75, 3.7, -6.2, 1.3, '#ffd92e', { rz: 0.1 });
    const ciprat = [];
    for (let i = 0; i < 14; i++) {
      const q = add(tor(0.32, 0.032, Math.PI * 2, 26), unik('#ffe8c8', 0.7, '#ffb84a', 0.7),
        (rnd(i, 131) - 0.5) * 8.5, 0.09, -3.2 - rnd(i, 132) * 8, g, [Math.PI / 2, 0, 0]);
      q.castShadow = false; ciprat.push(q);
      for (let j = 0; j < 3; j++)
        bola(g, S('', '#d8ecff', 0.3, { tr: 0.7 }), q.position.x + (j - 1) * 0.22, 0.3 + (j % 2) * 0.16, q.position.z, 0.05, 0.09, 0.05);
    }
    // tetes jatuh dari tepi payung
    const tetesPayung = [];
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2;
      const q = bola(g, S('', '#cfe8ff', 0.25, { tr: 0.75, em: '#8fb8dd', ei: 0.6 }),
        0.75 + Math.cos(a) * 2.45, 3.4, -6.2 + Math.sin(a) * 2.45, 0.055, 0.13, 0.055);
      tetesPayung.push([q, a]);
    }
    tiap(s => { if (!g.visible) return;
      payungBesar.rotation.z = 0.1 + Math.sin(s.t * 1.9) * 0.055;
      payungBesar.position.y = 3.55 + Math.sin(s.t * 2.4) * 0.07;
      ciprat.forEach((q, i) => { const u = (s.t * 1.9 + i * 0.31) % 1;
        q.scale.set(0.35 + u * 1.7, 0.55 * (0.35 + u * 1.7), 1); q.material.opacity = 0.7 * (1 - u); });
      tetesPayung.forEach(([q, a], i) => { const u = (s.t * 1.4 + i * 0.23) % 1;
        q.position.y = 3.45 - u * 3.3; q.position.x = 0.75 + Math.cos(a) * (2.45 + u * 0.25); }); });
  }
  // S8 kamar malam: tempat tidur, meja sepatu bolong + kardus + benang, kaleng, bulan
  { const g = pr('setKamarMalam');
    ruangan(g, { dinding: '#6a5a78', lantai: '#6e4f30', jendelaX: [4.9], jendelaWarna: '#2a3a5e', tirai: '#3a4a8a', karpet: '#3a4a8a' });
    bulan(g, 4.9, 5.6, -16.5, 0.85);
    bintang(g, 16);
    lampuGantung(g, -1.5, 8.2, -8.5, 0.95, '#8a6a2e');
    // tempat tidur selimut biru
    const tidur = G(-3.9, 0, -10.6, g); tidur.rotation.y = 0.12;
    K(tidur, 4.6, 0.55, 2.3, S('kayu', '#6e4a2c', 0.88), 0, 0.55, 0);
    K(tidur, 0.28, 2.3, 2.3, S('kayu', '#5e3d24', 0.88), -2.35, 1.35, 0);
    K(tidur, 0.24, 1.3, 2.3, S('kayu', '#5e3d24', 0.88), 2.35, 0.85, 0);
    for (const [lx, lz] of [[-2.1, -1], [2.1, -1], [-2.1, 1], [2.1, 1]])
      add(cy(0.1, 0.12, 0.5, 10), S('kayu', '#4e3420', 0.88), lx, 0.25, lz, tidur);
    K(tidur, 4.45, 0.42, 2.15, S('', '#f2ecd8', 0.92), 0, 1.02, 0); // kasur
    const selimut = K(tidur, 3.1, 0.34, 2.25, S('', '#2e5aa8', 0.92), 0.62, 1.22, 0);
    for (let i = 0; i < 4; i++) K(tidur, 0.24, 0.38, 2.28, S('', '#57b8e8', 0.92), -0.55 + i * 0.78, 1.23, 0);
    bola(tidur, S('', '#fff6e0', 0.92), -1.75, 1.32, 0, 0.62, 0.24, 0.78); // bantal
    bola(tidur, S('', '#ffd92e', 0.85), -1.15, 1.42, 0.55, 0.3, 0.3, 0.3); // boneka bola
    bola(tidur, S('', '#e02a4a', 0.85), -1.15, 1.42, 0.55, 0.31, 0.12, 0.31);
    // meja kerja: sepatu bolong, kardus, benang + jarum, gunting
    meja(g, 3.4, 0, -10.2, 1.2, -0.15);
    sepatu(g, 2.55, 1.78, -10.1, 1.25, '#4a3a30', 0.5, { bolong: true, sol: '#c8bfae', tali: '#e8dcc0' });
    sepatu(g, 3.75, 1.78, -10.45, 1.25, '#4a3a30', 0.85, { sol: '#c8bfae', tali: '#e8dcc0' });
    const kardus = G(4.85, 1.78, -9.9, g); kardus.rotation.y = -0.4;
    K(kardus, 0.95, 0.7, 0.8, S('', '#b8905c', 0.92), 0, 0.35, 0);
    K(kardus, 0.98, 0.1, 0.84, S('', '#a87f4e', 0.92), 0, 0.72, 0, [0, 0, 0.28]);
    K(kardus, 0.5, 0.3, 0.04, S('', '#fff3d6', 0.85), 0, 0.38, 0.42);
    const benang = G(3.15, 1.82, -9.55, g);
    add(cy(0.17, 0.17, 0.42, 18), S('', '#e02a4a', 0.8), 0, 0.21, 0, benang);
    for (let i = 0; i < 4; i++) add(tor(0.175, 0.028, Math.PI * 2, 20), S('', '#ff5a7a', 0.8), 0, 0.1 + i * 0.09, 0, benang, [Math.PI / 2, 0, 0]);
    tali(g, [3.15, 2.1, -9.55], [2.75, 2.05, -9.95], 0.018, '#ff5a7a');
    tali(g, [2.75, 2.05, -9.95], [2.6, 2.2, -10.05], 0.014, '#c8d4de'); // jarum
    kaleng(g, 5.15, 0, -8.3, 1.05, 0.45);
    kursi(g, 3.2, 0, -8.1, 1.1, 3.0);
    buku(g, 1.9, 1.78, -10.5, 1.1, '#8a4ac8', 0.3);
    // lemari + poster bulan bintang
    const lemari = G(-7.3, 0, -12.6, g);
    K(lemari, 2.2, 4.6, 1.3, S('kayu', '#7a5230', 0.88), 0, 2.3, 0);
    K(lemari, 0.08, 4.2, 0.1, S('', '#4e3420', 0.88), 0, 2.3, 0.68);
    for (const sx of [-1, 1]) bola(lemari, S('', '#ffd92e', 0.35, { m: 0.6 }), sx * 0.22, 2.3, 0.72, 0.08, 0.08, 0.08);
    papanTeks(g, -1.2, 6.1, -14.6, 0.72, 'MIMPI\nBESAR', '#2a3a5e', '#ffd92e', 0, 150);
    potBunga(g, 6.9, 0, -12.8, 1.0, '#8a6ae8');
    const zzz = [];
    for (let i = 0; i < 3; i++)
      zzz.push(bola(g, S('', '#cfe0ff', 0.4, { tr: 0.75, em: '#a8c4ff', ei: 0.8 }), -5.6 + i * 0.45, 2.3 + i * 0.55, -10.2, 0.16 + i * 0.07, 0.16 + i * 0.07, 0.16));
    tiap(s => { if (!g.visible) return;
      selimut.position.y = 1.22 + Math.sin(s.t * 1.15) * 0.035; // napas tidur
      zzz.forEach((q, i) => { const u = (s.t * 0.3 + i / 3) % 1;
        q.position.y = 2.2 + u * 1.7; q.position.x = -5.7 + u * 1.1;
        const sc = (0.14 + u * 0.2); q.scale.set(sc, sc, sc); }); });
  }

  // S9 meja makan: surat lomba terbuka, nasi uap, teh, papan LOMBA PUISI
  { const g = pr('setMejaMakan');
    ruangan(g, { dinding: '#c8a878', jendelaX: [-5.4, 5.4], jendelaWarna: '#ffb84a', tirai: '#c84a5a', karpet: '#a83a3a' });
    lampuGantung(g, 0, 8.2, -8.8, 1.1, '#c85a2e');
    papanTeks(g, 0, 6.3, -14.6, 0.95, 'BEKAL ANAK', '#17365e', '#ffd92e', 0, 132);
    meja(g, 0, 0, -9.4, 1.45);
    K(g, 4.4, 0.07, 2.2, S('', '#fff6e0', 0.92), 0, 2.1, -9.4); // taplak
    for (const sx of [-1, 1]) K(g, 0.5, 0.07, 2.2, S('', '#c84a5a', 0.92), sx * 1.95, 2.11, -9.4);
    // surat lomba terbuka tengah meja
    const surat = G(0, 2.16, -9.15, g); surat.rotation.y = -0.08;
    for (const sx of [-1, 1]) {
      const hal = K(surat, 1.05, 0.045, 1.45, S('', '#fffdf2', 0.9), sx * 0.52, 0.05, 0, [0, 0, sx * -0.1]);
      hal.castShadow = false;
      for (let i = 0; i < 5; i++)
        K(surat, 0.78 - (i % 2) * 0.18, 0.02, 0.09, S('', '#8a99a8', 0.8), sx * 0.52, 0.1, -0.48 + i * 0.24, [0, 0, sx * -0.1]);
    }
    bola(surat, S('', '#e02a2a', 0.5, { em: '#e02a2a', ei: 0.4 }), 0.55, 0.12, 0.5, 0.17, 0.05, 0.17); // stempel
    K(surat, 0.72, 0.025, 0.2, S('', '#17365e', 0.7), -0.52, 0.11, -0.62, [0, 0, 0.1]);
    const amplop = G(-1.75, 2.15, -9.7, g); amplop.rotation.y = 0.45;
    K(amplop, 1.25, 0.05, 0.85, S('', '#f2e4c8', 0.9), 0, 0.03, 0);
    K(amplop, 1.25, 0.04, 0.5, S('', '#e8d4ae', 0.9), 0, 0.1, -0.42, [-0.7, 0, 0]);
    bola(amplop, S('', '#ffd92e', 0.5), 0.42, 0.08, 0.22, 0.14, 0.03, 0.17);
    // hidangan: nasi uap, lauk, sayur, teh
    const nasi = G(-1.55, 2.13, -8.75, g);
    add(cy(0.62, 0.4, 0.34, 26), S('', '#2e7ac8', 0.4), 0, 0.17, 0, nasi);
    bola(nasi, S('', '#fffdf2', 0.9), 0, 0.42, 0, 0.55, 0.3, 0.55);
    uap(g, -1.55, 2.75, -8.75, 1.0, 6);
    const lauk = G(1.6, 2.13, -8.8, g);
    add(cy(0.66, 0.44, 0.16, 26), S('', '#f2ecd8', 0.35), 0, 0.08, 0, lauk);
    for (let i = 0; i < 5; i++) bola(lauk, S('', i % 2 ? '#c87a3a' : '#a85a2e', 0.7),
      Math.cos(i * 1.26) * 0.32, 0.24, Math.sin(i * 1.26) * 0.32, 0.2, 0.15, 0.2);
    uap(g, 1.6, 2.5, -8.8, 0.7, 4);
    const sayur = G(1.75, 2.13, -10.05, g);
    add(cy(0.55, 0.38, 0.42, 24), S('', '#57b84a', 0.45), 0, 0.21, 0, sayur);
    bola(sayur, S('', '#7ac74f', 0.8), 0, 0.45, 0, 0.48, 0.14, 0.48);
    for (let i = 0; i < 4; i++) bola(sayur, S('', '#ff8a3a', 0.7), (rnd(i, 141) - 0.5) * 0.6, 0.54, (rnd(i, 142) - 0.5) * 0.6, 0.11, 0.08, 0.11);
    uap(g, 1.75, 2.7, -10.05, 0.75, 5);
    for (const [tx, tz] of [[-0.95, -10.25], [0.95, -10.3], [-2.15, -9.9]]) { // gelas teh
      add(cy(0.21, 0.17, 0.42, 18), S('', '#c8ecff', 0.15, { tr: 0.45 }), tx, 2.35, tz, g);
      add(cy(0.185, 0.16, 0.32, 18), S('', '#b85a1e', 0.3, { em: '#8a3a08', ei: 0.35 }), tx, 2.32, tz, g);
      uap(g, tx, 2.62, tz, 0.42, 3);
    }
    kaleng(g, 2.5, 2.13, -9.35, 0.8, 0.55);
    kursi(g, -1.5, 0, -7.3, 1.15, 0.15); kursi(g, 1.5, 0, -7.3, 1.15, -0.12);
    kursi(g, -2.9, 0, -9.6, 1.15, Math.PI / 2.2); kursi(g, 2.9, 0, -9.6, 1.15, -Math.PI / 2.2);
    potBunga(g, -5.6, 0, -8.6, 1.15, '#ff5a7a'); potBunga(g, 5.6, 0, -8.6, 1.15, '#ff9a3a');
    tiap(s => { if (!g.visible) return;
      surat.position.y = 2.16 + Math.max(0, Math.sin(s.t * 1.8)) * 0.03; });
  }
  // S10 teras malam: bulan bintang, kalender 7 HARI bergetar, kaleng penuh, payung tertutup
  { const g = pr('setTerasKalender');
    langit(g, ['#141e38', '#1e2c4e', '#2e4066', '#3f5478']);
    bulan(g, 10.5, 11.5, -52, 1.9);
    bintang(g, 55);
    gunung(g, { lapis: [['#2a3a58', -52, 14], ['#24344a', -44, 11], ['#1e362c', -36, 8]] });
    jalanBasah(g, { tanah: '#2a4630', jalan: '#4e3a28', kilau: '#cfe0ff', genangan: 5 });
    rumah(g, -1.5, -16.5, 1.3, { jemuranX: -9.6 });
    rumah(g, 11.5, -21, 0.9, { dinding: '#a8b8a0', jemuran: false });
    pohon(g, 6.8, -11.5, 1.1, '#1e4a2a'); pohon(g, -8.8, -12, 1.05, '#1e4a2a');
    pisang(g, 10.4, -10.5, 0.95);
    pagarBambu(g, 6.6, -8.6, 8, -0.3);
    tiangListrik(g, 5.8, -13.5, [11.6, -21]); tiangListrik(g, 11.6, -21, null);
    // kalender besar di tiang teras kanan, bergetar saat prog shot 10 (indeks 9)
    const kalender = G(3.9, 3.6, -10.9, g); kalender.rotation.y = -0.18;
    add(cy(0.09, 0.11, 5.4, 12), S('kayu', '#6e4a2c', 0.88), 0, -1.1, -0.25, kalender);
    K(kalender, 2.1, 2.7, 0.14, S('', '#e02a2a', 0.7), 0, 0, 0);
    const mukaKal = add(pl(1.92, 2.5), papan('7\nHARI', 512, 680, '#fff6e0', '#c81e1e', 210, { tepi: '#c81e1e' }), 0, 0, 0.1, kalender);
    mukaKal.castShadow = false;
    for (let i = 0; i < 7; i++) // tujuh kotak hari, dicoret berurutan
      K(kalender, 0.2, 0.2, 0.05, S('', i < 4 ? '#c81e1e' : '#ffd92e', 0.6), -0.72 + i * 0.24, -1.12, 0.12);
    kaleng(g, 2.2, 0, -8.6, 1.35, 1.0); // kaleng penuh
    for (let i = 0; i < 6; i++) koin(g, 2.2 + (rnd(i, 151) - 0.5) * 1.3, 0.12, -7.7 + rnd(i, 152) * 0.5, 1.1);
    payung(g, -4.6, 1.85, -9.6, 1.15, '#ffd92e', { tertutup: true, rz: 0.32 });
    const lent = lampuGantung(g, -1.5, 5.1, -10.6, 0.85, '#8a4a2e');
    ayam(g, -5.6, -6.4, 0.8, '#d8cbb2', 1.1);
    const kunang = [];
    for (let i = 0; i < 16; i++)
      kunang.push(bola(g, unik('#d8ff8a', 0.9, '#b8e84a', 1.8), (rnd(i, 153) - 0.5) * 18, 0.8 + rnd(i, 154) * 2.6, -6 - rnd(i, 155) * 9, 0.07, 0.07, 0.07));
    tiap(s => { if (!g.visible) return; const u = prog(s, 9);
      const getar = Math.sin(clamp01(u * 1.4) * Math.PI);
      kalender.rotation.z = Math.sin(s.t * 26) * 0.035 * getar;
      kalender.position.x = 3.9 + Math.sin(s.t * 31) * 0.03 * getar;
      lent.rotation.z = Math.sin(s.t * 1.4) * 0.08;
      kunang.forEach((q, i) => { q.position.y += Math.sin(s.t * 2.2 + i * 1.7) * 0.004;
        q.material.emissiveIntensity = 0.6 + Math.max(0, Math.sin(s.t * 2.6 + i * 2.3)) * 1.7; }); });
  }
  // S11 toko sepatu: papan, rak 3 tingkat warna-warni, etalase hitam mengilap, buku
  { const g = pr('setTokoSepatu');
    ruangan(g, { dinding: '#e8d8b8', lantai: '#b89a72', jendelaX: [-6.2], jendelaWarna: '#c8ecff', tirai: '#2e7ac8', karpet: '#c84a3a' });
    lampuGantung(g, -3, 8.2, -8.5, 1.0, '#2e7ac8');
    lampuGantung(g, 3.2, 8.2, -8.5, 1.0, '#c85a2e');
    papanTeks(g, 0, 6.9, -14.6, 1.15, 'TOKO SEPATU\n& BUKU', '#7a1010', '#ffd92e', 0, 118);
    // rak 3 tingkat penuh sepatu warna-warni
    const rak = G(-1.2, 0, -12.4, g);
    for (const sx of [-4.4, 4.4]) K(rak, 0.32, 5.6, 1.5, S('kayu', '#6e4a2c', 0.88), sx, 2.8, 0);
    const warnaSepatu = ['#e02a4a', '#2e7ac8', '#57b84a', '#ffd92e', '#8a4ac8', '#ff8a3a', '#2e6a6a', '#ff8ac2'];
    for (let t = 0; t < 3; t++) {
      K(rak, 9.1, 0.24, 1.65, S('kayu', '#7a5230', 0.88), 0, 0.45 + t * 1.8, 0);
      for (let i = 0; i < 6; i++) {
        const sx = -3.65 + i * 1.46, c = warnaSepatu[(i + t * 3) % 8];
        sepatu(rak, sx - 0.26, 0.58 + t * 1.8, 0.18, 0.92, c, 0.16, { ujung: '#ffffff' });
        sepatu(rak, sx + 0.3, 0.58 + t * 1.8, 0.28, 0.92, c, 0.05, { ujung: '#ffffff' });
        K(rak, 0.55, 0.34, 0.05, S('', '#fff3d6', 0.8), sx, 0.78 + t * 1.8, 0.86); // label harga
      }
    }
    K(rak, 9.3, 0.3, 1.8, S('kayu', '#5e3d24', 0.88), 0, 5.75, 0);
    for (let i = 0; i < 5; i++) // kotak sepatu di atas rak
      K(rak, 1.25, 0.62, 1.0, S('', warnaSepatu[i % 8], 0.8), -3.4 + i * 1.7, 6.22, 0, [0, (rnd(i, 161) - 0.5) * 0.2, 0]);
    // etalase kaca: sepatu hitam mengilap di alas merah
    const etalase = G(4.6, 0, -9.2, g); etalase.rotation.y = -0.35;
    K(etalase, 3.0, 1.5, 1.7, S('kayu', '#5e3d24', 0.85), 0, 0.75, 0);
    K(etalase, 2.8, 0.18, 1.5, S('', '#a81e2e', 0.85), 0, 1.6, 0);
    sepatu(etalase, -0.55, 1.7, 0.1, 1.35, '#14141c', 0.35, { kilap: true, sol: '#2a2a32', tali: '#3a3f47' });
    sepatu(etalase, 0.75, 1.7, -0.25, 1.35, '#14141c', 0.15, { kilap: true, sol: '#2a2a32', tali: '#3a3f47' });
    const kaca = K(etalase, 3.0, 1.7, 1.7, unik('#cfe8ff', 0.16, '#a8cce8', 0.25), 0, 2.55, 0);
    kaca.castShadow = false;
    for (const [ex, ez] of [[-1.48, -0.83], [1.48, -0.83], [-1.48, 0.83], [1.48, 0.83]])
      K(etalase, 0.1, 1.75, 0.1, S('', '#c9973f', 0.35, { m: 0.6 }), ex, 2.55, ez);
    K(etalase, 3.1, 0.14, 1.8, S('', '#c9973f', 0.35, { m: 0.6 }), 0, 3.45, 0);
    const bintangKilau = bola(etalase, S('', '#ffffff', 0.25, { tr: 0.85, em: '#ffd92e', ei: 2 }), 0.1, 2.6, 0.9, 0.34, 0.34, 0.08);
    // rak buku samping + meja kasir
    const rakBuku = G(6.6, 0, -12.8, g); rakBuku.rotation.y = -0.25;
    for (const sx of [-1.3, 1.3]) K(rakBuku, 0.26, 4.6, 1.1, S('kayu', '#6e4a2c', 0.88), sx, 2.3, 0);
    for (let t = 0; t < 3; t++) {
      K(rakBuku, 2.85, 0.2, 1.15, S('kayu', '#7a5230', 0.88), 0, 0.4 + t * 1.55, 0);
      for (let i = 0; i < 6; i++)
        K(rakBuku, 0.3, 1.05 + (i % 3) * 0.12, 0.72, S('', warnaSepatu[(i + t * 2) % 8], 0.75), -1.05 + i * 0.4, 0.98 + t * 1.55, 0.05, [0, 0, i === 5 ? -0.18 : 0]);
    }
    meja(g, -5.4, 0, -8.8, 1.15, 0.3);
    buku(g, -5.8, 1.68, -8.7, 1.25, '#2e7ac8', 0.4);
    buku(g, -5.05, 1.68, -9.0, 1.1, '#e02a4a', -0.2);
    kaleng(g, -4.6, 0, -7.6, 1.0, 0.85);
    potBunga(g, 6.4, 0, -8.2, 1.1, '#ff8ac2');
    tiap(s => { if (!g.visible) return;
      const p = 0.6 + Math.max(0, Math.sin(s.t * 3.4)) * 0.9;
      bintangKilau.scale.set(0.34 * p, 0.34 * p, 0.08);
      bintangKilau.rotation.z = s.t * 1.8; });
  }
  // S12 aula panggung: tirai merah, spanduk, mikrofon, sorot, pintu bercahaya kanan
  { const g = pr('setAulaPanggung');
    ruangan(g, { dinding: '#5e4630', lantai: '#7a5230', jendela: false });
    const panggung = K(g, 17, 0.9, 7.5, S('kayu', '#8a5f34', 0.85), 0, 0.45, -11.5);
    panggung.material.userData.lantai = 1;
    for (let i = 0; i < 5; i++) K(g, 17, 0.05, 0.14, S('', '#5e3d24', 0.85), 0, 0.92, -14.4 + i * 1.5);
    K(g, 17, 0.55, 0.3, S('', '#a81e2e', 0.85), 0, 0.62, -7.85); // bibir panggung
    for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) // tangga samping
      K(g, 1.6, 0.3, 0.85, S('kayu', '#7a5230', 0.88), sx * 8.6, 0.15 + i * 0.3, -8.6 + i * 0.55);
    // tirai merah bergelombang kiri-kanan + valance atas
    const tirai = [];
    for (const sx of [-1, 1]) {
      const lap = G(sx * 6.9, 0, -14.2, g);
      for (let i = 0; i < 6; i++)
        bola(lap, S('', i % 2 ? '#a81e2e' : '#c82a3a', 0.92), sx * i * 0.42, 4.6, Math.sin(i * 1.4) * 0.22, 0.34, 4.4, 0.34);
      K(lap, 0.5, 0.5, 0.6, S('', '#ffd92e', 0.5, { m: 0.4 }), sx * 0.2, 1.6, 0.4); // pengikat emas
      tirai.push(lap);
    }
    for (let i = 0; i < 17; i++)
      bola(g, S('', i % 2 ? '#a81e2e' : '#c82a3a', 0.92), -7.2 + i * 0.9, 8.6 - Math.abs(Math.sin(i * 0.9)) * 0.35, -14.1, 0.52, 0.95, 0.4);
    K(g, 16.5, 0.5, 0.5, S('', '#7a1010', 0.9), 0, 9.35, -14.1);
    // latar panggung + spanduk
    K(g, 11.5, 7.6, 0.35, S('', '#2a3a5e', 0.92), 0, 4.7, -14.55);
    for (let i = 0; i < 22; i++)
      bola(g, S('', '#ffd92e', 0.35, { em: '#ffb92e', ei: 1.2 }), (rnd(i, 171) - 0.5) * 10.5, 1.6 + rnd(i, 172) * 6.4, -14.3, 0.09, 0.09, 0.09);
    papanTeks(g, 0, 7.55, -14.25, 1.3, 'PENTAS SEKOLAH', '#fff6e0', '#a81e2e', 0, 140);
    // mikrofon berdiri tengah panggung
    const mic = G(0, 0.9, -10.6, g);
    add(cy(0.5, 0.58, 0.14, 22), S('', '#2a2a32', 0.5, { m: 0.5 }), 0, 0.07, 0, mic);
    add(cy(0.045, 0.045, 3.1, 10), S('', '#3a3f47', 0.4, { m: 0.6 }), 0, 1.65, 0, mic, [0, 0, 0.06]);
    bola(mic, S('', '#23232e', 0.55), -0.2, 3.35, 0, 0.3, 0.42, 0.3);
    add(tor(0.3, 0.04, Math.PI * 2, 22), S('', '#c9973f', 0.35, { m: 0.6 }), -0.2, 3.28, 0, mic, [Math.PI / 2.4, 0, 0]);
    tali(g, [0.05, 1.0, -10.6], [1.4, 0.95, -9.2], 0.03, '#1c1b20');
    tali(g, [1.4, 0.95, -9.2], [2.8, 0.95, -9.8], 0.03, '#1c1b20');
    // sorot lampu dari atas
    const sorot = [];
    for (const [sx, c] of [[-3.6, '#ffd98a'], [0, '#fff0b8'], [3.6, '#ffb8d8']]) {
      const berkas = add(cy(0.35, 2.1, 8.6, 24), unik(c, 0.13, c, 0.9), sx * 0.72, 5.1, -11.3, g, [0.1, 0, sx * 0.055]);
      berkas.castShadow = false; sorot.push(berkas);
      add(cy(0.3, 0.42, 0.7, 16), S('', '#2a2a32', 0.5, { m: 0.5 }), sx, 9.35, -11.8, g, [0.35, 0, 0]);
      bola(g, S('', c, 0.3, { em: c, ei: 2.2 }), sx, 9.05, -11.62, 0.26, 0.26, 0.26);
      bola(g, S('', c, 0.4, { tr: 0.4, em: c, ei: 1.1 }), sx * 0.55, 0.96, -10.9, 1.5, 0.08, 1.1);
    }
    // pintu bercahaya di kanan panggung
    const pintu = G(7.6, 0.9, -13.9, g); pintu.rotation.y = -0.22;
    K(pintu, 1.9, 4.3, 0.24, S('kayu', '#5e4030', 0.88), 0, 2.15, 0);
    K(pintu, 1.55, 3.95, 0.14, S('', '#ffe9b8', 0.3, { em: '#ffd98a', ei: 1.9 }), 0, 2.1, 0.1);
    const daunPintu = K(pintu, 1.45, 3.85, 0.1, S('kayu', '#8a5f34', 0.88), -0.72, 2.05, 0.32, [0, -0.85, 0]);
    daunPintu.castShadow = false;
    const cahayaPintu = add(cy(0.5, 1.9, 5.2, 22), unik('#ffe9b8', 0.14, '#ffd98a', 1), 6.2, 2.6, -12.2, g, [0.5, 0, 1.05]);
    cahayaPintu.castShadow = false;
    for (const sx of [-1, 1]) { // pot bunga tepi panggung
      potBunga(g, sx * 5.6, 0.9, -8.6, 1.15, '#ff5a7a');
      potBunga(g, sx * 7.3, 0.9, -8.8, 0.95, '#ffd92e');
    }
    tiap(s => { if (!g.visible) return;
      tirai.forEach((lap, i) => { lap.rotation.z = Math.sin(s.t * 0.9 + i * 2.4) * 0.014; });
      sorot.forEach((b, i) => { b.material.opacity = 0.11 + Math.max(0, Math.sin(s.t * 1.6 + i * 2.1)) * 0.07; });
      mic.rotation.z = Math.sin(s.t * 1.3) * 0.012; });
  }
  // S13 aula kursi penonton + spanduk JUARA + piala berputar + confetti
  { const g = pr('setAulaKursi');
    ruangan(g, { dinding: '#6a5240', lantai: '#7a5230', jendelaX: [-6.4, 6.4], jendelaWarna: '#ffe0b8', tirai: '#a81e2e' });
    lampuGantung(g, -3.4, 8.2, -8, 1.0, '#c85a2e');
    lampuGantung(g, 3.4, 8.2, -8, 1.0, '#c85a2e');
    papanTeks(g, 0, 7.3, -14.6, 1.25, 'JUARA', '#a81e2e', '#ffd92e', 0, 210);
    for (const sx of [-1, 1]) for (let i = 0; i < 5; i++) // tirai samping
      bola(g, S('', i % 2 ? '#a81e2e' : '#c82a3a', 0.92), sx * (7.6 + i * 0.36), 4.4, -14.3, 0.3, 4.3, 0.3);
    // deretan kursi penonton
    const warnaKursi = ['#2e5aa8', '#a81e2e', '#2e6a6a', '#8a5a2e'];
    for (let r = 0; r < 3; r++) for (let i = 0; i < 7; i++) {
      if (r === 0 && i >= 3 && i <= 3) continue; // lorong tengah depan
      kursi(g, -5.4 + i * 1.8 + (r % 2) * 0.4, r * 0.34, -8.2 - r * 2.1, 1.12, Math.PI + (rnd(i + r * 7, 181) - 0.5) * 0.14, warnaKursi[(i + r) % 4]);
      K(g, 1.9, 0.34, 1.7, S('kayu', '#6e4a2c', 0.9), -5.4 + i * 1.8 + (r % 2) * 0.4, r * 0.34 - 0.17, -8.2 - r * 2.1);
    }
    // piala emas berputar di meja tengah depan
    meja(g, 0, 0, -6.2, 0.95);
    K(g, 2.2, 0.09, 1.3, S('', '#a81e2e', 0.9), 0, 1.42, -6.2);
    const piala = G(0, 1.47, -6.2, g);
    add(cy(0.42, 0.5, 0.22, 22), S('', '#8a5f34', 0.5, { m: 0.4 }), 0, 0.11, 0, piala);
    add(cy(0.13, 0.2, 0.55, 16), S('', '#ffd92e', 0.25, { m: 0.8, em: '#c9973f', ei: 0.5 }), 0, 0.48, 0, piala);
    add(cy(0.78, 0.3, 1.05, 26), S('', '#ffd92e', 0.22, { m: 0.85, em: '#ffb92e', ei: 0.55 }), 0, 1.28, 0, piala);
    add(tor(0.78, 0.07, Math.PI * 2, 30), S('', '#fff0b8', 0.25, { m: 0.8, em: '#ffd92e', ei: 0.7 }), 0, 1.82, 0, piala, [Math.PI / 2, 0, 0]);
    for (const sx of [-1, 1])
      add(tor(0.42, 0.075, Math.PI, 24), S('', '#ffd92e', 0.25, { m: 0.85, em: '#c9973f', ei: 0.5 }), sx * 0.82, 1.35, 0, piala, [0, 0, sx * Math.PI / 2]);
    bola(piala, S('', '#e02a4a', 0.3, { em: '#e02a4a', ei: 0.8 }), 0, 1.3, 0.62, 0.17, 0.17, 0.1);
    bola(g, S('', '#ffd92e', 0.3, { tr: 0.1, em: '#ffb92e', ei: 0.55 }), 0, 2.9, -6.2, 0.85, 0.85, 0.85);
    // confetti jatuh
    const confetti = [];
    const warnaConfetti = ['#e02a4a', '#ffd92e', '#2e7ac8', '#57b84a', '#ff8ac2', '#ff8a3a'];
    for (let i = 0; i < 70; i++) {
      const q = K(g, 0.2, 0.28, 0.03, S('', warnaConfetti[i % 6], 0.6, { ds: 1 }),
        (rnd(i, 182) - 0.5) * 15, rnd(i, 183) * 9, -5.5 - rnd(i, 184) * 8);
      q.castShadow = false;
      confetti.push([q, q.position.x, q.position.y, i]);
    }
    potBunga(g, -6.8, 0, -6.6, 1.15, '#ff5a7a'); potBunga(g, 6.8, 0, -6.6, 1.15, '#ffd92e');
    tiap(s => { if (!g.visible) return;
      piala.rotation.y = s.t * 1.5;
      piala.position.y = 1.47 + Math.sin(s.t * 2.2) * 0.07;
      for (const [q, x0, y0, i] of confetti) {
        const yy = ((y0 - s.t * (1.1 + (i % 5) * 0.16)) % 9.5 + 9.5) % 9.5;
        q.position.y = yy + 0.2;
        q.position.x = x0 + Math.sin(s.t * 2.4 + i * 1.3) * 0.45;
        q.rotation.set(s.t * (2 + (i % 4)) + i, s.t * 1.7 + i * 0.7, i);
      } });
  }
  // S14 teras senja: kaleng, celengan ayam, koin tumpah, sepatu di bangku semir
  { const g = pr('setTerasSenja');
    langit(g, ['#4a3a6a', '#a85a6a', '#e8763a', '#ffb84a']);
    matahari(g, -10.5, 5.2, -54, 2.4);
    gunung(g, { lapis: [['#5a4a7a', -52, 14], ['#46586a', -44, 11], ['#2e4a38', -36, 8]] });
    jalanBasah(g, { tanah: '#3f6034', jalan: '#5e4230', kilau: '#ff9a3a', genangan: 7 });
    rumah(g, 0.5, -16.5, 1.3, { jemuranX: 6.2 });
    rumah(g, -12.5, -21, 0.9, { dinding: '#b8c8b0', jemuran: false });
    pohon(g, -7.4, -11.5, 1.15); pohon(g, 7.8, -12, 1.05);
    pisang(g, 10.8, -10.5, 0.95); pisang(g, -10.8, -10.5, 1.0);
    pagarBambu(g, -6.6, -8.6, 8, 0.3); pagarBambu(g, 7.2, -8.8, 8, -0.3);
    tiangListrik(g, 5.9, -13.5, [11.8, -21]); tiangListrik(g, 11.8, -21, null);
    burung(g, 6, 11.5);
    // bangku semir + sepatu hitam mengilap
    const bangku = G(2.9, 0, -8.4, g); bangku.rotation.y = -0.3;
    K(bangku, 2.5, 0.22, 1.15, S('kayu', '#7a5230', 0.88), 0, 0.95, 0);
    for (const [lx, lz] of [[-1.05, -0.42], [1.05, -0.42], [-1.05, 0.42], [1.05, 0.42]])
      add(cy(0.09, 0.11, 0.95, 10), S('kayu', '#5e3d24', 0.88), lx, 0.47, lz, bangku);
    K(bangku, 0.85, 0.5, 0.85, S('kayu', '#6e4a2c', 0.88), -0.55, 1.32, 0, [0, 0, 0.18]); // sandaran kaki miring
    sepatu(bangku, -0.5, 1.62, 0, 1.3, '#14141c', 0.2, { kilap: true, sol: '#2a2a32', tali: '#3a3f47' });
    sepatu(bangku, 0.85, 1.06, 0.15, 1.3, '#14141c', -0.15, { kilap: true, sol: '#2a2a32', tali: '#3a3f47' });
    const sikat = G(0.35, 1.12, -0.42, bangku); sikat.rotation.y = 0.7;
    K(sikat, 0.62, 0.14, 0.26, S('kayu', '#9a713f', 0.85), 0, 0.16, 0);
    for (let i = 0; i < 6; i++) K(sikat, 0.07, 0.16, 0.22, S('', '#3a2a1a', 0.95), -0.25 + i * 0.1, 0.02, 0);
    add(cy(0.24, 0.24, 0.16, 20), S('', '#2a2a32', 0.4), -1.0, 1.14, -0.35, bangku); // kaleng semir
    bola(bangku, S('', '#14141c', 0.2), -1.0, 1.23, -0.35, 0.2, 0.05, 0.2);
    bola(bangku, S('', '#f2e8d8', 0.92), 0.95, 1.12, -0.4, 0.34, 0.13, 0.28); // kain lap
    // kaleng sekolah + celengan ayam + koin tumpah
    kaleng(g, -2.7, 0, -8.2, 1.3, 0.9);
    const celengan = G(-4.3, 0, -8.7, g); celengan.rotation.y = 0.6;
    bola(celengan, S('', '#e88a3a', 0.45), 0, 0.62, 0, 0.72, 0.62, 0.58);
    bola(celengan, S('', '#e88a3a', 0.45), 0.62, 0.95, 0, 0.34, 0.34, 0.32);
    add(cy(0.01, 0.13, 0.34, 10), S('', '#ffd92e', 0.55), 0.98, 0.9, 0, celengan, [0, 0, -Math.PI / 2]);
    for (let i = 0; i < 3; i++) bola(celengan, S('', '#e02a2a', 0.55), 0.52 + i * 0.13, 1.3, 0, 0.1, 0.14, 0.06);
    bola(celengan, S('', '#1c1b20', 0.4), 0.8, 1.02, 0.26, 0.06, 0.06, 0.06);
    for (let i = 0; i < 4; i++) bola(celengan, S('', '#c86a2e', 0.5), -0.72, 0.92 + i * 0.13, (i - 1.5) * 0.14, 0.5, 0.14, 0.1, [0, 0, 0.8]);
    K(celengan, 0.5, 0.06, 0.12, S('', '#8a4a1e', 0.6), 0, 1.26, 0); // lubang koin
    koin(celengan, 0, 1.48, 0, 1.0, [0.2, 0, 0.15]);
    for (const [lx, lz] of [[-0.35, -0.3], [0.4, -0.3], [-0.35, 0.3], [0.4, 0.3]])
      add(cy(0.07, 0.09, 0.32, 10), S('', '#c86a2e', 0.6), lx, 0.16, lz, celengan);
    const koinTumpah = [];
    for (let i = 0; i < 16; i++) {
      const k = koin(g, -3.5 + (rnd(i, 191) - 0.5) * 2.6, 0.1 + rnd(i, 192) * 0.12, -7.2 + (rnd(i, 193) - 0.5) * 1.3, 1.15);
      koinTumpah.push(k);
    }
    ayam(g, 5.4, -6.2, 0.9, '#f2e8d8', -0.8);
    ayam(g, -5.8, -6.0, 0.65, '#ffd92e', 1.4);
    const lent = lampuGantung(g, 0.5, 5.1, -10.9, 0.85, '#8a4a2e');
    tiap(s => { if (!g.visible) return;
      lent.rotation.z = Math.sin(s.t * 1.3) * 0.07;
      celengan.rotation.z = Math.sin(s.t * 2.1) * 0.02;
      koinTumpah.forEach((k, i) => { k.position.y = 0.1 + Math.max(0, Math.sin(s.t * 3 + i * 1.6)) * 0.05; }); });
  }
  // S15 teras hangat: rumah, lentera goyang, bunga-bunga
  { const g = pr('setTerasHangat');
    langit(g, ['#3a4a7a', '#8a5a7a', '#e88a4a', '#ffc46a']);
    matahari(g, 11, 6.4, -54, 2.2);
    gunung(g, { lapis: [['#5a5a8a', -52, 14], ['#46607a', -44, 11], ['#33523e', -36, 8]] });
    jalanBasah(g, { tanah: '#47703a', jalan: '#6a4a30', kilau: '#ffb84a', genangan: 6 });
    rumah(g, 0, -16.5, 1.32, { jemuranX: 5.8 });
    rumah(g, -12.5, -21, 0.9, { dinding: '#d8b890', jemuran: false });
    rumah(g, 12.8, -22, 0.85, { dinding: '#b8c8b0', jemuran: false });
    pohon(g, -7.4, -11.5, 1.15); pohon(g, 7.8, -12, 1.05);
    pisang(g, -10.8, -10.5, 1.0); pisang(g, 10.8, -10.5, 0.95);
    pagarBambu(g, -6.6, -8.6, 8, 0.3); pagarBambu(g, 7.2, -8.8, 8, -0.3);
    tiangListrik(g, 5.9, -13.5, [11.8, -21]); tiangListrik(g, 11.8, -21, null);
    burung(g, 7, 11);
    // lentera kertas goyang di teras
    const lentera = [];
    tali(g, [-4.6, 4.9, -10.7], [4.6, 4.9, -10.7], 0.025, '#2a2118');
    const warnaLentera = ['#ff8a3a', '#ffd92e', '#ff5a7a', '#57b8e8', '#ff8a3a'];
    for (let i = 0; i < 5; i++) {
      const q = G(-3.7 + i * 1.85, 4.9, -10.7, g);
      add(cy(0.025, 0.025, 0.55, 8), S('', '#2a2118', 0.8), 0, -0.27, 0, q);
      const badanMat = unik(warnaLentera[i], 0.92, warnaLentera[i], 1.15);
      const badan = add(sp(0.46, 22), badanMat, 0, -1.0, 0, q);
      badan.scale.set(1, 0.82, 1); badan.castShadow = false;
      for (let j = 0; j < 3; j++) add(tor(0.44 - Math.abs(j - 1) * 0.09, 0.022, Math.PI * 2, 24),
        S('', '#fff3d6', 0.6), 0, -1.0 + (j - 1) * 0.24, 0, q, [Math.PI / 2, 0, 0]);
      add(cy(0.2, 0.2, 0.12, 14), S('', '#8a4a2e', 0.6), 0, -0.6, 0, q);
      add(cy(0.03, 0.09, 0.5, 10), S('', '#e02a4a', 0.7), 0, -1.62, 0, q); // rumbai
      q.userData.mat = badanMat;
      lentera.push(q);
    }
    // taman bunga depan teras
    for (let i = 0; i < 12; i++) {
      const fx = -5.5 + i * 1.0 + (rnd(i, 201) - 0.5) * 0.4, fz = -7.6 - (i % 3) * 0.55;
      if (Math.abs(fx) < 1.6) continue;
      potBunga(g, fx, 0, fz, 0.85 + (i % 3) * 0.14, ['#ff5a7a', '#ffd92e', '#ff8ac2', '#ff8a3a'][i % 4]);
    }
    kaleng(g, 3.1, 0, -8.3, 1.15, 0.95);
    payung(g, -3.4, 1.8, -9.4, 1.1, '#ffd92e', { tertutup: true, rz: -0.3 });
    ayam(g, 5.2, -6.0, 0.85, '#c87a3a', -0.9);
    ayam(g, -4.9, -5.8, 0.6, '#ffd92e', 1.2);
    tiap(s => { if (!g.visible) return;
      lentera.forEach((q, i) => { q.rotation.z = Math.sin(s.t * 1.45 + i * 1.15) * 0.13;
        q.rotation.x = Math.sin(s.t * 1.1 + i * 0.8) * 0.07;
        q.userData.mat.emissiveIntensity = 1.05 + Math.sin(s.t * 7 + i * 2.4) * 0.22; }); });
  }
  // S16 callback fajar: desa fajar + payung kuning besar atas tengah
  { const g = pr('setCallbackFajar');
    desaFajar(g);
    const payungBesar = payung(g, 0, 4.7, -7.2, 1.35, '#ffd92e', { rz: 0.06 });
    const kilau = bola(g, S('', '#ffd92e', 0.3, { tr: 0.22, em: '#ffb92e', ei: 1.1 }), 0, 4.9, -7.2, 3.4, 1.1, 1.2);
    tiap(s => { if (!g.visible) return;
      payungBesar.rotation.z = 0.06 + Math.sin(s.t * 1.5) * 0.045;
      payungBesar.position.y = 4.35 + Math.sin(s.t * 1.9) * 0.08;
      const p = 1 + Math.sin(s.t * 2.6) * 0.12;
      kilau.scale.set(3.4 * p, 1.1 * p, 1.2); });
  }

  // Pasar pagi: lapak sayur berpayung warna, keranjang, timbangan, papan PASAR PAGI
  { const g = pr('setPasar');
    langit(g, ['#5a7fd8', '#a8c8e8', '#ffd9a8', '#ffb84a']);
    matahari(g, 11, 8.5, -54, 2.1);
    gunung(g);
    jalanBasah(g, { tanah: '#6a7a4a', jalan: '#8a6a48', kilau: '#ffd9a8', genangan: 3 });
    papanTeks(g, 0, 7.6, -15.5, 1.25, 'PASAR PAGI', '#14532d', '#ffd92e', 0, 150);
    const lapak = (x, z, warna, sayur) => {
      const q = G(x, 0, z, g);
      meja(q, 0, 0, 0, 1.5, 0);
      for (const sx of [-1, 1]) add(cy(0.06, 0.07, 3.4, 10), S('kayu', '#6e4a2c', 0.88), sx * 1.9, 1.7, -0.5, q);
      const atap = K(q, 4.6, 0.16, 2.6, S('', warna, 0.85), 0, 3.55, 0, [0.16, 0, 0.03]);
      atap.castShadow = false;
      for (let i = 0; i < 4; i++) K(q, 0.55, 0.17, 2.62, S('', '#fff6e0', 0.85), -1.7 + i * 1.13, 3.57, 0, [0.16, 0, 0.03]);
      for (let i = 0; i < 5; i++) { // keranjang sayur di meja
        const kx = -1.6 + i * 0.8;
        add(cy(0.38, 0.29, 0.46, 14), S('', '#b98a52', 0.9), kx, 2.28, 0.35, q);
        for (let j = 0; j < 5; j++) bola(q, S('', sayur[(i + j) % sayur.length], 0.8),
          kx + (rnd(i * 7 + j, 301) - 0.5) * 0.44, 2.6 + rnd(j, 302) * 0.18, 0.35 + (rnd(j, 303) - 0.5) * 0.32, 0.2, 0.17, 0.2);
      }
      for (let i = 0; i < 3; i++) { // karung di tanah
        bola(q, S('', ['#c8b890', '#b8a878', '#d8c8a0'][i], 0.92), -1.5 + i * 1.5, 0.42, 1.15, 0.55, 0.46, 0.5);
        bola(q, S('', sayur[i % sayur.length], 0.85), -1.5 + i * 1.5, 0.86, 1.15, 0.4, 0.2, 0.38);
      }
      return q;
    };
    lapak(-5.6, -11.5, '#e02a4a', ['#57b84a', '#ff8a3a', '#e02a2a', '#7ac74f']);
    lapak(0.2, -13.5, '#2e7ac8', ['#ff8a3a', '#ffd92e', '#57b84a', '#ff5a7a']);
    lapak(5.9, -11.5, '#57b84a', ['#e02a2a', '#7ac74f', '#ffb84a', '#3f9a3a']);
    // timbangan gantung tengah
    const tim = G(3.4, 0, -8.6, g);
    add(cy(0.05, 0.06, 2.6, 10), S('kayu', '#6e4a2c', 0.88), 0, 1.3, 0, tim);
    K(tim, 1.7, 0.09, 0.09, S('', '#8a93a8', 0.5), 0, 2.55, 0);
    for (const sx of [-1, 1]) {
      tali(tim, [sx * 0.8, 2.55, 0], [sx * 0.8, 1.95, 0], 0.018, '#3a3a42');
      add(cy(0.42, 0.3, 0.14, 18), S('', '#c9973f', 0.4, { m: 0.55 }), sx * 0.8, 1.9, 0, tim);
    }
    bola(tim, S('', '#ff8a3a', 0.8), -0.8, 2.05, 0, 0.3, 0.2, 0.3);
    pohon(g, -8.6, -10, 1.05); pohon(g, 9.2, -10.5, 1.1);
    ayam(g, -3.6, -6.0, 0.85, '#f2e8d8', 0.8);
    burung(g, 6, 11.5);
    tiap(s => { if (!g.visible) return; tim.rotation.z = Math.sin(s.t * 1.6) * 0.04; });
  }
  // Sumur pagi: cincin sumur batu, tiang + katrol + tali + ember air, genangan, pisang
  { const g = pr('setSumur');
    langit(g, ['#3a5a8a', '#8a7a9a', '#e88a4a', '#ffc46a']);
    matahari(g, -10, 6.2, -54, 2.1);
    gunung(g);
    jalanBasah(g, { tanah: '#4a6a34', jalan: '#6a4a30', genangan: 9 });
    sawah(g, 13, -20, 14, 10);
    rumah(g, -8.6, -16, 1.0, { jemuranX: -9.4 });
    rumah(g, 9.4, -19, 0.88, { dinding: '#b8c8b0', jemuran: false });
    pohon(g, -6.2, -11, 1.1); pisang(g, 7.2, -10, 1.0); pisang(g, -11, -10.5, 0.95);
    pagarBambu(g, -7, -8.4, 8, 0.28); pagarBambu(g, 7.6, -9, 8, -0.28);
    const sumur = G(2.2, 0, -9.8, g);
    add(cy(1.25, 1.4, 1.15, 26), S('', '#8a8a92', 0.9), 0, 0.57, 0, sumur);
    add(cy(1.05, 1.05, 0.2, 26), S('', '#2a4a6a', 0.25, { em: '#3a6a9a', ei: 0.35 }), 0, 1.08, 0, sumur); // air gelap
    add(tor(1.28, 0.13, Math.PI * 2, 30), S('', '#6e6e78', 0.88), 0, 1.16, 0, sumur, [Math.PI / 2, 0, 0]);
    for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2;
      bola(sumur, S('', i % 2 ? '#7a7a84' : '#9a9aa2', 0.92), Math.cos(a) * 1.32, 0.35 + (i % 3) * 0.3, Math.sin(a) * 1.32, 0.3, 0.24, 0.3); }
    for (const sx of [-1, 1]) add(cy(0.09, 0.11, 3.6, 12), S('kayu', '#6e4a2c', 0.88), sx * 1.55, 1.8, 0, sumur);
    K(sumur, 3.7, 0.18, 1.9, S('', '#a83a3a', 0.85), 0, 3.78, 0, [0.14, 0, 0.02]); // atap sumur
    K(sumur, 3.7, 0.14, 0.5, S('', '#fff6e0', 0.85), 0, 3.86, -0.55, [0.14, 0, 0.02]);
    const katrol = G(0, 3.25, 0, sumur);
    add(cy(0.3, 0.3, 0.16, 20), S('kayu', '#8a6238', 0.85), 0, 0, 0, katrol, [Math.PI / 2, 0, 0]);
    const ember = G(0, 0, 0, sumur);
    tali(ember, [0, 3.25, 0], [0, 1.85, 0], 0.028, '#4a3a28');
    add(cy(0.46, 0.36, 0.72, 20), S('', '#2e6a8a', 0.55, { m: 0.25 }), 0, 1.45, 0, ember);
    add(cy(0.42, 0.42, 0.1, 20), S('', '#7ac8e8', 0.2, { em: '#5aa8d8', ei: 0.4 }), 0, 1.78, 0, ember); // air ember
    add(tor(0.44, 0.035, Math.PI, 20), S('', '#3a3a42', 0.6), 0, 1.82, 0, ember, [0, 0, 0]);
    // ember kedua + gayung di tanah
    add(cy(0.5, 0.4, 0.78, 20), S('', '#c84a3a', 0.6), -2.6, 0.39, 1.2, sumur);
    add(cy(0.46, 0.46, 0.1, 20), S('', '#7ac8e8', 0.2, { em: '#5aa8d8', ei: 0.4 }), -2.6, 0.74, 1.2, sumur);
    ayam(g, -4.2, -6.2, 0.9, '#c87a3a', -0.7);
    burung(g, 6, 11);
    tiap(s => { if (!g.visible) return;
      ember.position.y = Math.sin(s.t * 1.15) * 0.16;
      katrol.rotation.z = Math.sin(s.t * 1.15) * 0.35; });
  }
  // THUMB Ibu: desa fajar + kaleng sekolah, tanpa payung kuning
  { const g = pr('setThumbIbu');
    desaFajar(g, { matahariX: 8.5 });
    kaleng(g, -3.6, 0, -7.4, 1.5, 0.9);
    for (let i = 0; i < 5; i++) koin(g, -3.6 + (rnd(i, 211) - 0.5) * 1.8, 0.12, -6.4 + rnd(i, 212) * 0.6, 1.2);
    potBunga(g, 3.9, 0, -7.8, 1.15, '#ff8ac2');
    potBunga(g, -5.2, 0, -8.4, 0.95, '#ff5a7a');
  }
  // THUMB desa fajar patokan
  { const g = pr('setThumbBapak');
    desaFajar(g, { matahariX: 8.5 });
    payung(g, 3.4, 3.9, -8.2, 1.35, '#ffd92e', { rz: 0.18 });
    kaleng(g, -3.6, 0, -7.4, 1.5, 0.9);
    for (let i = 0; i < 5; i++) koin(g, -3.6 + (rnd(i, 211) - 0.5) * 1.8, 0.12, -6.4 + rnd(i, 212) * 0.6, 1.2);
  }
}
