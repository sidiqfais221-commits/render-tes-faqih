// world.js Petir Catatumbo: 18 set background berganti per beat + properti petir/perahu/papan angka.
import * as THREE from './lib/three.module.js';
import { alat, muatTekstur } from './world-tools.js';
export { muatTekstur };

export function bangun(scene) {
  const A = alat(scene);
  latar(A);
  for (let i = 0; i < 16; i++) petir(A, 'petir' + i, i + 1);
  perahu(A, 'perahu');
  papanAngka(A, 'sign250', 'HAMPIR 250\nPER KM2/THN', '#17202e', '#ffd92e');
  papanAngka(A, 'sign233', 'NASA ±233\nPER KM2/THN', '#17365e', '#ffffff');
  papanAngka(A, 'sign300', 'HINGGA 300\nMALAM/TAHUN', '#17202e', '#ffd92e');
  papanAngka(A, 'sign9jam', 'SAMPAI 9 JAM\nSEMALAM', '#3a2a10', '#ffffff');
  papanAngka(A, 'signNo1', 'HOTSPOT PETIR\nNOMOR 1 BUMI', '#5e1f1f', '#ffd92e');
  papanAngka(A, 'sign2010', 'JAN-APR\n2010', '#2c2430', '#ffffff');
  return A.selesai();
}

