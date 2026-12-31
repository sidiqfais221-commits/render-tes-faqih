// world.js Danau Nyos: 18 set background berganti per beat + papan badge.
// Basis pola Catatumbo, mesin tidak diubah. Elemen khas besar di atas/tepi
// frame supaya tidak tertutup host (tengah) dan subtitle (bawah).
import { alat, muatTekstur } from './world-tools.js';
export { muatTekstur };

export function bangun(scene) {
  const A = alat(scene);
  latar(A);
  papanAngka(A, 'signKamerun', 'KAMERUN', '#14532d', '#fff3d6');
  papanAngka(A, 'sign208', '±208 M\nDALAMNYA', '#2c3e5e', '#ffd92e');
  papanAngka(A, 'sign1986', '21 AGUSTUS\n1986', '#4a3a52', '#ffffff');
  papanAngka(A, 'signLimnik', 'ERUPSI\nLIMNIK', '#17365e', '#7ee2ff');
  papanAngka(A, 'signKorban', '>1.700\nKORBAN', '#3c3c4a', '#e8e2d4');
  papanAngka(A, 'sign2001', 'SEJAK\n2001', '#14532d', '#ffffff');
  papanAngka(A, 'signPipa', 'PIPA ±200 M', '#2c3e5e', '#7ee2ff');
  papanAngka(A, 'signCO2', 'CO2', '#3a2a10', '#ffd92e');
  return A.selesai();
}

function papanAngka(A, nama, teks, latar, warna) {
  const { S, add, bx, cy, gab, pr, papan, pl } = A;
  const g = pr(nama);
  for (const sx of [-1, 1]) add(cy(0.07, 0.09, 3.6), S('kayu', '#6e4a2a', 0.9), sx * 1.15, 0.1, 0, g);
  add(bx(3.3, 1.7, 0.14, 2, 0.04), S('', latar, 0.7), 0, 2.15, 0, g);
  const muka = add(pl(3.15, 1.55), papan(teks, 1024, 512, latar, warna, 150, { tepi: warna }), 0, 2.15, 0.09, g);
  muka.castShadow = false;
  gab(g);
}

