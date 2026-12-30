// ============================================
// SAHNE — resmin içindeki su, şelale, yaprak ve ışık canlanır
// Arka plan kaymaz: yalnızca maskelenen bölgelerin içi hareket eder.
// Maskeler ve katmanlar 1672 × 941 birimlik düzlemde tanımlıdır.
// ============================================
(function () {
  const G = 1672, Y = 941, N = 'assets/nesne/';
  const s = (ad, x, y, w, h, sinif, stil) => ({ ad, k: [x, y, w, h], sinif: sinif || '', stil: stil || '' });
  const hale = (x, y, r, renk, sure, g) => ({ hale: 1, k: [x - r, y - r, 2 * r, 2 * r], sinif: 'c-isik', stil: `--s:${sure || 4}s;--g:${g || 0}s;${renk ? '--r:' + renk : ''}` });
  // m: dalga | akis | salla | isik → [çokgen noktaları…], güç
  const SAHNE = {
    'ana-sayfa': {
      m: { dalga: [[[0, 372, 1672, 372, 1672, 500, 1180, 520, 760, 470, 380, 505, 0, 470], .75]], isik: [[[0, 520, 420, 540, 800, 520, 1240, 560, 1672, 530, 1672, 941, 0, 941], .8]], salla: [[[0, 700, 330, 720, 380, 941, 0, 941], 1], [[1300, 740, 1672, 690, 1672, 941, 1260, 941], 1]] },
      n: [s('gunes-isin', 1455, 20, 190, 190, 'c-don'), s('marti1', 958, 106, 116, 60, 'c-uc', '--s:17s;--a:5cqw'), s('marti2', 1094, 54, 98, 44, 'c-uc', '--s:21s;--g:-6s;--a:-4cqw'),
        s('tekne', 1225, 104, 240, 276, 'c-tekne'), s('dalga-on', 1180, 290, 360, 140, 'c-dalga'),
        s('balik-a1', 276, 612, 96, 58, 'c-yuz', '--s:7s;--a:2.4cqw'), s('balik-a2', 372, 586, 92, 38, 'c-yuz', '--s:8s;--g:-2s;--a:3cqw'), s('balik-a3', 450, 622, 86, 54, 'c-yuz', '--s:6.4s;--g:-1s;--a:2cqw'), s('balik-a4', 540, 574, 118, 48, 'c-yuz', '--s:9s;--g:-4s;--a:3cqw'), s('balik-a5', 660, 605, 104, 48, 'c-yuz', '--s:7.6s;--g:-3s;--a:2.6cqw')], kabar: [[180, 860], [900, 900], [1210, 880], [1520, 860], [640, 910]]
    },
    'kesif-koyu': {
      m: { akis: [[[1185, 90, 1330, 70, 1480, 95, 1545, 200, 1560, 400, 1500, 440, 1130, 440, 1080, 400, 1130, 210], 1]], dalga: [[[560, 470, 1050, 455, 1600, 470, 1672, 560, 1672, 860, 1200, 900, 700, 880, 640, 700, 380, 590], .8]], salla: [[[0, 0, 210, 0, 160, 190, 0, 330], 1], [[1500, 0, 1672, 0, 1672, 300, 1590, 200], .9]] },
      n: [s('yusufcuk1', 215, 230, 125, 115, 'c-uc', '--s:11s;--a:4.5cqw'), s('yusufcuk2', 1338, 540, 125, 108, 'c-uc', '--s:13s;--g:-5s;--a:-5cqw'), hale(1320, 440, 210, 'rgba(255,255,255,.55)', 5)], serpinti: [1320, 440]
    },
    'atolye': { m: { isik: [[[430, 300, 700, 60, 1050, 60, 1230, 300, 1160, 560, 520, 560], .9]] }, n: [s('balik-b1', 566, 208, 102, 48, 'c-yuz', '--s:8s;--a:2.6cqw'), s('balik-b2', 662, 240, 72, 34, 'c-yuz', '--s:7s;--g:-2s;--a:2.2cqw'), s('balik-b3', 606, 270, 70, 32, 'c-yuz', '--s:9s;--g:-4s;--a:2.6cqw'), s('balik-c1', 990, 378, 56, 30, 'c-yuz', '--s:6.4s;--a:2cqw'), s('balik-c2', 1048, 360, 52, 30, 'c-yuz', '--s:7.4s;--g:-3s;--a:2cqw'), s('balik-c3', 1028, 402, 50, 30, 'c-yuz', '--s:6.8s;--g:-1s;--a:2cqw')], kabar: [[560, 560], [820, 560], [1100, 540]] },
    'kutuphane': {
      m: { dalga: [[[1080, 280, 1115, 170, 1200, 95, 1310, 95, 1400, 170, 1435, 280, 1400, 390, 1310, 465, 1200, 465, 1115, 390], .6]] },
      n: [hale(482, 193, 95), hale(627, 155, 95, '', 5, -2), hale(782, 95, 100, '', 4.4, -1), hale(912, 268, 80, 'rgba(255,190,90,.8)', 3.2)], baliklar: [1255, 280, 172, [['balik-d1', 122, 82, 180, 13, 0], ['balik-d2', 110, 72, 270, 17, -6], ['balik-d3', 124, 66, 345, 15, -10]]]
    },
    'laboratuvar': {
      m: { salla: [[[720, 230, 960, 230, 990, 470, 700, 470], 1], [[0, 0, 260, 0, 220, 240, 0, 420], .8], [[1420, 0, 1672, 0, 1672, 230, 1480, 160], .7]], dalga: [[[1112, 440, 1160, 440, 1172, 505, 1104, 505], .4], [[1190, 440, 1236, 440, 1250, 505, 1180, 505], .4]] },
      n: [hale(836, 130, 260, 'rgba(255,250,200,.4)', 7)], lamba: [[1137, 470], [1213, 470]]
    },
    'sinema': {
      m: { dalga: [[[0, 425, 400, 425, 400, 520, 200, 560, 0, 545], .8], [[1285, 425, 1672, 420, 1672, 530, 1400, 545, 1285, 520], .8]], salla: [[[0, 0, 200, 0, 150, 200, 0, 300], .8]] },
      n: [...[[483, 105], [585, 118], [680, 116], [765, 102], [860, 72], [957, 97], [1063, 115], [1178, 110]].map(([x, y], i) => hale(x, y, 38, 'rgba(255,220,110,.95)', 2.6 + i % 3 * .7, -i * .6)),
        s('makara1', 168, 479, 120, 120, 'makara'), s('makara2', 53, 517, 120, 120, 'makara')]
    },
    'derinlik': {
      m: { dalga: [[[0, 0, 1672, 0, 1672, 130, 0, 130], .7]], salla: [[[0, 560, 330, 610, 420, 941, 0, 941], 1.1], [[1250, 640, 1672, 540, 1672, 941, 1220, 941], 1.1]], isik: [[[0, 0, 1672, 0, 1672, 941, 0, 941], .9]] },
      n: [s('deniz-anasi1', 1405, 60, 250, 310, 'c-anasi', '--s:6s'), s('deniz-anasi2', 1318, 238, 138, 176, 'c-anasi', '--s:4.8s;--g:-2s'), s('deniz-anasi3', 1432, 346, 118, 150, 'c-anasi', '--s:5.4s;--g:-3s'),
        s('balik-e1', 82, 276, 58, 34, 'c-gez', '--s:34s;--yol:20cqw'), s('balik-e2', 124, 256, 56, 32, 'c-gez', '--s:34s;--g:-.7s;--yol:20cqw'), s('balik-e3', 176, 296, 60, 36, 'c-gez', '--s:34s;--g:-.3s;--yol:20cqw'), s('balik-e4', 130, 316, 58, 34, 'c-gez', '--s:34s;--g:-1s;--yol:20cqw'), s('balik-e5', 212, 338, 58, 36, 'c-gez', '--s:34s;--g:-.5s;--yol:20cqw')], kabar: [[260, 880], [700, 910], [1010, 900], [1290, 900], [1580, 880], [480, 900]]
    },
    'profil-odasi': { m: { dalga: [[[520, 285, 650, 285, 655, 345, 515, 345], .5]] }, n: [hale(950, 190, 90, 'rgba(255,200,100,.8)', 3.6)] }
  };

  const V = 'attribute vec2 p;varying vec2 u;void main(){u=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
  const F = `precision mediump float;varying vec2 u;uniform sampler2D r,m;uniform float t;
  void main(){vec4 k=texture2D(m,u);vec2 d=vec2(0.);
  d+=k.r*vec2(sin(u.y*120.+t*1.5+sin(u.x*14.+t*.6)*2.),sin(u.x*52.+t*1.2+u.y*40.)*.7)*.0034;
  d.x+=k.b*sin(t*1.15+u.y*7.+u.x*11.)*.0036;
  vec3 c=texture2D(r,u+d).rgb;
  if(k.g>.01){float a=fract(t*.62),b=fract(t*.62+.5),w=abs(1.-2.*a);vec2 y=vec2(sin(u.y*44.+t*2.)*.0011,0.);
  vec3 q=mix(texture2D(r,u+y-vec2(0.,(a-.5)*.042)).rgb,texture2D(r,u+y-vec2(0.,(b-.5)*.042)).rgb,w);
  float z=pow(max(0.,sin(u.x*190.+sin(u.y*9.-t*2.2)*2.4)*sin(u.y*30.-t*6.5+u.x*60.)),3.);c=mix(c,q+z*.16,k.g);}
  float h=1.-k.a;if(h>.01){vec2 o=u*vec2(9.,5.);float e=sin(o.x+t*.5+sin(o.y*1.7+t*.4)*1.6)+sin(o.y*1.6-t*.42+sin(o.x*1.3-t*.3)*1.7);c+=h*pow(max(0.,1.-abs(e)*.42),2.)*vec3(.035,.06,.06);}
  gl_FragColor=vec4(c,1.);}`;

  function maskeCiz(m, zemin) {
    const c = document.createElement('canvas'); c.width = 512; c.height = 288; const x = c.getContext('2d', { willReadFrequently: true });
    const kat = { dalga: 0, akis: 1, salla: 2, isik: 3 }, o = x.createImageData(512, 288); for (let i = 3; i < o.data.length; i += 4) o.data[i] = 255;
    for (const ad in m) {
      x.clearRect(0, 0, 512, 288); x.filter = 'blur(6px)';
      m[ad].forEach(([p, guc]) => { x.fillStyle = `rgba(255,255,255,${Math.min(1, guc)})`; x.beginPath(); for (let i = 0; i < p.length; i += 2) x.lineTo(p[i] / G * 512, p[i + 1] / Y * 288); x.fill(); });
      const d = x.getImageData(0, 0, 512, 288).data, k = kat[ad]; let su = null; if (ad === 'akis') { x.filter = 'blur(1px)'; x.drawImage(zemin, 0, 0, 512, 288); su = x.getImageData(0, 0, 512, 288).data; }
      // Şelalede yalnız su rengindeki noktalar akar; kaya ve yapraklar yerinde kalır
      for (let i = 0; i < d.length; i += 4) o.data[i + k] = k === 3 ? 255 - d[i + 3] : d[i + 3] * (su ? Math.min(1, Math.max(0, (su[i + 2] - 165) / 45)) * Math.min(1, Math.max(0, (su[i + 1] - 150) / 40)) : 1);
    }
    return o;
  }
  function canlandir(dunya, zemin, m) {
    if (!Object.keys(m).length) return;
    const c = document.createElement('canvas'); c.className = 'sahne__canli'; c.setAttribute('aria-hidden', 'true');
    const gl = c.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' }); if (!gl) return;
    const boy = () => { const w = Math.min(G, Math.round(dunya.clientWidth * Math.min(devicePixelRatio || 1, 1.5))); if (Math.abs(c.width - w) > 2) { c.width = w; c.height = Math.round(w * Y / G); gl.viewport(0, 0, c.width, c.height); } };
    const g = (t, k) => { const x = gl.createShader(t); gl.shaderSource(x, k); gl.compileShader(x); return x; };
    const p = gl.createProgram(); gl.attachShader(p, g(gl.VERTEX_SHADER, V)); gl.attachShader(p, g(gl.FRAGMENT_SHADER, F)); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return; gl.useProgram(p);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(p, 0, 'p'); gl.vertexAttribPointer(gl.getAttribLocation(p, 'p'), 2, gl.FLOAT, false, 0, 0);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    [zemin, maskeCiz(m, zemin)].forEach((k, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, k); [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(([a, b]) => gl.texParameteri(gl.TEXTURE_2D, a, b)); });
    gl.uniform1i(gl.getUniformLocation(p, 'r'), 0); gl.uniform1i(gl.getUniformLocation(p, 'm'), 1); const ut = gl.getUniformLocation(p, 't');
    let gorunur = false, son = 0, istek = 0;
    const az = () => document.documentElement.classList.contains('az-hareket');
    function kare(t) { istek = 0; if (!gorunur || az() || document.hidden) return; istek = requestAnimationFrame(kare); if (t - son < 30) return; son = t; boy(); gl.uniform1f(ut, (t / 1000) % 600); gl.drawArrays(gl.TRIANGLES, 0, 3); if (!c.isConnected) zemin.after(c); }
    const uyan = () => { c.hidden = az(); if (!istek && gorunur && !az()) istek = requestAnimationFrame(kare); };
    new IntersectionObserver((e) => { gorunur = e[e.length - 1].isIntersecting; uyan(); }).observe(dunya);
    document.addEventListener('visibilitychange', uyan); document.addEventListener('su-hareket', uyan);
    c.addEventListener('webglcontextlost', () => { gorunur = false; c.remove(); });
  }

  function katmanlar(dunya, t) {
    const f = document.createDocumentFragment();
    const ekle = (el, k, sinif, stil) => { el.className = 'k ' + sinif; el.style.cssText = `--x:${k[0]};--y:${k[1]};--w:${k[2]};--h:${k[3]};${stil || ''}`; el.setAttribute('aria-hidden', 'true'); f.appendChild(el); return el; };
    (t.n || []).forEach((n) => { if (n.hale) return ekle(document.createElement('span'), n.k, 'hale ' + n.sinif, n.stil); const i = new Image(); i.alt = ''; i.decoding = 'async'; i.src = N + n.ad + '.webp'; ekle(i, n.k, n.sinif + ' n-' + n.ad, n.stil); });
    (t.kabar || []).forEach(([x, y], i) => { for (let j = 0; j < 3; j++) { const b = 10 + (i * 7 + j * 11) % 20; ekle(document.createElement('span'), [x + j * 26 - 20, y - j * 16, b, b], 'kabarcik c-baloncuk', `--s:${7 + (i * 3 + j * 2) % 6}s;--g:-${(i * 2.3 + j * 1.9).toFixed(1)}s`); } });
    (t.lamba || []).forEach(([x, y], i) => { for (let j = 0; j < 3; j++) ekle(document.createElement('span'), [x - 8 + j * 7, y + 12 - j * 5, 9 - j, 9 - j], 'kabarcik deney-kabar', `--g:-${i * .4 + j * .7}s`); });
    if (t.serpinti) for (let j = 0; j < 9; j++) ekle(document.createElement('span'), [t.serpinti[0] - 190 + j * 46, t.serpinti[1] - 14 + (j % 3) * 9, 13 + j % 3 * 4, 13 + j % 3 * 4], 'kabarcik serpinti', `--g:-${(j * .37).toFixed(2)}s`);
    if (t.baliklar) { // lombozun içinden geçen balıklar: daireyle kırpılır
      const [cx, cy, r, l] = t.baliklar, p = ekle(document.createElement('span'), [cx - r, cy - r, 2 * r, 2 * r], 'lomboz');
      l.forEach(([ad, w, h, y, sure, g]) => { const i = new Image(); i.alt = ''; i.src = N + ad + '.webp'; i.style.cssText = `width:${w / r * 50}%;top:${(y - (cy - r)) / r * 50}%;--s:${sure}s;--g:${g}s`; p.appendChild(i); });
    }
    dunya.querySelector('.sahne__zemin').after(f);
  }

  function kur(sahne) {
    const dunya = sahne.querySelector('.sahne__dunya'), zemin = sahne.querySelector('.sahne__zemin'), t = SAHNE[sahne.dataset.sahne]; if (!dunya || !zemin || !t) return;
    const yan = new Image(); yan.alt = ''; yan.className = 'sahne__yan'; yan.src = `assets/mekan/${sahne.dataset.sahne}-kucuk.webp`; yan.setAttribute('aria-hidden', 'true'); sahne.prepend(yan);
    katmanlar(dunya, t);
    const hazir = () => canlandir(dunya, zemin, t.m || {}); if (zemin.complete && zemin.naturalWidth) hazir(); else zemin.addEventListener('load', hazir, { once: true });

    /* Dik ekran: sahne karaktere ortalı açılır, dokununca ipucu kaybolur */
    const kaydir = sahne.querySelector('.sahne__kaydir'), ipucu = document.createElement('div'); ipucu.className = 'sahne__ipucu'; ipucu.textContent = '↔ Kaydırarak etrafına bak'; sahne.appendChild(ipucu);
    const ortala = () => { kaydir.scrollLeft = dunya.offsetWidth * (parseFloat(sahne.dataset.odak || 50) / 100) - kaydir.clientWidth / 2; }; ortala(); let g = kaydir.clientWidth, ben = true;
    new ResizeObserver(() => { if (kaydir.clientWidth !== g) { g = kaydir.clientWidth; ben = true; ortala(); } }).observe(kaydir);
    kaydir.addEventListener('scroll', () => { if (ben) { ben = false; return; } ipucu.classList.add('git'); }, { passive: true });
    const konum = () => { ipucu.style.bottom = sahne.getBoundingClientRect().bottom - kaydir.getBoundingClientRect().bottom + 14 + 'px'; }; new ResizeObserver(konum).observe(sahne);

    /* Nesneler: dokununca sahne nesneye yumuşakça yaklaşır, sonra pano ya da sayfa açılır */
    const noktalar = [...dunya.querySelectorAll('.nokta')], liste = sahne.querySelector('.sahne__liste');
    if (liste) noktalar.filter((n) => !n.classList.contains('dolap-esya')).forEach((n) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = n.querySelector('.nokta__ad')?.textContent || n.getAttribute('aria-label'); b.addEventListener('click', () => n.click()); liste.appendChild(b); });
    dunya.addEventListener('click', (e) => {
      const n = e.target.closest('.nokta[data-pano], a.nokta'); if (!n || e.ctrlKey || e.metaKey) return;
      const git = () => { if (n.dataset.pano) SuPano.ac(n.dataset.pano); else SuGecis(n.href, 'yakin'); };
      e.preventDefault(); window.SuSes?.efekt('damla');
      if (document.documentElement.classList.contains('az-hareket')) return git();
      const x = (+n.style.getPropertyValue('--x') + n.style.getPropertyValue('--w') / 2) / G * 100, y = (+n.style.getPropertyValue('--y') + n.style.getPropertyValue('--h') / 2) / Y * 100;
      dunya.style.transformOrigin = `${x}% ${y}%`; dunya.classList.add('yakin'); dunya.style.transform = 'scale(1.16)'; setTimeout(git, 340); setTimeout(() => { dunya.style.transform = ''; }, 900);
    });
  }
  const basla = () => document.querySelectorAll('.sahne[data-sahne]').forEach(kur);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', basla); else basla();
})();
