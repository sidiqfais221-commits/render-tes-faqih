// cast.js: gambar khusus episode Api Biru — masker gas di tangan host, keranjang belerang penambang.
// Kanvas 1000 x 1000, tengah badan x = 500, telapak kaki y = 975.

/** Masker gas dipegang di tangan: badan karet gelap, dua filter bulat, tali ke atas. (x, y) titik tangan. */
HOOK.maskerGas = (p, x, y, s) => {
  p.stroke(curve([x - 46, y - 58], [x, y - 128], [x + 46, y - 58], 10), 13);
  p.stroke(curve([x - 46, y - 58], [x, y - 128], [x + 46, y - 58], 10), 7, '#3a4157');
  const q = [...curve([x - 62, y - 66], [x, y - 96], [x + 62, y - 66], 12), ...curve([x + 62, y - 66], [x + 44, y + 34], [x, y + 52], 10), ...curve([x, y + 52], [x - 44, y + 34], [x - 62, y - 66], 10)];
  p.gradFill(q, '#454e66', '#272d40', DEF_LIGHT); p.poly(q, null, 11);
  p.ell(x, y - 34, 34, 26, '#bfe9ff', 8); p.ell(x - 10, y - 42, 12, 8, '#ffffff', 0);
  for (const d of [-1, 1]) { p.ell(x + d * 52, y + 16, 27, 27, '#f0bd2a', 9); p.ell(x + d * 52, y + 16, 15, 15, '#d99a1e', 6); p.dot(x + d * 52, y + 16, 5, '#7a5410'); }
  p.ell(x, y + 26, 15, 12, '#8a93a8', 7);
};

/** Keranjang pikul belerang: dua keranjang anyaman penuh bongkahan kuning di ujung pikulan. Titik tangan di tengah pikulan. */
HOOK.keranjangBelerang = (p, x, y, s) => {
  p.stroke(curve([x - 210, y + 26], [x, y - 14], [x + 210, y + 26], 12), 20);
  p.stroke(curve([x - 210, y + 26], [x, y - 14], [x + 210, y + 26], 12), 10, '#a87c4c');
  for (const d of [-1, 1]) {
    const cx = x + d * 196;
    p.stroke([[cx, y + 22], [cx - 52, y + 92]], 8, '#6a4a2c'); p.stroke([[cx, y + 22], [cx + 52, y + 92]], 8, '#6a4a2c');
    for (const [a, b, r] of [[-38, 84, 30], [0, 72, 36], [40, 86, 29], [-16, 96, 28], [22, 98, 27]]) p.ell(cx + a, y + b, r, r * 0.8, '#f0bd2a', 8);
    const q = [[cx - 78, y + 92], [cx + 78, y + 92], [cx + 56, y + 196], [cx - 56, y + 196]];
    p.gradFill(q, '#b98a52', '#7d5a30', DEF_LIGHT); p.poly(q, null, 10);
    for (let i = 0; i < 4; i++) p.stroke([[cx - 72 + i * 4, y + 116 + i * 22], [cx + 72 - i * 4, y + 116 + i * 22]], 6, 'rgba(90,60,28,.65)');
    for (let i = -2; i <= 2; i++) p.stroke([[cx + i * 30, y + 94], [cx + i * 23, y + 194]], 6, 'rgba(90,60,28,.55)');
  }
};

/** Ekspresi host: penasaran (alis naik sebelah) dan kagum (mata bulat, mulut o kecil). */
FACE.penasaran = { eye: ['dot', 'dot'], brow: [-9, -7], mouth: 'smileWide' };
FACE.kagum = { eye: ['happy', 'happy'], brow: [-10, -10], mouth: 'grin' };
FACE.yakin = { eye: ['dot', 'dot'], brow: [-8, -8], mouth: 'smileWide' };
FACE.ceria = { eye: ['dot', 'dot'], brow: [-8, -8], mouth: 'smileWide' };

