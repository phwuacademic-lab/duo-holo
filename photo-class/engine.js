// 影像運算：曝光、對比、亮部、陰影、色溫、自然飽和度、雜訊、模糊
const W = 540, H = 720, IMG = {};
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const mk = (w = W, h = H) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const g2 = c => c.getContext('2d', { willReadFrequently: true });

// 參數：ev 以檔數計；其餘 -1 到 1
function grade(src, dst, p = {}) {
  const { ev = 0, con = 0, hi = 0, sh = 0, bp = 0, warm = 0, vib = 0, noise = 0 } = p;
  const w = dst.width, h = dst.height, x = g2(dst);
  x.clearRect(0, 0, w, h); x.drawImage(src, 0, 0, w, h);
  const id = x.getImageData(0, 0, w, h), d = id.data, gain = 2 ** ev;
  const L = [1 + warm * .16, 1 + warm * .02, 1 - warm * .2].map(k => {
    const t = new Float32Array(256);
    for (let i = 0; i < 256; i++) {
      let y = Math.min(1, ((i / 255) ** 2.2 * gain * k)) ** (1 / 2.2);
      y += hi * .34 * y ** 3 * (hi > 0 ? 1 - y * .6 : 1);
      y += sh * .9 * y * (1 - y) ** 3 * 1.5;
      y -= bp * .22 * (1 - y) ** 4;
      y += con * .9 * (y - .5) * 4 * y * (1 - y) * .7;
      t[i] = clamp(y, 0, 1) * 255;
    }
    return t;
  });
  for (let i = 0; i < d.length; i += 4) {
    if (!d[i + 3]) continue;
    let r = L[0][d[i]], g = L[1][d[i + 1]], b = L[2][d[i + 2]];
    if (vib) {
      const mx = Math.max(r, g, b), mn = Math.min(r, g, b), m = r * .3 + g * .59 + b * .11;
      const k = 1 + vib * (1 - (mx - mn) / 255) * .95;
      r = m + (r - m) * k; g = m + (g - m) * k; b = m + (b - m) * k;
    }
    if (noise) { const n = (Math.random() - .5) * noise; r += n + (Math.random() - .5) * noise * .7; g += n; b += n + (Math.random() - .5) * noise * .9; }
    d[i] = r; d[i + 1] = g; d[i + 2] = b;
  }
  x.putImageData(id, 0, 0);
  return dst;
}

// 方框模糊三次，近似散景；不用 ctx.filter，因為 Safari 不支援
function blur(src, r) {
  const s = r > 5 ? 2 : 1, w = W / s, h = H / s, c = mk(w, h), x = g2(c);
  x.drawImage(src, 0, 0, w, h);
  const R = Math.max(1, Math.round(r / s)), id = x.getImageData(0, 0, w, h), a = id.data, b = new Uint8ClampedArray(a.length);
  const pass = (A, B, n, m, sn, sm) => {
    for (let j = 0; j < m; j++) for (let k = 0; k < 3; k++) {
      let t = 0; const o = j * sm + k, q = 2 * R + 1;
      for (let i = -R; i <= R; i++) t += A[o + clamp(i, 0, n - 1) * sn];
      for (let i = 0; i < n; i++) { B[o + i * sn] = t / q; t += A[o + Math.min(n - 1, i + R + 1) * sn] - A[o + Math.max(0, i - R) * sn]; }
    }
  };
  for (let i = 3; i < b.length; i += 4) b[i] = 255;
  for (let i = 0; i < 3; i++) { pass(a, b, w, h, 4, w * 4); pass(b, a, h, w, w * 4, 4); }
  x.putImageData(id, 0, 0);
  const o = mk(); g2(o).drawImage(c, 0, 0, W, H); return o;
}

// 以中心點與倍率裁切
function crop(img, z = 1, cx = .5, cy = .5) {
  const c = mk(), iw = img.naturalWidth || img.width, ih = img.naturalHeight || img.height;
  const k = Math.min(iw / 3, ih / 4) / z, sw = k * 3, sh = k * 4;
  const x = g2(c); x.imageSmoothingQuality = 'high';
  x.drawImage(img, clamp(cx * iw - sw / 2, 0, iw - sw), clamp(cy * ih - sh / 2, 0, ih - sh), sw, sh, 0, 0, W, H);
  return c;
}
const load = names => Promise.all(names.map(n => new Promise((ok, no) => { const i = new Image(); i.onload = () => { IMG[n] = i; ok(); }; i.onerror = no; i.src = `img/${n}.webp`; })));

// 煙火：同一個時間點可以用不同曝光重畫，前後比較才公平
const FW = ['#ff4d5e', '#ffc93c', '#49e7ff', '#ff8be0', '#9dff6b', '#ffab5c'];
const rnd = n => { const s = Math.sin(n * 127.1 + 3.7) * 43758.5453; return s - Math.floor(s); };
function fireworks(x, t, e) {
  const white = clamp(e * .75 + .05, 0, 1), fat = 1.6 + Math.max(0, e) * 3.2, al = clamp(.95 + e * .12, .45, 1);
  x.globalCompositeOperation = 'lighter'; x.lineCap = 'round';
  for (let n = Math.floor(t / .8) - 3; n <= t / .8; n++) {
    const a = t - n * .8; if (a < 0 || a > 2.5) continue;
    const bx = W * (.3 + rnd(n) * .4), by = H * (.1 + rnd(n + 50) * .13), R = W * (.22 + rnd(n + 9) * .13), c = FW[Math.floor(rnd(n + 20) * 6)];
    const gr = R * (1 - Math.exp(-3.2 * a)), g0 = R * (1 - Math.exp(-3.2 * Math.max(0, a - .16))), f = al * clamp(1.5 - a * .75, 0, 1);
    if (e > 0) { const q = x.createRadialGradient(bx, by, 0, bx, by, R * 1.5); q.addColorStop(0, `rgba(255,240,220,${.55 * white * f})`); q.addColorStop(1, 'rgba(255,220,190,0)'); x.fillStyle = q; x.fillRect(0, 0, W, H); }
    for (const [col, k] of [[c, 1], ['#fff', white]]) {
      x.strokeStyle = col; x.globalAlpha = f * k; x.lineWidth = fat * (k === 1 ? 1 : .8); x.beginPath();
      for (let i = 0; i < 84; i++) {
        const an = i / 84 * 6.283 + rnd(i + n) * .1, s = .45 + .55 * Math.sqrt(rnd(i * 3 + n)), dr = a * a * 16;
        x.moveTo(bx + Math.cos(an) * g0 * s, by + Math.sin(an) * g0 * s + dr * .8); x.lineTo(bx + Math.cos(an) * gr * s, by + Math.sin(an) * gr * s + dr);
      }
      x.stroke();
    }
    x.globalAlpha = 1;
  }
  x.globalCompositeOperation = 'source-over';
}
