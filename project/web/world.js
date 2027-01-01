// world.js "Kenapa Gurita Ini Berubah Jadi Ular Laut?": 18 background bawah laut + thumbnail + badge.
// Host + gurita digambar story.js; file ini hanya background + properti.
// T = detik mulai tiap shot (ditulis ulang buat-story.py dari timing.json).
import { alat, muatTekstur } from './world-tools.js';
export { muatTekstur };
const T = [0,3.62,7.36,13.69,18.69,23.65,28.34,33.26,38.8,42.66,47.19,51.96,56.84,62.42,66.87,70.5,75.14,79.63,83.92]; // TIMING

export function bangun(scene) {
  const A = alat(scene);
  latar(A);
  papanAngka(A, 'signLike', 'LIKE &\nSUBSCRIBE', '#7a1010', '#ffffff');
  papanAngka(A, 'signSulawesi', 'SULAWESI\n1998', '#14532d', '#ffd92e');
  papanAngka(A, 'sign60', '±60\nCM', '#17365e', '#ffd92e');
  papanAngka(A, 'signPipih', 'IKAN\nPIPIH', '#7a4a08', '#ffffff');
  papanAngka(A, 'signLion', 'LION-\nFISH', '#5e1736', '#ffd92e');
  papanAngka(A, 'signUlar', 'ULAR\nLAUT', '#1c1c22', '#ffffff');
  papanAngka(A, 'signUbur', 'UBUR-\nUBUR', '#0e4a5e', '#bfe9ff');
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
  const unik = (c, op = 1, em, ei = 0.7) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.85,
    transparent: op < 1, opacity: op, depthWrite: op >= 1, ...(em ? { emissive: em, emissiveIntensity: ei } : {}) });
  const tali = (g, a, b, r = 0.03, c = '#2a2118') => {
    const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d);
    const q = add(cy(r, r, l, 16), S('', c, 0.9), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, g);
    q.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(...d).normalize());
    q.castShadow = false; return q;
  };

  // ---------- air: gradasi biru, sinar permukaan, gelembung, ikan jauh ----------
  const air = (g, o = {}) => {
    const warna = o.warna || ['#0a3a5e', '#0e5a7a', '#12809a', '#3ab8c8'];
    for (let i = 0; i < 10; i++) { // gradasi air 10 pita tipis
      const c = warna[Math.min(warna.length - 1, Math.floor(i / 10 * warna.length))];
      const q = K(g, 190, 3.1, 0.4, S('', c, 1, { em: c, ei: 0.5 }), 0, 25.5 - i * 2.95, -62 - i * 0.4);
      q.castShadow = false;
    }
    // permukaan air berkilau di atas
    for (let i = 0; i < 14; i++)
      bola(g, S('', '#bfe9ff', 0.3, { tr: 0.35, em: '#8ad8f0', ei: 0.9 }),
        -34 + rnd(i, 31) * 68, 13.5 + rnd(i, 32) * 3, -50, 2.6 + rnd(i, 33) * 3.4, 0.32, 0.7);
    // sinar matahari menembus air (kerucut tembus pandang miring)
    const sinar = G(0, 0, 0, g);
    for (let i = 0; i < (o.sinar ?? 6); i++) {
      const q = add(cy(0.5, 2.1, 26, 20), unik('#cfeeff', 0.10, '#a8dcf5', 0.8),
        -18 + i * 7 + rnd(i, 34) * 3, 7, -34 - rnd(i, 35) * 10, sinar, [0, 0, 0.32]);
      q.castShadow = false;
    }
    tiap(s => { if (!g.visible) return; sinar.position.x = Math.sin(s.t * 0.22) * 1.6; });
    // gelembung naik
    const gelem = [];
    for (let i = 0; i < (o.gelembung ?? 26); i++) {
      const q = bola(g, unik('#dff4ff', 0.4, '#bfe9ff', 0.7),
        -14 + rnd(i, 36) * 28, rnd(i, 37) * 11, -8 - rnd(i, 38) * 22,
        0.09 + rnd(i, 39) * 0.16, 0.09 + rnd(i, 39) * 0.16, 0.09);
      gelem.push([q, 0.55 + rnd(i, 40) * 0.8, rnd(i, 41) * 6]);
    }
    tiap(s => { if (!g.visible) return;
      for (const [q, v, ph] of gelem) {
        q.position.y = ((q.userData.y0 ??= q.position.y) + s.t * v) % 12;
        q.position.x += Math.sin(s.t * 2.2 + ph) * 0.0016;
      } });
    // siluet ikan jauh berenang
    const ikan = G(0, 0, 0, g);
    for (let i = 0; i < (o.ikan ?? 9); i++) {
      const q = G(-26 + rnd(i, 42) * 52, 4.5 + rnd(i, 43) * 6, -38 - rnd(i, 44) * 14, ikan);
      bola(q, S('', o.ikanWarna || '#0a2e4a', 0.9, { tr: 0.55 }), 0, 0, 0, 0.85, 0.3, 0.16);
      const ekor = add(cy(0.02, 0.34, 0.62, 14), S('', o.ikanWarna || '#0a2e4a', 0.9, { tr: 0.55 }), -0.95, 0, 0, q, [0, 0, Math.PI / 2.4]);
      ekor.scale.z = 0.3; ekor.castShadow = false;
    }
    tiap(s => { if (!g.visible) return; ikan.position.x = Math.sin(s.t * 0.13) * 4.5; });
  };

  // ---------- dasar lumpur cokelat muara (semua shot, bukan pasir pucat) ----------
  const dasar = (g, o = {}) => {
    const lantai = K(g, 150, 0.12, 95, S('', o.warna || '#6b4e34', 1), 0, -0.07, -34);
    lantai.castShadow = false; // tanpa pantulan lantai: lumpur tidak tercuci pucat
    for (let i = 0; i < 34; i++) // bercak lumpur gelap/terang + genangan cokelat
      bola(g, S('', ['#4a3421', '#5e4630', '#6e5138', '#3e2c1c'][i % 4], 0.95),
        (rnd(i, 51) - 0.5) * 32, 0.025, -2.5 - rnd(i, 52) * 27, 1.1 + rnd(i, 53) * 2.2, 0.035, 0.5 + rnd(i, 59) * 0.7);
    for (let i = 0; i < 16; i++) // riak lumpur + kilau kaustik tipis
      bola(g, S('', i % 4 ? (o.riak || '#7a5c3e') : '#9fc8c0', 0.5, i % 4 ? {} : { tr: 0.3, em: '#8ad8f0', ei: 0.35 }),
        (rnd(i, 71) - 0.5) * 30, 0.045, -3 - rnd(i, 72) * 26, 0.9 + rnd(i, 73) * 1.6, 0.035, 0.32);
    for (let i = 0; i < (o.batu ?? 14); i++) // batu + kerang redup
      bola(g, S('', ['#5e4c3a', '#77634c', '#a89078'][i % 3], 0.9),
        (rnd(i, 54) - 0.5) * 26, 0.1, -3.5 - rnd(i, 55) * 20, 0.22 + rnd(i, 56) * 0.4, 0.16, 0.2);
    for (let i = 0; i < (o.bintang ?? 5); i++) { // bintang laut
      const q = G((rnd(i, 57) - 0.5) * 18, 0.06, -4.5 - rnd(i, 58) * 12, g);
      for (let j = 0; j < 5; j++) {
        const a = j / 5 * Math.PI * 2;
        bola(q, S('', i % 2 ? '#f08a4a' : '#e86a8a', 0.8), Math.cos(a) * 0.3, 0, Math.sin(a) * 0.3, 0.34, 0.07, 0.15, [0, -a, 0]);
      }
      bola(q, S('', i % 2 ? '#f0a05a' : '#f08aa8', 0.8), 0, 0.02, 0, 0.2, 0.09, 0.2);
    }
  };
  const rumputLaut = (g, x, z, n = 7, warna = '#2a8a5e') => {
    const q = G(x, 0, z, g), bilah = [];
    for (let i = 0; i < n; i++) {
      const h = 1.9 + rnd(i, 61) * 1.7;
      const b = add(cy(0.03, 0.17, h, 12), S('', i % 2 ? warna : '#3aa86e', 0.85),
        (i - n / 2) * 0.24, h / 2, (rnd(i, 62) - 0.5) * 0.4, q, [0.1, 0, (rnd(i, 63) - 0.5) * 0.3]);
      b.scale.z = 0.45; bilah.push([b, i * 1.3]);
    }
    tiap(s => { if (!g.visible) return;
      for (const [b, ph] of bilah) b.rotation.z = Math.sin(s.t * 1.6 + ph) * 0.14; });
    return q;
  };
  const karang = (g, x, z, skala = 1, warna = '#e86a8a') => {
    const q = G(x, 0, z, g); q.scale.setScalar(skala);
    bola(q, S('', '#9a7a66', 0.9), 0, 0.3, 0, 1.15, 0.55, 0.8);
    const cabang = (x0, y0, a, l, r, d) => {
      if (d === 0 || l < 0.16) { bola(q, S('', warna, 0.7, { em: warna, ei: 0.25 }), x0, y0, 0, r * 1.5, r * 1.5, r * 1.5); return; }
      const x1 = x0 + Math.sin(a) * l, y1 = y0 + Math.cos(a) * l;
      tali(q, [x0, y0, 0], [x1, y1, 0], r, warna);
      cabang(x1, y1, a - 0.5, l * 0.72, r * 0.75, d - 1);
      cabang(x1, y1, a + 0.45, l * 0.78, r * 0.75, d - 1);
    };
    cabang(-0.4, 0.5, -0.25, 0.85, 0.13, 3);
    cabang(0.35, 0.5, 0.3, 0.95, 0.14, 3);
    for (let i = 0; i < 6; i++) // anemon kecil
      bola(q, S('', ['#f08a4a', '#a86ae8', '#3ac8b8'][i % 3], 0.7, { em: '#f08a4a', ei: 0.2 }),
        (rnd(i, 64) - 0.5) * 1.9, 0.62 + rnd(i, 65) * 0.4, 0.45, 0.17, 0.14, 0.17);
    return q;
  };
  const bakau = (g, x, z, skala = 1) => {
    const q = G(x, 0, z, g); q.scale.setScalar(skala);
    for (let i = 0; i < 7; i++) { // akar tunjang melengkung
      const a = i / 7 * Math.PI * 2;
      tali(q, [0, 2.6, 0], [Math.cos(a) * 1.5, 0, Math.sin(a) * 1.1], 0.11, '#5a4030');
      tali(q, [Math.cos(a) * 0.8, 1.3, Math.sin(a) * 0.6], [Math.cos(a) * 1.7, 0, Math.sin(a) * 1.25], 0.07, '#6e4e36');
    }
    add(cy(0.3, 0.44, 3.4, 16), S('kayu', '#6e4e36', 0.9), 0, 4.1, 0, q);
    for (let i = 0; i < 7; i++)
      bola(q, S('', i % 2 ? '#2a7a44' : '#3a9a56', 0.9), (rnd(i, 66) - 0.5) * 3.6, 6.2 + rnd(i, 67) * 1.4, (rnd(i, 68) - 0.5) * 1.6,
        1.25, 0.8, 0.9);
    return q;
  };
  const papanTeks = (g, x, y, z, teks, latar, warna, w = 4.6, h = 2.6, ry = 0) => {
    const q = G(x, y, z, g); q.rotation.y = ry;
    K(q, w + 0.24, h + 0.24, 0.16, S('kayu', '#6e4a2a', 0.85), 0, 0, -0.05);
    const muka = add(pl(w, h), papan(teks, 1024, 640, latar, warna, 120, { tepi: warna }), 0, 0, 0.06, q);
    muka.castShadow = false;
    return q;
  };

  // S1 hook: dasar lumpur terang, gurita ular (story), teks hook
  { const g = pr('setPasirHook'); air(g); dasar(g);
    karang(g, -5.9, -7.6, 1.25); karang(g, 6.3, -8.4, 1.05, '#f08a4a');
    rumputLaut(g, -4.6, -7); rumputLaut(g, 5.2, -8, 9); rumputLaut(g, -8.5, -14, 11); }
  // S2 papan LIKE & SUBSCRIBE bawah laut
  { const g = pr('setLikeLaut'); air(g, { gelembung: 40 }); dasar(g, { warna: '#6b4e34' });
    papanTeks(g, 0, 4.6, -13, 'LIKE &\nSUBSCRIBE', '#7a1010', '#ffffff', 6.4, 3.2);
    karang(g, -6.8, -8.6, 1.0, '#a86ae8'); karang(g, 7.0, -8.6, 1.15);
    rumputLaut(g, -4.8, -7, 9); rumputLaut(g, 5.4, -7.5, 8); }
  // S3 peta Indonesia zoom Sulawesi + pin
  { const g = pr('setPetaSulawesi'); air(g, { sinar: 3, ikan: 4 }); dasar(g, { warna: '#5e4630' });
    const peta = papanTeks(g, 0, 4.9, -17.5, '', '#e8dcc0', '#14532d', 8.8, 5.2);
    // pulau-pulau stilasi di atas peta
    const pulau = (x, y, sx, sy, c = '#8aa888', rot = 0) => bola(peta, S('', c, 0.85), x, y, 0.22, sx, sy, 0.12, [0, 0, rot]);
    pulau(-3.7, 1.0, 1.7, 0.42, '#8aa888', -0.65);          // Sumatra miring NW-SE
    pulau(-1.7, -1.95, 1.9, 0.34);                          // Jawa
    pulau(-0.9, 1.15, 1.2, 1.05);                           // Kalimantan
    pulau(4.15, 0.55, 1.35, 0.65);                          // Papua
    const SUL = '#1e8a4a';                                  // Sulawesi bentuk K, hijau terang
    pulau(1.55, 0.35, 0.42, 0.95, SUL, 0.25);               // badan tengah
    pulau(2.45, 1.45, 1.15, 0.34, SUL, 0.28);               // lengan utara memanjang ke timur
    pulau(3.35, 1.15, 0.55, 0.3, SUL, -0.7);                // ujung utara turun
    pulau(2.6, 0.45, 0.95, 0.32, SUL, -0.25);               // lengan timur
    pulau(2.15, -0.55, 0.42, 0.85, SUL, -0.35);             // lengan tenggara
    pulau(1.05, -0.75, 0.4, 0.9, SUL, 0.5);                 // lengan barat daya
    const pin = G(2.3, 1.75, 0.55, peta);
    bola(pin, S('', '#d8342f', 0.5, { em: '#d8342f', ei: 0.5 }), 0, 0.55, 0, 0.42, 0.42, 0.3);
    add(cy(0.02, 0.2, 0.75, 14), S('', '#d8342f', 0.5), 0, -0.05, 0, pin, [Math.PI, 0, 0]);
    bola(pin, S('', '#ffffff', 0.5), 0, 0.55, 0.28, 0.17, 0.17, 0.08);
    tiap(s => { if (!g.visible) return; pin.position.y = 1.75 + Math.abs(Math.sin(s.t * 2.6)) * 0.22; });
    rumputLaut(g, -6.5, -8, 8); rumputLaut(g, 6.8, -9, 8); }
  // S4 muara berlumpur + akar bakau
  { const g = pr('setMuaraLumpur'); air(g, { warna: ['#123a34', '#1a5a4a', '#2a7a62', '#4aa888'], sinar: 4 });
    dasar(g, { warna: '#5e4630', riak: '#7a5c3e', bintang: 0, batu: 8 });
    bakau(g, -6.2, -11, 1.15); bakau(g, 6.6, -13, 1.3); bakau(g, -10.5, -17, 1.5); bakau(g, 11, -18, 1.45);
    rumputLaut(g, -4.2, -7, 6, '#2a7a56'); rumputLaut(g, 4.8, -8, 7, '#2a7a56'); }
  // S5 close-up ganti warna: pasir + riak cahaya kuat
  { const g = pr('setGantiWarna'); air(g, { sinar: 9, gelembung: 34 }); dasar(g, { warna: '#75563a' });
    karang(g, -7.2, -8.6, 0.85, '#3ac8b8'); rumputLaut(g, 6.2, -9, 10); rumputLaut(g, -5.6, -7.5, 7); }
  // S6 lumpur terbuka ikan pipih + panah gelombang
  { const g = pr('setPasirPipih'); air(g); dasar(g, { warna: '#6e5138' });
    for (let i = 0; i < 3; i++) { // panah gelombang di lumpur
      const q = G(-3.4 + i * 3.4, 0.14, -8.6, g);
      bola(q, S('', '#ffffff', 0.4, { tr: 0.45, em: '#bfe9ff', ei: 0.7 }), 0, 0, 0, 1.15, 0.05, 0.3);
      bola(q, S('', '#ffffff', 0.4, { tr: 0.45, em: '#bfe9ff', ei: 0.7 }), 1.15, 0, 0.34, 0.55, 0.05, 0.2, [0, 0.6, 0]);
      bola(q, S('', '#ffffff', 0.4, { tr: 0.45, em: '#bfe9ff', ei: 0.7 }), 1.15, 0, -0.34, 0.55, 0.05, 0.2, [0, -0.6, 0]);
    }
    rumputLaut(g, -7.5, -12, 9); rumputLaut(g, 8, -13, 9); }
  // S7 berenang bergelombang, bayangan sole sejajar
  { const g = pr('setRenangSole'); air(g, { gelembung: 34 }); dasar(g);
    const bayang = bola(g, S('', '#4a3a28', 0.9, { tr: 0.3 }), 0.6, 0.06, -5.2, 1.5, 0.04, 0.65);
    tiap(s => { if (!g.visible) return;
      bayang.position.x = 0.6 + Math.sin(s.t * 1.4) * 0.9;
      bayang.scale.x = 1.5 + Math.sin(s.t * 5) * 0.22; });
    karang(g, -7.4, -13, 0.9, '#f0a05a'); rumputLaut(g, 6.6, -10, 9); }
  // S8 papan catatan peneliti + kalender 5 hari + tally
  { const g = pr('setCatatanPeneliti'); air(g, { sinar: 4, ikan: 5 }); dasar(g, { warna: '#6b4e34' });
    papanTeks(g, -2.9, 4.6, -15.5, 'CATATAN\nPENELITI', '#f4efe0', '#17365e', 4.4, 3.0, 0.14);
    papanTeks(g, 3.3, 4.8, -15.5, '5\nHARI', '#7a1010', '#ffffff', 3.0, 3.0, -0.14);
    for (let r = 0; r < 3; r++) for (let i = 0; i < 5; i++) // tally marks
      tali(g, [-5.1 + i * 0.62 + (i === 4 ? -0.5 : 0), 2.15 - r * 0.55, -12.6],
              [-5.1 + i * 0.62 + (i === 4 ? 0.9 : 0.12), 2.62 - r * 0.55 - (i === 4 ? 0.35 : 0), -12.6], 0.045, '#17365e');
    rumputLaut(g, -6.8, -8, 8); rumputLaut(g, 7.2, -9, 8); }
  // S9 terumbu karang lionfish
  { const g = pr('setTerumbuLion'); air(g, { warna: ['#0a2e52', '#0e4a72', '#12708e', '#2aa0b0'] });
    dasar(g, { warna: '#654a32' });
    karang(g, -5.8, -9.5, 1.5); karang(g, 6.2, -8.6, 1.65, '#f08a4a');
    karang(g, -9.5, -15, 1.9, '#a86ae8'); karang(g, 10, -16, 1.8, '#3ac8b8');
    rumputLaut(g, -3.8, -7, 7); rumputLaut(g, 4.2, -7.5, 7); }
  // S10 lubang pasir, dua lengan ular
  { const g = pr('setLubangUlar'); air(g); dasar(g, { warna: '#70543a' });
    const lubang = add(tor(1.55, 0.42, Math.PI * 2, 36), S('', '#6e5138', 0.95), 0.4, 0.1, -6.2, g, [Math.PI / 2, 0, 0]);
    lubang.scale.y = 0.62; lubang.castShadow = false;
    bola(g, S('', '#3a2c1c', 0.95), 0.4, 0.05, -6.2, 1.35, 0.05, 0.85);
    karang(g, -7, -8.6, 1.0, '#e86a8a'); rumputLaut(g, 6.4, -9, 9); rumputLaut(g, -5.2, -7.5, 7); }
  // S11 damselfish mengganggu
  { const g = pr('setDamsel'); air(g, { gelembung: 32 }); dasar(g);
    karang(g, -6.6, -8.6, 1.25, '#3ac8b8'); karang(g, 7.2, -8.6, 1.1, '#f0a05a');
    rumputLaut(g, -4.4, -7.5, 8); rumputLaut(g, 5.6, -8, 8); }
  // S12 kolom air biru ubur-ubur naik
  { const g = pr('setKolomUbur'); air(g, { warna: ['#082a4e', '#0c4a78', '#10749c', '#2ea8c4'], gelembung: 44, ikan: 12 });
    dasar(g, { warna: '#54402e', batu: 8, bintang: 2 });
    for (let i = 0; i < 5; i++) { // ubur-ubur kecil jauh
      const q = G(-13 + i * 6.5, 6.5 + (i % 3) * 1.8, -30 - i * 2, g);
      bola(q, unik('#f0d8e8', 0.55, '#e8a8c8', 0.6), 0, 0, 0, 1.05, 0.75, 0.7);
      for (let j = 0; j < 5; j++)
        tali(q, [-0.7 + j * 0.35, -0.5, 0], [-0.85 + j * 0.42, -2.3, 0], 0.05, '#e8c8dc');
      tiap(s => { if (!g.visible) return; q.position.y = 6.5 + (i % 3) * 1.8 + Math.sin(s.t * 0.9 + i * 1.7) * 0.55; });
    }
    rumputLaut(g, -7.5, -13, 10); rumputLaut(g, 8, -14, 10); }
  // S13 tiga panel warna/bentuk/gaya renang
  { const g = pr('setTigaPanel'); air(g, { sinar: 4, ikan: 5 }); dasar(g, { warna: '#6b4e34' });
    papanTeks(g, -2.75, 5.0, -16.5, 'WARNA', '#7a4a08', '#ffffff', 3.3, 1.9, 0.12);
    papanTeks(g, 0, 5.45, -16, 'BENTUK', '#14532d', '#ffd92e', 3.3, 1.9, 0);
    papanTeks(g, 2.75, 5.0, -16.5, 'GAYA\nRENANG', '#17365e', '#ffffff', 3.3, 1.9, -0.12);
    rumputLaut(g, -6.8, -8, 8); rumputLaut(g, 7, -8.5, 8); }
  // S14 dasar lumpur kosong luas
  { const g = pr('setPasirKosong'); air(g, { warna: ['#0a3454', '#0e5674', '#12748e', '#34a4b4'], sinar: 5, ikan: 6 });
    dasar(g, { warna: '#62482f', batu: 7, bintang: 3 });
    rumputLaut(g, -10.5, -16, 8); rumputLaut(g, 11, -17, 8); }
  // S15 siluet pemangsa menjauh
  { const g = pr('setPemangsaJauh'); air(g, { warna: ['#07263e', '#0a4062', '#0e6282', '#1e8aa4'], ikan: 4 });
    dasar(g, { warna: '#5e4630' });
    const hiu = G(7.5, 6.8, -30, g);
    bola(hiu, S('', '#0a2438', 0.9, { tr: 0.6 }), 0, 0, 0, 3.4, 0.85, 0.55);
    const ekorH = add(cy(0.04, 1.05, 1.9, 16), S('', '#0a2438', 0.9, { tr: 0.6 }), -3.7, 0.25, 0, hiu, [0, 0, Math.PI / 2.5]);
    ekorH.scale.z = 0.28; ekorH.castShadow = false;
    const sirip = add(cy(0.04, 0.85, 1.5, 16), S('', '#0a2438', 0.9, { tr: 0.6 }), 0.3, 1.15, 0, hiu, [0, 0, -0.35]);
    sirip.scale.z = 0.28; sirip.castShadow = false;
    tiap(s => { if (!g.visible) return;
      hiu.position.x = 7.5 + Math.min(9, Math.max(0, s.t - T[14]) * 2.2);
      hiu.rotation.y = -0.35; });
    karang(g, -7, -8.6, 1.15); rumputLaut(g, 6.2, -9, 8); }
  // S16 panggung lumpur tirai gelembung
  { const g = pr('setPanggungPasir'); air(g, { gelembung: 52 }); dasar(g, { warna: '#75563a' });
    const panggung = add(cy(3.4, 3.8, 0.5, 40), S('', '#6b4e34', 0.95), 0.4, 0.22, -6.4, g);
    panggung.castShadow = false;
    add(tor(3.55, 0.09, Math.PI * 2, 44), S('', '#ffd92e', 0.4, { em: '#ffb92e', ei: 0.8 }), 0.4, 0.5, -6.4, g, [Math.PI / 2, 0, 0]);
    karang(g, -6.8, -8.6, 1.2, '#a86ae8'); karang(g, 7.4, -8.6, 1.2, '#f08a4a');
    rumputLaut(g, -4.6, -7.5, 8); rumputLaut(g, 5.8, -8, 8); }
  // S17 tiga ikon pilihan
  { const g = pr('setTigaPilihan'); air(g, { gelembung: 36 }); dasar(g);
    papanTeks(g, -2.75, 4.95, -16.5, '1\nIKAN PIPIH', '#7a4a08', '#ffffff', 3.3, 2.4, 0.12);
    papanTeks(g, 0, 5.4, -16, '2\nLIONFISH', '#5e1736', '#ffd92e', 3.3, 2.4, 0);
    papanTeks(g, 2.75, 4.95, -16.5, '3\nULAR LAUT', '#1c1c22', '#ffffff', 3.3, 2.4, -0.12);
    karang(g, -7, -8.6, 1.0); karang(g, 7.4, -8.6, 1.0, '#3ac8b8');
    rumputLaut(g, -5, -7.5, 7); rumputLaut(g, 5.8, -8, 7); }
  // S18 callback S1
  { const g = pr('setCallbackUlar'); air(g, { gelembung: 38 }); dasar(g);
    karang(g, -6.4, -8.6, 1.1); karang(g, 6.8, -8.6, 0.9, '#f08a4a');
    rumputLaut(g, -4.6, -7); rumputLaut(g, 5.2, -8, 9); rumputLaut(g, -8.5, -14, 11); }
  // THUMB dasar lumpur terang + karang membingkai
  { const g = pr('setThumbGurita'); air(g, { gelembung: 42 }); dasar(g, { warna: '#75563a' });
    karang(g, -6.2, -9.5, 1.35); karang(g, 6.6, -8.6, 1.2, '#f08a4a');
    rumputLaut(g, -4.4, -7, 9); rumputLaut(g, 5.4, -7.5, 9); }
}