/** Varian mulut terbuka (expr + "_") untuk ekspresi yang dipakai bersama open: mulut digambar terpisah oleh mesin. */
for (const n of ['kagum', 'penasaran', 'yakin', 'ramah', 'fokus', 'ceria']) FACE[n + '_'] = { ...FACE[n], mouth: '-' };

/** Revisi 2: ekspresi kaget sungguhan — mata lebar shock, alis naik tinggi, mulut O. */
FACE.kaget = { eye: ['shock', 'shock'], brow: [-13, -13], mouth: 'o' };
FACE.kaget_ = { ...FACE.kaget, mouth: '-' };

/** Teks lurus (bukan lengkung TX): baris [[teks, warna], ...] tengah kanvas, outline tebal. */
export const teksLurus = (p, o = {}) => {
  const baris = o.baris || [['GAS TAK', '#ffffff'], ['TERLIHAT?', '#ffd23a']];
  const z = o.z || 190;
  baris.forEach(([t, c], i) => {
    const y = 500 + (i - (baris.length - 1) / 2) * z * 1.08;
    txt(p, t, 500, y, z, c, 0, Math.round(z * 0.16));
  });
};

// ===== Bapak & Tas Sekolah versi manusia (patokan hope) =====
FACE.lembut = { eye: ['dot', 'dot'], brow: [-4, -4], mouth: 'smile' };
FACE.lelah = { eye: ['lid', 'lid'], brow: [3, 3], mouth: 'smile' };
FACE.sedihTahan = { eye: ['lid', 'lid'], brow: [6, 6], mouth: 'dash' };
FACE.bangga = { eye: ['happy', 'happy'], brow: [-8, -8], mouth: 'grin' };
for (const n of ['lembut', 'lelah', 'sedihTahan', 'bangga']) FACE[n + '_'] = { ...FACE[n], mouth: '-' };

/** Kemeja teal Bapak: kancing, saku dada, tambalan siku cokelat, tali selempang + tas kain aus. */
HOOK.kemejaBapak = (p, x, o) => {
  const gelap = mul(o.cloth, [0.6, 0.62, 0.72]);
  if (!o.back) {
    p.stroke([[x, 512], [x, 788]], 7, gelap);
    for (const y of [548, 596, 644, 692, 740]) p.dot(x, y, 6, '#d8c9a8');
    p.poly(rrect(x + 34, 572, x + 92, 636, 6), gelap, 7);
    p.stroke([[x + 34, 592], [x + 92, 592]], 5, '#8fd0c8');
    for (const s of [-1, 1]) p.poly([[x, 512], [x + s * 52, 482], [x + s * 42, 548]], gelap, 7);
    // noda kerja + lipatan
    p.ell(x - 70, 716, 30, 16, 'rgba(60,44,30,.35)', 0);
    p.ell(x + 84, 664, 20, 12, 'rgba(60,44,30,.3)', 0);
    p.stroke(curve([x - 110, 640], [x - 40, 660], [x + 20, 646], 10), 5, 'rgba(10,50,52,.45)');
  }
  // tali selempang diagonal + tas kain di pinggul kiri
  p.stroke([[x + 92, 500], [x - 96, 742]], 30, '#3a3128');
  p.stroke([[x + 92, 500], [x - 96, 742]], 17, '#57493a');
  const tas = [...curve([x - 168, 700], [x - 104, 664], [x - 40, 700], 10),
               ...curve([x - 40, 700], [x - 48, 812], [x - 104, 830], 10),
               ...curve([x - 104, 830], [x - 164, 812], [x - 168, 700], 10)];
  p.gradFill(tas, '#6e5f4c', '#453a2e', DEF_LIGHT); p.poly(tas, null, 10);
  p.stroke(curve([x - 160, 724], [x - 104, 700], [x - 48, 724], 10), 7, '#33291e');
  p.poly(rrect(x - 128, 748, x - 80, 792, 8), '#7d6c56', 6);
  // tambalan siku cokelat (sisi kanan penonton)
  p.poly(rrect(x + 118, 612, x + 164, 676, 8), '#a97c50', 7);
  p.stroke([[x + 124, 624], [x + 158, 624]], 4, '#6e4a2c');
  p.stroke([[x + 124, 664], [x + 158, 664]], 4, '#6e4a2c');
};

