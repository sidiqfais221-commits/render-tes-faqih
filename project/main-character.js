// main-character.js: host Fakta Seru "Faqih" versi kartun datar bergaris tebal (gaya animation-2-5d).
// Desain original konsisten untuk channel, bukan foto/wajah realistis. Dibawa ke film berikutnya: start.py --tokoh main-character.js
export const PROFIL = { nama: 'Faqih', prompt: 'Karakter: host Fakta Seru laki-laki dewasa, tokoh kartun datar bergaris tebal di dunia 3D, desain original konsisten, bukan foto atau wajah realistis. Nama: Faqih. Rambut / kepala: rambut hitam pendek belah samping rapi, alis jelas. Baju: jaket outdoor teal dengan garis kuning dan saku, celana panjang abu gelap, sepatu kets. Ciri khas: senter kepala kuning di dahi dan ransel kecil oranye. Warna utama: teal, kuning, oranye. Sifat: penasaran, ekspresif, ramah menjelaskan fakta.', sifat: 'Penasaran, ekspresif, ramah menjelaskan fakta.', ciri: ['senter kepala kuning', 'jaket teal garis kuning', 'ransel oranye', 'rambut hitam belah samping'] };

/** Rambut hitam pendek belah samping: massa menutup batok, poni menyapu ke kanan berhenti di atas alis, cambang pendek. */
RB.FAQIH = { c: '#211a20', kx: 0.92, ky: 0.94,
  depan: (f) => ({ d: [[...curve([-118, 34], [-148, -44], [-104, -112], 12), ...curve([-104, -112], [-20, -178], [86, -146], 14), ...curve([86, -146], [146, -104], [122, -18], 12), [112, 30], [100, 8], ...curve([96, -52], [36, -82], [-38, -76], 12), ...curve([-72, -74], [-100, -44], [-104, 10], 10), [-110, 34]]],
    l: [lok(-30, -140, -138, -6, 26, 44), lok(6, -146, -128, 18, 24, 40), lok(-52, -128, 92 + f, -84, 25, -30), lok(-34, -140, 114 + f, -58, 23, -36), lok(-8, -148, 124 + f, -30, 21, -38), lok(22, -146, 118 + f, 2, 20, -34), lok(-66, -112, -118, 34, 20, 26), lok(58, -138, 112 + f, 40, 19, -30)] }),
  blk: () => ({ d: [[...curve([-114, 44], [-150, -44], [-104, -114], 12), ...curve([-104, -114], [0, -180], [104, -114], 14), ...curve([104, -114], [150, -44], [114, 44], 12), ...curve([86, 82], [0, 98], [-86, 82], 12)]],
    l: [lok(-8, 86, -128, -34, 26, -24), lok(12, 86, 128, -16, 26, 24), lok(-6, 70, -104, -96, 26, -18), lok(10, 70, 106, -78, 26, 18), lok(-4, 42, -66, -138, 25, -8), lok(8, 42, 70, -132, 25, 8), lok(0, 22, -24, -158, 24, -3), lok(4, 22, 28, -158, 24, 3)] }) };

/** Senter kepala kuning: tali melingkari dahi di atas alis, lampu kotak kuning di tengah dengan lensa menyala. */
HOOK.senterFaqih = (p, x, hc, o) => {
  const f = (o.facing || 0) * 14;
  p.stroke(curve([x - 116, hc - 52], [x, hc - 80], [x + 116, hc - 52], 14), 30);
  p.stroke(curve([x - 116, hc - 52], [x, hc - 80], [x + 116, hc - 52], 14), 17, '#2b2f45');
  if (o.back) return;
  const q = rrect(x + f - 34, hc - 110, x + f + 34, hc - 52, 13);
  p.gradFill(q, '#ffd23a', '#d99a16', DEF_LIGHT); p.poly(q, null, 10);
  p.ell(x + f, hc - 81, 19, 19, '#fff6cf', 7); p.ell(x + f, hc - 81, 10, 10, '#bfe9ff', 0); p.dot(x + f - 4, hc - 86, 3.5, '#ffffff');
};

/** Jaket outdoor teal: garis kuning di dada, ritsleting, dua saku, tali ransel oranye. Belakang: ransel oranye utuh. */
HOOK.jaketFaqih = (p, x, o) => {
  const gelap = mul(o.cloth, [0.62, 0.6, 0.74]);
  if (o.back) {
    const q = rrect(x - 88, 512, x + 88, 736, 34);
    p.gradFill(q, '#f08a2c', '#c25e14', DEF_LIGHT); p.poly(q, null, 11);
    p.poly(rrect(x - 88, 512, x + 88, 596, 30), '#d96f1e', 8);
    p.poly(rrect(x - 46, 622, x + 46, 706, 16), '#e67c22', 8);
    p.stroke([[x - 46, 664], [x + 46, 664]], 7, '#8a4410');
    p.ell(x, 552, 17, 17, '#ffd23a', 7); p.dot(x, 552, 6, '#0e7c86');
    krah(p, x, o, gelap); return;
  }
  for (const s of [-1, 1]) { const q = rrect(x + s * 72 - 17, 496, x + s * 72 + 17, 742, 12); p.gradFill(q, '#f08a2c', '#c25e14', DEF_LIGHT); p.poly(q, null, 8); }
  p.stroke(curve([x - 132, 612], [x, 632], [x + 132, 612], 14), 26, '#ffd23a');
  p.stroke([[x, 522], [x, 772]], 10); p.stroke([[x, 522], [x, 772]], 4, '#e8f4f2');
  p.poly(rrect(x - 11, 540, x + 11, 578, 6), '#c9d3e6', 6);
  for (const s of [-1, 1]) { p.poly(rrect(x + s * 62 - 34, 668, x + s * 62 + 34, 736, 10), gelap, 8); p.stroke([[x + s * 62 - 34, 690], [x + s * 62 + 34, 690]], 6, '#ffd23a'); }
  krah(p, x, o, gelap);
};

/** Kepala: rambut dulu, senter kepala di atasnya supaya talinya tidak tertutup poni. */
HOOK.kepalaFaqih = (p, x, hc, o) => { HOOK.rambut(p, x, hc, o); HOOK.senterFaqih(p, x, hc, o); };

export const UTAMA = { cloth: '#0e7c86', pant: '#333a4d', skin: '#d99a6c', hair: '#211a20', hat: 'none', h1: 'kepalaFaqih', hb: 'rambutB', rb: 'FAQIH', bx: 'jaketFaqih', mid: 'panjangKets', ks: ['#f08a2c', '#ffffff', '#0e7c86'] };
