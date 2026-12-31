// world.js Mary Celeste: 18 background berganti tiap shot + thumbnail + badge.
// Mesin tidak diubah. Animasi objek lewat tiap() dengan waktu absolut s.t;
// T = detik mulai tiap shot (ditulis ulang buat-story.py dari timing.json).
import { alat, muatTekstur } from './world-tools.js';
export { muatTekstur };
const T = [0,3.7,7.22,12.64,15.88,21.64,23.84,29.15,32.97,37.57,42.27,46.24,50.67,55.7,60.66,66.94,72.77,76.38,81.04]; // TIMING

export function bangun(scene) {
  const A = alat(scene);
  latar(A);
  papanAngka(A, 'signTanggal', 'DEC 4\n1872', '#17365e', '#ffd92e');
  papanAngka(A, 'signSepuluh', '10 PEOPLE\nGONE', '#3c1420', '#ffffff');
  papanAngka(A, 'signSekoci', 'LIFEBOAT\nMISSING', '#3c1420', '#ffd92e');
  papanAngka(A, 'signTong', '1,701\nBARRELS', '#2c2410', '#ffd92e');
  papanAngka(A, 'signBekal', '6 MONTHS\nOF SUPPLIES', '#14532d', '#ffffff');
  papanAngka(A, 'signLog', 'NOV 25\nLAST ENTRY', '#2c3e5e', '#ffffff');
  papanAngka(A, 'signSembilan', '9 DAYS\nLATER', '#17365e', '#7ee2ff');
  papanAngka(A, 'signTeori', 'THEORY\nONLY', '#7a1010', '#ffffff');
  papanAngka(A, 'signSeaworthy', 'SEAWORTHY', '#17365e', '#7ee2ff');
  papanAngka(A, 'signNoAnswer', 'NO\nANSWER', '#23232e', '#cfe0f7');
  papanAngka(A, 'signNoEvidence', 'NO EVIDENCE\nOF FOUL PLAY', '#2e2a3a', '#e8e2d4');
  papanAngka(A, 'signMitos', 'MYTH IS NOT\nEVIDENCE', '#3a2a10', '#ffd92e');
  papanAngka(A, 'signPompa', 'PUMP\nDISASSEMBLED', '#17365e', '#ffd92e');
  papanAngka(A, 'signNever', 'NEVER HEARD\nFROM AGAIN', '#3c1420', '#ffffff');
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
  const bola = (g, m, x, y, z, sx, sy, sz, r) => { const q = add(sp(1, 28), m, x, y, z, g, r); q.scale.set(sx, sy, sz); q.castShadow = false; return q; };
  const clamp01 = v => Math.max(0, Math.min(1, v));
  const prog = (s, i) => clamp01((s.t - T[i]) / Math.max(0.1, T[i + 1] - T[i]));
  const unik = (c, op = 1, em) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.85,
    transparent: op < 1, opacity: op, depthWrite: op >= 1, ...(em ? { emissive: em, emissiveIntensity: 0.7 } : {}) });
  const tali = (g, a, b, r = 0.03, c = '#2a2118') => {
    const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d);
    const q = add(cy(r, r, l, 10), S('', c, 0.9), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, g);
    q.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(...d).normalize());
    q.castShadow = false; return q;
  };
  const laut = (g, warna = '#10283e', kilau = 18) => {
    const m = K(g, 170, 0.12, 115, S('', warna, 0.16, { m: 0.1 }), 0, -0.61, -58);
    m.castShadow = false; m.material.userData.lantai = 1;
    for (let i = 0; i < kilau; i++)
      bola(g, S('', '#cfe8ff', 0.35, { tr: 0.42, em: '#8fb8dd', ei: 0.35 }),
        -24 + rnd(i, 5) * 48, -0.52, -7 - rnd(i, 6) * 32, 0.9 + rnd(i, 7) * 1.7, 0.06, 0.2);
    for (let i = 0; i < 12; i++) {
      const q = add(tor(0.55 + rnd(i, 8) * 1.1, 0.035, Math.PI * 2, 40),
        S('', '#bfe0f7', 0.4, { tr: 0.42, em: '#7fb6d9', ei: 0.35 }),
        -13 + rnd(i, 9) * 26, -0.5, -6.5 - rnd(i, 10) * 20, g, [Math.PI / 2, 0, 0]);
      q.scale.y = 0.42; q.castShadow = false;
    }
  };
  const dek = (g, warna = '#6e4f30', garis = '#ffd92e') => {
    K(g, 36, 0.24, 14.5, S('kayu', warna, 0.85), 0, 0, 2.6);
    K(g, 36, 0.05, 0.3, S('', garis, 0.65), 0, 0.145, -4.15);
    for (let i = 0; i < 5; i++) K(g, 36, 0.03, 0.12, S('', '#33241a', 0.85), 0, 0.135, -2.6 + i * 2.2);
  };
  const bulan = (g, x = 8, y = 11, z = -46, r = 1.5) => {
    bola(g, S('', '#cfe0ff', 1, { tr: 0.07, em: '#a8c4ff', ei: 0.5 }), x, y, z - 0.6, r * 2.5, r * 2.5, 0.3);
    bola(g, S('', '#e8f0ff', 1, { tr: 0.12, em: '#cfe0ff', ei: 0.6 }), x, y, z - 0.3, r * 1.7, r * 1.7, 0.3);
    bola(g, S('', '#fff6d8', 0.4, { em: '#ffeeb8', ei: 1.15 }), x, y, z, r, r, 0.32);
    bola(g, S('', '#e6d9b4', 0.7, { tr: 0.5 }), x - r * 0.32, y + r * 0.26, z + 0.3, r * 0.2, r * 0.2, 0.12);
  };
  const bintang = (g, n = 36) => { for (let i = 0; i < n; i++)
    bola(g, S('', '#ffffff', 0.3, { em: '#ffffff', ei: 1.5 }), -28 + rnd(i, 11) * 56, 7 + rnd(i, 12) * 11, -52 - rnd(i, 13) * 14, 0.13, 0.13, 0.13); };
  const kabut = (g, y = 0.4, z0 = -12, n = 20, op = 0.16) => {
    const lap = G(0, 0, 0, g);
    for (let i = 0; i < n; i++)
      bola(lap, S('', '#dbe7f5', 1, { tr: op * (0.6 + rnd(i, 25) * 0.7) }),
        -16 + rnd(i, 21) * 32, y + rnd(i, 22) * 1.1, z0 - rnd(i, 23) * 14,
        2.4 + rnd(i, 24) * 3.2, 0.4 + rnd(i, 26) * 0.4, 1.5);
    tiap(s => { lap.position.x = Math.sin(s.t * 0.11) * 1.6; });
    return lap;
  };
  const papanTeks = (g, x, y, z, skala, teks, bg, fg, ry = 0, px = 165) => {
    const q = G(x, y, z, g); q.scale.setScalar(skala); q.rotation.y = ry;
    K(q, 4.4, 1.9, 0.16, S('', bg, 0.7), 0, 0, 0);
    const muka = add(pl(4.25, 1.75), papan(teks, 1024, 440, bg, fg, px, { tepi: fg }), 0, 0, 0.1, q);
    muka.castShadow = false; gab(q); return q;
  };
  const rodaKemudi = (g, x, y, z, r = 0.85) => {
    const q = G(x, y, z, g);
    add(tor(r, r * 0.09, Math.PI * 2, 48), S('kayu', '#7a4a22', 0.8), 0, 0, 0, q);
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4;
      add(cy(r * 0.055, r * 0.055, r * 2.25, 10), S('kayu', '#8a5a2c', 0.8), 0, 0, 0, q, [0, 0, a]);
      bola(q, S('', '#c9973f', 0.45, { m: 0.5 }), Math.cos(a + Math.PI / 2) * r * 1.13, Math.sin(a + Math.PI / 2) * r * 1.13, 0, r * 0.11, r * 0.11, r * 0.11);
    }
    add(cy(r * 0.22, r * 0.22, r * 0.3, 24), S('', '#4a2f16', 0.8), 0, 0, 0, q, [Math.PI / 2, 0, 0]);
    return q;
  };
  const kapal = (g, x, y, z, sk = 1, o = {}) => {
    const q = G(x, y, z, g); q.scale.setScalar(sk); if (o.ry) q.rotation.y = o.ry;
    const lambung = o.gelap ? '#241a20' : '#3a2a24', trim = o.gelap ? '#5a4632' : '#c9973f';
    K(q, 7.6, 1.25, 1.7, S('kayu', lambung, 0.85), 0, 0.75, 0);
    K(q, 7.9, 0.34, 1.85, S('kayu', '#5e3d24', 0.85), 0, 1.5, 0);
    K(q, 7.9, 0.16, 1.9, S('', trim, 0.6), 0, 1.18, 0);
    K(q, 1.9, 1.15, 1.5, S('kayu', lambung, 0.85), 4.35, 0.95, 0, [0, 0, -0.32]);
    K(q, 1.5, 1.5, 1.75, S('kayu', lambung, 0.85), -4.15, 1.15, 0, [0, 0, 0.18]);
    K(q, 1.9, 0.95, 1.55, S('kayu', '#6e4a2c', 0.85), -3.15, 2.05, 0);
    for (let i = 0; i < 4; i++)
      K(q, 0.34, 0.42, 0.08, S('', o.lampu ? '#ffd98a' : '#16222e', 0.4, o.lampu ? { em: '#ffb84a', ei: 1.8 } : {}), -3.8 + i * 0.45, 2.1, 0.8);
    for (let i = 0; i < 6; i++) bola(q, S('', '#0e141c', 0.5), -2.6 + i * 1.05, 0.82, 0.87, 0.17, 0.17, 0.06);
    tali(q, [4.6, 1.7, 0], [6.6, 3.1, 0], 0.09, '#5e3d24');
    const layar = [];
    const tiang = (mx, mh) => {
      add(cy(0.09, 0.14, mh, 16), S('kayu', '#5e3d24', 0.85), mx, 1.6 + mh / 2, 0, q);
      for (const [fy, lw, lh] of [[0.86, 2.5, 1.55], [0.62, 2.05, 1.35], [0.4, 1.55, 1.1]]) {
        const yy = 1.6 + mh * fy;
        add(cy(0.05, 0.05, lw + 0.5, 12), S('kayu', '#6e4a2c', 0.85), mx, yy + lh / 2, 0, q, [0, 0, Math.PI / 2]);
        const s = K(q, lw, lh, 0.13, S('', o.layar || '#e9e2cf', 0.92, { ds: 1 }), mx + 0.1, yy - lh / 2 + lh * 0.52, 0.16, [0.04, 0, 0.015]);
        K(q, lw * 0.96, 0.07, 0.16, S('', '#cfc3a4', 0.92), mx + 0.1, yy - lh / 2 + lh * 0.52, 0.17);
        s.userData.sk0 = [1, 1, 1]; layar.push(s);
      }
      tali(q, [mx, 1.6 + mh, 0], [mx - 2.6, 1.8, 0.8], 0.022);
      tali(q, [mx, 1.6 + mh, 0], [mx + 2.6, 1.8, 0.8], 0.022);
      tali(q, [mx, 1.6 + mh * 0.7, 0], [mx - 2.2, 1.8, -0.8], 0.02);
      tali(q, [mx, 1.6 + mh * 0.7, 0], [mx + 2.2, 1.8, -0.8], 0.02);
    };
    tiang(1.55, 7.4); tiang(-1.7, 6.7);
    const seg = add(cy(0.03, 1.35, 3.6, 28), S('', o.layar || '#e9e2cf', 0.92, { ds: 1 }), 3.9, 4.4, 0.1, q, [0, 0, -0.5]);
    seg.scale.z = 0.14; seg.userData.sk0 = [1, 1, 0.14]; layar.push(seg);
    const seg2 = add(cy(0.03, 1.15, 3.4, 28), S('', o.layar || '#e9e2cf', 0.92, { ds: 1 }), -3.4, 4.6, 0.1, q, [0, 0, 0.42]);
    seg2.scale.z = 0.14; seg2.userData.sk0 = [1, 1, 0.14]; layar.push(seg2);
    tali(q, [1.55, 9.0, 0], [6.6, 3.1, 0], 0.022); tali(q, [-1.7, 8.3, 0], [1.55, 9.0, 0], 0.022);
    tali(q, [-1.7, 8.3, 0], [-4.8, 2.2, 0], 0.022);
    const roda = rodaKemudi(q, -2.05, 2.35, 0.95, 0.72);
    K(q, 0.22, 0.85, 0.22, S('kayu', '#4a2f16', 0.85), -2.05, 1.85, 0.8);
    bola(q, S('', '#ffd98a', 0.35, { em: '#ffb84a', ei: 2.0 }), -4.75, 2.6, 0, 0.2, 0.26, 0.2);
    add(cy(0.03, 0.03, 0.8, 10), S('', '#2a2118', 0.8), -4.75, 3.1, 0, q);
    for (let i = 0; i < 7; i++)
      bola(q, S('', '#eaf7ff', 0.4, { tr: 0.55 }), 4.2 + rnd(i, 3) * 1.8, 0.06, (rnd(i, 4) - 0.5) * 1.7, 0.55, 0.1, 0.4);
    return { g: q, roda, layar };
  };
  const goyangKapal = (k, s, amp = 1) => {
    k.g.position.y = (k.y0 ?? (k.y0 = k.g.position.y)) + Math.sin(s.t * 0.85) * 0.13 * amp;
    k.g.rotation.z = Math.sin(s.t * 0.62 + 1) * 0.022 * amp;
    k.roda.rotation.z = s.t * 0.55;
    k.layar.forEach((l, i) => { const sk = l.userData.sk0;
      l.scale.set(sk[0] * (1 + Math.sin(s.t * 2.1 + i * 1.3) * 0.045), sk[1], sk[2] * (1 + Math.sin(s.t * 1.7 + i) * 0.16)); });
  };
  const tong = (g, x, y, z, sk = 1, label) => {
    const q = G(x, y, z, g); q.scale.setScalar(sk);
    add(cy(0.52, 0.52, 1.25, 28), S('kayu', '#8a5f34', 0.88), 0, 0.63, 0, q);
    bola(q, S('kayu', '#96683a', 0.88), 0, 0.63, 0, 0.56, 0.62, 0.56);
    for (const yy of [0.18, 0.63, 1.08]) add(tor(0.545, 0.035, Math.PI * 2, 40), S('', '#3a3f47', 0.45, { m: 0.6 }), 0, yy, 0, q, [Math.PI / 2, 0, 0]);
    if (label) { const m = add(pl(0.78, 0.4), papan(label, 512, 256, '#e8dcc0', '#5e2a16', 92), 0, 0.66, 0.57, q); m.castShadow = false; }
    return q;
  };
  const peti = (g, x, y, z, sk = 1, ry = 0) => {
    const q = G(x, y, z, g); q.scale.setScalar(sk); q.rotation.y = ry;
    K(q, 1.15, 1.0, 1.15, S('kayu', '#9a713f', 0.9), 0, 0.5, 0);
    for (const yy of [0.12, 0.88]) K(q, 1.22, 0.13, 1.22, S('kayu', '#6e4a2c', 0.9), 0, yy, 0);
    K(q, 0.14, 1.02, 1.22, S('kayu', '#6e4a2c', 0.9), 0, 0.5, 0);
    return q;
  };
  const karung = (g, x, y, z, sk = 1) => {
    const q = G(x, y, z, g); q.scale.setScalar(sk);
    bola(q, S('', '#b49a6a', 0.95), 0, 0.55, 0, 0.62, 0.58, 0.55);
    add(cy(0.16, 0.3, 0.35, 18), S('', '#9a7f52', 0.95), 0, 1.18, 0, q);
    add(tor(0.2, 0.035, Math.PI * 2, 28), S('', '#6e5636', 0.9), 0, 1.05, 0, q, [Math.PI / 2, 0, 0]);
    return q;
  };
  const lentera = (g, x, y, z, sk = 1) => {
    const q = G(x, y, z, g); q.scale.setScalar(sk);
    tali(q, [0, 1.5, 0], [0, 0.32, 0], 0.025, '#1c1b20');
    add(cy(0.3, 0.36, 0.14, 20), S('', '#2c2f36', 0.5, { m: 0.5 }), 0, 0.3, 0, q);
    bola(q, S('', '#ffd98a', 0.3, { em: '#ffb84a', ei: 2.2, tr: 0.92 }), 0, 0, 0, 0.24, 0.3, 0.24);
    add(cy(0.36, 0.3, 0.14, 20), S('', '#2c2f36', 0.5, { m: 0.5 }), 0, -0.32, 0, q);
    for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.4;
      add(cy(0.025, 0.025, 0.62, 8), S('', '#2c2f36', 0.5), Math.cos(a) * 0.3, 0, Math.sin(a) * 0.3, q); }
    return q;
  };
  const ruangan = (g, o = {}) => {
    const dinding = o.dinding || '#5e4630', lantaiW = o.lantai || '#6e4f30';
    K(g, 30, 13, 0.5, S('kayu', dinding, 0.92), 0, 4.4, -15);
    for (const sx of [-1, 1]) {
      K(g, 0.5, 13, 22, S('kayu', dinding, 0.92), sx * 8.6, 4.4, -5);
      for (let i = 0; i < 4; i++) K(g, 0.34, 10, 0.34, S('kayu', '#43301e', 0.9), sx * 8.2, 3.6, -12 + i * 4.6);
    }
    const lt = K(g, 30, 0.24, 24, S('kayu', lantaiW, 0.88), 0, -0.02, -3);
    lt.material.userData.lantai = 1;
    for (let i = 0; i < 6; i++) K(g, 30, 0.03, 0.12, S('', '#33241a', 0.85), 0, 0.12, -12 + i * 3.4);
    for (let i = 0; i < 4; i++) K(g, 18, 0.42, 0.5, S('kayu', '#43301e', 0.9), 0, 7.6, -13 + i * 4.4);
    for (let i = 0; i < 7; i++) K(g, 0.3, 9.5, 0.24, S('kayu', '#4e3822', 0.9), -7.5 + i * 2.5, 3.6, -14.65);
    if (o.jendela !== false) for (const wx of (o.jendelaX || [-4.6, 4.6])) {
      K(g, 1.7, 2.1, 0.18, S('kayu', '#43301e', 0.9), wx, 4.6, -14.68);
      K(g, 1.42, 1.82, 0.1, S('', o.jendelaWarna || '#9fc4e8', 0.3, { em: o.jendelaWarna || '#7fb6d9', ei: 0.75 }), wx, 4.6, -14.6);
      K(g, 0.1, 1.82, 0.12, S('kayu', '#43301e', 0.9), wx, 4.6, -14.55);
      K(g, 1.42, 0.1, 0.12, S('kayu', '#43301e', 0.9), wx, 4.6, -14.55);
    }
  };
  const meja = (g, x, y, z, sk = 1, ry = 0) => {
    const q = G(x, y, z, g); q.scale.setScalar(sk); q.rotation.y = ry;
    K(q, 3.2, 0.22, 1.7, S('kayu', '#7a5230', 0.85), 0, 1.32, 0);
    for (const [lx, lz] of [[-1.4, -0.65], [1.4, -0.65], [-1.4, 0.65], [1.4, 0.65]])
      add(cy(0.11, 0.13, 1.3, 14), S('kayu', '#5e3d24', 0.88), lx, 0.65, lz, q);
    K(q, 2.9, 0.14, 1.4, S('kayu', '#5e3d24', 0.88), 0, 0.28, 0);
    return q;
  };
  const kursiKayu = (g, x, y, z, sk = 1, ry = 0) => {
    const q = G(x, y, z, g); q.scale.setScalar(sk); q.rotation.y = ry;
    K(q, 0.85, 0.13, 0.8, S('kayu', '#7a5230', 0.88), 0, 0.85, 0);
    K(q, 0.85, 1.15, 0.13, S('kayu', '#6e4a2c', 0.88), 0, 1.55, -0.36);
    for (const [lx, lz] of [[-0.34, -0.3], [0.34, -0.3], [-0.34, 0.3], [0.34, 0.3]])
      add(cy(0.06, 0.07, 0.85, 10), S('kayu', '#5e3d24', 0.88), lx, 0.42, lz, q);
    return q;
  };
  const siluet = (g, x, y, z, sk = 1, op = 0.5) => {
    const q = G(x, y, z, g); q.scale.setScalar(sk);
    const m = unik('#8fb0d8', op, '#3a5a86');
    const badan = add(cy(0.3, 0.42, 1.35, 24), m, 0, 0.85, 0, q);
    const bahu = add(sp(0.42, 24), m, 0, 1.52, 0, q); bahu.scale.set(1.15, 0.62, 0.8);
    const kepala = add(sp(0.27, 24), m, 0, 1.98, 0, q);
    badan.castShadow = bahu.castShadow = kepala.castShadow = false;
    q.userData.mat = m;
    return q;
  };
  const sekoci = (g, x, y, z, sk = 1) => {
    const q = G(x, y, z, g); q.scale.setScalar(sk);
    K(q, 3.4, 0.75, 1.25, S('kayu', '#7a5230', 0.88), 0, 0.45, 0);
    K(q, 1.1, 0.65, 1.1, S('kayu', '#7a5230', 0.88), 2.0, 0.62, 0, [0, 0, -0.35]);
    K(q, 1.1, 0.65, 1.1, S('kayu', '#7a5230', 0.88), -2.0, 0.62, 0, [0, 0, 0.35]);
    K(q, 3.7, 0.16, 1.42, S('kayu', '#96683a', 0.88), 0, 0.88, 0);
    for (const bx2 of [-1.1, 0, 1.1]) K(q, 0.4, 0.12, 1.15, S('kayu', '#b49a6a', 0.9), bx2, 0.8, 0);
    tali(q, [-0.6, 0.85, 0.5], [-1.9, 0.25, 1.15], 0.05, '#8a5f34');
    tali(q, [0.6, 0.85, -0.5], [1.9, 0.25, -1.15], 0.05, '#8a5f34');
    return q;
  };

  // S1 Atlantik malam kabut, kapal masuk, roda sendiri
  { const g = pr('setAtlantikKabut'); laut(g, '#0e2438', 22); dek(g, '#4e3822', '#8a6c48');
    bintang(g, 40); bulan(g, 7.5, 12.5, -48, 1.6); kabut(g, 0.35, -10, 26, 0.2);
    const k = kapal(g, -5.4, -0.35, -16.5, 0.88, { gelap: true, lampu: true });
    tiap(s => { if (!g.visible) return; const u = prog(s, 0);
      k.g.position.x = -5.4 + u * 6.9; goyangKapal(k, s, 1); });
  }
  // S2 dek Dei Gratia senja, papan CTA, kapal kosong kanan
  { const g = pr('setDekDeiGratia'); laut(g, '#274a66', 16); dek(g, '#7a5636', '#ffb070');
    bola(g, S('', '#ffb070', 0.4, { em: '#ff9a4a', ei: 1.6 }), -10, 6.5, -52, 3.2, 3.2, 0.8);
    for (let i = 0; i < 7; i++) add(cy(0.06, 0.07, 1.15, 10), S('kayu', '#5e3d24', 0.88), 1.2 + i * 0.85, 0.68, -4.3, g);
    tali(g, [1.2, 1.28, -4.3], [6.3, 1.28, -4.3], 0.055, '#6e4a2c');
    add(cy(0.13, 0.18, 9.5, 16), S('kayu', '#5e3d24', 0.88), 5.8, 4.7, -7.5, g);
    tali(g, [5.8, 9.2, -7.5], [1.4, 1.3, -4.3], 0.025); tali(g, [5.8, 9.2, -7.5], [8.2, 1.3, -6], 0.025);
    const k = kapal(g, 3.4, -0.3, -19, 0.78, { lampu: true });
    papanTeks(g, -1.3, 3.7, -9.5, 0.5, 'LIKE &\nSUBSCRIBE', '#c81e1e', '#ffffff', 0.28);
    const hati = bola(g, S('', '#ff4a6a', 0.4, { em: '#ff2a4a', ei: 1.4 }), -2.9, 5.4, -8, 0.42, 0.42, 0.2);
    tiap(s => { if (!g.visible) return; goyangKapal(k, s, 0.8);
      const p = 1 + Math.sin(s.t * 4.2) * 0.16; hati.scale.set(0.42 * p, 0.42 * p, 0.2); });
  }
  // S3 peta Atlantik tua, Azores, rute menyala
  { const g = pr('setPetaAzores');
    const peta = K(g, 150, 0.1, 120, S('', '#b39668', 0.92), 0, -0.62, -55); peta.castShadow = false;
    peta.material.userData.lantai = 1;
    for (let i = -6; i <= 6; i++) { K(g, 0.22, 0.05, 110, S('', '#a8895c', 0.9), i * 7, -0.54, -55);
      K(g, 140, 0.05, 0.22, S('', '#a8895c', 0.9), 0, -0.54, -12 - (i + 6) * 6); }
    bola(g, S('', '#4a86b8', 0.7), -13, -0.5, -34, 10, 0.22, 16);
    bola(g, S('', '#4a86b8', 0.7), 14, -0.5, -30, 8, 0.22, 13);
    for (const [x, z, s] of [[-3.4, -17, 1.5], [-1.2, -19.5, 1.9], [1.4, -18, 1.4], [3.2, -21, 1.7], [0.2, -23.5, 1.3]]) {
      bola(g, S('', '#e8cf8a', 0.92), x, -0.48, z, s, 0.3, s * 0.72);
      bola(g, S('', '#3f6e3a', 0.92), x, -0.28, z, s * 0.78, 0.52, s * 0.55);
    }
    papanTeks(g, -2.3, 2.5, -13.5, 0.5, 'AZORES', '#5e4630', '#fff3d6', 0.3);
    const pin = G(3.6, 0, -15.5, g);
    bola(pin, S('', '#e02a1e', 0.4, { em: '#e02a1e', ei: 0.7 }), 0, 2.9, 0, 0.8, 0.8, 0.8);
    add(cy(0.04, 0.7, 2.4, 28), S('', '#e02a1e', 0.45), 0, 1.6, 0, pin);
    bola(pin, S('', '#ffffff', 0.5), 0, 2.9, 0.68, 0.32, 0.32, 0.2);
    const rute = [];
    for (let i = 0; i < 9; i++) {
      const u = i / 8, x = -1.2 + u * 4.8, z = -19.5 + u * 4 + Math.sin(u * 3.1) * 0.8;
      rute.push(bola(g, S('', '#ffd92e', 0.35, { em: '#ffb92e', ei: 1.5 }), x, -0.22, z, 0.44, 0.2, 0.44));
    }
    const k1 = kapal(g, -4.6, -0.5, -24, 0.34, {}); const k2 = kapal(g, 5.4, -0.5, -20, 0.3, { gelap: true });
    dek(g, '#8a6c48', '#5e4630');
    tiap(s => { if (!g.visible) return; const u = prog(s, 2);
      rute.forEach((r, i) => { const on = u * 9 > i; const p = on ? 1 + Math.sin(s.t * 5 + i) * 0.25 : 0.12;
        r.scale.set(0.44 * p, 0.2, 0.44 * p); });
      pin.position.y = Math.abs(Math.sin(s.t * 2.2)) * 0.35;
      goyangKapal(k1, s, 0.5); goyangKapal(k2, s, 0.5); });
  }
  // S4 laut kelabu, kapal utuh berlayar
  { const g = pr('setLautKelabu'); laut(g, '#33566e', 24); dek(g, '#5e4a38', '#cfe0f7');
    for (let i = 0; i < 7; i++) bola(g, S('', '#8a99a8', 1, { tr: 0.5 }), -20 + i * 6.5, 11 + (i % 3), -44, 4.4, 1.3, 2.2);
    const k = kapal(g, 0.9, -0.35, -16.5, 1.0, {});
    kabut(g, 0.3, -11, 12, 0.1);
    tiap(s => { if (!g.visible) return; k.g.position.x = 0.9 + Math.sin(s.t * 0.22) * 0.7; goyangKapal(k, s, 1.1); });
  }
  // S5 kabin kapten, 10 siluet memudar, jam berhenti
  { const g = pr('setKabinSepuluh'); ruangan(g, { dinding: '#54402c' });
    meja(g, 0, 0.1, -10.5, 1.15);
    const sils = [];
    for (let i = 0; i < 10; i++) {
      const x = -3.6 + i * 0.8, z = -9.3 - (i % 2) * 0.9;
      kursiKayu(g, x, 0.1, z - 0.55, 0.92, 0.12 * ((i % 3) - 1));
      sils.push(siluet(g, x, 0.1, z, i === 2 ? 0.55 : 0.98, 0.55));
    }
    const jam = G(0, 5.9, -14.55, g);
    add(cy(1.05, 1.05, 0.18, 40), S('kayu', '#43301e', 0.88), 0, 0, 0, jam, [Math.PI / 2, 0, 0]);
    add(cy(0.92, 0.92, 0.2, 40), S('', '#f2ecd8', 0.8), 0, 0, 0.02, jam, [Math.PI / 2, 0, 0]);
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6;
      bola(jam, S('', '#43301e', 0.8), Math.sin(a) * 0.76, Math.cos(a) * 0.76, 0.14, 0.055, 0.055, 0.04); }
    const jarum = G(0, 0, 0.16, jam);
    K(jarum, 0.07, 0.78, 0.04, S('', '#a01818', 0.6), 0, 0.32, 0);
    const jarum2 = G(0, 0, 0.15, jam); jarum2.rotation.z = -2.1;
    K(jarum2, 0.1, 0.58, 0.04, S('', '#23232e', 0.6), 0, 0.24, 0);
    const lent = lentera(g, -3.4, 4.6, -9, 1.1);
    tiap(s => { if (!g.visible) return; const u = prog(s, 4);
      sils.forEach((q, i) => { const f = clamp01((u * 11 - i) / 1.4);
        q.userData.mat.opacity = 0.55 * (1 - f); q.position.y = 0.1 + f * 0.35; });
      jarum.rotation.z = -(Math.min(u, 0.82) * 14);
      lent.rotation.z = Math.sin(s.t * 1.6) * 0.14; });
  }
  // S6 davit sekoci kosong
  { const g = pr('setDavitKosong'); laut(g, '#1d3d56', 20); dek(g, '#5e4630', '#cfe0f7');
    K(g, 1.1, 7.5, 15, S('kayu', '#5e4232', 0.88), 5.6, 3.2, -11);
    K(g, 1.25, 0.5, 15, S('', '#c9973f', 0.6), 5.6, 6.6, -11);
    for (let i = 0; i < 5; i++) bola(g, S('', '#0e141c', 0.5), 5.0, 4.6, -15.5 + i * 2.4, 0.09, 0.34, 0.34);
    const taliAyun = [];
    for (const dz of [-13.2, -8.8]) {
      tali(g, [5.4, 6.9, dz], [3.4, 7.6, dz], 0.13, '#2c2f36');
      tali(g, [3.4, 7.6, dz], [2.9, 6.7, dz], 0.11, '#2c2f36');
      add(cy(0.3, 0.3, 0.22, 24), S('', '#4a4f58', 0.4, { m: 0.65 }), 2.9, 6.55, dz, g, [0, 0, Math.PI / 2]);
      const ayun = G(2.9, 6.5, dz, g);
      tali(ayun, [0, 0, 0], [0.12, -2.6, 0], 0.04, '#b49a6a');
      tali(ayun, [0.12, -2.6, 0], [0.3, -3.5, 0.14], 0.035, '#b49a6a');
      add(tor(0.17, 0.04, Math.PI * 1.5, 28), S('', '#8a8f98', 0.35, { m: 0.7 }), 0.12, -2.75, 0, ayun, [0, 0, 2.4]);
      taliAyun.push(ayun);
    }
    const riak = [];
    for (let i = 0; i < 3; i++) {
      const q = add(tor(0.8, 0.045, Math.PI * 2, 44), unik('#cfe8ff', 0.6, '#7fb6d9'), 2.9, -0.46, -11, g, [Math.PI / 2, 0, 0]);
      q.castShadow = false; riak.push(q);
    }
    kabut(g, 0.3, -13, 10, 0.12);
    tiap(s => { if (!g.visible) return;
      taliAyun.forEach((a, i) => { a.rotation.z = Math.sin(s.t * 1.35 + i * 1.7) * 0.17;
        a.rotation.x = Math.sin(s.t * 1.02 + i) * 0.1; });
      riak.forEach((q, i) => { const u = ((s.t * 0.32 + i / 3) % 1);
        q.scale.set(0.6 + u * 2.6, 0.42 * (0.6 + u * 2.6), 1); q.material.opacity = 0.6 * (1 - u); }); });
  }
  // S7 palka tong alkohol
  { const g = pr('setPalkaTong'); ruangan(g, { dinding: '#463322', jendela: false });
    for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) {
      const x = -4.6 + i * 1.85 + (r % 2) * 0.5, z = -8.2 - r * 2.5;
      tong(g, x, 0.1, z, 1.25, r === 0 && i % 2 === 0 ? 'ALCOHOL' : null);
      if (r < 2 && i % 2 === 1) tong(g, x + 0.3, 1.68, z - 0.4, 1.15, null);
    }
    const geser = tong(g, 3.9, 0.1, -6.4, 1.3, 'ALCOHOL');
    const lent = lentera(g, -2.6, 4.9, -8.5, 1.25);
    const lent2 = lentera(g, 3.2, 5.2, -11, 1.1);
    tiap(s => { if (!g.visible) return; const u = prog(s, 6);
      geser.position.x = 3.9 + Math.sin(clamp01((u - 0.45) / 0.3) * Math.PI) * 0.34;
      geser.rotation.z = Math.sin(s.t * 1.1) * 0.012;
      lent.rotation.z = Math.sin(s.t * 1.5) * 0.16; lent2.rotation.z = Math.sin(s.t * 1.3 + 2) * 0.13; });
  }
  // S8 gudang perbekalan
  { const g = pr('setGudangBekal'); ruangan(g, { dinding: '#54402c', jendelaX: [0] });
    for (const [x, z, s] of [[-2.2, -8.4, 1.5], [-1.1, -10.2, 1.6], [2.0, -8.8, 1.55], [3.1, -10.6, 1.6], [-2.6, -11.8, 1.4]])
      karung(g, x, 0.1, z, s);
    tong(g, 1.1, 0.1, -10.6, 1.4, 'WATER'); tong(g, -0.2, 0.1, -12.0, 1.3, 'WATER');
    peti(g, -0.6, 0.1, -8.8, 1.3, 0.2); peti(g, -0.45, 1.42, -9.0, 1.1, -0.15);
    peti(g, 3.0, 0.1, -8.4, 1.2, -0.3);
    const berkas = add(cy(0.55, 1.7, 7.5, 28), unik('#ffe9b8', 0.04), 0.6, 3.6, -11.5, g, [0.22, 0, -0.14]);
    berkas.castShadow = false;
    const debu = [];
    for (let i = 0; i < 26; i++) {
      const q = bola(g, S('', '#fff3cf', 0.4, { tr: 0.75, em: '#ffe9b8', ei: 0.8 }),
        (rnd(i, 31) - 0.5) * 5, 0.8 + rnd(i, 32) * 4.6, -8 - rnd(i, 33) * 5, 0.05, 0.05, 0.05);
      q.userData.p0 = q.position.clone(); debu.push(q);
    }
    tiap(s => { if (!g.visible) return;
      debu.forEach((q, i) => { const p = q.userData.p0;
        q.position.set(p.x + Math.sin(s.t * 0.4 + i * 1.7) * 0.45,
          p.y + Math.sin(s.t * 0.27 + i * 2.3) * 0.4, p.z); }); });
  }
  // S9 lorong kabin, pintu berderit membuka
  { const g = pr('setLorongKabin'); ruangan(g, { dinding: '#4e3822', jendelaX: [0], jendelaWarna: '#5a7aa8' });
    const pintu = [];
    for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) {
      const z = -7.4 - i * 3.0, x = sx * 2.4;
      K(g, 0.34, 4.5, 2.0, S('kayu', '#33241a', 0.92), x + sx * 0.4, 2.35, z);
      const engsel = G(x, 0.1, z - 0.85, g);
      K(engsel, 0.16, 4.3, 1.7, S('kayu', '#7a5230', 0.88), 0, 2.15, 0.85);
      bola(engsel, S('', '#c9973f', 0.4, { m: 0.6 }), -sx * 0.16, 2.1, 1.5, 0.11, 0.11, 0.11);
      K(engsel, 0.2, 0.9, 0.9, S('', '#2c3e4e', 0.4, { em: '#3a5a7a', ei: 0.5 }), 0, 3.35, 0.85);
      engsel.rotation.y = sx * (0.5 + i * 0.22);
      pintu.push({ engsel, sx, i });
      karung(g, x - sx * 1.15, 0.1, z + 1.25, 0.62);
      for (const bz of [-0.22, 0.22]) {
        K(g, 0.34, 0.72, 0.34, S('', '#2c2118', 0.9), x - sx * 1.0, 0.46, z - 1.25 + bz);
        K(g, 0.62, 0.24, 0.34, S('', '#2c2118', 0.9), x - sx * 1.14, 0.22, z - 1.25 + bz);
      }
    }
    const lent = lentera(g, 0, 5.3, -10.5, 1.15);
    tiap(s => { if (!g.visible) return; const u = prog(s, 8);
      pintu.forEach(({ engsel, sx, i }) => {
        const buka = i === 1 && sx > 0 ? clamp01((u - 0.35) / 0.4) * 0.85 : 0;
        engsel.rotation.y = sx * (0.5 + i * 0.22 + buka) + Math.sin(s.t * 0.9 + i * 2 + sx) * 0.035; });
      lent.rotation.z = Math.sin(s.t * 1.4) * 0.12; });
  }
  // S10 meja log, Santa Maria di jendela
  { const g = pr('setMejaLog'); ruangan(g, { dinding: '#54402c', jendelaX: [2.8], jendelaWarna: '#bcd6f2' });
    bola(g, S('', '#3f6a4e', 0.95), 2.65, 3.95, -14.45, 0.62, 0.4, 0.1);
    bola(g, S('', '#35503e', 0.95), 3.25, 4.15, -14.45, 0.42, 0.36, 0.1);
    meja(g, 0.4, 0.1, -8.8, 1.5, -0.06);
    const buku = G(0.4, 2.75, -8.9, g); buku.rotation.x = 1.02; buku.scale.setScalar(1.3);
    K(buku, 3.5, 0.16, 2.5, S('', '#5e2a16', 0.8), 0, 0, 0);
    for (const sx of [-1, 1]) {
      K(buku, 1.66, 0.1, 2.34, S('', '#f2ecd8', 0.85), sx * 0.85, 0.1, 0, [0, 0, sx * -0.05]);
      for (let i = 0; i < 6; i++)
        K(buku, 1.25 - (i % 3) * 0.22, 0.035, 0.09, S('', '#4a3a52', 0.8), sx * 0.85, 0.17, -0.85 + i * 0.34);
    }
    const tgl = add(pl(1.5, 0.62), papan('NOV 25', 640, 256, '#f2ecd8', '#a01818', 150), 0.85, 0.19, 0.72, buku);
    tgl.rotation.x = -Math.PI / 2; tgl.castShadow = false;
    tali(g, [2.5, 2.25, -7.9], [3.3, 2.6, -7.3], 0.045, '#e8e2d4');
    add(cy(0.24, 0.3, 0.42, 20), S('', '#1c2430', 0.4), 2.7, 2.3, -9.6, g);
    bola(g, S('', '#0a0e16', 0.25), 2.7, 2.53, -9.6, 0.19, 0.05, 0.19);
    add(cy(0.5, 0.5, 0.16, 32), S('', '#c9973f', 0.35, { m: 0.7 }), -1.9, 2.18, -8.2, g);
    add(cy(0.42, 0.42, 0.18, 32), S('', '#f2ecd8', 0.7), -1.9, 2.2, -8.2, g);
    const jarumK = K(g, 0.07, 0.06, 0.72, S('', '#a01818', 0.6), -1.9, 2.32, -8.2);
    add(cy(0.22, 0.22, 2.6, 20), S('', '#e8dcc0', 0.9), -2.2, 2.3, -9.8, g, [0, 0, Math.PI / 2]);
    const lent = lentera(g, -3.6, 4.8, -9, 1.15);
    tiap(s => { if (!g.visible) return;
      jarumK.rotation.y = Math.sin(s.t * 1.8) * 0.7 + Math.sin(s.t * 4.7) * 0.12;
      lent.rotation.z = Math.sin(s.t * 1.45) * 0.13; });
  }
  // S11 kalender 9 hari, matahari naik-turun
  { const g = pr('setKalenderSembilan'); laut(g, '#2a4a66', 20); dek(g, '#5e4a38', '#ffd92e');
    const matahari = bola(g, S('', '#fff2c8', 0.4, { em: '#ffe9a8', ei: 1.6 }), 0, 8, -50, 2.7, 2.7, 0.8);
    const k = kapal(g, 3.8, -0.4, -26, 0.55, {});
    const kal = G(-2.15, 0.1, -9.5, g); kal.rotation.y = 0.2; kal.scale.setScalar(0.92);
    K(kal, 3.4, 4.6, 0.24, S('', '#f2ecd8', 0.85), 0, 2.9, 0);
    K(kal, 3.4, 1.05, 0.28, S('', '#a01818', 0.7), 0, 4.7, 0);
    const bln = add(pl(3.2, 0.9), papan('NOVEMBER', 1024, 256, '#a01818', '#ffffff', 150), 0, 4.7, 0.16, kal);
    bln.castShadow = false;
    const halaman = [];
    for (let i = 0; i < 9; i++) {
      const engsel = G(0, 4.15, 0.18 + i * 0.012, kal);
      K(engsel, 3.0, 3.1, 0.05, S('', i === 8 ? '#ffe9a8' : '#f7f2e2', 0.88), 0, -1.55, 0);
      const angka = add(pl(2.2, 2.2), papan(String([26,27,28,29,30,1,2,3,4][i]), 512, 512,
        i === 8 ? '#ffe9a8' : '#f7f2e2', '#4a3a52', 300), 0, -1.55, 0.045, engsel);
      angka.castShadow = false;
      halaman.push(engsel);
    }
    for (const sx of [-1.35, 1.35]) add(cy(0.07, 0.09, 1.4, 12), S('', '#39424b', 0.5, { m: 0.4 }), sx, 0.2, 0, kal);
    tiap(s => { if (!g.visible) return; const u = prog(s, 10);
      halaman.forEach((h, i) => { const f = clamp01(u * 10 - i);
        h.rotation.x = -f * 2.65; h.visible = f < 0.98; });
      const a = u * Math.PI * 4.5;
      matahari.position.set(Math.cos(a) * 15, 3.2 + Math.abs(Math.sin(a)) * 8.5, -50);
      k.g.position.x = 3.8 + u * 5.5; k.g.scale.setScalar(0.55 - u * 0.2);
      goyangKapal(k, s, 0.7); });
  }
  // S12 sidang Gibraltar
  { const g = pr('setSidangGibraltar'); ruangan(g, { dinding: '#3e3648', lantai: '#4a4038', jendelaX: [-5.2, 5.2], jendelaWarna: '#8a99c8' });
    meja(g, 0, 0.55, -11.5, 1.9);
    K(g, 7.5, 0.55, 3.2, S('kayu', '#43301e', 0.9), 0, 0.28, -11.5);
    kursiKayu(g, 0, 1.1, -13.2, 1.7);
    for (const cx of [-4.3, 4.3]) {
      add(cy(0.55, 0.65, 8.6, 28), S('', '#8a8274', 0.85), cx, 4.3, -12.5, g);
      K(g, 1.7, 0.5, 1.7, S('', '#6e6658', 0.85), cx, 8.7, -12.5);
      K(g, 1.7, 0.5, 1.7, S('', '#6e6658', 0.85), cx, 0.35, -12.5);
    }
    for (let i = 0; i < 5; i++)
      K(g, 1.5, 0.16, 2.0, S('', i % 2 ? '#e8dcc0' : '#d8c8a8', 0.9), -1.9 + (i % 2) * 0.14, 3.05 + i * 0.17, -11.3, [0, i * 0.14, 0]);
    papanTeks(g, 2.35, 4.1, -12.8, 0.46, 'GIBRALTAR\nCOURT', '#2e2a3a', '#e8e2d4', -0.18, 140);
    const bay = kapal(g, -2.3, 6.5, -14.35, 0.5, { gelap: true, layar: '#23232e' });
    bay.g.traverse(o => { if (o.isMesh) { o.material = unik('#2e2840', 0.95); o.castShadow = false; } });
    const palu = G(1.7, 3.35, -10.9, g);
    tali(palu, [0, 0, 0], [0.95, 0.55, 0], 0.07, '#6e4a2c');
    add(cy(0.24, 0.24, 0.85, 20), S('kayu', '#8a5f34', 0.8), 1.05, 0.62, 0, palu, [Math.PI / 2, 0, 0]);
    add(cy(0.52, 0.58, 0.16, 28), S('kayu', '#43301e', 0.85), 1.7, 2.98, -10.9, g);
    const lent = lentera(g, -4.4, 5.4, -10, 1.1); const lent2 = lentera(g, 4.4, 5.4, -10, 1.1);
    tiap(s => { if (!g.visible) return; const u = prog(s, 11);
      const pukul = clamp01((u - 0.62) / 0.07) - clamp01((u - 0.78) / 0.12);
      palu.rotation.z = -pukul * 0.72;
      lent.rotation.z = Math.sin(s.t * 1.3) * 0.08; lent2.rotation.z = Math.sin(s.t * 1.3 + 2) * 0.08; });
  }
  // S13 meja mitos retak
  { const g = pr('setMejaMitos'); ruangan(g, { dinding: '#3a3444', jendela: false });
    meja(g, 0.6, 0.1, -9.6, 1.6);
    kursiKayu(g, -2.2, 0.1, -9.4, 1.15, 0.5); kursiKayu(g, 3.4, 0.1, -9.8, 1.15, -0.5);
    const fiksi = G(0.6, 2.35, -9.6, g); fiksi.scale.setScalar(1.35);
    const mFiksi = unik('#cfd8e8', 0.42, '#7a8ab0');
    const piring = add(cy(0.95, 0.7, 0.18, 36), mFiksi, -1.15, 0.1, 0, fiksi);
    const makanan = bola(fiksi, mFiksi, -1.15, 0.38, 0, 0.62, 0.34, 0.62);
    const mainan = G(1.35, 0, 0.2, fiksi);
    K(mainan, 1.15, 0.62, 0.4, mFiksi, 0, 0.72, 0);
    K(mainan, 0.42, 0.55, 0.36, mFiksi, 0.68, 1.12, 0, [0, 0, -0.4]);
    for (const lx of [-0.42, 0.42]) add(cy(0.09, 0.09, 0.55, 12), mFiksi, lx, 0.28, 0, mainan);
    const uap = [];
    for (let i = 0; i < 4; i++)
      uap.push(bola(fiksi, unik('#e8eef8', 0.3, '#a8b8d0'), -1.15 + (i % 2) * 0.4 - 0.2, 0.95 + i * 0.34, 0, 0.2, 0.3, 0.2));
    const retak = [];
    for (let i = 0; i < 7; i++) {
      const a = i * 0.9;
      retak.push(tali(fiksi, [Math.cos(a) * 0.25, 0.75, 0.55], [Math.cos(a) * 1.35, 0.75 + Math.sin(a * 2) * 0.6, 0.55], 0.02, '#eaf2ff'));
    }
    papanTeks(g, 0.6, 5.9, -13.8, 0.72, '?', '#3a2a10', '#ffd92e', 0, 300);
    const lent = lentera(g, -3.8, 4.8, -9.5, 1.1);
    tiap(s => { if (!g.visible) return; const u = prog(s, 12);
      const pecah = clamp01((u - 0.4) / 0.45);
      mFiksi.opacity = 0.42 * (1 - pecah * 0.92);
      fiksi.position.y = 2.35 + pecah * 0.35;
      fiksi.rotation.z = pecah * 0.06;
      piring.position.x = -1.15 - pecah * 0.8; makanan.position.x = -1.15 - pecah * 0.55;
      mainan.position.x = 1.35 + pecah * 0.9; mainan.rotation.z = pecah * 0.5;
      uap.forEach((q, i) => { q.position.y = 0.95 + i * 0.34 + Math.sin(s.t * 1.6 + i * 1.8) * 0.14;
        q.material.opacity = 0.3 * (1 - pecah); });
      retak.forEach(q => { q.visible = false; });
      lent.rotation.z = Math.sin(s.t * 1.5) * 0.12; });
  }
  // S14 ruang pompa, air menggenang
  { const g = pr('setRuangPompa'); ruangan(g, { dinding: '#3c3630', jendela: false });
    const air = K(g, 17, 0.16, 15, S('', '#1d4a66', 0.18, { tr: 0.86, em: '#1a4a66', ei: 0.4 }), 0, 0.24, -9);
    air.castShadow = false;
    const riak = [];
    for (let i = 0; i < 5; i++) {
      const q = add(tor(0.7, 0.04, Math.PI * 2, 44), unik('#bfe0f7', 0.55, '#7fb6d9'),
        -4 + rnd(i, 41) * 8, 0.36, -6.5 - rnd(i, 42) * 6, g, [Math.PI / 2, 0, 0]);
      q.castShadow = false; riak.push(q);
    }
    const gelem = [];
    for (let i = 0; i < 16; i++)
      gelem.push(bola(g, S('', '#cfe8ff', 0.25, { tr: 0.55, em: '#9fd0ee', ei: 0.5 }),
        -3.5 + rnd(i, 43) * 7, 0.4 + rnd(i, 44) * 0.5, -7 - rnd(i, 45) * 5.5,
        0.1 + rnd(i, 46) * 0.14, 0.1 + rnd(i, 46) * 0.14, 0.1));
    const pompa = G(1.8, 0.3, -10.5, g);
    add(cy(1.05, 1.2, 2.6, 36), S('', '#5a6068', 0.42, { m: 0.65 }), 0, 1.5, 0, pompa);
    add(cy(0.55, 0.55, 1.1, 28), S('', '#39424b', 0.4, { m: 0.7 }), 0, 3.3, 0, pompa);
    add(tor(0.85, 0.11, Math.PI * 2, 44), S('', '#a01818', 0.5, { m: 0.3 }), 0, 2.5, 0.95, pompa);
    for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2;
      tali(pompa, [0, 2.5, 0.95], [Math.cos(a) * 0.85, 2.5 + Math.sin(a) * 0.85, 0.95], 0.06, '#7a1010'); }
    tali(g, [1.8, 4.6, -10.5], [1.8, 7.4, -12.5], 0.3, '#4a5058');
    tali(g, [1.8, 1.2, -10.5], [-3.4, 0.7, -9], 0.26, '#4a5058');
    const lepas = [];
    const buatLepas = (x, y, z, fn) => { const q = G(x, y, z, g); fn(q); q.userData.y0 = y; lepas.push(q); };
    buatLepas(-0.6, 2.6, -9.2, q => { add(cy(0.62, 0.62, 0.3, 32), S('', '#8a8f98', 0.35, { m: 0.75 }), 0, 0, 0, q, [Math.PI / 2, 0, 0]);
      for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3;
        bola(q, S('', '#39424b', 0.4, { m: 0.6 }), Math.cos(a) * 0.48, Math.sin(a) * 0.48, 0.18, 0.09, 0.09, 0.09); } });
    buatLepas(4.3, 3.1, -9.4, q => add(cy(0.34, 0.34, 1.7, 24), S('', '#6e747e', 0.38, { m: 0.7 }), 0, 0, 0, q, [0, 0, 0.7]));
    buatLepas(-2.2, 1.5, -8.4, q => add(tor(0.5, 0.13, Math.PI * 2, 40), S('', '#5a6068', 0.42, { m: 0.65 }), 0, 0, 0, q, [0.5, 0.4, 0]));
    buatLepas(3.6, 1.3, -8.2, q => { for (let i = 0; i < 5; i++)
      bola(q, S('', '#c9ced6', 0.3, { m: 0.8 }), (i - 2) * 0.34, (i % 2) * 0.22, 0, 0.13, 0.13, 0.13); });
    const lent = lentera(g, -3.9, 5.0, -9.5, 1.15);
    tiap(s => { if (!g.visible) return;
      lepas.forEach((q, i) => { q.position.y = q.userData.y0 + Math.sin(s.t * 1.15 + i * 1.9) * 0.17;
        q.rotation.y = Math.sin(s.t * 0.6 + i) * 0.35; });
      riak.forEach((q, i) => { const u = ((s.t * 0.28 + i / 5) % 1);
        q.scale.set(0.7 + u * 2.4, 0.5 * (0.7 + u * 2.4), 1); q.material.opacity = 0.55 * (1 - u); });
      gelem.forEach((q, i) => { q.position.y = 0.38 + ((s.t * 0.22 + i * 0.37) % 1) * 0.75; });
      lent.rotation.z = Math.sin(s.t * 1.55) * 0.14; });
  }
  // S15 penampang lambung, debu batu bara menyumbat pompa
  { const g = pr('setPenampangTeori');
    const tanah = K(g, 170, 0.12, 115, S('', '#14344e', 0.3), 0, -0.61, -58);
    tanah.castShadow = false; tanah.material.userData.lantai = 1;
    dek(g, '#4e4238', '#ffd92e');
    for (const sx of [-1, 1]) {
      K(g, 1.1, 8.6, 3.4, S('kayu', '#5e3d24', 0.9), sx * 5.4, 3.6, -13.5, [0, 0, sx * -0.1]);
      K(g, 1.0, 3.4, 3.4, S('kayu', '#4e331e', 0.9), sx * 4.35, 0.6, -13.5, [0, 0, sx * 0.62]);
      for (let i = 0; i < 4; i++) K(g, 1.3, 0.42, 3.55, S('kayu', '#43301e', 0.9), sx * 5.4, 1.2 + i * 2.1, -13.5);
    }
    K(g, 11.5, 0.7, 3.6, S('kayu', '#6e4a2c', 0.9), 0, 7.9, -13.5);
    add(cy(0.1, 0.14, 4.6, 14), S('kayu', '#5e3d24', 0.88), -3.4, 10.2, -13.5, g);
    const airDalam = K(g, 8.6, 2.5, 3.1, S('', '#1d5a86', 0.22, { tr: 0.8, em: '#1a4a66', ei: 0.35 }), 0, 1.55, -13.5);
    airDalam.castShadow = false;
    add(cy(0.62, 0.62, 7.6, 36), S('', '#8a929c', 0.32, { m: 0.65, tr: 0.45 }), 1.7, 4.1, -12.6, g);
    const sumbat = G(1.7, 2.1, -12.15, g);
    for (let i = 0; i < 22; i++)
      bola(sumbat, S('', '#141216', 0.98), (rnd(i, 51) - 0.5) * 0.95, (rnd(i, 52) - 0.5) * 1.7,
        (rnd(i, 53) - 0.5) * 0.8, 0.24 + rnd(i, 54) * 0.2, 0.24, 0.24);
    for (let i = 0; i < 10; i++)
      K(sumbat, 0.5, 0.12, 0.2, S('kayu', '#8a5f34', 0.92), (rnd(i, 55) - 0.5) * 0.9, (rnd(i, 56) - 0.5) * 1.8, 0.3, [i, i * 2, i * 0.7]);
    for (let i = 0; i < 16; i++)
      bola(g, S('', '#1c1a20', 0.95), -2.5 + (rnd(i, 57) - 0.5) * 2.0, 0.35 + rnd(i, 58) * 1.2, -11.9 + (rnd(i, 59) - 0.5) * 1.2,
        0.42, 0.36, 0.42);
    const ukur = G(-2.55, 5.7, -12.2, g);
    add(cy(1.0, 1.0, 0.22, 40), S('', '#39424b', 0.4, { m: 0.6 }), 0, 0, 0, ukur, [Math.PI / 2, 0, 0]);
    add(cy(0.86, 0.86, 0.24, 40), S('', '#f2ecd8', 0.75), 0, 0, 0.02, ukur, [Math.PI / 2, 0, 0]);
    for (let i = 0; i < 7; i++) { const a = -2.2 + i * 0.73;
      bola(ukur, S('', i > 4 ? '#a01818' : '#43301e', 0.7), Math.sin(a) * 0.66, Math.cos(a) * 0.66, 0.16, 0.07, 0.07, 0.04); }
    const jarumU = G(0, 0, 0.18, ukur);
    K(jarumU, 0.08, 0.72, 0.04, S('', '#a01818', 0.6), 0, 0.3, 0);
    papanTeks(g, -2.55, 3.6, -12.4, 0.46, 'WATER\nLEVEL ?', '#23232e', '#ffd92e', 0.15, 140);
    tiap(s => { if (!g.visible) return;
      const p = 1 + Math.sin(s.t * 2.6) * 0.07; sumbat.scale.set(p, 1, p);
      jarumU.rotation.z = -0.4 + Math.sin(s.t * 7.3) * 0.55 + Math.sin(s.t * 13.1) * 0.2;
      airDalam.position.y = 1.55 + Math.sin(s.t * 0.9) * 0.09; });
  }
  // S16 sekoci terpisah dari kapal (teori)
  { const g = pr('setSekociTerpisah'); laut(g, '#16324a', 20); dek(g, '#46382a', '#8a6c48');
    bintang(g, 26); bulan(g, -9, 11.5, -48, 1.35);
    bola(g, S('', '#24382e', 0.97), -8.5, -0.4, -26, 6.5, 3.4, 4.5);
    bola(g, S('', '#1e2e26', 0.97), -6.2, -0.4, -22, 4.2, 2.4, 3.4);
    const k = kapal(g, 2.2, -0.35, -18, 0.82, { gelap: true, lampu: true });
    const boat = sekoci(g, -1.6, -0.28, -12.5, 0.95);
    const orang = [];
    for (let i = 0; i < 5; i++) orang.push(siluet(boat, -1.15 + i * 0.58, 0.72, 0, 0.52, 0.75));
    const taliSambung = tali(g, [0.4, 0.6, -12.8], [1.2, 1.6, -16.5], 0.04, '#b49a6a');
    kabut(g, 0.35, -11, 22, 0.17);
    tiap(s => { if (!g.visible) return; const u = prog(s, 15);
      k.g.position.x = 2.2 + u * 3.6; k.g.position.z = -18 - u * 6;
      k.g.scale.setScalar(0.82 - u * 0.26); goyangKapal(k, s, 0.9);
      boat.position.x = -1.5 - u * 1.5; boat.position.y = -0.28 + Math.sin(s.t * 1.5) * 0.14;
      boat.rotation.z = Math.sin(s.t * 1.15) * 0.055; boat.rotation.y = u * 0.5;
      taliSambung.visible = u < 0.38;
      orang.forEach(q => { q.userData.mat.opacity = 0.75 * (1 - clamp01((u - 0.55) / 0.4)); }); });
  }
  // S17 Gibraltar fajar, kapal masuk tanpa awak
  { const g = pr('setGibraltarFajar'); laut(g, '#2a5a7a', 22); dek(g, '#7a6a52', '#ffe4bf');
    bola(g, S('', '#ffd9a6', 0.4, { em: '#ffb070', ei: 1.6 }), 9, 5.5, -52, 3.1, 3.1, 0.8);
    const batuG = add(cy(1.2, 7.5, 13, 40), S('', '#6e6258', 0.97), -8.2, 5.2, -38, g);
    batuG.scale.z = 0.55; batuG.rotation.z = 0.16;
    bola(g, S('', '#7d7264', 0.97), -6.6, 9.6, -38, 3.6, 2.2, 2.0);
    K(g, 15, 0.7, 4.5, S('', '#8a7a62', 0.92), 5.5, 0.15, -13);
    for (let i = 0; i < 5; i++) add(cy(0.22, 0.26, 2.2, 14), S('kayu', '#4e3822', 0.9), 0.5 + i * 2.6, -0.5, -11.2, g);
    K(g, 5.2, 3.4, 3.6, S('plester', '#c9b8a0', 0.92), 7.6, 2.2, -17);
    const atap = add(cy(0.02, 4.0, 1.7, 28), S('genteng', '#a85a3a', 0.92), 7.6, 4.7, -17, g, [0, Math.PI / 4, 0]);
    atap.scale.z = 0.72;
    for (let i = 0; i < 3; i++) K(g, 0.8, 1.1, 0.1, S('', '#2c3e4e', 0.5), 6.2 + i * 1.4, 2.4, -15.15);
    tong(g, 4.6, 0.5, -12.4, 1.0, null); peti(g, 6.1, 0.5, -12.2, 1.0, 0.3); karung(g, 3.4, 0.5, -12.6, 0.9);
    const k = kapal(g, -2.2, -0.35, -17.5, 0.88, {});
    papanTeks(g, -2.55, 3.4, -10, 0.58, 'BRIGGS - SARAH\nSOPHIA + 7 CREW', '#2e2a3a', '#e8e2d4', 0.26, 118);
    const tutup = K(g, 2.75, 1.2, 0.06, unik('#10141e', 0), -2.55, 3.4, -9.82, [0, 0.26, 0]);
    tutup.castShadow = false;
    kabut(g, 0.3, -12, 12, 0.1);
    tiap(s => { if (!g.visible) return; const u = prog(s, 16);
      k.g.position.x = -2.2 + u * 2.4; goyangKapal(k, s, 0.65);
      tutup.material.opacity = clamp01((u - 0.35) / 0.55) * 0.94; });
  }
  // S18 callback malam, cut to black
  { const g = pr('setCallbackMalam'); laut(g, '#0c2032', 20); dek(g, '#42301e', '#8a6c48');
    bintang(g, 42); bulan(g, 2.2, 11.8, -48, 1.7); kabut(g, 0.35, -11, 24, 0.19);
    const k = kapal(g, 0.6, -0.35, -16, 0.95, { gelap: true, lampu: true });
    const hitam = K(g, 30, 22, 0.1, unik('#000000', 0), 0, 4.5, 0.8);
    hitam.castShadow = false;
    tiap(s => { if (!g.visible) return; const u = prog(s, 17);
      k.g.position.x = 0.6 + u * 3.4; k.g.position.z = -16 - u * 6;
      k.g.scale.setScalar(0.95 - u * 0.34); goyangKapal(k, s, 1);
      hitam.material.opacity = clamp01((u - 0.86) / 0.13); });
  }
  // THUMB kapal samping malam, roda kosong jelas, bulan belakang tiang
  { const g = pr('setThumbMary'); laut(g, '#0e2438', 24); dek(g, '#4e3822', '#8a6c48');
    bintang(g, 36); bulan(g, 3.4, 11.6, -46, 1.75); kabut(g, 0.35, -10, 20, 0.16);
    const k = kapal(g, 1.75, -0.3, -16, 0.98, { gelap: true, lampu: true });
    tiap(s => { if (!g.visible) return; goyangKapal(k, s, 0.7); });
  }
}