/** Celana panjang cokelat + sepatu aus bolong: ujung robek, kaus kaki terlihat, tambalan kardus di sol kanan. */
HOOK.sepatuBolong = (p, x, o) => {
  // kaki celana panjang penuh (mid custom menggantikan kaki rig)
  const upK = (s) => (o.step === undefined ? 0 : Math.max(0, Math.sin(o.step + (s > 0 ? Math.PI : 0))) * 54);
  for (const s of [-1, 1]) {
    const u = x + s * 43, v = 977 - upK(s);
    p.poly([[x + s * 8, 724], [x + s * 88, 724], [u + 42, v - 40], [u - 42, v - 40]], o.pant, 10);
    p.stroke([[x + s * 52, 760], [u + s * 16, v - 90]], 6, mul(o.pant, [0.7, 0.68, 0.78]));
  }
  p.poly(rrect(x - 92, 700, x + 92, 748, 10), mul(o.pant, [0.85, 0.82, 0.9]), 9);
  HOOK.panjangKets(p, x, o);
  const up = (s) => (o.step === undefined ? 0 : Math.max(0, Math.sin(o.step + (s > 0 ? Math.PI : 0))) * 54);
  if (o.back) return;
  // kardus di bawah sepatu kanan (s=1) mengikuti langkah
  const u = x + 43, v = 977 - up(1);
  p.poly([[u - 58, v + 4], [u + 72, v + 2], [u + 62, v + 20], [u - 48, v + 22]], '#c69a62', 7);
  p.stroke([[u - 40, v + 10], [u + 54, v + 9]], 4, '#9a713f');
  p.stroke([[u - 30, v + 16], [u + 44, v + 15]], 4, '#9a713f');
  // lubang ujung sepatu kanan: kaus kaki putih menyembul + robekan celana
  p.ell(u + 34, v - 22, 17, 13, '#e8e2d4', 6);
  p.ell(u + 40, v - 18, 9, 7, '#cbbfa8', 0);
  p.poly([[u - 24, v - 96], [u + 26, v - 96], [u + 12, v - 62], [u - 2, v - 84], [u - 14, v - 60]], o.pant, 7);
  // sepatu kiri aus: goresan + sol menipis
  const u2 = x - 43, v2 = 977 - up(-1);
  p.stroke([[u2 - 18, v2 - 34], [u2 + 22, v2 - 26]], 6, 'rgba(240,230,210,.7)');
  p.stroke([[u2 - 24, v2 - 12], [u2 + 30, v2 - 12]], 5, '#8a7a62');
};
HOOK.sepatuBolong.duduk = HOOK.panjangKets.duduk;