// Petir zigzag bercabang awan->danau sesuai referensi faqih: inti putih tipis,
// pendar biru-ungu, cabang meruncing, awan+air terterangi, pantulan bergelombang.
// 16 varian seed berbeda; story memilih varian per sambaran dan mengodekan
// intensitas kedip/pudar di r[2] (0.06 + I*0.01), dibaca callback tiap di sini.
const BAHAN_PETIR = {};
function petir(A, nama, seed) {
  const { add, cy, sp, gab, pr, tiap, THREE } = A;
  const g = pr(nama);
  let acak = seed * 2654435761 >>> 0;
  const rnd = () => { acak = (acak * 1664525 + 1013904223) >>> 0; return acak / 4294967296; };
  const dasar = (warna, op) => new THREE.MeshBasicMaterial({ color: warna, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending });
  const inti = dasar('#ffffff', 1), pendar = dasar('#7a5cff', 0.3), pendar2 = dasar('#5f7bff', 0.22);
  const awanM = dasar('#6a5cff', 0.13), airM = dasar('#7a9bff', 0.5), pantul = dasar('#d6e2ff', 0.85), pantulGlow = dasar('#6a5cff', 0.35);
  BAHAN_PETIR[nama] = [[inti, 1], [pendar, 0.3], [pendar2, 0.22], [awanM, 0.13], [airM, 0.5], [pantul, 0.85], [pantulGlow, 0.35]];
  const segmen = (a, b, r, m) => {
    const d = new THREE.Vector3(b[0]-a[0], b[1]-a[1], b[2]-a[2]), l = d.length();
    const q = add(cy(r * 0.72, r, l, 10), m, (a[0]+b[0])/2, (a[1]+b[1])/2, (a[2]+b[2])/2, g);
    q.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    q.castShadow = false; q.receiveShadow = false; q.renderOrder = 5; return q;
  };
  const jalur = (titik, r0) => {
    for (let i = 0; i < titik.length - 1; i++) {
      const r = r0 * (1 - 0.55 * i / (titik.length - 1));
      segmen(titik[i], titik[i+1], r * 3.4, pendar);
      segmen(titik[i], titik[i+1], r * 2.0, pendar2);
      segmen(titik[i], titik[i+1], r, inti);
    }
  };
  // saluran utama: jalan acak zigzag dari awan (y=0) ke danau (y=-7.5)
  const utama = [[0, 0.3, 0]]; let x = 0;
  const N = 18;
  for (let i = 1; i <= N; i++) {
    x += (rnd() - 0.5) * 0.85; x = Math.max(-1.7, Math.min(1.7, x * 0.92));
    utama.push([x, 0.3 - 7.8 * i / N, (rnd() - 0.5) * 0.3]);
  }
  jalur(utama, 0.018);
  // cabang: 4-5 cabang meruncing dari simpul acak, arah keluar-menurun
  const nCab = 3 + Math.floor(rnd() * 2);
  for (let c = 0; c < nCab; c++) {
    const i0 = 2 + Math.floor(rnd() * 9), arah = rnd() < 0.5 ? -1 : 1;
    let p = [...utama[i0]]; const titik = [p];
    const langkah = 3 + Math.floor(rnd() * 2);
    for (let i = 0; i < langkah; i++) {
      p = [p[0] + arah * (0.1 + rnd() * 0.22), p[1] - (0.32 + rnd() * 0.3), p[2] + (rnd() - 0.5) * 0.2];
      titik.push(p);
    }
    jalur(titik, 0.007);
  }
  const ujung = utama[utama.length - 1];
  // awan terterangi di titik asal + air terterangi di titik sambaran
  const awan = add(sp(1, 28), awanM, 0, 0.55, -0.6, g); awan.scale.set(4.6, 1.5, 0.9);
  const awan2 = add(sp(1, 28), awanM, -1.6, 0.1, -0.8, g); awan2.scale.set(3.2, 1.1, 0.9);
  const awan3 = add(sp(1, 28), awanM, 1.7, 0.2, -0.8, g); awan3.scale.set(3.0, 1.0, 0.9);
  const air = add(sp(1, 28), airM, ujung[0], -7.42, 0.5, g); air.scale.set(2.6, 0.14, 1.6);
  for (const q of [awan, awan2, awan3, air]) { q.castShadow = false; q.receiveShadow = false; q.renderOrder = 4; }
  // pantulan bergelombang di permukaan danau, memanjang ke arah kamera
  const pantulan = [];
  for (let i = 0; i <= 10; i++)
    pantulan.push([ujung[0] + Math.sin(i * 1.7 + seed) * 0.2 * (1 - i / 14) + (rnd() - 0.5) * 0.14, -7.38, i * 0.58]);
  for (let i = 0; i < pantulan.length - 1; i++) {
    const r = 0.042 * (1 - i / pantulan.length * 0.6);
    segmen(pantulan[i], pantulan[i+1], r * 3, pantulGlow);
    segmen(pantulan[i], pantulan[i+1], r, pantul);
  }
  gab(g);
  tiap((s) => {
    const q = (s.p || {})[nama]; if (!q) return;
    const I = Math.max(0, Math.min(1, ((q.r || [0,0,0.06])[2] - 0.06) * 100));
    for (const [m, op] of BAHAN_PETIR[nama]) m.opacity = op * I;
    g.rotation.z = 0.06;
  });
}
function perahu(A, nama) {
  const { S, add, bx, cy, sp, gab, pr } = A;
  const g = pr(nama);
  const lambung = add(sp(1,48), S('kayu','#8a5a34',0.85), 0, 0.1, 0, g); lambung.scale.set(2.6,0.55,0.8);
  add(bx(4.4,0.22,1.15,2,0.04), S('kayu','#a8743f',0.85), 0, 0.55, 0, g);
  add(cy(0.06,0.08,2.6), S('kayu','#6e4a2a',0.85), 0.2, 1.8, 0, g);
  add(bx(1.7,1.5,0.07,1,0.02), S('','#f2e8c8',0.8), 1.05, 1.9, 0, g, [0,0,0.12]);
  const lampu = add(sp(1,32), S('', '#ffe9a8', 0.3, { em:'#ffcf7a', ei:2.2 }), -1.7, 1.25, 0, g); lampu.scale.setScalar(0.24);
  gab(g);
}
function papanAngka(A, nama, teks, latar, warna) {
  const { S, add, bx, cy, gab, pr, papan, pl } = A;
  const g = pr(nama);
  for (const sx of [-1,1]) add(cy(0.07,0.09,3.6), S('kayu','#6e4a2a',0.9), sx*1.15, 0.1, 0, g);
  add(bx(3.3,1.7,0.14,2,0.04), S('',latar,0.7), 0, 2.15, 0, g);
  const muka = add(pl(3.15,1.55), papan(teks, 1024, 512, latar, warna, 150, { tepi: warna }), 0, 2.15, 0.09, g);
  muka.castShadow = false;
  gab(g);
}