function latar(A) {
  const { S, add, bx, cy, sp, tor, gab, G, pr, papan, pl, rnd } = A;
  const K = (g, w, h, d, m, x, y, z, r) => add(bx(w, h, d, 2, 0.03), m, x, y, z, g, r);
  const bola = (g, m, x, y, z, sx, sy, sz) => { const q = add(sp(1, 28), m, x, y, z, g); q.scale.set(sx, sy, sz); q.castShadow = false; return q; };
  const danau = (g, warna = '#14365e', kilau = 16) => {
    const m = K(g, 170, 0.12, 115, S('', warna, 0.14, { m: 0.1 }), 0, -0.61, -58); m.castShadow = false; m.material.userData.lantai = 1;
    for (let i = 0; i < kilau; i++) bola(g, S('', '#cfe8ff', 0.35, { tr: 0.5, em: '#9fd0ee', ei: 0.35 }), -26 + rnd(i, 5) * 52, -0.52, -7 - rnd(i, 6) * 34, 0.9 + rnd(i, 7) * 1.6, 0.06, 0.2);
    for (let r = 0; r < 3; r++) for (let i = 0; i < 7; i++) bola(g, S('', '#eaf7ff', 0.4, { tr: 0.55 }), -9 + i * 3 + (r % 2), -0.52, -6.2 - r * 2.4, 0.85, 0.06, 0.2);
    for (let i = 0; i < 14; i++) { const q = add(tor(0.55 + rnd(i, 8) * 1.1, 0.035, Math.PI * 2, 40), S('', '#bfe0f7', 0.4, { tr: 0.5, em: '#7fb6d9', ei: 0.4 }), -14 + rnd(i, 9) * 28, -0.5, -6.5 - rnd(i, 10) * 20, g, [Math.PI / 2, 0, 0]); q.scale.y = 0.42; q.castShadow = false; }
  };
  const dek = (g, tex = 'kayu', warna = '#5e4a38', garis = '#ffd92e') => {
    K(g, 36, 0.24, 14.5, S(tex, warna, 0.85), 0, 0, 2.6);
    K(g, 36, 0.05, 0.3, S('', garis, 0.65), 0, 0.145, -4.15);
    for (let i = 0; tex === 'kayu' && i < 5; i++) K(g, 36, 0.03, 0.12, S('', '#2c3540', 0.8), 0, 0.135, -2.6 + i * 2.2);
  };
  const gunung = (g, x, z, s, warna = '#2e4a5e') => {
    const q = add(cy(0.15, s, s * 1.05, 48), S('kulit', warna, 0.95, { ns: 1.6 }), x, s * 0.5 - 0.7, z, g); q.scale.z = 0.55; q.castShadow = false;
    for (let i = 0; i < 7; i++) { const t = i / 7, a = (i * 2.4) % 6.28;
      bola(g, S('rumput', warna, 0.95, { ns: 1.8 }), x + Math.cos(a) * s * (0.75 - t * 0.55), s * t * 0.82 - 0.4, z + Math.sin(a) * s * 0.3, s * 0.22, s * 0.16, s * 0.14); }
  };
  const bibirKawah = (g, warna = '#2c4a3e') => {
    gunung(g, -16, -42, 15, warna); gunung(g, 16, -44, 16, warna); gunung(g, -7, -54, 18, warna); gunung(g, 8, -56, 17, warna);
    for (const [x, z, s] of [[-9, -16, 5], [9.5, -15, 5.5], [-13, -24, 7], [13, -26, 7]])
      bola(g, S('', warna, 0.95), x, -0.6, z, s, s * 0.34, s * 0.55);
  };
  const awanGelap = (g, warna = '#2c3550', n = 6) => { for (let i = 0; i < n; i++) for (let j = 0; j < 4; j++) {
    bola(g, S('', warna, 1, { tr: 0.55 + j * 0.12 }), -20 + i * 8 + (rnd(i * 4 + j, 3) - 0.5) * 6, 10 + j * 0.9 + rnd(i, 4) * 3, -34 - rnd(i, 5) * 18, 3.2 + rnd(i * 4 + j, 6) * 3.4, 1.1 + j * 0.25, 2.2);
    bola(g, S('', '#8ea6d9', 1, { tr: 0.35 }), -18 + i * 8 + j, 11.6 + j * 0.7, -40 - rnd(i, 8) * 12, 2.6, 0.7, 1.8); } };
  const bintang = (g, n = 42) => { for (let i = 0; i < n; i++) bola(g, S('', '#ffffff', 0.3, { em: '#ffffff', ei: 1.6 }), -30 + rnd(i, 11) * 60, 7 + rnd(i, 12) * 11, -52 - rnd(i, 13) * 16, 0.14, 0.14, 0.14); };
  const bulan = (g, x = 11, y = 11.5, z = -46, r = 1.45) => { // revisi3: cakram bulan + halo cahaya berlapis
    bola(g, S('', '#cfe0ff', 1, { tr: 0.07, em: '#a8c4ff', ei: 0.5 }), x, y, z - 0.6, r * 2.5, r * 2.5, 0.3);
    bola(g, S('', '#e8f0ff', 1, { tr: 0.12, em: '#cfe0ff', ei: 0.6 }), x, y, z - 0.3, r * 1.7, r * 1.7, 0.3);
    bola(g, S('', '#fff6d8', 0.4, { em: '#ffeeb8', ei: 1.15 }), x, y, z, r, r, 0.32);
    bola(g, S('', '#e6d9b4', 0.7, { tr: 0.55 }), x - r * 0.32, y + r * 0.26, z + 0.3, r * 0.2, r * 0.2, 0.12);
    bola(g, S('', '#e6d9b4', 0.7, { tr: 0.45 }), x + r * 0.3, y - r * 0.34, z + 0.3, r * 0.14, r * 0.14, 0.12); };
  const pohonTepi = (g) => { for (const [x, z, s] of [[-4.6, -5.5, 1.1], [4.8, -5.2, 1.0], [-5.6, -2.5, 0.85], [5.8, -2.2, 0.9]]) A.pohon(x, z, s, Math.round(x * 10 + z), g); };
  const rimPohon = (g) => { for (const [x, z, s2] of [[-4.6,-5.5,1.1],[4.8,-5.2,1.0],[-5.6,-2.5,0.85],[5.8,-2.2,0.9]])
    for (let i=0;i<7;i++){ const a=-0.9+i*0.3;
      bola(g, S('', '#a8c8ff', 0.6, { tr: 0.55, em: '#7fb6ff', ei: 0.9 }),
        x + Math.sin(a)*1.05*s2, (3.1+Math.cos(a)*0.75)*s2, z-0.55, 0.34*s2, 0.5*s2, 0.3); } };
  const kabut = (g, y = 0.35, z0 = -13, n = 9, op = 0.5, warna = '#dfe9f2') => {
    for (let i = 0; i < n * 3; i++)
      bola(g, S('', warna, 1, { tr: op * (0.28 + rnd(i, 25) * 0.38) }), -17 + (i % (n + 2)) * 3.4 + (rnd(i, 21) - 0.5) * 3, y + rnd(i, 22) * 0.9, z0 - rnd(i, 23) * 10, 2.2 + rnd(i, 24) * 3.2, 0.42 + rnd(i, 26) * 0.4, 1.5);
  };
  const gelembung = (g, x, y0, z, n = 16, rMax = 0.42, tinggi = 5.5, warna = '#bfe9ff') => {
    for (let i = 0; i < n; i++) {
      const r = 0.14 + rnd(i, 31) * rMax;
      bola(g, S('', warna, 0.25, { tr: 0.45, em: '#9fd0ee', ei: 0.5 }),
        x + (rnd(i, 32) - 0.5) * 2.6, y0 + (i / n) * tinggi + rnd(i, 33) * 0.4, z + (rnd(i, 34) - 0.5) * 1.2, r, r, r);
    }
  };
  const penampang = (g, dalam = 7.5, airWarna = '#1a5a8a') => {
    const tanah = K(g, 170, 0.12, 115, S('soil', '#6e5a42', 0.95, { ns: 2.0 }), 0, -0.61, -58);
    tanah.castShadow = false; tanah.material.userData.lantai = 1;
    for (const sx of [-1, 1]) {
      K(g, 15, dalam + 2.5, 3.2, S('soil', '#7a5f3e', 0.95, { ns: 2.2 }), sx * 10.5, (dalam + 2.5) / 2 - 2.2, -19);
      K(g, 15, 1.1, 3.3, S('', '#4a3826', 0.95), sx * 10.5, 2.2, -19);
      K(g, 15, 1.1, 3.3, S('', '#8a6c48', 0.95), sx * 10.5, 4.6, -19);
      bola(g, S('', '#3f7350', 0.95), sx * 9, dalam + 0.1, -19, 6.5, 1.1, 2.2);
    }
    const air = K(g, 7.2, dalam, 3.0, S('', airWarna, 0.3, { tr: 0.82, em: '#2a7ab0', ei: 0.25 }), 0, dalam / 2 - 1.4, -19);
    air.castShadow = false;
    bola(g, S('', '#cfe8ff', 0.4, { tr: 0.6 }), 0, dalam - 1.35, -17.4, 3.7, 0.28, 1.2);
    dek(g, 'tanah', '#7a6248', '#e8dcc4');
  };
  const rumah = (g, x, z, s = 1, nyala = true, warna = '#8a6a4a') => {
    const q = G(x, 0, z, g); q.scale.setScalar(s); q.rotation.y = x > 0 ? -0.35 : 0.35;
    K(q, 2.6, 1.9, 2.2, S('kayu', warna, 0.9), 0, 0.95, 0);
    const atap = add(cy(0.02, 2.1, 1.3, 28), S('', '#5e4630', 0.9), 0, 2.55, 0, q, [0, Math.PI / 4, 0]); atap.scale.z = 0.8;
    const jendela = nyala ? S('', '#ffd98a', 0.35, { em: '#ffb84a', ei: 2.0 }) : S('', '#2c3540', 0.7);
    K(q, 0.62, 0.62, 0.08, jendela, -0.65, 1.1, 1.12);
    K(q, 0.62, 0.62, 0.08, jendela, 0.65, 1.1, 1.12);
    K(q, 0.7, 1.3, 0.08, S('', '#4a3826', 0.9), 0, 0.65, 1.12);
    gab(q);
  };
  const kalender = (g, x, z, skala, atas, bawah, warnaAtas = '#c8433c') => {
    const q = G(x, 0.95, z, g); q.scale.setScalar(skala); q.rotation.y = x > 0 ? -0.3 : 0.3;
    K(q, 3.6, 4.4, 0.26, S('', '#f2ecd8', 0.85), 0, 2.6, 0); K(q, 3.6, 1.0, 0.3, S('', warnaAtas, 0.65), 0, 4.3, 0);
    add(pl(3.4, 0.85), papan(atas, 1024, 256, warnaAtas, '#ffffff', 140), 0, 4.3, 0.17, q);
    add(pl(3.2, 2.4), papan(bawah, 768, 576, '#f2ecd8', '#4a3a52', 185), 0, 2.2, 0.16, q);
    for (const sx of [-1.4, 1.4]) add(cy(0.07, 0.09, 2.8), S('', '#39424b', 0.5, { m: 0.4 }), sx, 0.0, 0, q);
    gab(q);
  };
  const panah = (g, x, y, z, ry, warna = '#7ee2ff', rz = 0) => {
    const q = G(x, y, z, g); q.rotation.y = ry; q.rotation.z = rz;
    add(cy(0.16, 0.16, 2.6), S('', warna, 0.35, { em: warna, ei: 0.9 }), 0, 0, 0, q, [0, 0, Math.PI / 2]);
    const ujung = add(cy(0.02, 0.55, 1.1, 32), S('', warna, 0.35, { em: warna, ei: 0.9 }), 1.8, 0, 0, q, [0, 0, -Math.PI / 2]); ujung.castShadow = false;
    gab(q);
  };
  const papanTeks = (g, x, y, z, skala, teks, latar, warna, ry = 0) => {
    const q = G(x, y, z, g); q.scale.setScalar(skala); q.rotation.y = ry;
    K(q, 4.4, 1.9, 0.16, S('', latar, 0.7), 0, 0, 0);
    const muka = add(pl(4.25, 1.75), papan(teks, 1024, 440, latar, warna, 165, { tepi: warna }), 0, 0, 0.1, q);
    muka.castShadow = false; gab(q);
  };

  { const g = pr('setDanauMalamKabut'); danau(g, '#1d4676', 28); dek(g, 'rumput', '#5c9068', '#9fc4e8'); bibirKawah(g, '#3f6a4e');
    // revisi3: kabut tipis melayang di atas danau tenang, air tetap terlihat
    for (let i = 0; i < 22; i++) bola(g, S('', '#dbe7f5', 1, { tr: 0.13 + rnd(i, 43) * 0.12 }), -16 + rnd(i, 44) * 32, 0.55 + rnd(i, 45) * 0.75, -13 - rnd(i, 46) * 17, 2.6 + rnd(i, 47) * 2.6, 0.3, 1.3);
    awanGelap(g, '#33415f', 5); bintang(g, 34); bulan(g, 8.5, 14.5, -52, 1.25); pohonTepi(g); rimPohon(g); gab(g); }
  { const g = pr('setDanauSenja'); danau(g, '#2a4a72', 18); dek(g, 'kayu', '#7a5c40', '#ffb070'); bibirKawah(g, '#3c4a3a');
    bola(g, S('', '#ffb070', 0.4, { em: '#ff9a4a', ei: 1.7 }), -9, 6.8, -54, 3.4, 3.4, 0.8);
    papanTeks(g, -0.95, 2.6, -7.2, 0.55, 'LIKE &\nSUBSCRIBE', '#c81e1e', '#ffffff', 0.3);
    gelembung(g, 3.6, -0.2, -10, 12, 0.3, 3.6);
    awanGelap(g, '#4a4668', 5); pohonTepi(g); gab(g); }
  { const g = pr('setPetaKamerun');
    const peta = K(g, 150, 0.1, 120, S('', '#7fb6d9', 0.7), 0, -0.62, -55); peta.castShadow = false;
    for (let i = -6; i <= 6; i++) { K(g, 0.3, 0.05, 110, S('', '#2f6f9e', 0.7), i * 7, -0.54, -55); K(g, 140, 0.05, 0.3, S('', '#2f6f9e', 0.7), 0, -0.54, -12 - (i + 6) * 6); }
    bola(g, S('', '#e8cf8a', 0.9), 0, -0.56, -30, 11, 0.24, 13); bola(g, S('', '#4a9e52', 0.9), 0, -0.46, -30, 9.4, 0.24, 11.4);
    bola(g, S('', '#4a9e52', 0.9), 1.5, -0.46, -44, 5.5, 0.24, 8);
    bola(g, S('', '#2a7ab0', 0.5), -5.2, -0.38, -23, 2.6, 0.2, 2.2);
    const pin = G(-5.2, 0, -23, g); bola(pin, S('', '#e02a1e', 0.4, { em: '#e02a1e', ei: 0.6 }), 0, 3.8, 0, 1.3, 1.3, 1.3);
    add(cy(0.05, 0.85, 2.6, 32), S('', '#e02a1e', 0.45), 0, 1.8, 0, pin);
    bola(pin, S('', '#ffffff', 0.5), 0, 3.8, 1.1, 0.5, 0.5, 0.3); gab(pin);
    papanTeks(g, 1.7, 2.9, -9.5, 0.66, 'KAMERUN', '#14532d', '#fff3d6', -0.25);
    dek(g, 'paving', '#b8ac96', '#5e4630'); gab(g); }
  { const g = pr('setPenampangKawah'); penampang(g, 7.5);
    add(cy(0.09, 0.09, 7.6), S('', '#ffd92e', 0.35, { em: '#ffd92e', ei: 0.9 }), 4.6, 2.4, -17.2, g);
    for (let i = 0; i <= 7; i++) K(g, i % 2 ? 0.55 : 0.95, 0.09, 0.09, S('', '#ffd92e', 0.4), 4.6, -1.2 + i * 1.05, -17.2);
    panah(g, 4.6, -0.6, -17.0, 0, '#ffd92e', -Math.PI / 2);
    gelembung(g, -1.2, -0.8, -17.6, 10, 0.3, 4.5);
    gab(g); }
  { const g = pr('setMagmaCO2'); penampang(g, 6.2, '#173f66');
    bola(g, S('', '#ff6a1e', 0.5, { em: '#ff5a12', ei: 1.8 }), 0, -1.15, -17.9, 6.4, 1.5, 1.6);
    bola(g, S('', '#ffb92e', 0.5, { em: '#ffb92e', ei: 1.6 }), -1.5, -0.75, -17.6, 3.2, 0.9, 1.2);
    for (const x of [-2.2, 0, 2.2]) K(g, 0.34, 3.4, 0.3, S('', '#3a2c20', 0.95), x, -0.2, -17.6, [0, 0, x * 0.06]);
    gelembung(g, 0, -0.6, -17.3, 22, 0.38, 5.2, '#ffe9a8');
    gab(g); }
  { const g = pr('setBotolSoda'); penampang(g, 6.2);
    gelembung(g, -1.4, -0.8, -17.6, 18, 0.34, 4.6);
    const botol = G(-1.95, 0.1, -8.0, g); botol.rotation.y = 0.3; botol.scale.setScalar(0.72);
    const badan = add(cy(1.05, 1.15, 4.6, 40), S('', '#7ee2a8', 0.25, { tr: 0.55, em: '#3f9e6a', ei: 0.35 }), 0, 2.3, 0, botol); badan.castShadow = false;
    add(cy(0.34, 1.0, 1.1, 40), S('', '#7ee2a8', 0.25, { tr: 0.55 }), 0, 5.1, 0, botol);
    add(cy(0.42, 0.42, 0.55, 32), S('', '#e02a1e', 0.5), 0, 5.9, 0, botol);
    K(botol, 1.9, 1.5, 0.08, S('', '#ffffff', 0.6), 0, 2.5, 1.12);
    add(pl(1.8, 1.4), papan('SODA', 640, 512, '#ffffff', '#14532d', 190), 0, 2.5, 1.18, botol);
    for (let i = 0; i < 16; i++) bola(botol, S('', '#eaf7ff', 0.3, { tr: 0.5 }), (rnd(i, 41) - 0.5) * 1.5, 0.5 + rnd(i, 42) * 3.8, 0.75, 0.13, 0.13, 0.13);
    gab(botol); gab(g); }
  { const g = pr('setDanauSiangKalender'); danau(g, '#2a6a9e', 24); dek(g, 'rumput', '#4a7a52', '#ffd92e'); bibirKawah(g, '#3f7350');
    bola(g, S('', '#fff2c8', 0.45, { em: '#ffe9a8', ei: 1.4 }), 11, 11.5, -52, 2.6, 2.6, 0.8);
    kalender(g, 1.3, -7.6, 0.46, 'TAHUN', '1980→', '#2456a8');
    bola(g, S('', '#173f66', 0.6, { tr: 0.75 }), -3.5, -0.42, -14, 5.5, 0.35, 3.2);
    gelembung(g, -3.5, -0.2, -13, 14, 0.3, 2.2);
    pohonTepi(g); gab(g); }
  { const g = pr('setDanauMalamBerbusa'); danau(g, '#1a4470', 18); dek(g, 'tanah', '#4e4638', '#cfe0f7'); bibirKawah(g, '#24382e');
    for (let i = 0; i < 26; i++) bola(g, S('', '#f2f7fb', 0.55, { tr: 0.8 }), -11 + rnd(i, 51) * 22, -0.44, -8 - rnd(i, 52) * 16, 0.7 + rnd(i, 53) * 1.3, 0.22, 0.7);
    kabut(g, 0.5, -12, 10, 0.6); awanGelap(g, '#232c46', 6); bintang(g, 26); bulan(g, -12, 12, -50); pohonTepi(g); rimPohon(g); gab(g); }
  { const g = pr('setPenampangGelembung'); penampang(g, 7.5, '#1a6a9e');
    gelembung(g, 0, -1.0, -17.4, 42, 0.62, 7.0);
    for (let i = 0; i < 14; i++) bola(g, S('', '#f2f7fb', 0.55, { tr: 0.85 }), -3 + rnd(i, 61) * 6, 6.1 + rnd(i, 62) * 0.7, -17.6, 0.8 + rnd(i, 63), 0.4, 0.8);
    panah(g, -4.4, 3.2, -16.8, 0, '#7ee2ff', Math.PI / 2);
    gab(g); }
  { const g = pr('setLerengTanya'); danau(g, '#1a4470', 12); dek(g, 'tanah', '#6e5a42', '#e8dcc4');
    gunung(g, -15, -38, 16, '#3c4f4a'); gunung(g, 15, -40, 17, '#36483f'); gunung(g, 0, -54, 19, '#2e4038');
    papanTeks(g, -2.1, 4.4, -12, 0.66, 'LONGSOR\n?', '#3c4a66', '#ffd92e', 0.3);
    papanTeks(g, 0, 6.2, -13.5, 0.66, 'GEMPA\n?', '#3c4a66', '#ffd92e', 0);
    papanTeks(g, 2.1, 4.4, -12, 0.66, 'HUJAN\n?', '#3c4a66', '#ffd92e', -0.3);
    for (let i = 0; i < 8; i++) bola(g, S('', '#8a7a62', 0.95), -5.5 + rnd(i, 71) * 2.5, 0.2 + rnd(i, 72) * 1.4, -9 - rnd(i, 73) * 3, 0.5, 0.45, 0.5);
    bintang(g, 30); bulan(g, 12, 12, -50); gab(g); }
  { const g = pr('setDesaMalam');
    const tanah = K(g, 170, 0.12, 115, S('soil', '#3c4a3a', 0.95, { ns: 2.0 }), 0, -0.61, -58);
    tanah.castShadow = false; tanah.material.userData.lantai = 1;
    dek(g, 'tanah', '#5e5240', '#e8dcc4');
    rumah(g, -5.2, -12, 1.25, true); rumah(g, 5.4, -12.5, 1.35, true); rumah(g, -8.5, -19, 1.5, true);
    rumah(g, 8.8, -20, 1.6, true); rumah(g, 0, -26, 1.8, true);
    kabut(g, 0.15, -10, 9, 0.32);
    gunung(g, -17, -46, 15, '#24382e'); gunung(g, 17, -48, 16, '#203228');
    bintang(g, 44); bulan(g, 11, 12, -50); pohonTepi(g); rimPohon(g); gab(g); }
  { const g = pr('setLembahKabut');
    const tanah = K(g, 170, 0.12, 115, S('soil', '#42503c', 0.95, { ns: 2.0 }), 0, -0.61, -58);
    tanah.castShadow = false; tanah.material.userData.lantai = 1;
    dek(g, 'tanah', '#5e5240', '#e8dcc4');
    bola(g, S('', '#3c5a44', 0.95), -13, -0.6, -22, 10, 4.6, 9); bola(g, S('', '#35503e', 0.95), 13, -0.6, -22, 10, 4.2, 9);
    bola(g, S('', '#2e4636', 0.95), -15, -0.6, -38, 12, 6, 10); bola(g, S('', '#2e4636', 0.95), 15, -0.6, -38, 12, 5.6, 10);
    // revisi3: sungai berkelok bersegmen, tepi pasir/batu, riak + pantulan bulan (bukan pita biru datar)
    for (let i = 0; i < 26; i++) { const t = i / 25, z = -6 - t * 42, x = Math.sin(t * 5.4) * 2.6, dx = Math.cos(t * 5.4) * 2.6 * 5.4 / 42;
      const seg = K(g, 3.1 - t * 0.7, 0.09, 2.15, S('', i % 2 ? '#2f86bc' : '#2673a8', 0.22, { m: 0.12, em: '#1d5a86', ei: 0.35 }), x, -0.5, z, [0, Math.atan(dx), 0]); seg.castShadow = false;
      for (const sx of [-1, 1]) bola(g, S('', '#9a8a6a', 0.95), x + sx * (1.75 - t * 0.35), -0.54, z + (rnd(i, 95 + sx) - 0.5) * 1.2, 0.38, 0.2, 0.55);
      bola(g, S('', '#eaf7ff', 0.4, { tr: 0.5, em: '#bfe0f7', ei: 0.5 }), x + (rnd(i, 97) - 0.5) * 1.6, -0.42, z, 0.85, 0.05, 0.16);
      if (i % 2 === 0) { const r = add(tor(0.5 + rnd(i, 98) * 0.55, 0.035, Math.PI * 2, 40), S('', '#cfe8ff', 0.4, { tr: 0.55, em: '#9fd0ee', ei: 0.5 }), x + (rnd(i, 99) - 0.5) * 1.4, -0.41, z, g, [Math.PI / 2, 0, 0]); r.scale.y = 0.45; r.castShadow = false; }
      bola(g, S('', '#fff3cf', 0.35, { tr: 0.3, em: '#ffe9a8', ei: 0.7 }), x - 0.7, -0.42, z, 0.28, 0.05, 0.7); }
    rumah(g, -4.2, -21, 1.5, true); rumah(g, 4.4, -23, 1.6, true); rumah(g, -1.5, -29, 1.8, true);
    rumah(g, 3.2, -32, 1.9, true); rumah(g, -5.5, -34, 2.0, true);
    // kabut tipis awal saja; dinding kabut yang menelan ada di prop kabutDepanS12 (bergerak dari story)
    for (let i = 0; i < 14; i++) bola(g, S('', '#dbe7f5', 1, { tr: 0.12 }), -13 + rnd(i, 27) * 26, 0.4 + rnd(i, 28) * 0.6, -14 - rnd(i, 29) * 18, 2.8, 0.4, 1.6);
    pohonTepi(g); rimPohon(g);
    bintang(g, 36); bulan(g, -11, 12, -50); gab(g); }
  { const g = pr('kabutDepanS12'); // revisi3: dinding kabut di depan, digeser story maju menelan rumah bertahap
    for (let lapis = 0; lapis < 4; lapis++) for (let i = 0; i < 26; i++) {
      const x = -13 + (i % 13) * 2.15 + (rnd(i + lapis * 31, 61) - 0.5) * 1.8;
      const y = 0.35 + Math.floor(i / 13) * 1.35 + lapis * 0.32 + rnd(i + lapis * 31, 62) * 0.8;
      bola(g, S('', lapis === 0 ? '#eef4fb' : '#dbe7f5', 1, { tr: 0.62 - lapis * 0.1 }),
        x, y, -lapis * 2.1 + (rnd(i + lapis * 31, 63) - 0.5) * 1.4, 2.5 + rnd(i + lapis * 31, 64) * 1.6, 1.05 + rnd(i + lapis * 31, 65) * 0.6, 1.9); }
    for (let i = 0; i < 18; i++) bola(g, S('', '#f4f8fc', 1, { tr: 0.5 }), -12 + i * 1.4 + (rnd(i, 66) - 0.5), 0.22 + rnd(i, 67) * 0.4, 0.9 + rnd(i, 68) * 0.8, 1.9, 0.55, 1.5);
    gab(g); }
  { const g = pr('setPetaDesa');
    const peta = K(g, 150, 0.1, 120, S('', '#5e7a52', 0.85), 0, -0.62, -55); peta.castShadow = false;
    const sungai = K(g, 2.6, 0.08, 52, S('', '#2a7ab0', 0.5), 0, -0.52, -30, [0, 0.12, 0]); sungai.castShadow = false;
    for (let i = 0; i < 9; i++) bola(g, S('', '#f2f7fb', 0.6, { tr: 0.75 }), Math.sin(i * 0.7) * 1.6, -0.4, -10 - i * 4.2, 1.7, 0.3, 1.1);
    rumah(g, -3.6, -15, 1.0, true); rumah(g, 3.8, -22, 1.1, true); rumah(g, -3.8, -30, 1.25, true);
    papanTeks(g, -2.6, 3.2, -12.5, 0.78, 'NYOS', '#14532d', '#fff3d6', 0.3);
    papanTeks(g, 2.3, 3.7, -19, 0.78, 'SUBUM', '#14532d', '#fff3d6', -0.3);
    papanTeks(g, -2.3, 4.5, -26, 0.84, 'CHA', '#14532d', '#fff3d6', 0.3);
    dek(g, 'rumput', '#5e7a52', '#ffd92e'); gab(g); }
  { const g = pr('setDesaLampuPadam');
    const tanah = K(g, 170, 0.12, 115, S('soil', '#2e3a30', 0.95, { ns: 2.0 }), 0, -0.61, -58);
    tanah.castShadow = false; tanah.material.userData.lantai = 1;
    dek(g, 'tanah', '#4e4638', '#8a7a62');
    rumah(g, -6, -16, 1.4, false, '#5e4a38'); rumah(g, 6.2, -17, 1.5, false, '#5e4a38');
    rumah(g, -9.5, -25, 1.7, false, '#54422f'); rumah(g, 9.8, -26, 1.8, true, '#5e4a38');
    rumah(g, 0, -32, 2.0, false, '#4e3c2a');
    kabut(g, 0.3, -12, 10, 0.5);
    gunung(g, -17, -48, 15, '#1e2c24'); gunung(g, 17, -50, 16, '#1a2820');
    bintang(g, 30); bulan(g, 0, 12.5, -52); gab(g); }
  { const g = pr('setRakitPipa'); danau(g, '#2a6a9e', 22); dek(g, 'kayu', '#8a6238', '#ffd92e'); bibirKawah(g, '#3f7350');
    bola(g, S('', '#fff2c8', 0.45, { em: '#ffe9a8', ei: 1.4 }), -11, 11.5, -52, 2.6, 2.6, 0.8);
    const rakit = G(2.35, -0.35, -13.5, g); rakit.scale.setScalar(0.9);
    for (let i = -2; i <= 2; i++) add(cy(0.32, 0.32, 6.4), S('kayu', '#8a5a34', 0.85), i * 0.72, 0.25, 0, rakit, [Math.PI / 2, 0, 0]);
    add(cy(0.3, 0.3, 3.4), S('', '#c8d2dc', 0.35, { m: 0.55 }), 0, 1.9, 0, rakit);
    add(cy(0.55, 0.3, 0.8, 32), S('', '#e8b23a', 0.45, { m: 0.3 }), 0, 3.9, 0, rakit);
    for (let i = 0; i < 22; i++) {
      const a = rnd(i, 81) * Math.PI * 2, r = rnd(i, 82) * 1.5;
      bola(rakit, S('', '#f2f7fb', 0.5, { tr: 0.7 }), Math.cos(a) * r, 4.3 + rnd(i, 83) * 2.4 - r * 0.8, Math.sin(a) * r, 0.34, 0.5, 0.34);
    }
    bola(rakit, S('', '#eaf7ff', 0.5, { tr: 0.6 }), 0, 0.35, 0, 2.6, 0.3, 2.2);
    gab(rakit); pohonTepi(g); gab(g); }
  { const g = pr('setPenampangPipa'); penampang(g, 7.5);
    add(cy(0.42, 0.42, 9.6, 36), S('', '#c8d2dc', 0.3, { m: 0.55, tr: 0.88 }), 2.6, 2.6, -17.8, g);
    gelembung(g, 2.6, -1.6, -17.5, 26, 0.26, 8.2);
    for (let i = 0; i < 16; i++) bola(g, S('', '#f2f7fb', 0.5, { tr: 0.7 }), 2.6 + (rnd(i, 91) - 0.5) * 2.4, 7.6 + rnd(i, 92) * 1.6, -17.8, 0.4, 0.55, 0.4);
    panah(g, -3.6, 3.4, -16.8, 0, '#7ee2ff', Math.PI / 2);
    gab(g); }
  { const g = pr('setPosPantau'); danau(g, '#2a5a86', 24); dek(g, 'paving', '#a89a82', '#ffd92e'); bibirKawah(g, '#3a5a44');
    bola(g, S('', '#ffd9a6', 0.45, { em: '#ffb070', ei: 1.4 }), 11, 8.5, -54, 3.0, 3.0, 0.8);
    const pos = G(2.75, 0, -10.5, g); pos.scale.setScalar(0.9); pos.rotation.y = -0.35;
    K(pos, 3.6, 2.7, 3.0, S('kayu', '#a8743f', 0.9), 0, 1.35, 0);
    const atap = add(cy(0.02, 3.0, 1.5, 28), S('', '#5e4630', 0.9), 0, 3.45, 0, pos, [0, Math.PI / 4, 0]); atap.scale.z = 0.85;
    K(pos, 2.5, 1.6, 0.1, S('', '#10202e', 0.4, { em: '#1a4a66', ei: 0.7 }), 0, 1.7, 1.56);
    for (let i = 0; i < 6; i++) K(pos, 0.3, 0.35 + i * 0.16, 0.06, S('', '#7ee2a8', 0.4, { em: '#7ee2a8', ei: 1.0 }), -0.95 + i * 0.38, 1.25 + i * 0.08, 1.64);
    add(cy(0.05, 0.05, 3.6), S('', '#39424b', 0.5, { m: 0.4 }), 1.5, 4.6, 0, pos);
    bola(pos, S('', '#e02a1e', 0.4, { em: '#e02a1e', ei: 1.6 }), 1.5, 6.5, 0, 0.2, 0.2, 0.2);
    gab(pos); pohonTepi(g); gab(g); }
  { const g = pr('setThumbNyos'); danau(g, '#1d4676', 28); dek(g, 'rumput', '#5c9068', '#9fc4e8'); bibirKawah(g, '#3f6a4e');
    for (let i = 0; i < 20; i++) { const t = i / 19;
      bola(g, S('', '#dbe7f5', 1, { tr: 0.14 + t * 0.16 }), -9 + t * 18 + (rnd(i, 37) - 0.5) * 3, 0.4 + rnd(i, 38) * 0.7, -8 - t * 10, 2.7, 0.42, 1.5); }
    awanGelap(g, '#33415f', 5); bintang(g, 36); bulan(g, 9, 11, -50, 1.15); pohonTepi(g); rimPohon(g); gab(g); }
  { const g = pr('setDanauPagiCallback'); danau(g, '#2a5a86', 26); dek(g, 'rumput', '#4a6a4e', '#ffe4bf'); bibirKawah(g, '#3a5a44');
    bola(g, S('', '#ffd9a6', 0.45, { em: '#ffb070', ei: 1.5 }), 0, 7.5, -56, 3.4, 3.4, 0.8);
    kabut(g, 0.3, -12, 8, 0.38, '#f2e2cc');
    pohonTepi(g); gab(g); }
}