/** Seragam anak: kemeja putih, dasi merah, tali tas warna-warni, botol minum di sisi tas. */
HOOK.seragamAnak = (p, x, o) => {
  if (o.back) {
    const tas = rrect(x - 96, 500, x + 96, 756, 36);
    p.gradFill(tas, '#1f8a9e', '#14606e', DEF_LIGHT); p.poly(tas, null, 11);
    p.poly(rrect(x - 96, 500, x + 96, 580, 32), '#f08a2c', 8);
    p.poly(rrect(x - 52, 620, x + 52, 716, 18), '#27a8b8', 8);
    p.ell(x, 540, 20, 20, '#ffd23a', 7);
    return;
  }
  for (const s of [-1, 1]) {
    p.poly(rrect(x + s * 76 - 19, 492, x + s * 76 + 19, 748, 13), s < 0 ? '#f08a2c' : '#1f8a9e', 8);
    p.stroke([[x + s * 76, 540], [x + s * 76, 700]], 6, '#ffd23a');
  }
  p.stroke([[x, 522], [x, 788]], 5, '#b9c2d6');
  for (const s of [-1, 1]) p.poly([[x, 516], [x + s * 54, 484], [x + s * 46, 548]], '#ffffff', 7);
  // dasi merah
  p.poly([[x - 17, 500], [x + 17, 500], [x + 23, 624], [x, 664], [x - 23, 624]], '#d8342f', 8);
  p.poly(rrect(x - 15, 484, x + 15, 518, 6), '#b32420', 6);
  p.poly(rrect(x - 108, 596, x - 66, 630, 5), '#eef2fa', 6);
  // botol minum biru-oranye menyembul di sisi kanan tas
  p.poly(rrect(x + 104, 596, x + 146, 716, 16), '#27a8d8', 8);
  p.poly(rrect(x + 104, 656, x + 146, 690, 8), '#f08a2c', 6);
  p.poly(rrect(x + 114, 572, x + 136, 600, 6), '#14606e', 6);
};

/** Celana pendek biru + kaki kulit + kaus kaki putih + sepatu hitam baru mengilap. */
HOOK.celanaAnak = (p, x, o) => {
  const up = (s) => (o.step === undefined ? 0 : Math.max(0, Math.sin(o.step + (s > 0 ? Math.PI : 0))) * 54);
  for (const s of [-1, 1]) {
    const u = x + s * 43, v = 977 - up(s);
    // kaki kulit dari bawah celana pendek ke kaus kaki
    p.poly([[u - 24, 838], [u + 24, 838], [u + 20, v - 66], [u - 20, v - 66]], o.skin, 9);
    // kaus kaki putih
    p.poly([[u - 21, v - 72], [u + 21, v - 72], [u + 20, v - 34], [u - 20, v - 34]], '#f4f1e8', 8);
    p.stroke([[u - 20, v - 62], [u + 20, v - 62]], 5, '#c9d3e6');
    // sepatu hitam baru
    const X = (a) => u + s * a;
    p.poly([[X(-27), v - 12], ...curve([X(-27), v - 36], [X(-24), v - 56], [X(-4), v - 56], 6),
            ...curve([X(16), v - 52], [X(47), v - 44], [X(48), v - 12], 10)], '#1c1e26', 9);
    p.ell(X(18), v - 40, 15, 7, 'rgba(255,255,255,.75)', 0);
    p.stroke([[X(-14), v - 44], [X(8), v - 34]], 6, '#3c4254');
    p.poly(rrect(Math.min(X(-32), X(53)), v - 15, Math.max(X(-32), X(53)), v + 3, 7), '#2c2f3a', 8);
  }
  // celana pendek biru di atasnya
  for (const s of [-1, 1]) {
    p.poly([[x, 712], [x + s * 96, 712], [x + s * 90, 856], [x + s * 10, 856]], o.pant, 10);
    p.stroke([[x + s * 14, 838], [x + s * 86, 838]], 6, mul(o.pant, [0.7, 0.72, 0.85]));
  }
  p.poly(rrect(x - 96, 700, x + 96, 736, 8), mul(o.pant, [0.8, 0.8, 0.9]), 8);
  p.dot(x, 718, 7, '#d8c9a8');
};

export const BAPAK = { cloth: '#1f7a78', pant: '#6e4e36', skin: '#b97a4e', hair: '#1d1712',
  hat: 'none', h1: 'rambut', hb: 'rambutB', rb: 'L', bx: 'kemejaBapak', mid: 'sepatuBolong',
  ks: ['#5e5248', '#9a8a72', '#3a3128'] };