function latar(A) {
  const { S, add, bx, cy, sp, tor, gab, G, pr, papan, pl, rnd } = A;
  const K = (g,w,h,d,m,x,y,z,r) => add(bx(w,h,d,2,0.03), m, x,y,z,g,r);
  const bola = (g,m,x,y,z,sx,sy,sz) => { const q=add(sp(1,28),m,x,y,z,g); q.scale.set(sx,sy,sz); q.castShadow=false; return q; };
  const danau = (g, warna='#14365e', kilau=16) => {
    const m = K(g,170,0.12,115,S('',warna,0.14,{m:0.1}),0,-0.61,-58); m.castShadow=false; m.material.userData.lantai=1;
    for (let i=0;i<kilau;i++) bola(g,S('','#cfe8ff',0.35,{tr:0.5,em:'#9fd0ee',ei:0.35}),-26+rnd(i,5)*52,-0.52,-7-rnd(i,6)*34,0.9+rnd(i,7)*1.6,0.06,0.2);
    for (let r=0;r<3;r++) for (let i=0;i<7;i++) bola(g,S('','#eaf7ff',0.4,{tr:0.55}),-9+i*3+(r%2),-0.52,-6.2-r*2.4,0.85,0.06,0.2);
  };
  const dek = (g, tex='kayu', warna='#5e4a38', garis='#ffd92e') => {
    K(g,36,0.24,14.5,S(tex,warna,0.85),0,0,2.6);
    K(g,36,0.05,0.3,S('',garis,0.65),0,0.145,-4.15);
    for (let i=0;i<5;i++) K(g,36,0.03,0.12,S('','#2c3540',0.8),0,0.135,-2.6+i*2.2);
  };
  const gunung = (g,x,z,s,warna='#2e4a5e',salju=0) => {
    const q=add(cy(0.15,s,s*1.05,48),S('beton',warna,0.95,{ns:2.6}),x,s*0.5-0.7,z,g); q.scale.z=0.55; q.castShadow=false;
    if (salju) { const t=add(cy(0.1,s*0.3,s*0.32,48),S('','#eef6fb',0.8),x,s*1.05-0.7-s*0.14,z,g); t.scale.z=0.55; t.castShadow=false; }
  };
  const awanGelap = (g,warna='#2c3550',n=6) => { for (let i=0;i<n;i++) {
    bola(g,S('',warna,1,{tr:0.88}),-20+i*8+(rnd(i,3)-0.5)*4,10.5+rnd(i,4)*3.5,-34-rnd(i,5)*18,5.5+rnd(i,6)*3,1.5,2.6);
    bola(g,S('',warna,1,{tr:0.8}),-17+i*8,12.5+rnd(i,7)*3,-44-rnd(i,8)*14,4.5,1.3,2.2); } };
  const bintang = (g,n=42) => { for (let i=0;i<n;i++) bola(g,S('','#ffffff',0.3,{em:'#ffffff',ei:1.6}),-30+rnd(i,11)*60,7+rnd(i,12)*11,-52-rnd(i,13)*16,0.14,0.14,0.14); };
  const bulan = (g,x=11,y=11.5,z=-46) => { bola(g,S('','#fff6d8',0.4,{em:'#ffeeb8',ei:1.1}),x,y,z,1.7,1.7,0.5);
    bola(g,S('','#e8ddba',0.7),x-0.5,y+0.4,z+0.45,0.32,0.32,0.2); bola(g,S('','#e8ddba',0.7),x+0.6,y-0.5,z+0.45,0.24,0.24,0.2); };
  const pohonTepi = (g) => { for (const [x,z,s] of [[-4.6,-5.5,1.1],[4.8,-5.2,1.0],[-5.6,-2.5,0.85],[5.8,-2.2,0.9]]) A.pohon(x,z,s,Math.round(x*10+z),g); };
  const kalender = (g,x,z,skala,atas,bawah,warnaAtas='#c8433c') => {
    const q=G(x,0.95,z,g); q.scale.setScalar(skala); q.rotation.y=x>0?-0.3:0.3;
    K(q,3.6,4.4,0.26,S('','#f2ecd8',0.85),0,2.6,0); K(q,3.6,1.0,0.3,S('',warnaAtas,0.65),0,4.3,0);
    add(pl(3.4,0.85),papan(atas,1024,256,warnaAtas,'#ffffff',140),0,4.3,0.17,q);
    add(pl(3.2,2.4),papan(bawah,768,576,'#f2ecd8','#2c2430',185),0,2.2,0.16,q);
    for (const sx of [-1.4,1.4]) add(cy(0.07,0.09,2.8),S('','#39424b',0.5,{m:0.4}),sx,0.0,0,q);
    gab(q);
  };
  const jamBesar = (g,x,z,skala=1.15) => {
    const q=G(x,0.12,z,g); q.scale.setScalar(skala);
    add(cy(0.09,0.11,3.2),S('','#2c3540',0.5,{m:0.4}),0,1.6,0,q);
    add(cy(1.05,1.05,0.16,48),S('','#ffffff',0.5),0,3.9,0,q,[Math.PI/2,0,0]);
    add(tor(1.05,0.09),S('','#e8b23a',0.45,{m:0.3}),0,3.9,0.08,q);
    for (let i=0;i<12;i++) bola(q,S('','#2c2430',0.6),Math.sin(i*Math.PI/6)*0.82,3.9+Math.cos(i*Math.PI/6)*0.82,0.1,0.07,0.07,0.05);
    K(q,0.09,0.7,0.05,S('','#2c2430',0.6),0.15,4.2,0.1,[0,0,-0.5]);
    K(q,0.09,0.5,0.05,S('','#d63a2e',0.6),-0.12,3.75,0.1,[0,0,0.9]);
    gab(q);
  };
  const panah = (g,x,y,z,ry,warna='#7ee2ff') => {
    const q=G(x,y,z,g); q.rotation.y=ry;
    add(cy(0.16,0.16,2.6),S('',warna,0.35,{em:warna,ei:0.9}),0,0,0,q,[0,0,Math.PI/2]);
    const ujung=add(cy(0.02,0.55,1.1,32),S('',warna,0.35,{em:warna,ei:0.9}),1.8,0,0,q,[0,0,-Math.PI/2]); ujung.castShadow=false;
    gab(q);
  };

  { const g=pr('setDanauMalam'); danau(g,'#10294a',22); dek(g); gunung(g,-17,-46,15,'#22384e'); gunung(g,17,-50,17,'#1c3044');
    gunung(g,0,-58,19,'#182a3e'); awanGelap(g,'#232c46',7); bintang(g,26); bulan(g,13,12.5,-50); pohonTepi(g); gab(g); }
  { const g=pr('setLangitBadai'); danau(g,'#16345c',18); dek(g); awanGelap(g,'#2c3550',7); bintang(g,20);
    jamBesar(g,1.45,-6.6,0.72);
    const q=G(-1.15,0.45,-6.8,g); q.rotation.y=0.3; q.scale.setScalar(0.65); K(q,3.4,1.9,0.16,S('','#c81e1e',0.6),0,2.7,0);
    add(pl(3.25,1.75),papan('LIKE &\nSUBSCRIBE',1024,512,'#c81e1e','#ffffff',170),0,2.7,0.1,q);
    for (const sx of [-1.3,1.3]) add(cy(0.07,0.09,3.2),S('','#39424b',0.5),sx,0.3,0,q); gab(q);
    gunung(g,-18,-48,14,'#22384e'); gunung(g,18,-48,14,'#22384e'); gab(g); }
  { const g=pr('setPetaVenezuela');
    const peta=K(g,150,0.1,120,S('','#7fb6d9',0.7),0,-0.62,-55); peta.castShadow=false;
    for (let i=-6;i<=6;i++){ K(g,0.3,0.05,110,S('','#2f6f9e',0.7),i*7,-0.54,-55); K(g,140,0.05,0.3,S('','#2f6f9e',0.7),0,-0.54,-12-(i+6)*6); }
    bola(g,S('','#e8cf8a',0.9),-1,-0.56,-27,15,0.24,9); bola(g,S('','#5f9e52',0.9),-1,-0.46,-27,13,0.24,7.6);
    bola(g,S('','#2a7ab0',0.5),-4.5,-0.4,-24,4.2,0.2,3.2);
    const sungai=K(g,1.1,0.06,13,S('','#2a7ab0',0.5),-2.5,-0.4,-32,[0,0.35,0]); sungai.castShadow=false;
    const pin=G(-4.5,0,-24,g); bola(pin,S('','#e02a1e',0.4,{em:'#e02a1e',ei:0.5}),0,3.4,0,1.15,1.15,1.15);
    add(cy(0.05,0.75,2.2,32),S('','#e02a1e',0.45),0,1.6,0,pin);
    bola(pin,S('','#ffffff',0.5),0,3.4,1.0,0.45,0.45,0.3); gab(pin);
    const kp=G(4.6,-0.42,-18,g); kp.scale.setScalar(2.0); add(tor(2.2,0.09),S('','#8a6f3c',0.6),0,0,0,kp,[Math.PI/2,0,0]);
    for (let i=0;i<8;i++) K(kp,0.22,0.05,i%2?1.2:2.0,S('','#8a6f3c',0.6),Math.sin(i*Math.PI/4)*1.1,0,-Math.cos(i*Math.PI/4)*1.1,[0,i*Math.PI/4,0]); gab(kp);
    const lbl=G(1.25,0.75,-8.6,g); lbl.rotation.y=-0.25; lbl.scale.setScalar(0.6); K(lbl,4.6,1.35,0.14,S('','#14532d',0.7),0,2.5,0);
    add(pl(4.45,1.2),papan('VENEZUELA',1024,288,'#14532d','#fff3d6',170),0,2.5,0.09,lbl);
    for (const sx of [-1.8,1.8]) add(cy(0.07,0.09,3.4),S('','#39424b',0.5),sx,0.2,0,lbl); gab(lbl);
    dek(g,'kayu','#8a6238','#5e4630'); gab(g); }
  { const g=pr('setSungaiMuara'); danau(g,'#17406e',18); dek(g);
    const sungai=K(g,5.5,0.1,42,S('','#2a7ab0',0.35,{m:0.08}),-6,-0.55,-26,[0,0.28,0]); sungai.castShadow=false; sungai.material.userData.lantai=1;
    for (const [x,z,s] of [[-13,-18,9],[12,-22,10],[-15,-34,12],[14,-38,12]]) bola(g,S('','#3f7350',0.95),x,-0.7,z,s,s*0.26,s*0.5);
    awanGelap(g,'#2c3550',6); bintang(g,24); pohonTepi(g); gab(g); }
  { const g=pr('setPerahuMalam'); danau(g,'#10294a',24); dek(g); gunung(g,-18,-48,15,'#22384e'); gunung(g,18,-50,16,'#1c3044');
    awanGelap(g,'#232c46',7); bintang(g,30); bulan(g,-12,12,-48); pohonTepi(g); gab(g); }
  { const g=pr('setSatelit'); danau(g,'#0d2242',10); dek(g,'seng','#3a4656','#7ee2ff'); bintang(g,70); bulan(g,13,12.5,-50);
    bola(g,S('','#2a7ab0',0.6),0,-16,-58,26,15,8); bola(g,S('','#5f9e52',0.85),-8,-8.5,-52,9,4.5,4); bola(g,S('','#e8cf8a',0.85),7,-9.5,-54,7,3.6,3.5);
    const sat=G(-1.9,5.4,-14,g); sat.scale.setScalar(1.15); sat.rotation.z=0.25;
    K(sat,1.5,1.1,1.1,S('','#c8d2dc',0.35,{m:0.5}),0,0,0);
    for (const sx of [-1,1]) { K(sat,3.4,0.08,1.5,S('','#2456a8',0.3,{m:0.4,em:'#2456a8',ei:0.25}),sx*2.6,0,0);
      for (let i=0;i<3;i++) K(sat,0.08,0.1,1.5,S('','#7ee2ff',0.4),sx*(1.6+i*1.0),0.02,0); }
    add(cy(0.5,0.16,0.7,32),S('','#eef6fb',0.4,{m:0.3}),0,-0.85,0,sat); gab(sat);
    awanGelap(g,'#2c3550',4); gab(g); }
  { const g=pr('setHotspot');
    const peta=K(g,150,0.1,120,S('','#7fb6d9',0.7),0,-0.62,-55); peta.castShadow=false;
    for (const [x,z,sx,sz] of [[-16,-36,11,7],[2,-30,8,6],[16,-38,12,7],[-6,-52,9,6],[14,-56,8,5]]) {
      bola(g,S('','#e8cf8a',0.9),x,-0.56,z,sx,0.22,sz); bola(g,S('','#5f9e52',0.9),x,-0.46,z,sx*0.82,0.22,sz*0.82); }
    const ring=add(tor(3.2,0.22),S('','#ffd92e',0.35,{em:'#ffd92e',ei:1.2}),-4.8,-0.3,-25,g,[Math.PI/2,0,0]); ring.castShadow=false;
    const pin=G(-4.8,0,-25,g); bola(pin,S('','#e02a1e',0.4,{em:'#e02a1e',ei:0.6}),0,4.2,0,1.35,1.35,1.35);
    add(cy(0.05,0.85,2.8,32),S('','#e02a1e',0.45),0,2.0,0,pin); bola(pin,S('','#ffffff',0.5),0,4.2,1.15,0.52,0.52,0.3); gab(pin);
    dek(g,'kayu','#8a6238','#ffd92e'); gab(g); }
  { const g=pr('setKalenderMalam'); danau(g,'#14365e',18); dek(g); kalender(g,1.55,-7.4,0.5,'300 MALAM','BULAN','#2456a8');
    bulan(g,-11,11.5,-46); bintang(g,44); awanGelap(g,'#2c3550',5); gunung(g,-18,-48,14,'#22384e'); gab(g); }
  { const g=pr('setAwanBadai'); danau(g,'#16345c',16); dek(g);
    for (const [x,y,z,s] of [[0,11,-30,9],[-7,9.5,-28,6.5],[7,9.8,-28,6.8],[0,13.5,-36,8]])
      bola(g,S('','#39466a',1,{tr:0.95}),x,y,z,s,2.2,3.2);
    bintang(g,18); gunung(g,-18,-48,14,'#22384e'); gunung(g,18,-48,14,'#22384e'); gab(g); }
  { const g=pr('setAndesDanau'); danau(g,'#2a5a86',20); dek(g,'kayu','#7a5c40','#ffb070');
    gunung(g,-15,-40,16,'#4a5e78',1); gunung(g,15,-42,17,'#42566e',1); gunung(g,-6,-52,19,'#3c4f66',1); gunung(g,8,-54,18,'#465a72',1);
    bola(g,S('','#ffb070',0.4,{em:'#ff9a4a',ei:1.6}),0,6.5,-56,3.2,3.2,0.8);
    for (let i=0;i<8;i++) bola(g,S('','#ffffff',0.5,{tr:0.55,em:'#ffd9a6',ei:0.4}),-14+i*4,-0.5,-9-(i%3)*4,1.5,0.07,0.3);
    pohonTepi(g); gab(g); }
  { const g=pr('setLerengMalam'); danau(g,'#1a4470',22); dek(g);
    gunung(g,-14,-40,16,'#5a7aa8',1); gunung(g,14,-42,17,'#52709e',1); gunung(g,0,-54,19,'#4a6894',1);
    bintang(g,52); bulan(g,12,12,-48);
    for (let i=0;i<6;i++) bola(g,S('','#ffd9a6',0.45,{tr:0.6,em:'#ffb070',ei:0.7}),-10+i*4,-0.48,-8-(i%2)*5,1.8,0.08,0.35);
    gab(g); }
  { const g=pr('setPanahAngin'); danau(g,'#17406e',18); dek(g);
    gunung(g,-16,-44,15,'#3c4f66',1); gunung(g,16,-44,15,'#3c4f66',1);
    panah(g,-4.4,4.7,-14,0,'#7ee2ff'); panah(g,4.4,4.7,-14,Math.PI,'#ffd92e'); panah(g,0,6.6,-19,-Math.PI/2,'#7ee2a8');
    bintang(g,36); awanGelap(g,'#2c3550',4); gab(g); }
  { const g=pr('setUdaraNaik'); danau(g,'#1a4470',20); dek(g);
    for (let i=0;i<9;i++) { const a=i*0.85; bola(g,S('','#eaf6ff',0.9,{tr:0.55}),0.8+Math.sin(a)*1.2,1.2+i*0.85,-17,1.1+i*0.11,0.65,0.9); }
    for (const sx of [-1,1]) panah(g,sx*3.9,3.0,-13,sx>0?Math.PI:0,'#7ee2ff');
    gunung(g,-17,-46,15,'#3c4f66',1); gunung(g,17,-46,15,'#3c4f66',1); bintang(g,32); gab(g); }
  { const g=pr('setAwanBaru'); danau(g,'#14365e',20); dek(g);
    for (const [x,y,z,s] of [[0,10.5,-28,8.5],[-6.5,9,-26,6],[6.5,9.2,-26,6.2],[0,13,-34,7.5]])
      bola(g,S('','#46568e',1,{tr:0.95}),x,y,z,s,2.1,3.0);
    
    bintang(g,24); gunung(g,-18,-48,14,'#22384e'); gunung(g,18,-48,14,'#22384e'); gab(g); }
  { const g=pr('setSiklusMalam'); danau(g,'#14365e',18); dek(g); bulan(g,-10,11.5,-46); jamBesar(g,1.85,-6.8,0.8);
    for (let i=0;i<6;i++) { const a=i/6*Math.PI*2; bola(g,S('','#39466a',1,{tr:0.85}),Math.cos(a)*9,10.5+Math.sin(a)*2.2,-34,3.6,1.2,2.0); }
    bintang(g,48); gunung(g,17,-48,15,'#22384e'); gab(g); }
  { const g=pr('setLangitKosong'); danau(g,'#2a5a86',8); dek(g,'kayu','#8a6f52','#e8e2d4');
    kalender(g,1.55,-7.4,0.5,'2010','JAN-APR','#2c5e8a');
    gunung(g,-16,-44,15,'#5a7a8a'); gunung(g,16,-46,16,'#52707e');
    bola(g,S('','#fff2c8',0.45,{em:'#ffe9a8',ei:1.2}),-11,11,-50,2.2,2.2,0.7); gab(g); }
  { const g=pr('setKemarau');
    const tanah=K(g,170,0.12,115,S('soil','#c2a06a',0.95,{ns:2.2}),0,-0.61,-58); tanah.castShadow=false; tanah.material.userData.lantai=1;
    bola(g,S('','#7fb6d9',0.5),0,-0.52,-30,13,0.16,6);
    for (let i=0;i<26;i++) K(g,1.6+rnd(i,3)*2.4,0.05,0.14,S('','#6e5230',0.95),-20+rnd(i,4)*40,-0.52,-6-rnd(i,5)*26,[0,rnd(i,6)*3,0]);
    dek(g,'tanah','#b08a5c','#e8b23a');
    bola(g,S('','#ffd92e',0.4,{em:'#ffb92e',ei:2.0}),-10,12,-50,3.4,3.4,0.8);
    gunung(g,-17,-48,15,'#8a7a5e'); gunung(g,17,-48,15,'#7d6e56');
    for (const [x,z] of [[-4.8,-6],[5.0,-5.4]]) { add(cy(0.14,0.22,2.6),S('kayu','#6e5230',0.95),x,1.3,z,g);
      for (const r of [-0.8,-0.35,0.4,0.85]) add(cy(0.05,0.09,1.7),S('kayu','#6e5230',0.95),x+Math.sin(r)*0.7,2.9,z,g,[0,0,r]); }
    gab(g); }
  { const g=pr('setKilatanKembali'); danau(g,'#14365e',22); dek(g);
    gunung(g,-16,-44,15,'#2e4a5e',1); gunung(g,16,-46,16,'#2a4256',1); gunung(g,0,-56,18,'#243a4e',1);
    awanGelap(g,'#2c3550',6); bintang(g,36); bulan(g,12,12,-48); pohonTepi(g); gab(g); }
}
