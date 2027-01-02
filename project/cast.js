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
    p.gradFill(tas, '#274b8f', '#1a3468', DEF_LIGHT); p.poly(tas, null, 11);
    p.poly(rrect(x - 96, 500, x + 96, 580, 32), '#c03030', 8);
    p.poly(rrect(x - 52, 620, x + 52, 716, 18), '#3560b0', 8);
    p.ell(x, 540, 20, 20, '#ffd23a', 7);
    return;
  }
  for (const s of [-1, 1]) {
    p.poly(rrect(x + s * 76 - 19, 492, x + s * 76 + 19, 748, 13), s < 0 ? '#c03030' : '#274b8f', 8);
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
export const ANAK = { cloth: '#f7f3e8', pant: '#3a3f4a', skin: '#d99a6c', hair: '#211a16',
  hat: 'none', h1: 'rambut', hb: 'rambutB', rb: 'M', bx: 'seragamAnak', mid: 'celanaAnak',
  lengan: 'pendek', ks: ['#1c1e26', '#2c2f3a', '#3c4254'] };

// ===== Ibu Kuat: kerudung pink, blus merah bunga, sarung batik biru (patokan sheet pink) =====
FACE.ibuLembut = { eye: ['dot', 'dot'], brow: [-5, -5], mouth: 'smile' };
FACE.ibuLelah = { eye: ['lid', 'lid'], brow: [2, 2], mouth: 'smile' };
FACE.ibuBangga = { eye: ['happy', 'happy'], brow: [-8, -8], mouth: 'grin' };
for (const n of ['ibuLembut', 'ibuLelah', 'ibuBangga']) FACE[n + '_'] = { ...FACE[n], mouth: '-' };

/** Blus merah pudar motif bunga kecil + selendang batik diagonal diikat di pinggang. */
HOOK.blusIbu = (p, x, o) => {
  const gelap = mul(o.cloth, [0.62, 0.6, 0.72]);
  // motif bunga kecil krem
  for (let i = 0; i < 7; i++) for (let k = 0; k < 5; k++) {
    const a = x - 84 + i * 28 + (k % 2) * 14, b = 540 + k * 52;
    for (let n = 0; n < 5; n++) p.ell(a + 6 * Math.cos(n * 1.257), b + 6 * Math.sin(n * 1.257), 4.5, 4.5, 'rgba(255,226,196,.75)', 0);
    p.dot(a, b, 3, '#ffd9a0');
  }
  if (!o.back) {
    p.stroke([[x, 540], [x, 760]], 6, gelap);
    for (const y of [575, 625, 675, 725]) p.dot(x, y, 6, '#e8d8b8');
  }
  // selendang batik biru-emas diagonal bahu kanan -> pinggang kiri + simpul + ujung menjuntai
  p.stroke([[x + 96, 492], [x - 88, 716]], 44, '#24365e');
  p.stroke([[x + 96, 492], [x - 88, 716]], 30, '#2e4470');
  for (let i = 0; i < 7; i++) { const t = i / 6; p.dot(x + 96 - 184 * t, 492 + 224 * t, 6, '#c9a24a'); }
  p.ell(x - 92, 724, 26, 20, '#24365e', 8);
  const ujung = [...curve([x - 104, 736], [x - 128, 820], [x - 104, 884], 10),
                 ...curve([x - 104, 884], [x - 76, 896], [x - 66, 872], 8),
                 ...curve([x - 66, 872], [x - 66, 792], [x - 78, 732], 10)];
  p.gradFill(ujung, '#2e4470', '#1c2a4a', DEF_LIGHT); p.poly(ujung, null, 9);
  for (const [a, b] of [[-96, 790], [-88, 840]]) p.dot(x + a, b, 6, '#c9a24a');
};

/** Sarung batik biru panjang sampai mata kaki + sandal jepit aus; hem bergoyang saat jalan. */
HOOK.sarungIbu = (p, x, o) => {
  const up = (s) => (o.step === undefined ? 0 : Math.max(0, Math.sin(o.step + (s > 0 ? Math.PI : 0))) * 40);
  const goyang = o.step === undefined ? 0 : Math.sin(o.step) * 14;
  // kaki + sandal jepit biru tua
  for (const s of [-1, 1]) {
    const u = x + s * 46, v = 977 - up(s);
    p.poly([[u - 22, 884], [u + 22, 884], [u + 20, v - 30], [u - 20, v - 30]], o.skin, 9);
    p.ell(u + s * 6, v - 16, 34, 15, o.skin, 8); // punggung kaki
    for (const a of [-16, 0, 16]) p.ell(u + s * 26 + a * 0.4, v - 8, 8, 7, o.skin, 5); // jari
    p.poly(rrect(u - 40, v - 6, u + 48, v + 10, 8), '#2a3a5e', 8); // sol sandal
    p.stroke(curve([u + s * 30, v - 12], [u + 2, v - 34], [u - 30, v - 14], 8), 9, '#3a4f7a');
    p.stroke(curve([u + s * 30, v - 12], [u + 16, v - 30], [u + 34, v - 14], 8), 9, '#3a4f7a');
  }
  // rok sarung batik
  const q = [[x - 96, 700], [x + 96, 700],
             ...curve([x + 104, 790], [x + 112 + goyang, 884], [x + 96 + goyang, 928], 10),
             ...curve([x + 50 + goyang, 944], [x - 50 + goyang, 944], [x - 96 + goyang, 928], 10),
             ...curve([x - 112 + goyang, 884], [x - 104, 790], [x - 96, 700], 10)];
  p.gradFill(q, '#2e4470', '#1c2a4a', DEF_LIGHT);
  p.clip(q, () => {
    // motif batik: belah ketupat + titik emas
    for (let i = -3; i <= 3; i++) for (let k = 0; k < 5; k++) {
      const a = x + i * 34 + (k % 2) * 17 + goyang * (k / 5), b = 740 + k * 46;
      p.poly([[a, b - 15], [a + 11, b], [a, b + 15], [a - 11, b]], 'rgba(201,162,74,.8)', 0);
      p.dot(a, b, 4, '#e8cf8a');
    }
    p.stroke(curve([x - 30, 704], [x - 44 + goyang, 820], [x - 30 + goyang, 936], 10), 6, 'rgba(10,18,38,.55)');
    p.stroke(curve([x + 44, 704], [x + 56 + goyang, 820], [x + 44 + goyang, 936], 10), 6, 'rgba(10,18,38,.45)');
  });
  p.poly(q, null, 11);
  p.poly(rrect(x - 98, 692, x + 98, 730, 9), '#24365e', 9); // ikat pinggang sarung
  p.stroke([[x - 98, 712], [x + 98, 712]], 5, '#c9a24a');
};
HOOK.sarungIbu.duduk = HOOK.sarungIbu;

/** Gelang perak tipis di pergelangan tangan kanan Ibu (ciri patokan). */
HOOK.gelangIbu = (p, x, y, s, o) => {
  p.arc(x - s * 6, y - 14, 17, 15, 0, 360, 6, '#d8dce4');
  p.arc(x - s * 6, y - 14, 17, 15, 200, 320, 3, '#ffffff');
};

/** Kemeja anak dewasa: abu muda rapi, kancing, saku. */
HOOK.kemejaDewasa = (p, x, o) => {
  if (o.back) return;
  const gelap = mul(o.cloth, [0.72, 0.72, 0.82]);
  p.stroke([[x, 516], [x, 788]], 6, gelap);
  for (const y of [552, 602, 652, 702, 752]) p.dot(x, y, 6, '#8a93a8');
  p.poly(rrect(x + 36, 578, x + 92, 640, 6), gelap, 6);
  for (const s of [-1, 1]) p.poly([[x, 516], [x + s * 50, 488], [x + s * 40, 550]], '#ffffff', 7);
};

export const IBU = { cloth: '#b03030', pant: '#2e4470', skin: '#c98a5a', hair: '#2a1c14',
  hat: 'hijab', scarf: '#e58aa5', bx: 'blusIbu', mid: 'sarungIbu', hr: 'gelangIbu',
  ks: ['#2a3a5e', '#3a4f7a', '#24365e'] };
export const IBU_TUA = { ...IBU, cloth: '#a04a44', scarf: '#d99aab', skin: '#c08052' };
export const DEWASA = { cloth: '#d8dce4', pant: '#2c2f3a', skin: '#d99a6c', hair: '#211a16',
  hat: 'none', h1: 'rambut', hb: 'rambutB', rb: 'M', bx: 'kemejaDewasa', mid: 'panjangKets',
  ks: ['#f2f2f2', '#ffffff', '#c9d3e6'] };
