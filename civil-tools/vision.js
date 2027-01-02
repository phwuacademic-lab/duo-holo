// 影像演算法：全部在瀏覽器內執行
const V = {
  gray(c) { const d = ctx2(c).getImageData(0, 0, c.width, c.height).data, g = new Float32Array(c.width * c.height); for (let i = 0, j = 0; j < g.length; i += 4, j++) g[j] = .299 * d[i] + .587 * d[i + 1] + .114 * d[i + 2]; return g; },
  blur(g, w, h, r) { // 積分影像的均值濾波
    const I = new Float64Array((w + 1) * (h + 1)), o = new Float32Array(w * h);
    for (let y = 0; y < h; y++) { let s = 0; for (let x = 0; x < w; x++) { s += g[y * w + x]; I[(y + 1) * (w + 1) + x + 1] = I[y * (w + 1) + x + 1] + s; } }
    for (let y = 0; y < h; y++) { const a = Math.max(0, y - r), b = Math.min(h, y + r + 1); for (let x = 0; x < w; x++) { const l = Math.max(0, x - r), m = Math.min(w, x + r + 1); o[y * w + x] = (I[b * (w + 1) + m] - I[a * (w + 1) + m] - I[b * (w + 1) + l] + I[a * (w + 1) + l]) / ((b - a) * (m - l)); } }
    return o;
  },
  morph(m, w, h, r, dil) { const b = V.blur(m, w, h, r), o = new Uint8Array(w * h); for (let i = 0; i < o.length; i++) o[i] = dil ? b[i] > 1e-4 : b[i] > .9999; return o; },
  close(m, w, h, r) { return V.morph(V.morph(m, w, h, r, true), w, h, r, false); },
  open(m, w, h, r) { return V.morph(V.morph(m, w, h, r, false), w, h, r, true); },
  comps(m, w, h, min = 1) { // 八鄰連通區
    const L = new Int32Array(w * h), out = [], st = [];
    for (let i = 0; i < m.length; i++) if (m[i] && !L[i]) {
      const id = out.length + 1, px = []; L[i] = id; st.push(i); let x0 = w, y0 = h, x1 = 0, y1 = 0;
      while (st.length) { const p = st.pop(), x = p % w, y = p / w | 0; px.push(p); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); for (let b = -1; b < 2; b++) for (let a = -1; a < 2; a++) { const X = x + a, Y = y + b, q = Y * w + X; if (X >= 0 && Y >= 0 && X < w && Y < h && m[q] && !L[q]) { L[q] = id; st.push(q); } } }
      out.push({ id, px, x0, y0, x1, y1 });
    }
    return out.filter(c => c.px.length >= min);
  },
  mask(px, w, h) { const m = new Uint8Array(w * h); for (const p of px) m[p] = 1; return m; },
  outline(m, w, h) { // 沿像素邊界走一圈，回傳最長外框
    const on = (x, y) => x >= 0 && y >= 0 && x < w && y < h && m[y * w + x], E = new Map(), W = w + 1, add = (a, b) => { const l = E.get(a); l ? l.push(b) : E.set(a, [b]); };
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (on(x, y)) { const a = y * W + x; if (!on(x, y - 1)) add(a, a + 1); if (!on(x + 1, y)) add(a + 1, a + 1 + W); if (!on(x, y + 1)) add(a + 1 + W, a + W); if (!on(x - 1, y)) add(a + W, a); }
    let best = [];
    for (const s of [...E.keys()]) while (E.get(s)?.length) { const loop = []; let p = s; while (E.get(p)?.length) { loop.push(p); p = E.get(p).pop(); if (p === s) break; } if (loop.length > best.length) best = loop; }
    return best.map(p => [p % W, p / W | 0]);
  },
  simp(p, e) { // Douglas–Peucker
    if (p.length < 3) return p; const a = p[0], b = p[p.length - 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]); let m = 0, k = 0;
    for (let i = 1; i < p.length - 1; i++) { const d = L ? Math.abs((b[0] - a[0]) * (a[1] - p[i][1]) - (a[0] - p[i][0]) * (b[1] - a[1])) / L : Math.hypot(p[i][0] - a[0], p[i][1] - a[1]); if (d > m) { m = d; k = i; } }
    return m > e ? [...V.simp(p.slice(0, k + 1), e).slice(0, -1), ...V.simp(p.slice(k), e)] : [a, b];
  },
  simpRing(p, e) { if (p.length < 6) return p; let k = 0, m = 0; p.forEach((q, i) => { const d = Math.hypot(q[0] - p[0][0], q[1] - p[0][1]); if (d > m) { m = d; k = i; } }); const r = [...V.simp(p.slice(0, k + 1), e).slice(0, -1), ...V.simp([...p.slice(k), p[0]], e).slice(0, -1)]; return r.length > 2 ? r : p.filter((_, i) => i % Math.ceil(p.length / 8) === 0); },
  thin(m, w, h) { // Zhang–Suen 細線化
    const o = Uint8Array.from(m); let ch = true;
    for (let x = 0; x < w; x++) o[x] = o[(h - 1) * w + x] = 0; for (let y = 0; y < h; y++) o[y * w] = o[y * w + w - 1] = 0;
    while (ch) { ch = false; for (let s = 0; s < 2; s++) { const del = []; for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x; if (!o[i]) continue; const n = [o[i - w], o[i - w + 1], o[i + 1], o[i + w + 1], o[i + w], o[i + w - 1], o[i - 1], o[i - w - 1]]; let B = 0, A = 0; for (let k = 0; k < 8; k++) { B += n[k]; if (!n[k] && n[(k + 1) % 8]) A++; } if (B < 2 || B > 6 || A !== 1) continue; if (s ? n[0] * n[2] * n[6] || n[0] * n[4] * n[6] : n[0] * n[2] * n[4] || n[2] * n[4] * n[6]) continue; del.push(i); } if (del.length) ch = true; for (const i of del) o[i] = 0; } }
    return o;
  },
  paths(px, w, minL = 8) { // 骨架拆成最長主幹與分枝
    const left = new Set(px), res = [], nb = p => [-w - 1, -w, -w + 1, -1, 1, w - 1, w, w + 1].map(d => p + d).filter(q => left.has(q));
    const far = s => { const pr = new Map([[s, -1]]); let q = [s], last = s; while (q.length) { const n = []; for (const p of q) for (const t of nb(p)) if (!pr.has(t)) { pr.set(t, p); n.push(t); } if (n.length) last = n[0]; q = n; } return [last, pr]; };
    let guard = 0;
    while (left.size && guard++ < 60) { const s = left.values().next().value, [a, all] = far(s), [b, pr] = far(a), path = []; for (let p = b; p !== -1; p = pr.get(p)) path.push(p); if (path.length >= minL) { res.push(path.map(p => [p % w, p / w | 0])); for (const p of path) left.delete(p); } else for (const p of all.keys()) left.delete(p); }
    return res.sort((a, b) => b.length - a.length);
  },
  len(p, close) { let s = 0; for (let i = 1; i < p.length; i++) s += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); if (close && p.length > 2) s += Math.hypot(p[0][0] - p.at(-1)[0], p[0][1] - p.at(-1)[1]); return s; },
  area(p) { let s = 0; for (let i = 0, j = p.length - 1; i < p.length; j = i++) s += p[j][0] * p[i][1] - p[i][0] * p[j][1]; return Math.abs(s / 2); },
  cen(p) { let x = 0, y = 0, s = 0; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const c = p[j][0] * p[i][1] - p[i][0] * p[j][1]; s += c; x += (p[j][0] + p[i][0]) * c; y += (p[j][1] + p[i][1]) * c; } return Math.abs(s) > 1e-6 ? [x / 3 / s, y / 3 / s] : p[0]; },
  bbox(p) { const x = p.map(q => q[0]), y = p.map(q => q[1]); return [Math.min(...x), Math.min(...y), Math.max(...x), Math.max(...y)]; },
  inside(q, p) { let r = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > q[1]) !== (p[j][1] > q[1]) && q[0] < (p[j][0] - p[i][0]) * (q[1] - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) r = !r; return r; },

  // 先取出水平與垂直的長直線（模板接縫），避免與裂縫連成一條
  joints(m, w, h) {
    const out = []; for (const hz of [1, 0]) { const N = hz ? w : h, R = hz ? h : w, at = (r, i) => hz ? r * w + i : i * w + r, runs = []; for (let r = 2; r < R - 2; r++) { let s = -1, gap = 0; for (let i = 0; i <= N; i++) { const on = i < N && (m[at(r, i)] || m[at(r - 1, i)] || m[at(r + 1, i)]); if (on) { if (s < 0) s = i; gap = 0; } else if (s >= 0 && (++gap > 4 || i === N)) { if (i - gap - s > N * .25) runs.push({ r, s, e: i - gap }); s = -1; gap = 0; } } }
      runs.sort((a, b) => (b.e - b.s) - (a.e - a.s)); const used = []; for (const q of runs) { if (used.some(u => Math.abs(u.r - q.r) < 9 && q.s < u.e && q.e > u.s)) continue; used.push(q); } for (const q of used) { const near = runs.filter(u => Math.abs(u.r - q.r) < 5 && u.e - u.s > (q.e - q.s) * .8), c = near.reduce((a, u) => a + u.r, 0) / near.length, lo = Math.max(0, Math.floor(c) - 3), hi = Math.min(R - 1, Math.ceil(c) + 3); for (let i = q.s; i <= q.e; i++) { let a = 0, b = 0; for (let d = -3; d < 4; d++) { const j = clamp(i + d, 0, N - 1); if (lo > 1 && m[at(lo - 2, j)]) a = 1; if (hi < R - 2 && m[at(hi + 2, j)]) b = 1; } if (!(a && b)) for (let r = lo; r <= hi; r++) m[at(r, i)] = 0; } out.push(hz ? [[q.s, c], [q.e, c]] : [[c, q.s], [c, q.e]]); } } return out;
  },
  // 裂縫候選：找比周圍暗的細長紋理。sens 越大越敏感
  async cracks(c, sens = 5, minLen = 60) {
    const W = Math.min(1200, c.width), s = scaled(c, W), w = s.width, h = s.height, k = c.width / w, g = V.blur(V.gray(s), w, h, 1), bg = V.blur(g, w, h, 9), d = new Float32Array(w * h);
    let m2 = 0; for (let i = 0; i < d.length; i++) { d[i] = bg[i] - g[i]; m2 += Math.min(400, d[i] * d[i]); } const sd = Math.sqrt(m2 / d.length), hi = Math.max(5, sd * (5.2 - sens * .4)), lo = hi * .5;
    await tick(); let m = new Uint8Array(w * h); for (let i = 0; i < m.length; i++) m[i] = d[i] > lo; m = V.close(m, w, h, 1);
    const out = [], J = V.joints(m, w, h); for (const [a, b] of J) { const L = Math.hypot(a[0] - b[0], a[1] - b[1]) * k; const side = s => { let t = 0; for (let i = 1; i < 30; i++) { const f = i / 30, x = Math.round(a[0] + (b[0] - a[0]) * f), y = Math.round(a[1] + (b[1] - a[1]) * f), hz = a[1] === b[1]; t += g[clamp(y + (hz ? s : 0), 0, h - 1) * w + clamp(x + (hz ? 0 : s), 0, w - 1)]; } return t / 29; }, c0 = Math.min(side(0), side(1), side(-1)); if (Math.min(side(8), side(-8)) - c0 < lo) continue; /* 只有一側較亮是明暗交界，不是縫 */ if (L >= minLen) out.push({ pts: [a, b].map(p => [p[0] * k, p[1] * k]), br: [], len: L, wpx: 3 * k, joint: true, contrast: 1 }); }
    for (const q of V.comps(m, w, h, 25)) {
      const diag = Math.hypot(q.x1 - q.x0, q.y1 - q.y0) * k; if (diag < minLen * .6) continue;
      let strong = 0; for (const p of q.px) if (d[p] > hi) strong++; if (strong < q.px.length * .2) continue;
      const bw = q.x1 - q.x0 + 3, bh = q.y1 - q.y0 + 3, lm = new Uint8Array(bw * bh); for (const p of q.px) lm[((p / w | 0) - q.y0 + 1) * bw + p % w - q.x0 + 1] = 1;
      const sk = V.thin(lm, bw, bh), sp = []; sk.forEach((v, i) => v && sp.push(i)); const P = V.paths(sp, bw, 9).map(a => V.simp(a.map(([x, y]) => [(x + q.x0 - .5) * k, (y + q.y0 - .5) * k]), 2 * k)); if (!P.length) continue;
      const L = P.reduce((a, p) => a + V.len(p), 0), wd = q.px.length * k * k / L; if (L < minLen || L / wd < 7) continue;
      const a = P[0][0], b = P[0].at(-1), chord = Math.hypot(a[0] - b[0], a[1] - b[1]), ang = Math.abs(Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI) % 90, dev = Math.max(0, ...P[0].map(p => Math.abs((b[0] - a[0]) * (a[1] - p[1]) - (a[0] - p[0]) * (b[1] - a[1])) / (chord || 1)));
      out.push({ pts: P[0], br: P.slice(1), len: L, wpx: wd, joint: chord > .15 * Math.min(c.width, c.height) && dev / chord < .02 && Math.min(ang, 90 - ang) < 4, contrast: strong / q.px.length });
    }
    return out.sort((a, b) => b.len - a.len).slice(0, 40);
  },
  // 滲水：大範圍偏暗的區域
  seep(c, sens = 5, minArea = 1500) {
    const W = Math.min(600, c.width), s = scaled(c, W), w = s.width, h = s.height, k = c.width / w, g = V.blur(V.gray(s), w, h, 6), srt = Float32Array.from(g).sort(), med = srt[srt.length * .6 | 0], cut = med * (.72 + sens * .025);
    let m = new Uint8Array(w * h); for (let i = 0; i < m.length; i++) m[i] = g[i] < cut; m = V.open(m, w, h, 4);
    return V.comps(m, w, h, minArea / k / k).map(q => V.simpRing(V.outline(V.mask(q.px, w, h), w, h), 1.6).map(([x, y]) => [x * k, y * k]));
  },
  // 魔術棒：從點選處往外找相近顏色
  wand(c, x, y, tol) {
    const W = Math.min(900, c.width), s = scaled(c, W), w = s.width, h = s.height, k = c.width / w, d = ctx2(s).getImageData(0, 0, w, h).data, ch = [0, 1, 2].map(j => { const a = new Float32Array(w * h); for (let i = 0; i < a.length; i++) a[i] = d[i * 4 + j]; return V.blur(a, w, h, 2); });
    const X = clamp(x / k | 0, 0, w - 1), Y = clamp(y / k | 0, 0, h - 1), s0 = Y * w + X, r = ch.map(a => a[s0]), m = new Uint8Array(w * h), st = [s0]; m[s0] = 1; const ok = p => ch.reduce((a, q, j) => a + (q[p] - r[j]) ** 2, 0) < tol * tol * 3;
    while (st.length) { const p = st.pop(), a = p % w; for (const q of [a ? p - 1 : -1, a < w - 1 ? p + 1 : -1, p - w, p + w]) if (q >= 0 && q < m.length && !m[q] && ok(q)) { m[q] = 1; st.push(q); } }
    const f = V.open(V.close(m, w, h, 3), w, h, 2), cs = V.comps(f, w, h, 40); if (!cs.length) return null; const q = cs.find(q => q.px.includes(s0)) || cs.sort((a, b) => b.px.length - a.px.length)[0];
    return V.simpRing(V.outline(V.mask(q.px, w, h), w, h), 2).map(([x, y]) => [x * k, y * k]);
  },
};