export const ANAK = { cloth: '#f7f3e8', pant: '#274b8f', skin: '#d99a6c', hair: '#211a16',
  hat: 'none', h1: 'rambut', hb: 'rambutB', rb: 'M', bx: 'seragamAnak', mid: 'celanaAnak',
  lengan: 'pendek', ks: ['#1c1e26', '#2c2f3a', '#3c4254'] };

// ===== Gurita mimik (Fakta Seru) — bentuk ulang ngikutin gambar patokan generate =====
// Wujud dasar: kepala/mantel lonjong lembek cokelat muda, mata kecil menonjol di
// kepala TANPA mulut, 8 lengan panjang meruncing melengkung satu garis mulus
// (poligon meruncing utuh, bukan potongan bersambung) + bulatan pengisap.
// Semua penyamaran berangkat dari wujud dasar itu, tetap terbaca gurita.
const G_TAN = '#dda06e', G_TAN_T = '#f0c08c', G_TAN_G = '#b97a4c', G_KREM = '#f3e7d3';
// haluskan jalur lengan (Chaikin) supaya satu garis mulus
const halusJalur = (pts, n = 3) => {
  let q = pts;
  for (let k = 0; k < n; k++) {
    const r = [q[0]];
    for (let i = 0; i < q.length - 1; i++) {
      const [a, b] = [q[i], q[i + 1]];
      r.push([a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25],
             [a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]);
    }
    r.push(q[q.length - 1]); q = r;
  }
  return q;
};
// satu lengan utuh meruncing: belang digambar di dalam siluet yang sama,
// ujung selalu polos meruncing (tanpa mata/lidah). o: {belang:'hitam'|'cokelat', duri, isap, sisi}
const lenganSatu = (p, jalur, w, o = {}) => {
  const pts = halusJalur(jalur), n = pts.length, L = [], R = [], N = [], W = [];
  let panjang = 0;
  for (let i = 1; i < n; i++) panjang += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
    let nx = -(b[1] - a[1]), ny = b[0] - a[0];
    const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l;
    const u = i / (n - 1), lebar = Math.max(3, w * (1 - 0.88 * Math.pow(u, 1.3)));
    N.push([nx, ny]); W.push(lebar);
    L.push([pts[i][0] + nx * lebar / 2, pts[i][1] + ny * lebar / 2]);
    R.push([pts[i][0] - nx * lebar / 2, pts[i][1] - ny * lebar / 2]);
  }
  const d = [pts[n - 1][0] - pts[n - 2][0], pts[n - 1][1] - pts[n - 2][1]];
  const dl = Math.hypot(d[0], d[1]) || 1;
  const ujung = [pts[n - 1][0] + d[0] / dl * w * 0.42, pts[n - 1][1] + d[1] / dl * w * 0.42];
  const siluet = [...L, ujung, ...R.reverse()];
  if (o.belang) {
    p.poly(siluet, G_KREM, 0);
    const warna = o.belang === 'cokelat' ? '#8a3b26' : '#2e2430';
    p.clip(siluet, () => {
      for (let u = 0.10; u < 0.84; u += 0.155) { // belang berhenti sebelum ujung polos
        const i = Math.round(u * (n - 1));
        p.stroke([L[i], [pts[i][0] - N[i][0] * W[i] / 2, pts[i][1] - N[i][1] * W[i] / 2]],
                 Math.max(10, panjang * 0.075), warna);
      }
    });
  } else {
    p.gradFill(siluet, G_TAN_T, G_TAN_G, DEF_LIGHT);
    p.stroke(pts.slice(2, -2), w * 0.26, 'rgba(255,228,192,.5)'); // kilau tengah lengan
  }
  if (o.duri) { // duri lionfish kecil di tepi lengan
    for (let u = 0.16; u < 0.95; u += 0.09) {
      const i = Math.round(u * (n - 1)), s = (Math.round(u * 100) % 2) ? 1 : -1;
      const bx = pts[i][0] + N[i][0] * s * W[i] / 2, by = pts[i][1] + N[i][1] * s * W[i] / 2;
      p.stroke([[bx, by], [bx + N[i][0] * s * 34, by + N[i][1] * s * 34 - 8]], 6, '#a85438');
    }
  }
  if (o.isap !== false && !o.belang) { // bulatan pengisap krem sepanjang sisi lengan
    for (let u = 0.20; u < 0.94; u += 0.105) {
      const i = Math.round(u * (n - 1)), s = o.sisi || 1;
      const x = pts[i][0] + N[i][0] * s * W[i] * 0.27, y = pts[i][1] + N[i][1] * s * W[i] * 0.27;
      const r = Math.max(5, w * 0.17 * (1 - u * 0.55));
      p.ell(x, y, r, r * 0.85, '#f7e3c8', 3);
      p.dot(x, y, r * 0.38, 'rgba(150,95,55,.75)');
    }
  }
  p.poly(siluet, null, 9); // garis luar satu utuh
};
// mata kecil menonjol di kepala, pupil lonjong gelap, tanpa mulut
const mataGurita = (p, x, y, s = 1) => {
  p.ell(x, y, 40 * s, 37 * s, 'rgba(185,122,76,.30)', 4);
  p.ell(x, y + 3 * s, 21 * s, 13 * s, '#14202e', 0);
  p.dot(x - 8 * s, y - 4 * s, 5 * s, '#ffffff');
};
// kepala/mantel lonjong lembek miring halus seperti patokan; o:{belang,lebar}
const kepalaGurita = (p, cx, atas, w, h, o = {}) => {
  const m = [...curve([cx - w * 0.40, atas + h], [cx - w * 0.52, atas + h * 0.42], [cx - w * 0.30, atas + h * 0.10], 14),
             ...curve([cx - w * 0.30, atas + h * 0.10], [cx - w * 0.05, atas - h * 0.04], [cx + w * 0.24, atas + h * 0.06], 12),
             ...curve([cx + w * 0.24, atas + h * 0.06], [cx + w * 0.50, atas + h * 0.30], [cx + w * 0.44, atas + h * 0.82], 14),
             ...curve([cx + w * 0.44, atas + h * 0.82], [cx + w * 0.20, atas + h * 1.02], [cx - w * 0.05, atas + h * 0.96], 10),
             ...curve([cx - w * 0.05, atas + h * 0.96], [cx - w * 0.28, atas + h * 1.04], [cx - w * 0.40, atas + h], 10)];
  p.gradFill(m, o.belang ? G_KREM : G_TAN_T, o.belang ? '#cfc4ae' : G_TAN_G, DEF_LIGHT);
  p.clip(m, () => { // bintik cahaya kulit + bercak belang bila ganti warna
    for (let i = 0; i < 26; i++) {
      const hx = (((i + 1) * 2654435761) >>> 0) % 1000 / 1000 - 0.5, hy = (((i + 7) * 2246822519) >>> 0) % 1000 / 1000;
      const x = cx + hx * w * 0.68, y = atas + h * (0.14 + hy * 0.72);
      p.ell(x, y, 13 + (i % 4) * 5, 8 + (i % 3) * 4, 'rgba(255,242,218,.42)', 0);
    }
    if (o.belang) for (const [dx, dy, r] of [[-0.24, 0.26, 50], [0.22, 0.38, 42], [-0.02, 0.50, 40], [0.28, 0.84, 34]])
      p.ell(cx + dx * w, atas + dy * h, r, r * 0.68, '#2e2430', 0);
  });
  p.poly(m, null, 11);
  const skalaMata = Math.min(w / 330, 1.12);
  mataGurita(p, cx - w * 0.24, atas + h * 0.70, skalaMata);
  mataGurita(p, cx + w * 0.30, atas + h * 0.66, skalaMata);
  return m;
};
export const gurita = (p, o = {}) => {
  const mode = o.mode || 'krem', t = o.t || 0;
  const ayun = (jalur, ph) => jalur.map(([x, y], i) =>
    i === 0 ? [x, y] : [x + Math.sin(t * 3.1 + ph + i * 0.9) * 9 * i / jalur.length,
                         y + Math.cos(t * 2.7 + ph + i) * 7 * i / jalur.length]);
  if (mode === 'ular') {
    // lubang di lumpur: 6 lengan masuk lubang, kepala mengintip,
    // 2 lengan belang memanjang berlawanan arah, ujung polos tanpa mata/lidah
    p.ell(500, 806, 330, 122, '#2a1c12', 10);
    const enam = [
      [[408, 716], [300, 742], [238, 806], [300, 852]], [[440, 742], [352, 792], [330, 856], [402, 872]],
      [[472, 756], [428, 824], [452, 884], [516, 878]], [[528, 756], [572, 824], [548, 884], [484, 878]],
      [[560, 742], [648, 792], [670, 856], [598, 872]], [[592, 716], [700, 742], [762, 806], [700, 852]]];
    enam.forEach((j, i) => lenganSatu(p, ayun(j, i * 1.3), 62, { sisi: i < 3 ? 1 : -1 }));
    // gundukan lumpur depan menutup pangkal kepala saja (lengan belang di atasnya)
    const gunduk = [...curve([252, 884], [372, 806], [500, 820], 14),
                    ...curve([500, 820], [628, 806], [748, 884], 14),
                    ...curve([748, 884], [628, 946], [500, 942], 12),
                    ...curve([500, 942], [372, 946], [252, 884], 12)];
    p.gradFill(gunduk, '#7d5c3c', '#543d28', DEF_LIGHT); p.poly(gunduk, null, 10);
    for (let i = 0; i < 10; i++)
      p.ell(320 + (i * 173) % 370, 862 + (i * 61) % 52, 15 + (i % 3) * 6, 8, 'rgba(46,32,20,.5)', 0);
    lenganSatu(p, ayun([[488, 742], [340, 824], [186, 898], [58, 862]], 0.4), 80, { belang: 'hitam' });
    lenganSatu(p, ayun([[512, 742], [660, 824], [814, 898], [942, 862]], 2.2), 80, { belang: 'hitam' });
    kepalaGurita(p, 500, 268, 340, 470);
  } else if (mode === 'pipih') {
    // ikan pipih: badan gepeng lebar bergelombang, mata di atas, lengan menjuntai keliling
    const und = Math.sin(t * 5) * 16;
    const lengan = [
      [[300, 700], [150, 782 + und], [52, 706], [96, 600]], [[360, 756], [262, 892], [140, 928], [104, 828]],
      [[640, 560], [812, 500 - und], [928, 566], [884, 656]], [[700, 640], [874, 650 + und], [962, 744], [878, 806]],
      [[660, 730], [790, 820], [884, 842], [900, 756]], [[560, 786], [620, 896], [736, 922], [782, 842]],
      [[430, 792], [420, 902], [528, 940], [586, 866]], [[250, 600], [140, 560 - und], [92, 470], [168, 440]]];
    lengan.forEach((j, i) => lenganSatu(p, ayun(j, i * 1.1), 66, { sisi: i % 2 ? -1 : 1 }));
    const badan = [];
    for (let i = 0; i <= 56; i++) {
      const a = i / 56 * Math.PI * 2, gelombang = 1 + 0.045 * Math.sin(a * 9 + t * 5);
      badan.push([512 + Math.cos(a) * 338 * gelombang, 648 + und * 0.4 + Math.sin(a) * 164 * gelombang]);
    }
    p.gradFill(badan, G_TAN_T, G_TAN_G, DEF_LIGHT);
    p.clip(badan, () => {
      for (let i = 0; i < 30; i++)
        p.ell(240 + (((i + 1) * 2654435761) >>> 0) % 1000 / 1000 * 540,
              550 + (((i + 7) * 2246822519) >>> 0) % 1000 / 1000 * 190, 15 + (i % 4) * 6, 9, 'rgba(255,242,218,.4)', 0);
    });
    p.poly(badan, null, 11);
    mataGurita(p, 322, 586 + und * 0.4, 1.0);
    mataGurita(p, 472, 608 + und * 0.4, 1.05);
  } else if (mode === 'ubur') {
    // ubur-ubur: mantel digembungkan lebar, 8 lengan menjuntai panjang
    for (let i = 0; i < 8; i++) {
      const x0 = 316 + i * 53, goyang = Math.sin(t * 3 + i * 1.4) * 22;
      lenganSatu(p, ayun([[x0, 640], [x0 - 26 + goyang, 768], [x0 + 30 - goyang, 884],
                          [x0 + (i % 2 ? 66 : -52), 952]], i), 62, { sisi: i < 4 ? 1 : -1 });
    }
    kepalaGurita(p, 500, 252, 560, 420);
  } else {
    // wujud dasar (krem) / ganti warna belang / lionfish: kepala lonjong polos,
    // 8 lengan menyebar melengkung ujung menggulung seperti patokan
    const lion = mode === 'lion', belang = mode === 'belang';
    const angkat = lion ? -66 : 0; // lengan lionfish dikembangkan ke atas/samping
    const belakang = [
      [[398, 688], [252, 700 + angkat], [148, 622 + angkat], [138, 508 + angkat], [208, 452 + angkat], [272, 502 + angkat]],
      [[372, 736], [216, 798 + angkat * 0.5], [104, 788], [66, 694], [132, 640]],
      [[628, 736], [784, 798 + angkat * 0.5], [896, 788], [934, 694], [868, 640]],
      [[602, 688], [748, 700 + angkat], [852, 622 + angkat], [862, 508 + angkat], [792, 452 + angkat], [728, 502 + angkat]]];
    const depan = [
      [[432, 762], [326, 884], [214, 932], [146, 876], [192, 812]],
      [[482, 786], [452, 916], [540, 964], [618, 918], [596, 846]],
      [[548, 786], [612, 900], [724, 940], [800, 884], [748, 816]],
      [[588, 750], [700, 838], [828, 856], [884, 782], [812, 728]]];
    const gaya = lion ? { belang: 'cokelat', duri: true } : belang ? { belang: 'hitam' } : {};
    belakang.forEach((j, i) => lenganSatu(p, ayun(j, i * 1.4), 74, { ...gaya, sisi: i < 2 ? 1 : -1 }));
    kepalaGurita(p, 500, 238, 352, 520, { belang });
    depan.forEach((j, i) => lenganSatu(p, ayun(j, 2 + i * 1.2), 78, { ...gaya, sisi: i < 2 ? 1 : -1 }));
  }
};
export const ikanKecil = (p, o = {}) => {
  const c = o.warna || '#2a7ad8', t = o.t || 0, kibas = Math.sin(t * 9) * 26;
  p.poly([[640, 500], [820, 400 + kibas], [820, 620 - kibas]], c, 11); // ekor
  const b = [...curve([180, 510], [330, 360], [560, 400], 14), ...curve([560, 400], [680, 470], [660, 560], 12),
             ...curve([660, 560], [480, 680], [300, 650], 14), ...curve([300, 650], [190, 610], [180, 510], 10)];
  p.gradFill(b, c, '#174a7a', DEF_LIGHT); p.poly(b, null, 12);
  p.poly([[420, 420], [520, 300], [580, 430]], '#ffd23a', 10); // sirip atas
  p.ell(300, 500, 42, 48, '#ffffff', 9); p.dot(292, 506, 19, '#241726'); p.dot(284, 492, 6, '#ffffff');
  p.stroke(curve([205, 565], [245, 590], [285, 565], 8), 10, '#241726');
  p.stroke(curve([380, 440], [350, 520], [385, 610], 10), 8, 'rgba(255,255,255,.65)');
};
