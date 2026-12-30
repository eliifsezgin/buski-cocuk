// ============================================
// SU KÂŞİFLERİ — Sesler
// Ses dosyası yok: çalgılar, doğa ve efektler Web Audio ile o anda üretilir.
//  • Her yerin kendi müziği var; ezgi her turda yeniden kurulur, aynı döngü dönmez.
//  • Efektler o yerin gamına uyar ve her seferinde biraz değişir.
//  • Konuşma, cihazdaki en doğal Türkçe sesle cümle cümle okunur.
// Kullanıcı sayfaya dokunmadan hiçbir ses başlamaz.
// ============================================
window.SuSes = (function () {
  const ANAHTAR = 'su-kasifleri-ses', SEVIYE = .8;
  let acik = true;
  try { acik = localStorage.getItem(ANAHTAR) !== 'off'; } catch (e) { /* gizli pencere */ }
  let c = null, ana = null, gurultu = null, yanki = null, fx = null, ortam = null, ortamAdi = null, dokundu = false;
  const KISI = () => window.SuKar?.KISILER || {};
  const R = (a, b) => a + Math.random() * (b - a), RI = (a, b) => Math.floor(R(a, b + 1)), sec = (l) => l[Math.floor(Math.random() * l.length)], sans = (p) => Math.random() < p;
  const hz = (m) => 440 * 2 ** ((m - 69) / 12);

  /* ---------- Temel ---------- */
  function hatKur(kuru, islak) { const h = { kuru: c.createGain(), islak: c.createGain() }; h.kuru.gain.value = kuru; h.islak.gain.value = islak; h.kuru.connect(ana); h.islak.connect(yanki); return h; }
  function baglam() {
    if (!c) {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
      c = new AC(); ana = c.createGain(); ana.gain.value = .9;
      const sinir = c.createDynamicsCompressor(); sinir.threshold.value = -14; sinir.ratio.value = 5; sinir.attack.value = .004; sinir.release.value = .22; ana.connect(sinir).connect(c.destination);
      // Pembe gürültü: iki kanallı ve uzun, tekrarı duyulmaz
      gurultu = c.createBuffer(2, c.sampleRate * 9, c.sampleRate);
      for (let k = 0; k < 2; k++) { const d = gurultu.getChannelData(k), n = d.length, B = 9000; let a = 0, b = 0, e = 0; for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; a = .997 * a + w * .03; b = .985 * b + w * .075; e = .95 * e + w * .15; d[i] = (a + b + e + w * .05) * .6; } for (let i = 0; i < B; i++) { const t = i / B; d[i] = d[i] * Math.sqrt(t) + d[n - B + i] * Math.sqrt(1 - t); } }
      // Yankı: yumuşayarak sönen oda
      yanki = c.createConvolver(); const s = c.sampleRate * 2.4 | 0, y = c.createBuffer(2, s, c.sampleRate);
      for (let k = 0; k < 2; k++) { const d = y.getChannelData(k); let l = 0; for (let i = 0; i < s; i++) { const t = i / s, m = .75 - t * .62; l += ((Math.random() * 2 - 1) - l) * m; d[i] = l * (1 - t) ** 3.2 * Math.min(1, i / 500); } }
      yanki.buffer = y; const yc = c.createGain(); yc.gain.value = .9; yanki.connect(yc).connect(ana);
      fx = hatKur(.85, .22);
    }
    if (c.state === 'suspended' && !document.hidden) c.resume();
    return c;
  }
  // Sesin sahnedeki yeri: pan -1…1, uzak 0…1 (uzaktaki ses kısık ve yankılıdır)
  function yerlestir(dugum, hat, pan, uzak) {
    const u = uzak || 0, k = c.createGain(), i = c.createGain(); k.gain.value = 1 - u * .75; i.gain.value = .35 + u * .9; let s = dugum;
    if (c.createStereoPanner) { s = c.createStereoPanner(); s.pan.value = pan || 0; dugum.connect(s); }
    s.connect(k).connect(hat.kuru); s.connect(i).connect(hat.islak);
  }
  function zarf(g, t, ses, giris, sure) { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(ses, t + giris); g.gain.setTargetAtTime(0, t + giris, Math.max(.01, (sure - giris) / 4.5)); }
  function osil(f, t, sure, ses, giris, hedef, tur, f2) {
    const o = c.createOscillator(), g = c.createGain(); o.type = tur || 'sine'; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + sure * .8);
    zarf(g, t, ses, giris, sure); o.connect(g).connect(hedef); o.start(t); o.stop(t + sure + .15); return o;
  }
  // f: [[an 0…1, frekans]…] — süzgeç ses boyunca bu yolu izler
  function hisir(t, sure, ses, yol, o) {
    o = o || {}; const s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain(), hat = o.hat || fx; s.buffer = gurultu; s.loop = true; s.playbackRate.value = o.hiz || 1;
    b.type = o.tur || 'bandpass'; b.Q.value = o.q ?? .7; b.frequency.setValueAtTime(yol[0][1], t); yol.slice(1).forEach(([k, f]) => b.frequency.exponentialRampToValueAtTime(f, t + k * sure));
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(ses, t + sure * (o.tepe ?? .25)); g.gain.setTargetAtTime(0, t + sure * (o.tepe ?? .25), sure * (1 - (o.tepe ?? .25)) / 4);
    const alt = c.createBiquadFilter(); alt.type = 'highpass'; alt.frequency.value = o.hat ? 150 : 60; s.connect(b).connect(alt).connect(g); yerlestir(g, hat, o.pan, o.uzak); s.start(t, Math.random() * 8); s.stop(t + sure * 1.25);
  }

  /* ---------- Çalgılar: (nota, başlangıç, güç, süre, hat, pan) ---------- */
  const telBellek = {};
  function tel(m) { // çekilen tel (Karplus–Strong)
    if (telBellek[m]) return telBellek[m]; const N = c.sampleRate * 2.2 | 0, p = c.sampleRate / hz(m), P = Math.floor(p), b = c.createBuffer(1, N, c.sampleRate), d = b.getChannelData(0), h = new Float32Array(P); let l = 0;
    for (let i = 0; i < P; i++) { l += ((Math.random() * 2 - 1) - l) * .42; h[i] = l; } let i0 = 0, once = 0; const sonum = .9965 - Math.max(0, m - 60) * .00006;
    for (let i = 0; i < N; i++) { const a = h[i0], y = (a * .55 + once * .45) * sonum; once = a; h[i0] = y; d[i] = a * 1.5; i0 = (i0 + 1) % P; }
    for (let i = 0; i < 2000; i++) d[N - 1 - i] *= i / 2000; telBellek[m] = { b, oran: (P + .45) / p }; return telBellek[m];
  }
  const CALGI = {
    ukulele(m, t, v, s, h, p) { const { b, oran } = tel(m), k = c.createBufferSource(), g = c.createGain(), f = c.createBiquadFilter(); k.buffer = b; k.playbackRate.value = oran; f.type = 'lowpass'; f.frequency.value = 2200 + v * 5200; g.gain.setValueAtTime(v * .95, t); g.gain.setTargetAtTime(0, t + Math.max(.25, s), .12); k.connect(f).connect(g); yerlestir(g, h, p, .1); k.start(t); k.stop(t + 2.2); },
    marimba(m, t, v, s, h, p) { const g = c.createGain(), f = hz(m); osil(f, t, .95, v * .5, .003, g); osil(f * 3.93, t, .2, v * .13, .002, g); osil(f * 9.5, t, .06, v * .05, .001, g); yerlestir(g, h, p, .12); },
    kalimba(m, t, v, s, h, p) { const g = c.createGain(), f = hz(m); osil(f, t, 1.7, v * .42, .003, g); osil(f * 2.01, t, .7, v * .08, .003, g); osil(f * 5.42, t, .14, v * .1, .001, g); osil(f * 1.003, t, 1.4, v * .12, .003, g); yerlestir(g, h, p, .22); },
    kutu(m, t, v, s, h, p) { const g = c.createGain(), f = hz(m + 12); osil(f, t, 2.4, v * .24, .002, g); osil(f * 2, t, 1.1, v * .07, .002, g); osil(f * 4.07, t, .35, v * .06, .001, g); osil(f * 6.8, t, .07, v * .04, .001, g); yerlestir(g, h, p, .35); },
    bas(m, t, v, s, h, p) { const g = c.createGain(), f = hz(m); osil(f, t, Math.max(.5, s), v * .55, .012, g); osil(f * 2, t, .35, v * .13, .008, g, 'triangle'); yerlestir(g, h, p, 0); },
    flut(m, t, v, s, h, p) {
      const g = c.createGain(), f = hz(m), o = c.createOscillator(), o2 = c.createOscillator(), g2 = c.createGain(), tl = c.createOscillator(), tg = c.createGain(); s = Math.max(.22, s * .94);
      o.frequency.setValueAtTime(f * .985, t); o.frequency.linearRampToValueAtTime(f, t + .07); o2.frequency.value = f * 2; g2.gain.value = .16; tl.frequency.value = R(4.6, 5.4); tg.gain.setValueAtTime(0, t); tg.gain.linearRampToValueAtTime(f * .006, t + Math.min(.5, s)); tl.connect(tg); tg.connect(o.frequency); tg.connect(o2.frequency);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * .3, t + .06); g.gain.linearRampToValueAtTime(v * .23, t + s * .7); g.gain.setTargetAtTime(0, t + s, .07); o.connect(g); o2.connect(g2).connect(g); [o, o2, tl].forEach((x) => { x.start(t); x.stop(t + s + .5); });
      yerlestir(g, h, p, .35); hisir(t, .16, v * .09, [[0, f * 2], [1, f * 3]], { hat: h, pan: p, q: 2.5 });
    },
    yastik(m, t, v, s, h, p) { const g = c.createGain(), f = c.createBiquadFilter(); f.type = 'lowpass'; f.Q.value = .4; f.frequency.setValueAtTime(420, t); f.frequency.linearRampToValueAtTime(1100, t + s * .5); f.frequency.linearRampToValueAtTime(420, t + s * 1.2); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * .17, t + s * .4); g.gain.setTargetAtTime(0, t + s * .85, s * .16); [-6, 5].forEach((d) => { const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = hz(m); o.detune.value = d; o.connect(f); o.start(t); o.stop(t + s * 1.9); }); f.connect(g); yerlestir(g, h, p, .5); }
  };

  /* ---------- Müzik: her yerin tınısı, gamı ve hızı; ezgiyi o anda kurar ---------- */
  const MAJ = [0, 2, 4, 5, 7, 9, 11], LID = [0, 2, 4, 6, 7, 9, 11], DOR = [0, 2, 3, 5, 7, 9, 10];
  const MUZIK = {
    deniz: { ton: 62, gam: MAJ, hiz: 92, olcu: 4, ezgi: ['marimba', 'flut'], eslik: 'ukulele', bicim: 'tara', yol: [[0, 4, 5, 3], [0, 3, 0, 4], [5, 3, 0, 4]], ses: 0.8 },
    derin: { ton: 57, gam: LID, hiz: 58, olcu: 4, ezgi: ['kutu', 'kalimba'], eslik: 'yastik', bicim: 'uzun', yol: [[0, 1, 0, 5], [0, 4, 1, 0]], ses: .8, seyrek: .45 },
    selale: { ton: 67, gam: MAJ, hiz: 80, olcu: 4, ezgi: ['flut', 'kalimba'], eslik: 'ukulele', bicim: 'kir', yol: [[0, 5, 3, 4], [0, 2, 3, 0], [3, 0, 1, 4]], ses: 0.85 },
    atolye: { ton: 60, gam: MAJ, hiz: 116, olcu: 4, sallan: .62, ezgi: ['marimba', 'marimba', 'kalimba'], eslik: 'ukulele', bicim: 'zipla', bas: true, yol: [[0, 5, 1, 4], [0, 0, 3, 4], [3, 4, 0, 5]], ses: 0.95 },
    kutuphane: { ton: 65, gam: MAJ, hiz: 84, olcu: 3, ezgi: ['kutu'], eslik: 'ukulele', bicim: 'vals', yastik: true, yol: [[0, 5, 1, 4], [0, 3, 0, 4], [5, 2, 3, 4]], ses: 0.85, seyrek: .75 },
    lab: { ton: 62, gam: DOR, hiz: 98, olcu: 4, ezgi: ['kalimba', 'marimba'], eslik: 'marimba', bicim: 'merak', yol: [[0, 3, 0, 6], [0, 2, 3, 0], [5, 6, 0, 3]], ses: 1.05 },
    aksam: { ton: 55, gam: MAJ, hiz: 70, olcu: 4, ezgi: ['flut', 'kutu'], eslik: 'ukulele', bicim: 'kir', yol: [[0, 2, 3, 4], [5, 3, 0, 4], [0, 5, 3, 0]], ses: 0.85, seyrek: .7 },
    oda: { ton: 64, gam: MAJ, hiz: 88, olcu: 4, ezgi: ['kalimba', 'kutu'], eslik: 'ukulele', bicim: 'kir', yastik: true, yol: [[0, 3, 5, 4], [0, 4, 3, 0], [1, 4, 0, 5]], ses: 0.85 }
  };
  // Vuruş kalıpları: [başlangıç, süre]
  const RITIM = { 4: [[[0, 1], [1, 1], [2, 2]], [[0, 1.5], [1.5, .5], [2, 1], [3, 1]], [[0, .5], [.5, .5], [1, 1], [2, 1.5]], [[.5, .5], [1, .5], [1.5, .5], [2, 2]], [[0, 1], [1.5, .5], [2, .5], [2.5, 1.5]], [[0, 3]], [[0, .5], [1, .5], [2, .5], [2.5, .5], [3, 1]]], 3: [[[0, 1], [1, 1], [2, 1]], [[0, 2], [2, 1]], [[0, 1.5], [1.5, .5], [2, 1]], [[0, 3]], [[0, .5], [.5, .5], [1, 2]]] };
  function calar(o, M) {
    const vur = 60 / M.hiz, gamda = (d, kok) => kok + M.gam[((d % 7) + 7) % 7] + 12 * Math.floor(d / 7); let olcu = 0, tur = null, sonraki = c.currentTime + 1.2;
    const cumle = () => { const l = []; let d = RI(2, 6); for (let i = 0; i < 2; i++) { l.push(sec(RITIM[M.olcu]).map(([b, s]) => { const e = d; d += sec([-2, -1, -1, 1, 1, 2, 0]); if (d < 0) d = 1; if (d > 10) d = 8; return { b, s, d: e, var: !M.seyrek || sans(M.seyrek) }; })); } return l; };
    // Bir tur: A A' B A' (8 ölçü) ve ardından ezginin sustuğu bir nefes; sonra her şey yeniden seçilir
    const yeniTur = () => { const A = cumle(), B = cumle(); return { kok: M.ton + sec([0, 0, 0, 2, -3]), yol: sec(M.yol), e: sec(M.ezgi), ol: [A[0], A[1], A[0], B[1], B[0], B[1], A[0], A[1]], nefes: RI(2, 5), guc: R(.8, 1) }; };
    const zaman = (t, b) => { if (M.sallan && b % 1 === .5) b += M.sallan - .5; return t + b * vur + R(0, .012); };
    function olcuYaz(t) {
      if (!tur || olcu >= tur.ol.length + tur.nefes) { tur = yeniTur(); olcu = 0; } const dr = tur.yol[olcu % 4], kok = tur.kok, ak = [0, 2, 4].map((k) => gamda(dr + k, kok - 12)), h = o.muzik, nefes = olcu >= tur.ol.length, g = M.ses * (nefes ? .75 : 1), U = M.olcu * vur, E = CALGI[M.eslik];
      const vurgu = (m, b, v, s) => E(m, zaman(t, b), v * g * R(.8, 1.1), s * vur, h, R(-.45, -.15));
      if (M.bicim === 'uzun') { if (olcu % 2 === 0) ak.concat(gamda(dr + 8, kok - 12)).forEach((m, i) => E(m, t, .8 * g, U * 2, h, (i - 1.5) * .4)); }
      if (M.bicim === 'kir') { const s = sec([[0, 1, 2, 3, 2, 1, 2, 1], [0, 2, 1, 2, 3, 2, 1, 2], [0, 1, 2, 1, 3, 1, 2, 1]]), n = [...ak, ak[0] + 12]; s.forEach((k, i) => { if (i && sans(.14)) return; vurgu(n[k], i / 2, i % 4 ? .3 : .44, .9); }); }
      if (M.bicim === 'tara') [[0, 1], [1, .7], [1.5, .5], [2.5, .55], [3, .8]].forEach(([b, v], j) => { if (j && sans(.12)) return; (j % 2 ? [...ak].reverse() : ak).concat(j ? [] : ak[0] + 12).forEach((m, i) => E(m, zaman(t, b) + i * .016, .32 * v * g, vur, h, -.25)); });
      if (M.bicim === 'zipla') [.5, 1.5, 2.5, 3.5].forEach((b) => { if (sans(.1)) return; ak.forEach((m, i) => E(m + (i ? 0 : 12), zaman(t, b) + i * .01, .27 * g, .22, h, -.3)); });
      if (M.bicim === 'vals') { vurgu(ak[0], 0, .42, 2); [1, 2].forEach((b) => [ak[1], ak[2]].forEach((m) => vurgu(m, b, .24, .8))); }
      if (M.bicim === 'merak') [0, .5, 1.5, 2, 3].forEach((b, i) => { if (i && sans(.2)) return; vurgu([ak[0], ak[2], ak[1], ak[0] + 12, ak[2]][i] - (i === 0 ? 12 : 0), b, i ? .3 : .5, .5); });
      if (M.bas) [[0, 0], [2, 4]].forEach(([b, k]) => CALGI.bas(gamda(dr + k, kok - 24), zaman(t, b), .55 * g, vur * 1.2, h, 0));
      if (M.yastik && olcu % 2 === 0) ak.forEach((m, i) => CALGI.yastik(m, t, .42 * g, U * 2, h, (i - 1) * .5));
      if (!nefes) {
        const son = olcu === 7, nt = tur.ol[olcu]; nt.forEach((n, i) => {
          if (!n.var && i) return; let d = n.d; if (n.b === 0 || (son && i === nt.length - 1)) { const a = [0, 2, 4, 7, 9].map((k) => k + dr % 7); d = a.reduce((x, y) => (Math.abs(y - d) < Math.abs(x - d) ? y : x)); } if (olcu === 2 || olcu === 6) d += i === nt.length - 1 ? 1 : 0;
          const m = gamda(d, kok), v = .62 * tur.guc * M.ses * (n.b % 2 ? .82 : 1) * R(.85, 1.1), z = zaman(t, n.b); CALGI[tur.e](m, z, v, n.s * vur, h, .22); if (sans(.08) && n.s >= 1) CALGI[tur.e](gamda(d + 1, kok), z - .07, v * .5, .1, h, .22);
          if (tur.e !== 'flut' && olcu > 3 && n.b === 0) CALGI[tur.e](gamda(d - 2, kok), z, v * .5, n.s * vur, h, .35);
        });
      } else if (sans(.3)) CALGI[tur.e](gamda(sec([4, 7, 9]) + dr % 7, kok), zaman(t, sec([1, 2])), .32 * M.ses, vur, h, R(-.5, .5));
      olcu++; return U;
    }
    (function dongu() { if (ortam !== o) return; if (!document.hidden && c.state === 'running') { if (sonraki < c.currentTime) sonraki = c.currentTime + .1; while (sonraki < c.currentTime + 1.2) sonraki += olcuYaz(sonraki); } o.sayac = o.sayac.slice(-12); o.sayac.push(setTimeout(dongu, 350)); })();
  }

  /* ---------- Doğa ---------- */
  function yatak(o, f, q, tur, ses, salinim) { // sürekli zemin; iki ayrı hızda salınır, düz bir uğultuya dönüşmez
    const s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain(); s.buffer = gurultu; s.loop = true; b.type = tur; b.frequency.value = f; b.Q.value = q; g.gain.value = ses; const alt = c.createBiquadFilter(); alt.type = 'highpass'; alt.frequency.value = 170; s.connect(b).connect(alt).connect(g).connect(o.doga.kuru); s.start(0, Math.random() * 8); o.dugum.push(s);
    [[R(.05, .09), .5], [R(.13, .23), .3]].forEach(([h, k]) => { const l = c.createOscillator(), a = c.createGain(), a2 = c.createGain(); l.frequency.value = h; a.gain.value = ses * salinim * k; a2.gain.value = f * .3 * k; l.connect(a).connect(g.gain); l.connect(a2).connect(b.frequency); l.start(); o.dugum.push(l); });
  }
  function arada(o, enAz, enCok, is, ilk) { (function sonra(ms) { const s = setTimeout(() => { o.uzun.delete(s); if (ortam !== o) return; if (!document.hidden && c.state === 'running') is(o.doga, c.currentTime + .05); sonra(R(enAz, enCok)); }, ms); o.uzun.add(s); })(ilk ?? R(enAz * .3, enCok * .6)); }
  // Kabarcık/damla: su içindeki hava gibi, sönerken incelen tek tını
  function kabar(t, f, v, hat, pan, uzak) { const g = c.createGain(), s = R(.05, .11) * (700 / f) ** .4; osil(f, t, s * 2.4, v, .002, g, 'sine', f * R(1.25, 1.9)); yerlestir(g, hat, pan, uzak); }
  const kabarSuru = (h, t, n, v, fa, fb, uzak) => { const p = R(-.6, .6); let z = t; for (let i = 0; i < n; i++) { kabar(z, R(fa, fb), v * R(.4, 1), h, Math.max(-1, Math.min(1, p + R(-.2, .2))), uzak ?? .3); z += R(.03, .16); } };
  const dalga = (h, t, v) => { const s = R(4.5, 7.5), p = R(-.5, .5); hisir(t, s, v, [[0, 220], [.42, R(900, 1500)], [1, 260]], { hat: h, pan: p, tur: 'lowpass', q: .3, tepe: .42 }); hisir(t + s * .38, s * .75, v * .32, [[0, 5200], [1, 1900]], { hat: h, pan: p * .5, q: .5, tepe: .12 }); };
  const cik = (h, t, f1, f2, s, v, p, u, tit) => { const o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + s); if (tit) { const l = c.createOscillator(), a = c.createGain(); l.frequency.value = tit; a.gain.value = f1 * .05; l.connect(a).connect(o.frequency); l.start(t); l.stop(t + s + .1); } g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + s * .25); g.gain.linearRampToValueAtTime(v * .8, t + s * .7); g.gain.linearRampToValueAtTime(0, t + s); o.connect(g); yerlestir(g, h, p, u); o.start(t); o.stop(t + s + .05); };
  const KUS = [ // ötleğen, guguk, baştankara, karatavuk
    (h, t, p, u) => { const f = R(3000, 3900), n = RI(5, 11); for (let i = 0; i < n; i++) cik(h, t + i * .085, f * (1 + (i % 2) * .12), f * .86, .06, .05, p, u); },
    (h, t, p, u) => { const f = R(620, 700); for (let k = 0; k < RI(1, 3); k++) { cik(h, t + k * 1.25, f * 1.03, f, .26, .11, p, .7); cik(h, t + k * 1.25 + .42, f * .82, f * .79, .4, .11, p, .7); } },
    (h, t, p, u) => { const f = R(3300, 4200); for (let k = 0; k < RI(2, 4); k++) { cik(h, t + k * .42, f, f * .97, .13, .05, p, u); cik(h, t + k * .42 + .18, f * .76, f * .74, .15, .05, p, u); } },
    (h, t, p, u) => { let z = t; for (let k = 0; k < RI(4, 7); k++) { const f = R(1700, 2900), s = R(.1, .28); cik(h, z, f, f * R(.75, 1.4), s, .055, p, u, sans(.3) ? R(18, 30) : 0); z += s + R(.02, .12); } }
  ];
  const kus = (h, t) => { const p = R(-.9, .9), u = R(.25, .85), k = sec(KUS); k(h, t, p, u); if (sans(.35)) sec(KUS)(h, t + R(1.2, 2.4), -p, .85); };
  const marti = (h, t) => { const p = R(-.8, .8), n = RI(1, 5), u = R(.45, .85), b = R(.9, 1.15); let z = t; for (let i = 0; i < n; i++) { const s = i ? R(.2, .34) : R(.4, .7), g = c.createGain(), f = c.createBiquadFilter(), o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(700 * b, z); o.frequency.linearRampToValueAtTime(1250 * b, z + s * .25); o.frequency.linearRampToValueAtTime(860 * b, z + s); f.type = 'bandpass'; f.Q.value = 1.6; f.frequency.value = 2100; g.gain.setValueAtTime(0, z); g.gain.linearRampToValueAtTime(.075, z + s * .2); g.gain.linearRampToValueAtTime(0, z + s); o.connect(f).connect(g); yerlestir(g, h, p, u); o.start(z); o.stop(z + s + .05); z += s + R(.05, .16); } };
  const balina = (h, t) => { const p = R(-.6, .6), f = R(110, 170); let z = t; for (let i = 0; i < RI(1, 3); i++) { const s = R(1.3, 2.6), a = f * R(.9, 1.3), b = a * sec([1.5, 1.9, .7, 2.3]); [1, 2, 3].forEach((k) => cik(h, z, a * k, b * k, s, .11 / k ** 1.4, p, .85, k === 1 ? 5 : 0)); z += s + R(.2, .8); } };
  const cirak = (h, t) => { const p = R(-.9, .9), f = R(3900, 4700), n = RI(3, 8), u = R(.3, .7); for (let k = 0; k < n; k++) for (let i = 0; i < 3; i++) osilTek(h, f, t + k * R(.3, .34) + i * .045, .035, .024, p, u); };
  const osilTek = (h, f, t, s, v, p, u) => { const g = c.createGain(); osil(f, t, s, v, .006, g); yerlestir(g, h, p, u); };
  const baykus = (h, t) => { const p = R(-.8, .8); [[0, .28], [.5, .16], [.74, .5]].forEach(([g, s]) => cik(h, t + g, 400, 360, s, .1, p, .85)); };
  const kurbaga = (h, t) => { const p = R(-.8, .8), f = R(170, 260); for (let k = 0; k < RI(2, 4); k++) for (let i = 0; i < 5; i++) { const g = c.createGain(); osil(f, t + k * .5 + i * .028, .05, .06, .004, g, 'triangle', f * 1.25); yerlestir(g, h, p, .5); } };
  const canlar = (h, t) => { const p = R(-.5, .5); let z = t; for (let i = 0; i < RI(3, 7); i++) { const f = hz(sec([76, 79, 81, 84, 86, 88])); osilTek(h, f, z, 2.2, .035, p + R(-.3, .3), .5); osilTek(h, f * 2.76, z, .8, .012, p, .5); z += R(.06, .4); } };
  const YER = {
    deniz: (o) => { yatak(o, 420, .3, 'lowpass', .07, .5); arada(o, 4200, 8200, (h, t) => dalga(h, t, R(.2, .38)), 100); arada(o, 9000, 21000, marti, 5000); arada(o, 5000, 12000, (h, t) => kabarSuru(h, t, RI(3, 8), .06, 500, 1300)); },
    derin: (o) => { yatak(o, 320, .5, 'lowpass', .16, .6); arada(o, 2200, 6500, (h, t) => kabarSuru(h, t, RI(3, 11), .1, 260, 900, .45)); arada(o, 14000, 28000, balina, 7000); },
    selale: (o) => { yatak(o, 1500, .3, 'bandpass', .085, .35); yatak(o, 480, .4, 'lowpass', .06, .4); arada(o, 700, 2200, (h, t) => kabarSuru(h, t, RI(2, 6), .05, 700, 2200)); arada(o, 3000, 8500, kus, 2500); arada(o, 13000, 26000, kurbaga); },
    atolye: (o) => { arada(o, 9000, 19000, (h, t) => { for (let i = 0; i < RI(2, 5); i++) hisir(t + i * .34, .3, .09, [[0, i % 2 ? 1700 : 2900], [1, i % 2 ? 3000 : 1600]], { hat: h, pan: -.4, q: .9, tepe: .4 }); }); arada(o, 12000, 26000, (h, t) => kabarSuru(h, t, RI(2, 5), .07, 500, 1200)); },
    kutuphane: (o) => { yatak(o, 330, .5, 'lowpass', .07, .6); arada(o, 5000, 12000, (h, t) => kabarSuru(h, t, RI(3, 8), .06, 300, 900, .6)); arada(o, 24000, 48000, balina, 15000); },
    lab: (o) => { yatak(o, 2600, .4, 'bandpass', .018, .6); arada(o, 4500, 12000, kus, 3000); arada(o, 2500, 6500, (h, t) => kabarSuru(h, t, RI(1, 3), .1, 900, 2000)); arada(o, 7000, 15000, (h, t) => { for (let i = 0; i < RI(6, 14); i++) kabar(t + i * R(.05, .09), R(420, 760), .05, h, .5, .15); }); },
    aksam: (o) => { yatak(o, 380, .3, 'lowpass', .05, .5); arada(o, 5500, 10500, (h, t) => dalga(h, t, R(.13, .24)), 100); arada(o, 1700, 4200, cirak, 900); arada(o, 20000, 42000, baykus, 11000); },
    oda: (o) => { yatak(o, 380, .3, 'lowpass', .03, .5); arada(o, 7000, 13000, (h, t) => dalga(h, t, R(.08, .15)), 300); arada(o, 11000, 24000, canlar, 6000); arada(o, 24000, 45000, marti); }
  };
  const seviye = (o, v, hiz) => [[o.muzik, 1, .3], [o.doga, 1, .28]].forEach(([h, k, i]) => { h.kuru.gain.setTargetAtTime(k * v, c.currentTime, hiz); h.islak.gain.setTargetAtTime(i * v, c.currentTime, hiz); });
  function ortamDurdur() {
    if (!ortam) return; const o = ortam; ortam = null; o.sayac.concat([...o.uzun]).forEach(clearTimeout); seviye(o, 0, .3);
    setTimeout(() => { o.dugum.forEach((d) => { try { d.stop(); } catch (e) { /* durmuş */ } }); [o.muzik, o.doga].forEach((h) => { h.kuru.disconnect(); h.islak.disconnect(); }); }, 1800);
  }
  function ortamBaslat() {
    if (!acik || !dokundu || !ortamAdi || !YER[ortamAdi] || !baglam()) return; if (ortam && ortam.ad === ortamAdi) return; ortamDurdur();
    ortam = { ad: ortamAdi, muzik: hatKur(0, 0), doga: hatKur(0, 0), dugum: [], sayac: [], uzun: new Set() }; seviye(ortam, SEVIYE, .9); YER[ortamAdi](ortam); calar(ortam, MUZIK[ortamAdi]);
  }
  function yer(ad) { ortamAdi = ad; ortamBaslat(); }
  // Konuşma ve film sırasında müzik ve doğa kısılır
  function kis(kisik) { if (ortam) seviye(ortam, kisik ? SEVIYE * .2 : SEVIYE, .3); }

  /* ---------- Efektler: o yerin gamında, her seferinde biraz başka ---------- */
  const nota = (d) => { const M = MUZIK[ortamAdi] || MUZIK.deniz, P = [0, 1, 2, 4, 5]; let k = M.ton; while (k > 67) k -= 12; while (k < 60) k += 12; return k + M.gam[P[((d % 5) + 5) % 5]] + 12 * Math.floor(d / 5); };
  const EFEKT = {
    tik: (t) => { CALGI.marimba(nota(RI(3, 7)), t, .24, .1, fx, R(-.2, .2)); kabar(t, R(700, 1100), .05, fx, 0, .1); },
    kabarcik: (t) => kabarSuru(fx, t, RI(3, 5), .16, 380, 1000, .15),
    pop: (t) => { kabar(t, R(420, 760), .34, fx, R(-.4, .4), .05); hisir(t, .05, .2, [[0, 3800], [1, 1500]], { tepe: .05 }); },
    damla: (t) => { kabar(t, R(850, 1500), .24, fx, R(-.3, .3), .25); if (sans(.6)) kabar(t + R(.07, .12), R(1300, 2100), .1, fx, R(-.3, .3), .3); },
    sicrama: (t) => { hisir(t, .55, .6, [[0, 700], [.25, 3400], [1, 900]], { tepe: .08, q: .4 }); hisir(t, .3, .5, [[0, 500], [1, 120]], { tur: 'lowpass', tepe: .05 }); let z = t + .1; for (let i = 0; i < RI(9, 14); i++) { kabar(z, R(500, 2200), R(.05, .14), fx, R(-.7, .7), .25); z += R(.02, .075); } },
    dalis: (t) => { hisir(t, 1.1, .65, [[0, 3200], [.3, 1100], [1, 180]], { tur: 'lowpass', tepe: .12, q: .6 }); kabarSuru(fx, t + .22, 12, .16, 260, 900, .35); kabarSuru(fx, t + .5, 9, .1, 400, 1300, .5); },
    sayfa: (t) => { const p = R(-.2, .5); hisir(t, .34, .3, [[0, 1500], [.6, 4200], [1, 6000]], { pan: p, tepe: .55, q: .6 }); for (let i = 0; i < 7; i++) hisir(t + R(0, .32), R(.015, .04), R(.08, .24), [[0, R(2500, 6500)], [1, 2200]], { pan: p - i * .08, tepe: .1, q: 1.2 }); hisir(t + .33, .12, .34, [[0, 900], [1, 380]], { pan: -.2, tur: 'lowpass', tepe: .08 }); },
    basari: (t) => { sec([[0, 2, 3, 5, 7], [3, 5, 4, 5, 8], [0, 3, 2, 5, 5], [5, 4, 5, 7, 10]]).forEach((d, i) => { const z = t + i * .12 + (i === 4 ? .06 : 0); CALGI.marimba(nota(d), z, .5, .4, fx, -.15); CALGI.kutu(nota(d), z, .34, .6, fx, .25); }); [0, 2, 3, 5].forEach((d, i) => CALGI.ukulele(nota(d) - 12, t + .64 + i * .025, .5, 1.2, fx, 0)); },
    rozet: (t) => { [0, 2, 3, 5, 7, 8, 10].forEach((d, i) => CALGI.ukulele(nota(d), t + i * .055, .4 + i * .05, 1.4, fx, -.4 + i * .13)); [5, 7, 10].forEach((d) => { CALGI.kutu(nota(d), t + .5, .4, 1, fx, .2); CALGI.marimba(nota(d) - 12, t + .5, .4, 1, fx, -.2); }); for (let i = 0; i < 10; i++) osilTek(fx, hz(nota(RI(12, 19))), t + .55 + i * R(.05, .08), .7, .028, R(-.8, .8), .5); },
    dogru: (t) => { const d = RI(2, 4); CALGI.kalimba(nota(d), t, .5, .2, fx, -.1); CALGI.kalimba(nota(d + 2), t + .11, .55, .5, fx, .1); if (sans(.5)) CALGI.kutu(nota(d + 5), t + .22, .28, .5, fx, .2); },
    merak: (t) => { const d = RI(1, 3); CALGI.flut(nota(d), t, .5, .15, fx, 0); CALGI.flut(nota(d) - 1, t + .17, .4, .1, fx, 0); CALGI.flut(nota(d + 2), t + .32, .55, .32, fx, .1); },
    sihir: (t) => { const y = sans(.5) ? 1 : -1; for (let i = 0; i < 11; i++) CALGI.kutu(nota(y > 0 ? 3 + i : 13 - i), t + i * .045 + R(0, .015), .2 + i * .012, .8, fx, y * (-.6 + i * .12)); },
    kus: (t) => sec(KUS)(fx, t, R(-.4, .4), .2),
    kamera: (t) => { [[0, 3800], [.075, 2100]].forEach(([g, f]) => hisir(t + g, .035, .5, [[0, f], [1, f * .5]], { tepe: .05, q: 1.8 })); osilTek(fx, 190, t + .075, .06, .14, 0, 0); },
    firca: (t) => { const n = RI(1, 2); for (let i = 0; i <= n; i++) hisir(t + i * .17, .19, R(.13, .22), i % 2 ? [[0, 3400], [1, 1700]] : [[0, 1500], [1, 3200]], { tepe: .4, q: .8, pan: i % 2 ? .2 : -.2 }); },
    musluk: (t) => { osilTek(fx, 1250, t, .05, .05, 0, 0); osilTek(fx, 1870, t + .05, .06, .04, 0, 0); hisir(t, .32, .3, [[0, 2800], [1, 700]], { tepe: .05, q: .9 }); kabar(t + .36, 1100, .2, fx, 0, .2); kabar(t + .58, 1350, .13, fx, 0, .3); },
    balik: (t) => { kabarSuru(fx, t, 5, .16, 420, 1000, .2); cik(fx, t + .05, 300, 620, .16, .1, 0, .2, 9); }
  };
  let sonTik = 0;
  function efekt(ad) { if (!acik || !dokundu || !EFEKT[ad] || document.hidden) return; if (baglam()) try { if (ad === 'tik') { sonTik = c.currentTime; setTimeout(() => { if (sonTik >= 0) EFEKT.tik(c.currentTime + .005); }, 12); return; } sonTik = -1; EFEKT[ad](c.currentTime + .008); } catch (e) { /* ses yoksa sessiz */ } }

  /* ---------- Karakter mırıltısı: balon açılınca harflere göre ünlüler söyler ---------- */
  const UNLU = { a: [800, 1250], e: [520, 1900], ı: [380, 1450], i: [300, 2300], o: [480, 880], ö: [430, 1550], u: [330, 760], ü: [300, 1750] };
  const MIRIL = { damla: { f: 430, ara: .098, ses: .3, tur: 'triangle', oyn: 5 }, pofi: { f: 330, ara: .088, ses: .24, tur: 'sawtooth', oyn: 7 }, mavi: { f: 150, ara: .17, ses: .4, tur: 'sawtooth', oyn: 3 }, toska: { f: 205, ara: .15, ses: .32, tur: 'sawtooth', oyn: 3 }, citir: { f: 620, ara: .074, ses: .26, tur: 'triangle', oyn: 8 }, kasif: { f: 390, ara: .1, ses: .28, tur: 'triangle', oyn: 5 } };
  function mirilti(karakter, metin) {
    const M = MIRIL[karakter]; if (!M || !acik || !dokundu || !metin || okumaSonu || document.hidden || !baglam() || c.currentTime < mirilti.son) return; const l = [...metin.toLocaleLowerCase('tr')].filter((h) => UNLU[h] || h === ' ').join('').trim().slice(0, 17), soru = /\?\s*$/.test(metin), un = /!\s*$/.test(metin); let t = c.currentTime + .06; const n = l.replace(/ /g, '').length; let i = 0;
    for (const h of l) { if (h === ' ') { t += M.ara * .45; continue; } const y = i / Math.max(1, n - 1), s = M.ara * R(.8, 1.25), kay = (soru && y > .7 ? 5 * (y - .7) / .3 : -2.5 * y) + (un ? 2 : 0) + R(-.5, .5) * M.oyn, f = M.f * 2 ** (kay / 12), o = c.createOscillator(), g = c.createGain(), [a, b] = UNLU[h], bir = M.f > 300 ? 1.18 : 1;
      o.type = M.tur; o.frequency.setValueAtTime(f * .94, t); o.frequency.linearRampToValueAtTime(f * 1.04, t + s * .5); o.frequency.linearRampToValueAtTime(f * .97, t + s); [[a * bir, 1, 5], [b * bir, .55, 8]].forEach(([k, v, q]) => { const z = c.createBiquadFilter(), w = c.createGain(); z.type = 'bandpass'; z.frequency.value = k; z.Q.value = q; w.gain.value = v; o.connect(z).connect(w).connect(g); });
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(M.ses, t + s * .25); g.gain.linearRampToValueAtTime(M.ses * .7, t + s * .7); g.gain.linearRampToValueAtTime(0, t + s * 1.05); yerlestir(g, fx, 0, .08); o.start(t); o.stop(t + s * 1.1); t += s; i++; }
    mirilti.son = t + .15;
  }
  mirilti.son = 0;

  /* ---------- Sesli okuma ---------- */
  // Önce doğal (Edge'in Emel, Ahmet sesleri), sonra Google/Apple, en son cihazın eski sesi
  const puan = (v) => (/natural|neural|doğal/i.test(v.name) ? 40 : 0) + (/emel|seda|yelda|filiz/i.test(v.name) ? 12 : 0) + (/google|siri|premium|enhanced|gelişmiş/i.test(v.name) ? 20 : 0) + (/tolga/i.test(v.name) ? -5 : 0) + (v.lang.replace('_', '-') === 'tr-TR' ? 2 : 0);
  let cevrimici = true; // internet sesi yanıt vermezse bu sayfada cihazın sesine dönülür
  function turkceSes() { return window.speechSynthesis.getVoices().filter((v) => /^tr/i.test(v.lang) && (cevrimici || v.localService)).sort((a, b) => puan(b) - puan(a))[0]; }
  const konusabilir = () => 'speechSynthesis' in window; let okuma = 0, okumaSonu = null, bekleyen = 0;
  // Metni anlatıcı ve konuşma cümlelerine ayırır; her parça kendi tonuyla okunur
  function parcala(metin) {
    const l = []; metin.split(/\n\s*\n/).forEach((p, pi) => { (p.match(/“[^”]*”?|"[^"]*"|[^“"]+/g) || []).forEach((b) => { const s = /^[“"]/.test(b); (b.replace(/[“”"]/g, '').match(/[^.!?…]+[.!?…]*/g) || []).forEach((m) => { m = m.trim(); if (!/[\p{L}\d]/u.test(m)) return; const once = l[l.length - 1]; if (once && once.s === s && once.p === pi && once.m.length < 14 && !/[!?]$/.test(once.m)) once.m += ' ' + m; else l.push({ m, s, p: pi }); }); }); }); return l;
  }
  function oku(metin, karakter, o) {
    o = o || {}; if (!acik || !metin || !konusabilir()) { o.bitti?.(false); return false; } sus(); const no = ++okuma, v = turkceSes(), dogal = v && puan(v) >= 20, k = KISI()[karakter]?.ses || {}, pt = k.pitch ?? 1.15, hz0 = k.rate ?? .95, l = dogal ? metin.split(/\n\s*\n/).map((m, p) => ({ m: m.replace(/\s+/g, ' ').trim(), s: false, p })).filter((x) => x.m) : parcala(metin); let basladi = false, deneme = 0;
    okumaSonu = (tamam) => { okumaSonu = null; kis(false); o.bitti?.(tamam); };
    const sirada = (i) => {
      if (no !== okuma) return; if (i >= l.length) return okumaSonu?.(true); const { m, s, p } = l[i], u = new SpeechSynthesisUtterance(m), soru = /\?$/.test(m), un = /!$/.test(m), son = i === l.length - 1, g = dogal ? .5 : 1; u.lang = 'tr-TR'; if (v) u.voice = v;
      const temel = dogal ? 1 + (pt - 1) * .5 : pt; u.pitch = Math.max(.5, Math.min(1.8, temel + g * ((s ? .24 : 0) + (soru ? .14 : 0) + (un ? .1 : 0) + (dogal ? 0 : i % 2 ? .05 : -.04) - (son ? .06 : 0)))); u.rate = Math.max(.7, Math.min(1.25, hz0 + (dogal ? .05 : 0) + g * ((s ? .05 : 0) + (un ? .05 : 0) - (/…$/.test(m) ? .1 : 0) - (son ? .06 : 0))));
      u.onstart = () => { clearTimeout(bekci); if (no !== okuma || basladi || birakildi) return; basladi = true; kis(true); o.basladi?.(); };
      u.onend = () => { clearTimeout(bekci); if (no === okuma && !birakildi) bekleyen = setTimeout(sirada, l[i + 1] && l[i + 1].p !== p ? (dogal ? 60 : 480) : s || soru || un ? 230 : 130, i + 1); };
      let birakildi = false; const olmadi = (e) => {
        clearTimeout(bekci); if (no !== okuma || birakildi) return; birakildi = true; const ag = v && !v.localService && !/interrupted|cancel/.test(e?.error || '');
        if (ag && deneme++ < 1) { window.speechSynthesis.cancel(); bekleyen = setTimeout(sirada, 300, i); return; }
        if (ag) { cevrimici = false; const geri = okumaSonu; okumaSonu = null; if (turkceSes()) { oku(l.slice(i).map((x) => x.m).join('\n\n'), karakter, { basladi: basladi ? null : o.basladi, bitti: o.bitti }); return; } okumaSonu = geri; }
        okuma++; okumaSonu?.(false);
      };
      const bekci = v && !v.localService ? setTimeout(olmadi, deneme ? 8000 : 3500, { error: 'zaman' }) : 0; u.onerror = olmadi; oku.u = u; window.speechSynthesis.speak(u);
    }; sirada(0); return true;
  }
  const sus = () => { okuma++; clearTimeout(bekleyen); if (konusabilir() && (window.speechSynthesis.speaking || window.speechSynthesis.pending)) window.speechSynthesis.cancel(); okumaSonu?.(false); };
  if (konusabilir()) window.speechSynthesis.getVoices();

  function ayarla(deger) {
    acik = deger; try { localStorage.setItem(ANAHTAR, deger ? 'on' : 'off'); } catch (e) { /* gizli pencere */ }
    if (!deger) { sus(); if (c) ortamDurdur(); } else { dokundu = true; ortamBaslat(); efekt('kabarcik'); }
    dugmeler();
  }
  function dugmeler() { document.querySelectorAll('[data-ses-dugmesi]').forEach((b) => { b.setAttribute('aria-pressed', String(acik)); b.title = acik ? 'Sesi kapat' : 'Sesi aç'; }); }

  const ilk = () => { dokundu = true; ortamBaslat(); };
  ['pointerdown', 'keydown'].forEach((o) => document.addEventListener(o, ilk, { once: true, capture: true }));
  document.addEventListener('visibilitychange', () => { if (!c) return; if (document.hidden) { c.suspend(); sus(); } else if (acik) c.resume(); });
  window.addEventListener('pagehide', sus);
  document.addEventListener('DOMContentLoaded', () => {
    dugmeler(); if (!ortamAdi) yer(document.body.dataset.ses);
    document.addEventListener('click', (e) => {
      if (!(e.target instanceof Element)) return;
      if (e.target.closest('[data-ses-dugmesi]')) return ayarla(!acik);
      if (e.target.closest('button, a, summary, label') && !e.target.closest('[data-sessiz], .catch-drop, .bubble, .nokta')) efekt('tik');
    });
  });
  return { efekt, yer, oku, sus, kis, ayarla, mirilti, EFEKTLER: Object.keys(EFEKT), acikMi: () => acik, turkceVarMi: () => konusabilir() && !!turkceSes() };
})();

// Eski adıyla çağıran yerler için
window.SuKasifleriAudio = { playClick: () => SuSes.efekt('tik'), speak: (m) => SuSes.oku(m, 'damla'), setEnabled: SuSes.ayarla };