// 標註畫布：縮放、平移、折線／多邊形／方框、復原
class Stage {
  constructor(host, o = {}) {
    this.o = o; this.shapes = []; this.hist = []; this.mode = 'select'; this.sel = null; this.v = { k: 1, x: 0, y: 0 }; this.ptr = new Map();
    this.bar = document.createElement('div'); this.bar.className = 'tools'; this.c = document.createElement('canvas'); this.c.tabIndex = 0; this.c.setAttribute('aria-label', o.label || '標註畫布'); this.box = document.createElement('div'); this.box.className = 'cv'; this.box.append(this.c); host.append(this.bar, this.box);
    const N = { select: '選取', poly: '多邊形', line: '折線', box: '方框', wand: '點選描邊', point: '定位點' };
    (o.modes || ['select']).forEach(m => { const b = btn(N[m], () => this.setMode(m)); b.dataset.m = m; this.bar.append(b); });
    if ((o.modes || []).length > 1) { this.done = btn('完成圖形', () => this.finish()); this.done.hidden = true; this.bar.append(this.done, btn('復原', () => this.undo()), btn('刪除', () => this.del())); }
    this.bar.append(btn('全圖', () => { this.fit(); this.draw(); }));
    const c = this.c; c.onpointerdown = e => this.down(e); c.onpointermove = e => this.move(e); c.onpointerup = c.onpointercancel = e => this.up(e); c.ondblclick = e => this.dbl(e);
    c.addEventListener('wheel', e => { if (!this.img) return; e.preventDefault(); this.zoom(Math.exp(-e.deltaY * .0015), e.offsetX, e.offsetY); }, { passive: false });
    c.onkeydown = e => { if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); this.del(); } else if (e.key === 'Enter') this.finish(); else if (e.key === 'Escape') { this.cur = null; this.setMode('select'); } else if ((e.ctrlKey || e.metaKey) && e.key === 'z') { e.preventDefault(); this.undo(); } };
    this.ro = new ResizeObserver(() => { const r = this.box.getBoundingClientRect(); if (!r.width) return; const d = Math.min(2, devicePixelRatio || 1); c.width = r.width * d; c.height = r.height * d; this.d = d; this.w = r.width; this.h = r.height; this.fit(); this.draw(); }); this.ro.observe(this.box); this.setMode('select');
  }
  setMode(m) { this.mode = m; this.cur = null; $$('[data-m]', this.bar).forEach(b => b.classList.toggle('on', b.dataset.m === m)); this.c.style.cursor = m === 'select' ? 'grab' : 'crosshair'; if (this.done) this.done.hidden = true; this.draw(); }
  setImage(i, keep) { const same = keep && this.img && this.img.width === i.width && this.img.height === i.height; this.img = i; if (!same) this.fit(); this.draw(); }
  fit() { if (!this.img || !this.w) return; const k = Math.min(this.w / this.img.width, this.h / this.img.height); this.v = { k, x: (this.w - this.img.width * k) / 2, y: (this.h - this.img.height * k) / 2 }; }
  focus(p) { const [a, b, c, d] = V.bbox(p), k = clamp(Math.min(this.w / (c - a + 1), this.h / (d - b + 1)) * .45, this.w / this.img.width * .8, 6); this.v = { k, x: this.w / 2 - (a + c) / 2 * k, y: this.h / 2 - (b + d) / 2 * k }; this.draw(); }
  zoom(f, x, y) { const v = this.v, k = clamp(v.k * f, .05, 30); f = k / v.k; v.x = x - (x - v.x) * f; v.y = y - (y - v.y) * f; v.k = k; this.draw(); }
  I(e) { const r = this.c.getBoundingClientRect(); return [(e.clientX - r.left - this.v.x) / this.v.k, (e.clientY - r.top - this.v.y) / this.v.k]; }
  S(p) { return [p[0] * this.v.k + this.v.x, p[1] * this.v.k + this.v.y]; }
  snap() { this.hist.push(JSON.stringify(this.shapes)); if (this.hist.length > 60) this.hist.shift(); }
  undo() { if (this.cur?.pts?.length) { this.cur.pts.pop(); return this.draw(); } const h = this.hist.pop(); if (!h) return toast('沒有可復原的步驟'); this.shapes = JSON.parse(h); this.sel = null; this.changed(); }
  changed() { this.o.change?.(); this.draw(); }
  select(id, focus) { this.sel = id; this.o.select?.(id); const s = this.shapes.find(s => s.id === id); if (focus && s) this.focus(s.pts); this.draw(); }
  del() { if (this.cur) { this.cur = null; return this.draw(); } if (this.sel == null) return toast('請先選取一個圖形'); this.snap(); this.shapes = this.shapes.filter(s => s.id !== this.sel); this.sel = null; this.changed(); }
  add(type, pts, extra = {}) { this.snap(); const s = { id: 'g' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), type, pts: pts.map(p => [clamp(p[0], 0, this.img.width), clamp(p[1], 0, this.img.height)]), ...this.o.make?.(type), ...extra }; this.shapes.push(s); this.sel = s.id; this.changed(); this.o.select?.(s.id); return s; }
  finish() { const c = this.cur; if (!c) return; this.cur = null; this.done.hidden = true; if (c.pts.length < (c.type === 'line' ? 2 : 3)) return toast('點數不足，圖形沒有建立'); this.add(c.type, c.pts); }
  corners(s) { if (s.type !== 'box') return s.pts; const [a, b] = s.pts; return [a, [b[0], a[1]], b, [a[0], b[1]]]; }
  hit(p) { const t = 9 / this.v.k; for (const s of [...this.shapes].reverse()) { if (s.hide) continue; const q = this.corners(s); if (s.type !== 'line' && V.inside(p, q)) return s; for (const path of [q, ...(s.br || [])]) for (let i = 1; i < path.length; i++) if (seg(p, path[i - 1], path[i]) < t) return s; } }
  down(e) {
    if (!this.img) return; this.c.focus({ preventScroll: true }); this.c.setPointerCapture(e.pointerId); this.ptr.set(e.pointerId, [e.offsetX, e.offsetY]); this.moved = 0; if (this.ptr.size > 1) { this.act = null; this.cancelTap = true; return; } this.cancelTap = false;
    const p = this.I(e), t = (e.pointerType === 'touch' ? 18 : 9) / this.v.k;
    if (this.o.grab?.(p, t)) { this.act = { t: 'grab' }; return; }
    if (this.mode === 'select') {
      const s = this.shapes.find(s => s.id === this.sel); if (s && !this.o.lock) { const i = s.pts.findIndex(q => Math.hypot(q[0] - p[0], q[1] - p[1]) < t); if (i >= 0) { this.act = { t: 'v', s, i }; return; } }
      this.act = { t: 'pan', x: e.offsetX, y: e.offsetY, h: this.hit(p) };
    } else if (this.mode === 'box') { this.cur = { type: 'box', pts: [p, p] }; this.act = { t: 'box' }; } else this.act = { t: 'tap', x: e.offsetX, y: e.offsetY };
  }
  move(e) {
    const o = this.ptr.get(e.pointerId), p = this.I(e);
    if (!o) { if (this.cur && this.cur.type !== 'box') { this.hov = p; this.draw(); } return; }
    if (this.ptr.size === 2) { const [a, b] = [...this.ptr.values()], q = [...this.ptr.keys()].map(k => k === e.pointerId ? [e.offsetX, e.offsetY] : this.ptr.get(k)), D = (m, n) => Math.hypot(m[0] - n[0], m[1] - n[1]); this.v.x += (q[0][0] + q[1][0] - a[0] - b[0]) / 2; this.v.y += (q[0][1] + q[1][1] - a[1] - b[1]) / 2; this.zoom(D(...q) / (D(a, b) || 1), (q[0][0] + q[1][0]) / 2, (q[0][1] + q[1][1]) / 2); this.ptr.set(e.pointerId, [e.offsetX, e.offsetY]); return; }
    this.moved += Math.hypot(e.offsetX - o[0], e.offsetY - o[1]); const a = this.act; if (!a) return;
    if (a.t === 'grab') { this.o.drag(p); this.draw(); } else if (a.t === 'v') { if (!a.on) { this.snap(); a.on = 1; } a.s.pts[a.i] = [clamp(p[0], 0, this.img.width), clamp(p[1], 0, this.img.height)]; a.s.edited = true; this.draw(); } else if (a.t === 'box') { this.cur.pts = [this.cur.pts[0], p]; this.draw(); } else if (this.moved > 5) { this.v.x += e.offsetX - o[0]; this.v.y += e.offsetY - o[1]; this.draw(); }
    this.ptr.set(e.pointerId, [e.offsetX, e.offsetY]);
  }
  up(e) {
    if (!this.ptr.delete(e.pointerId)) return; const a = this.act, p = this.I(e); this.act = null; if (this.cancelTap || !a) { if (!this.ptr.size) this.cancelTap = false; if (this.cur?.type === 'box') this.cur = null; return; }
    if (a.t === 'v') return a.on && this.changed();
    if (a.t === 'box') { const q = this.cur.pts; this.cur = null; const [x0, y0, x1, y1] = V.bbox(q); if (x1 - x0 > 3 && y1 - y0 > 3) this.add('box', [[x0, y0], [x1, y1]]); return this.draw(); }
    if (a.t === 'pan') { if (this.moved < 6) this.select(a.h?.id ?? null); return; }
    if (a.t !== 'tap' || this.moved > 8) return;
    if (this.mode === 'point') return this.o.point?.(p);
    if (p[0] < 0 || p[1] < 0 || p[0] > this.img.width || p[1] > this.img.height) return;
    if (this.mode === 'wand') { const q = V.wand(this.img, p[0], p[1], this.o.tol?.() ?? 14); return q ? this.add('poly', q) : toast('這裡找不到明顯邊界，請換個位置或調整容許色差'); }
    if (!this.cur) { this.cur = { type: this.mode, pts: [] }; this.done.hidden = false; }
    const f = this.cur.pts[0], l = this.cur.pts.at(-1), t = 10 / this.v.k, near = q => q && Math.hypot(q[0] - p[0], q[1] - p[1]) < t;
    if (this.cur.type === 'poly' && this.cur.pts.length > 2 && near(f)) return this.finish(); if (near(l)) return this.finish(); this.cur.pts.push(p); this.draw();
  }
  dbl(e) { if (this.mode !== 'select' || this.o.lock) return; const s = this.shapes.find(s => s.id === this.sel); if (!s || s.type === 'box') return; const p = this.I(e), q = s.type === 'poly' ? [...s.pts, s.pts[0]] : s.pts; for (let i = 1; i < q.length; i++) if (seg(p, q[i - 1], q[i]) < 9 / this.v.k) { this.snap(); s.pts.splice(i, 0, p); s.edited = true; return this.changed(); } }
  draw() { if (this.raf) return; this.raf = requestAnimationFrame(() => { this.raf = 0; this.paint(); }); }
  paint() {
    const c = this.c, x = c.getContext('2d'), v = this.v, d = this.d || 1; x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, c.width, c.height); if (!this.img) return;
    x.setTransform(d * v.k, 0, 0, d * v.k, d * v.x, d * v.y); x.imageSmoothingEnabled = v.k < 4; this.o.image ? this.o.image(x, this) : x.drawImage(this.img, 0, 0); this.o.under?.(x, this); this.render(x, 1 / v.k, true); this.o.over?.(x, this);
  }
  render(x, u, ui) {
    for (const s of this.shapes) {
      if (s.hide) continue; const on = ui && s.id === this.sel, col = s.color || '#ff2e7e'; x.lineWidth = (on ? 3.5 : 2.2) * u; x.strokeStyle = col; x.fillStyle = col; x.setLineDash(s.dash ? [6 * u, 4 * u] : []);
      const P = this.corners(s); x.beginPath(); P.forEach((p, i) => i ? x.lineTo(...p) : x.moveTo(...p)); if (s.type !== 'line') { x.closePath(); x.globalAlpha = on ? .38 : .24; x.fill(); x.globalAlpha = 1; } for (const b of s.br || []) b.forEach((p, i) => i ? x.lineTo(...p) : x.moveTo(...p)); x.stroke(); x.setLineDash([]);
      if (on && !this.o.lock) for (const p of s.pts) { x.beginPath(); x.arc(p[0], p[1], (s.pts.length > 14 ? 3 : 5) * u, 0, 7); x.fillStyle = '#fff'; x.fill(); x.stroke(); }
      if (s.label) { const [bx, by, , y2] = V.bbox(P); x.font = `600 ${13 * u}px "Noto Sans TC",sans-serif`; const w = x.measureText(s.label).width + 10 * u, Y = by - 22 * u < 0 ? Math.min(y2 + 2 * u, this.img.height - 22 * u) : by - 22 * u; x.fillStyle = col; x.fillRect(bx, Y, w, 20 * u); x.fillStyle = s.ink || '#111'; x.fillText(s.label, bx + 5 * u, Y + 14.5 * u); }
    }
    const c = this.cur; if (ui && c) { x.strokeStyle = '#fff'; x.lineWidth = 2 * u; x.beginPath(); const P = c.type === 'box' ? this.corners(c) : [...c.pts, ...(this.hov ? [this.hov] : [])]; P.forEach((p, i) => i ? x.lineTo(...p) : x.moveTo(...p)); if (c.type === 'box') x.closePath(); x.stroke(); if (c.type !== 'box') c.pts.forEach((p, i) => { x.beginPath(); x.arc(p[0], p[1], (i ? 4 : 6) * u, 0, 7); x.fillStyle = i ? '#fff' : '#ff2e7e'; x.fill(); }); }
  }
  async png() { const c = mk(this.img.width, this.img.height), x = ctx2(c); this.o.image && this.o.exportImage ? this.o.exportImage(x) : x.drawImage(this.img, 0, 0); this.render(x, Math.max(1, c.width / 1100)); return blobOf(c); }
}
function seg(p, a, b) { const dx = b[0] - a[0], dy = b[1] - a[1], t = clamp(((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy || 1), 0, 1); return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy); }
