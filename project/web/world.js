// world.js "Kenapa Tangan Ibu Kapalan?": background desa Indonesia (basis Bapak) + pasar + sumur + thumbnail + badge.
// Tokoh manusia digambar story.js; file ini hanya background + properti.
// Animasi objek lewat tiap() dengan waktu absolut s.t;
// T = detik mulai tiap shot (ditulis ulang buat-story.py dari timing.json).
import { alat, muatTekstur } from './world-tools.js';
export { muatTekstur };
const T = [0,3.87,8.6,13.94,17.87,25.68,29.69,34.25,39.47,44.28,48.34,53.39,57.82,63.3,68.1,72.66,76.88,81.77,86.81]; // TIMING Nagoro pra-batch

export function bangun(scene) {
  const A = alat(scene);
  latar(A);
  papanAngka(A, 'signNagoro', 'NAGORO\nTOKUSHIMA', '#14532d', '#ffffff');
  papanAngka(A, 'sign350', '350 BONEKA\n25 WARGA', '#7a1010', '#ffd92e');
  papanAngka(A, 'sign2012', 'SEKOLAH\nTUTUP 2012', '#17365e', '#ffffff');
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

  // ===== NAGORO: boneka orang-orangan, halte, desa lembah =====
  const jalanKering = (g, o = {}) => {
    const tanah = K(g, 150, 0.12, 95, S('', o.tanah || '#4a7a3a', 0.9), 0, -0.07, -34); tanah.castShadow=false;
    const jalan = K(g, 6.6, 0.14, 80, S('', o.jalan || '#8a8578', 0.85), 0, -0.04, -30); jalan.castShadow=false;
    for (let i=0;i<8;i++) K(g, 0.28, 0.05, 1.6, S('', '#e8e0c8', 0.8), 0, 0.05, -4-i*4);
    for (let i=0;i<40;i++){ const sx=i%2?1:-1, gx=sx*(3.8+rnd(i,71)*4.5), gz=-2.5-rnd(i,72)*24;
      bola(g, S('', i%3?'#3f7a34':'#57a047', 0.9), gx, 0.16, gz, 0.34+rnd(i,73)*0.3, 0.26, 0.3);
      if(i%4===0) bola(g, S('', ['#ff5a7a','#ffd92e','#ff8ac2','#ffffff'][i%4], 0.6), gx+0.2, 0.42, gz+0.15, 0.11,0.11,0.11); }
  };
  const boneka = (g, x, z, sk, baju, o = {}) => {
    const q = G(x, o.y || 0, z, g); q.scale.setScalar(sk); if (o.ry) q.rotation.y = o.ry;
    const kulit = o.kulit || '#e8c39a';
    bola(q, S('', baju, 0.9), 0, 1.05, 0, 0.52, 0.72, 0.4);              // badan empuk
    bola(q, S('', kulit, 0.85), 0, 2.02, 0, 0.42, 0.46, 0.4);           // kepala kain
    bola(q, S('', '#2a2118', 0.6), -0.15, 2.08, 0.38, 0.045, 0.06, 0.03); // mata kancing
    bola(q, S('', '#2a2118', 0.6), 0.15, 2.08, 0.38, 0.045, 0.06, 0.03);
    bola(q, S('', '#c86a5a', 0.7), 0, 1.88, 0.4, 0.09, 0.035, 0.03);    // mulut jahit
    for (const d of [-1, 1]) { // lengan kain menjuntai
      const a = add(cy(0.11, 0.09, 0.95, 20), S('', baju, 0.9), d * 0.58, 1.15, 0.05, q, [0.15, 0, d * 0.35]);
      bola(q, S('', kulit, 0.85), d * 0.74, 0.72, 0.12, 0.13, 0.15, 0.13);
    }
    if (o.duduk) { for (const d of [-1, 1]) add(cy(0.13, 0.11, 0.8, 20), S('', o.celana || '#4a4a6a', 0.9), d * 0.24, 0.42, 0.42, q, [1.25, 0, 0]); }
    else for (const d of [-1, 1]) add(cy(0.14, 0.12, 0.85, 20), S('', o.celana || '#4a4a6a', 0.9), d * 0.24, 0.42, 0, q);
    if (o.topi) { const t = add(cy(0.08, 0.55, 0.34, 28), S('', o.topi, 0.85), 0, 2.48, 0, q, [0.08, 0, 0.1]); t.castShadow = false; }
    if (o.kerudung) bola(q, S('', o.kerudung, 0.9), 0, 2.14, -0.1, 0.5, 0.55, 0.48);
    if (o.tas) bola(q, S('', o.tas, 0.85), 0.82, 0.55, 0.25, 0.3, 0.38, 0.22);
    return q;
  };
  const halte = (g, x, z, sk = 1) => {
    const q = G(x, 0, z, g); q.scale.setScalar(sk);
    for (const d of [-1, 1]) add(cy(0.09, 0.11, 3.4, 18), S('kayu', '#6e4a2a', 0.9), d * 2.1, 1.7, 0, q);
    const atap = K(q, 5.6, 0.22, 2.6, S('', '#8a4a3a', 0.8), 0, 3.55, 0.2, [0.1, 0, 0]); atap.castShadow = false;
    K(q, 5.6, 0.14, 2.7, S('', '#6e382c', 0.85), 0, 3.38, 0.2, [0.1, 0, 0]);
    K(q, 4.4, 0.16, 0.85, S('kayu', '#a87c4c', 0.85), 0, 0.95, 0);       // bangku
    K(q, 4.4, 0.7, 0.14, S('kayu', '#96703f', 0.85), 0, 1.45, -0.42);    // sandaran
    for (const d of [-1, 1]) K(q, 0.18, 0.95, 0.7, S('kayu', '#6e4a2a', 0.9), d * 1.9, 0.48, 0);
    add(cy(0.05, 0.06, 2.6, 14), S('', '#5a5a6a', 0.6), 2.9, 1.3, 0.6, q); // tiang papan bus
    const pp = add(pl(1.15, 0.85), papan('BUS', 512, 384, '#f2ead8', '#2a4a6a', 190, { tepi: '#2a4a6a' }), 2.9, 2.75, 0.68, q);
    pp.castShadow = false;
    return q;
  };
  const sungai = (g, x, z, ry = 0.5) => {
    const q = G(x, 0, z, g); q.rotation.y = ry;
    const air = K(q, 4.2, 0.1, 70, S('', '#5a9ec8', 0.12, { m: 0.15, em: '#ff9a3a', ei: 0.22 }), 0, 0.02, -22);
    air.castShadow = false; air.material.userData.lantai = 1;
    for (let i = 0; i < 14; i++) bola(q, S('', '#cfe8f7', 0.2, { tr: 0.55, em: '#ffffff', ei: 0.5 }),
      (rnd(i, 91) - 0.5) * 3.2, 0.1, -4 - i * 3.6, 0.5 + rnd(i, 92) * 0.7, 0.03, 1.1);
    for (let i = 0; i < 20; i++) bola(q, S('', '#8a8a7a', 0.9), (i % 2 ? 2.4 : -2.4) + (rnd(i, 93) - 0.5), 0.14, -3 - i * 2.8, 0.34, 0.24, 0.3);
  };
  const ladangBoneka = (g) => {
    sawah(g, -13, -17, 13, 9); sawah(g, 13.5, -20, 12, 8);
    const warna = ['#c85a7a', '#5a7ac8', '#e8a83a', '#6aa85a', '#9a6ac8', '#c86a4a', '#4a9a9a', '#d8d0c0'];
    for (let i = 0; i < 16; i++) { // boneka di ladang/jalan/tepi sungai, diam total
      const sisi = i % 2 ? 1 : -1;
      boneka(g, sisi * (4.6 + rnd(i, 95) * 6.5), -6.5 - rnd(i, 96) * 15, 0.82 + rnd(i, 97) * 0.3,
        warna[i % 8], { ry: (rnd(i, 98) - 0.5) * 0.9, topi: i % 3 ? '#e8d8a8' : null, kerudung: i % 4 === 0 ? '#d88aa8' : null });
    }
  };
  // N1 halte pagi: boneka menunggu bus, host datang
  { const g = pr('setHalteNagoro');
    langit(g, ['#3a5a9a', '#7a9ac8', '#c8d8e8', '#ffe0b8']);
    matahari(g, -9, 8.5, -54, 1.9);
    gunung(g, { lapis: [['#5a7a9a', -52, 16], ['#466a5a', -44, 12], ['#33523e', -36, 9]] });
    jalanKering(g, { tanah: '#4a7a3a', jalan: '#8a8578' });
    halte(g, 1.25, -7.5, 1.0);
    boneka(g, 2.05, -7.3, 0.95, '#d88aa8', { y: 0.62, duduk: true, topi: '#ffd92e', tas: '#c85a4a', ry: -0.15 });
    boneka(g, -4.9, -9.5, 0.9, '#5a7ac8', { topi: '#e8d8a8', ry: 0.3 });
    rumah(g, -9.5, -17, 0.95, { dinding: '#e8dcc8', jemuran: false });
    rumah(g, 10.5, -19, 0.85, { dinding: '#d8c8b0', jemuran: false });
    pohon(g, -6.2, -11, 1.15); pohon(g, 7.6, -12.5, 1.0, '#3a7a34'); pohon(g, -12, -14, 1.3);
    pagarBambu(g, -6.8, -8.8, 8, 0.25); tiangListrik(g, 6.2, -13.5, [12, -21]); tiangListrik(g, 12, -21, null);
    burung(g, 5, 11);
  }
  // N2 reveal desa: boneka di mana-mana
  { const g = pr('setDesaNagoro');
    langit(g, ['#3a5a9a', '#8ab0d8', '#d8e8f0', '#ffe8c8']);
    matahari(g, 10, 9.5, -54, 1.8);
    gunung(g, { lapis: [['#5a7a9a', -52, 17], ['#466a5a', -44, 12.5], ['#2e4f3a', -36, 9]] });
    jalanKering(g, { tanah: '#45753a', jalan: '#8a8578' });
    sungai(g, 9.5, -4, 0.42);
    halte(g, -4.2, -10.5, 0.85);
    boneka(g, -3.6, -10.3, 0.8, '#d88aa8', { y: 0.53, duduk: true, topi: '#ffd92e', tas: '#c85a4a' });
    ladangBoneka(g);
    rumah(g, -10.5, -18, 0.95, { dinding: '#e8dcc8', jemuran: false });
    rumah(g, 11, -22, 0.8, { dinding: '#d8c8b0', jemuran: false });
    rumah(g, -7, -26, 0.7, { dinding: '#c8d4c0', jemuran: false });
    pohon(g, -6.5, -12, 1.2); pohon(g, 6.8, -14, 1.05, '#3a7a34'); pohon(g, -13, -15, 1.35); pohon(g, 14, -16, 1.2);
    tiangListrik(g, -5.8, -14, [-11, -22]); tiangListrik(g, -11, -22, null);
    burung(g, 7, 12);
  }
  // N3 senja halte: jeda diam hangat
  { const g = pr('setSenjaNagoro');
    langit(g, ['#3a3a6e', '#8a4a7a', '#e8763a', '#ffb84a']);
    matahari(g, 5.5, 3.4, -54, 2.6);
    gunung(g, { lapis: [['#4a4a7a', -52, 15], ['#3a4a5e', -44, 11.5], ['#2a4234', -36, 8.5]] });
    jalanKering(g, { tanah: '#3a5f30', jalan: '#7a6a62' });
    halte(g, 1.5, -8, 1.05);
    boneka(g, 2.4, -7.8, 0.98, '#d88aa8', { y: 0.65, duduk: true, topi: '#ffd92e', tas: '#c85a4a', ry: -0.12 });
    boneka(g, -4.6, -10, 0.9, '#5a7ac8', { topi: '#e8d8a8', ry: 0.35 });
    boneka(g, 6.4, -12.5, 0.85, '#6aa85a', { kerudung: '#e8c8d8', ry: -0.3 });
    rumah(g, -9.5, -17, 0.95, { dinding: '#d8c0a8', jemuran: false });
    pohon(g, -6.2, -11, 1.15); pohon(g, 8, -13, 1.0, '#2e5f2c');
    pagarBambu(g, -6.8, -8.8, 8, 0.25); tiangListrik(g, 6.2, -13.5, [12, -21]);
    burung(g, 4, 10);
  }

  // N4 peta lembah: papan NAGORO + sungai berkelok + gunung
  { const g = pr('setPetaNagoro');
    langit(g, ['#3a5a9a', '#8ab0d8', '#d8e8f0', '#ffe8c8']); matahari(g, -10, 9, -54, 1.8);
    gunung(g, { lapis: [['#5a7a9a', -52, 17], ['#466a5a', -44, 12.5], ['#2e4f3a', -36, 9]] });
    jalanKering(g, { tanah: '#45753a', jalan: '#8a8578' }); sungai(g, 8.5, -4, 0.5);
    rumah(g, -9, -18, 0.9, { dinding: '#e8dcc8', jemuran: false }); rumah(g, 11, -21, 0.8, { dinding: '#d8c8b0', jemuran: false });
    pohon(g, -6, -12, 1.2); pohon(g, 6.5, -13, 1.05, '#3a7a34'); burung(g, 6, 11);
  }
  // N5 desa dulu ramai: banyak rumah jemuran, tanpa boneka
  { const g = pr('setDesaDulu');
    langit(g, ['#3a6ab0', '#8ab8e0', '#e0eef5', '#fff0c8']); matahari(g, 10, 10, -54, 1.9);
    gunung(g); jalanKering(g, { tanah: '#4f7f3c', jalan: '#968c7a' });
    rumah(g, -8, -15, 1.0, {}); rumah(g, 8.5, -16, 0.95, { dinding: '#d8c8b0' });
    rumah(g, -13, -23, 0.85, { dinding: '#c8d4c0', jemuran: false }); rumah(g, 3, -26, 0.8, { dinding: '#e8d8c0', jemuran: false });
    rumah(g, 13, -24, 0.8, { dinding: '#d0bfa8', jemuran: false });
    sawah(g, -13, -19, 12, 8); sawah(g, 14, -20, 12, 8);
    pohon(g, -5.5, -11, 1.15); pohon(g, 6, -12, 1.0, '#3a7a34'); tiangListrik(g, 5.8, -13, [11, -21]); burung(g, 8, 12);
  }
  // N6 kebun benih + burung
  { const g = pr('setKebunNagoro');
    langit(g, ['#3a5a9a', '#7a9ac8', '#c8d8e8', '#ffe0b8']); matahari(g, -9, 8, -54, 1.9);
    gunung(g); jalanKering(g, { tanah: '#5a6a34', jalan: '#8a7a5e' });
    sawah(g, -8, -14, 14, 10); sawah(g, 10, -17, 13, 9);
    rumah(g, 9.5, -19, 0.9, { dinding: '#e8dcc8', jemuran: false });
    pohon(g, -7, -11, 1.25); pohon(g, 7.5, -12, 1.0, '#3a7a34');
    pagarBambu(g, -6.5, -8.5, 10, 0.2); pagarBambu(g, 6.8, -9, 9, -0.25);
    ayam(g, -3.2, -6.5, 0.8, '#f2e8d8', 0.7); burung(g, 10, 9);
  }
  // N7 boneka pertama di kebun (pakaian ayah, topi)
  { const g = pr('setBonekaPertama');
    langit(g, ['#4a6aa8', '#9ab8d8', '#e8e0c8', '#ffd9a8']); matahari(g, 9, 7.5, -54, 2.0);
    gunung(g); jalanKering(g, { tanah: '#556832', jalan: '#8a7a5e' });
    sawah(g, -9, -15, 14, 10); sawah(g, 11, -18, 12, 9);
    boneka(g, 2.2, -8.5, 1.05, '#5a6a8a', { topi: '#e8d8a8', celana: '#4a4038', ry: -0.2 });
    rumah(g, -9.5, -18, 0.9, { dinding: '#e8dcc8', jemuran: false });
    pohon(g, -6.5, -11.5, 1.2); pohon(g, 8, -12.5, 1.05, '#3a7a34'); pagarBambu(g, -6.8, -8.8, 9, 0.25); burung(g, 5, 11);
  }
  // N8 tetangga boneka berjejer di jalan
  { const g = pr('setTetanggaNagoro');
    langit(g, ['#3a5a9a', '#8ab0d8', '#d8e8f0', '#ffe8c8']); matahari(g, 10, 9.5, -54, 1.8);
    gunung(g); jalanKering(g, { tanah: '#45753a', jalan: '#8a8578' }); sungai(g, -10, -4, -0.45);
    const w = ['#c85a7a','#5a7ac8','#e8a83a','#6aa85a','#9a6ac8','#c86a4a'];
    for (let i = 0; i < 6; i++) boneka(g, 2.1 + (i % 3) * 1.75, -7.2 - Math.floor(i / 3) * 3.0, 0.95, w[i],
      { ry: -0.3 + i * 0.12, topi: i % 2 ? '#e8d8a8' : null, kerudung: i % 3 === 0 ? '#d88aa8' : null });
    rumah(g, -8.5, -17, 0.95, { dinding: '#e8dcc8', jemuran: false }); pohon(g, -6, -12, 1.15); pohon(g, 11, -14, 1.1, '#3a7a34');
    tiangListrik(g, -5.8, -13, [-11, -21]); burung(g, 6, 12);
  }
  // N9 sekolah luar: gedung + boneka di halaman
  { const g = pr('setSekolahNagoro');
    langit(g, ['#4a5a8a', '#8a9ac0', '#d8d8e0', '#f0d8b8']); matahari(g, -10, 8, -54, 1.7);
    gunung(g); jalanKering(g, { tanah: '#4a7038', jalan: '#8a8578' });
    rumah(g, 1.5, -19, 1.45, { dinding: '#e0d4bc', atap: '#5a6a7a', jemuran: false });
    boneka(g, 3.4, -9, 0.8, '#c85a7a', { kerudung: '#f0e0e8', ry: -0.2 });
    boneka(g, 5.0, -10.5, 0.75, '#5a7ac8', { topi: '#ffd92e', ry: 0.25 });
    boneka(g, -4.8, -10, 0.85, '#6aa85a', { topi: '#e8d8a8', ry: 0.3 });
    pohon(g, -7, -12, 1.3); pohon(g, 9, -13, 1.15, '#3a7a34'); pagarBambu(g, -7, -8.6, 10, 0.15); burung(g, 4, 11);
  }
  // N10 kelas boneka murid+guru
  { const g = pr('setKelasNagoro');
    ruangan(g, { dinding: '#c8b490', lantai: '#9a7648', jendelaWarna: '#ffe0a8', tirai: '#7a9a6a' });
    papanTeks(g, 0, 5.6, -14.4, 1.15, 'NAGORO', '#2e4a3a', '#ffffff');
    meja(g, 2.8, 0, -8.5, 0.95, 0.1); meja(g, -3.4, 0, -9.5, 0.9, -0.08); meja(g, 0.2, 0, -11.5, 0.85, 0.05);
    kursi(g, 2.8, 0, -7.2, 0.9, 3.14); kursi(g, -3.4, 0, -8.2, 0.85, 3.0);
    boneka(g, 3.7, -7.0, 0.85, '#c85a7a', { y: 0.6, duduk: true, kerudung: '#f0e0e8' });
    boneka(g, -4.3, -7.8, 0.82, '#5a7ac8', { y: 0.58, duduk: true, topi: '#ffd92e' });
    boneka(g, 1.6, -12.2, 1.0, '#4a5a7a', { topi: '#e8d8a8' });
    lampuGantung(g, 0, 8.2, -8, 0.9, '#5a7a5a');
  }
  // N11 kelas senja hening
  { const g = pr('setKelasSenja');
    ruangan(g, { dinding: '#b89a78', lantai: '#8a6844', jendelaWarna: '#ff9a5a', tirai: '#a85a6a' });
    papanTeks(g, 0, 5.6, -14.4, 1.15, 'NAGORO', '#2e3a4a', '#ffe0b8');
    meja(g, 2.8, 0, -8.5, 0.95, 0.1); meja(g, -3.4, 0, -9.5, 0.9, -0.08);
    kursi(g, 2.8, 0, -7.2, 0.9, 3.14); kursi(g, -3.4, 0, -8.2, 0.85, 3.0);
    boneka(g, 3.7, -7.0, 0.85, '#c85a7a', { y: 0.6, duduk: true, kerudung: '#f0e0e8' });
    boneka(g, -4.3, -7.8, 0.82, '#5a7ac8', { y: 0.58, duduk: true, topi: '#ffd92e' });
    lampuGantung(g, 0, 8.2, -8, 0.9, '#7a5a4a');
  }
}
