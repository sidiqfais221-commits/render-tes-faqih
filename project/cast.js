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
