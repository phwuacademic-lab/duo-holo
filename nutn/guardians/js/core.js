// 共用工具：物理（方塊碰撞）、尋路、輸入、音效
import * as THREE from 'three';
export const V3 = THREE.Vector3;
export const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
export const lerp = (a, b, t) => a + (b - a) * t;
export const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
export const rnd = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);
export const pick = a => a[Math.random() * a.length | 0];
export const angDiff = (a, b) => { let d = (b - a) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return d; };
export function seeded(seed) { let s = seed; return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

/* ---------- 物理 ---------- */
export class Physics {
  constructor(bounds) { this.boxes = []; this.b = bounds; this.cs = 6; this.grid = new Map(); }
  add(x0, y0, z0, x1, y1, z1, o = {}) {
    const b = { x0, y0, z0, x1, y1, z1, surf: 'stone', ...o }; this.boxes.push(b);
    for (let i = Math.floor(x0 / this.cs); i <= Math.floor(x1 / this.cs); i++) for (let j = Math.floor(z0 / this.cs); j <= Math.floor(z1 / this.cs); j++) {
      const k = i * 4096 + j; let c = this.grid.get(k); if (!c) this.grid.set(k, c = []); c.push(b);
    }
    return b;
  }
  remove(b) { this.boxes.splice(this.boxes.indexOf(b), 1); for (const c of this.grid.values()) { const i = c.indexOf(b); if (i >= 0) c.splice(i, 1); } }
  near(x, z, r = 1) {
    const out = new Set(), s = this.cs;
    for (let i = Math.floor((x - r) / s); i <= Math.floor((x + r) / s); i++) for (let j = Math.floor((z - r) / s); j <= Math.floor((z + r) / s); j++) { const c = this.grid.get(i * 4096 + j); if (c) for (const b of c) out.add(b); }
    return out;
  }
  ground(x, z, maxY, pad = .18) { let g = 0; for (const b of this.near(x, z, pad)) if (b.y1 <= maxY && b.y1 > g && x > b.x0 - pad && x < b.x1 + pad && z > b.z0 - pad && z < b.z1 + pad) g = b.y1; return g; }
  ceiling(x, z, y) { let c = 1e9; for (const b of this.near(x, z, .2)) if (b.y0 >= y && b.y0 < c && x > b.x0 && x < b.x1 && z > b.z0 && z < b.z1) c = b.y0; return c; }
  push(p, r, h, step = .45) {
    for (let k = 0; k < 2; k++) for (const b of this.near(p.x, p.z, r)) {
      if (b.y1 <= p.y + step || b.y0 >= p.y + h) continue;
      const nx = clamp(p.x, b.x0, b.x1), nz = clamp(p.z, b.z0, b.z1), dx = p.x - nx, dz = p.z - nz, d2 = dx * dx + dz * dz;
      if (d2 >= r * r) continue;
      if (d2 > 1e-8) { const d = Math.sqrt(d2), f = (r - d) / d; p.x += dx * f; p.z += dz * f; }
      else { const l = p.x - b.x0, ri = b.x1 - p.x, t = p.z - b.z0, bo = b.z1 - p.z, m = Math.min(l, ri, t, bo); if (m === l) p.x = b.x0 - r; else if (m === ri) p.x = b.x1 + r; else if (m === t) p.z = b.z0 - r; else p.z = b.z1 + r; }
    }
    p.x = clamp(p.x, this.b.x0 + r, this.b.x1 - r); p.z = clamp(p.z, this.b.z0 + r, this.b.z1 - r);
  }
  ray(o, d, max = 200) {
    let best = max, hit = null, ax = 0;
    const ix = 1 / (d.x || 1e-9), iy = 1 / (d.y || 1e-9), iz = 1 / (d.z || 1e-9);
    for (const b of this.boxes) {
      if (b.noRay) continue;
      const tx1 = (b.x0 - o.x) * ix, tx2 = (b.x1 - o.x) * ix, ty1 = (b.y0 - o.y) * iy, ty2 = (b.y1 - o.y) * iy, tz1 = (b.z0 - o.z) * iz, tz2 = (b.z1 - o.z) * iz;
      const nx = Math.min(tx1, tx2), ny = Math.min(ty1, ty2), nz = Math.min(tz1, tz2), t0 = Math.max(nx, ny, nz), t1 = Math.min(Math.max(tx1, tx2), Math.max(ty1, ty2), Math.max(tz1, tz2));
      if (t1 < 0 || t0 > t1 || t0 < 0 || t0 >= best) continue;
      best = t0; hit = b; ax = t0 === nx ? 0 : t0 === ny ? 1 : 2;
    }
    const n = new V3();
    if (d.y < 0) { const t = -o.y * iy; if (t > 0 && t < best) { best = t; hit = { surf: 'ground' }; ax = 1; } }
    if (!hit) return null;
    n.setComponent(ax, -Math.sign(d.getComponent(ax)));
    return { dist: best, box: hit, normal: n, point: o.clone().addScaledVector(d, best) };
  }
  los(a, b) { const d = b.clone().sub(a), l = d.length(); if (l < .01) return true; d.multiplyScalar(1 / l); const h = this.ray(a, d, l - .05); return !h; }

  buildNav() {
    const { x0, x1, z0, z1 } = this.b; this.w = Math.ceil(x1 - x0); this.h = Math.ceil(z1 - z0); this.nav = new Uint8Array(this.w * this.h);
    const p = .42;
    for (const b of this.boxes) { if (b.y1 < .5 || b.y0 > 1.5 || b.noNav) continue;
      for (let i = Math.max(0, Math.floor(b.x0 - p - x0 - .5)); i <= Math.min(this.w - 1, Math.ceil(b.x1 + p - x0 - .5)); i++) for (let j = Math.max(0, Math.floor(b.z0 - p - z0 - .5)); j <= Math.min(this.h - 1, Math.ceil(b.z1 + p - z0 - .5)); j++) {
        const cx = x0 + i + .5, cz = z0 + j + .5; if (cx > b.x0 - p && cx < b.x1 + p && cz > b.z0 - p && cz < b.z1 + p) this.nav[j * this.w + i] = 1; } }
    // 只保留與大廣場相通的格子，避免目標落在封閉處
    this.reach = new Uint8Array(this.w * this.h); const st = [this.cell(6, -24)]; this.reach[st[0]] = 1;
    while (st.length) { const c = st.pop(), i = c % this.w, j = c / this.w | 0; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const x = i + a, z = j + b; if (x < 0 || z < 0 || x >= this.w || z >= this.h) continue; const k = z * this.w + x; if (!this.nav[k] && !this.reach[k]) { this.reach[k] = 1; st.push(k); } } }
  }
  cell(x, z) { return clamp(Math.floor(z - this.b.z0), 0, this.h - 1) * this.w + clamp(Math.floor(x - this.b.x0), 0, this.w - 1); }
  walk(x, z) { return !!this.reach[this.cell(x, z)]; }
  snap(x, z) { let c = this.cell(x, z); if (this.reach[c]) return c; const i0 = c % this.w, j0 = c / this.w | 0; for (let r = 1; r < 8; r++) { let b = -1, bd = 1e9; for (let i = -r; i <= r; i++) for (let j = -r; j <= r; j++) { const a = i0 + i, e = j0 + j; if (a < 0 || e < 0 || a >= this.w || e >= this.h) continue; const k = e * this.w + a; if (this.reach[k] && i * i + j * j < bd) { bd = i * i + j * j; b = k; } } if (b >= 0) return b; } return -1; }
  pos(c) { return new V3(this.b.x0 + c % this.w + .5, 0, this.b.z0 + (c / this.w | 0) + .5); }
  path(a, b) {
    const s = this.snap(a.x, a.z), g = this.snap(b.x, b.z); if (s < 0 || g < 0) return null; if (s === g) return [this.pos(g)];
    const W = this.w, N = W * this.h; if (!this.gs) { this.gs = new Float32Array(N); this.from = new Int32Array(N); this.stamp = new Uint32Array(N); this.sid = 0; }
    const id = ++this.sid, gs = this.gs, heap = [], gi = g % W, gj = g / W | 0;
    const hh = c => { const dx = Math.abs(c % W - gi), dz = Math.abs((c / W | 0) - gj); return Math.max(dx, dz) + .414 * Math.min(dx, dz); };
    const up = (f, c) => { let i = heap.length; heap.push([f, c]); while (i) { const p = i - 1 >> 1; if (heap[p][0] <= f) break; heap[i] = heap[p]; i = p; } heap[i] = [f, c]; };
    const pop = () => { const t = heap[0], l = heap.pop(); if (heap.length) { let i = 0; for (; ;) { let c = 2 * i + 1; if (c >= heap.length) break; if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++; if (heap[c][0] >= l[0]) break; heap[i] = heap[c]; i = c; } heap[i] = l; } return t; };
    gs[s] = 0; this.stamp[s] = id; this.from[s] = -1; up(hh(s), s); let n = 0;
    while (heap.length && n++ < 9000) { const c = pop()[1]; if (c === g) break; const i = c % W, j = c / W | 0;
      for (let a = -1; a < 2; a++) for (let b2 = -1; b2 < 2; b2++) { if (!a && !b2) continue; const x = i + a, z = j + b2; if (x < 0 || z < 0 || x >= W || z >= this.h) continue; const k = z * W + x; if (!this.reach[k]) continue; if (a && b2 && (!this.reach[j * W + x] || !this.reach[z * W + i])) continue;
        const ng = gs[c] + (a && b2 ? 1.414 : 1); if (this.stamp[k] !== id || ng < gs[k]) { gs[k] = ng; this.stamp[k] = id; this.from[k] = c; up(ng + hh(k), k); } } }
    if (this.stamp[g] !== id) return null; const cells = []; for (let c = g; c >= 0; c = this.from[c]) cells.push(c); cells.reverse();
    const out = []; let i = 0; while (i < cells.length - 1) { let j = Math.min(cells.length - 1, i + 24); while (j > i + 1 && !this.clear(cells[i], cells[j])) j--; out.push(this.pos(cells[j])); i = j; } return out;
  }
  clear(a, b) { const W = this.w; let x = a % W + .5, z = (a / W | 0) + .5; const dx = b % W + .5 - x, dz = (b / W | 0) + .5 - z, n = Math.ceil(Math.hypot(dx, dz) * 3); for (let i = 0; i <= n; i++) if (!this.reach[Math.floor(z + dz * i / n) * W + Math.floor(x + dx * i / n)]) return false; return true; }
  randomNear(p, r0, r1) { for (let i = 0; i < 60; i++) { const a = rnd(6.283), r = rnd(r0, r1), x = p.x + Math.cos(a) * r, z = p.z + Math.sin(a) * r; if (x > this.b.x0 + 1 && x < this.b.x1 - 1 && z > this.b.z0 + 1 && z < this.b.z1 - 1 && this.walk(x, z)) return new V3(x, 0, z); } return null; }
}

/* ---------- 音效：全部即時合成 ---------- */
export class Sound {
  constructor() { this.vol = .8; this.buf = {}; this.last = {}; this.level = 0; }
  init() {
    if (this.ctx) { this.ctx.resume?.().catch(() => { }); return; }
    try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return; }
    const c = this.ctx; this.out = c.createGain(); this.out.gain.value = this.vol; const cp = c.createDynamicsCompressor(); this.out.connect(cp).connect(c.destination); this.make(); this.music();
  }
  setVol(v) { this.vol = v; if (this.out) this.out.gain.value = v; }
  gen(name, dur, fn) { const r = this.ctx.sampleRate, n = dur * r | 0, b = this.ctx.createBuffer(1, n, r), d = b.getChannelData(0), st = { a: 0, b: 0, c: 0 }; for (let i = 0; i < n; i++) d[i] = fn(i / r, i / n, st); this.buf[name] = b; }
  make() {
    const N = () => Math.random() * 2 - 1, S = Math.sin, E = Math.exp, T = 6.2832;
    const shot = (len, low, dec, cr) => (t, u, s) => { const n = N(); s.a += (n - s.a) * (.12 + .55 * E(-t * 60)); s.b += (n - s.b) * .06; return Math.tanh((s.a * 1.8 * E(-t * dec) + S(T * (low * t + 22 * (1 - E(-t * 30)) / 30 * 3)) * E(-t * 18) * 1.1 + n * cr * E(-t * 220) + s.b * 1.6 * E(-t * 5) * .5) * 1.5) * (1 - u) * .8; };
    this.gen('rifle', .55, shot(.55, 62, 16, .9)); this.gen('sniper', 1.3, shot(1.3, 44, 7, 1.1)); this.gen('pistol', .4, shot(.4, 90, 22, .8));
    this.gen('zap', .28, (t, u) => (S(T * (1500 * t - 2100 * t * t)) * .5 + N() * .16) * E(-t * 13) * .7);
    this.gen('boom', 1.7, (t, u, s) => { s.a += (N() - s.a) * (.03 + .3 * E(-t * 9)); return Math.tanh((s.a * 5 * E(-t * 2.6) + S(T * 40 * t) * E(-t * 5)) * 1.4) * (1 - u); });
    this.gen('metal', .22, (t) => (S(T * 1830 * t) + S(T * 2710 * t) * .7 + S(T * 4120 * t) * .4 + N() * .6 * E(-t * 90)) * E(-t * 24) * .3);
    this.gen('stone', .13, (t, u, s) => { s.a += (N() - s.a) * .4; return s.a * E(-t * 45) * .9; });
    this.gen('step', .13, (t, u, s) => { s.a += (N() - s.a) * .13; return s.a * E(-t * 34) * 1.3; });
    this.gen('click', .06, (t) => (S(T * 1200 * t) * .4 + N() * .4) * E(-t * 90) * .6);
    this.gen('mag', .2, (t, u, s) => { s.a += (N() - s.a) * .35; return (s.a * (E(-t * 60) + .8 * E(-Math.abs(t - .11) * 120)) + S(T * 700 * t) * E(-t * 50) * .2) * .8; });
    this.gen('warn', .5, (t) => S(T * (520 + 380 * t) * t) * Math.sign(S(T * 13 * t)) * .22 * (1 - t));
    this.gen('hit', .07, (t) => S(T * 1900 * t) * E(-t * 55) * .5); this.gen('kill', .2, (t) => (S(T * 880 * t) + S(T * 1320 * t)) * E(-t * 17) * .3);
    this.gen('hurt', .3, (t, u, s) => { s.a += (N() - s.a) * .1; return (s.a * 2 + S(T * 85 * t)) * E(-t * 12) * .8; });
    this.gen('ok', .7, (t) => (S(T * 660 * t) * E(-t * 7) + (t > .13 ? S(T * 990 * t) * E(-(t - .13) * 6) : 0)) * .28);
    this.gen('bark', .3, (t, u, s) => { s.a += (N() - s.a) * .3; return (Math.sign(S(T * (190 - 260 * t) * t)) * .3 + s.a * .4) * E(-t * 13); });
    this.gen('radio', .16, (t) => (N() * .25 + S(T * 1050 * t) * .3) * (1 - t / .16) * .5); this.gen('steam', 1.1, (t, u, s) => { const n = N(); s.a += (n - s.a) * .5; return (n - s.a) * (1 - u) * .7; });
    this.gen('noise', 3, (t, u, s) => { s.a += (N() - s.a) * .08; return s.a * 1.4; }); this.gen('rotor', 1, (t) => (S(T * 118 * t) * .5 + S(T * 236 * t) * .3 + S(T * 351 * t) * .16) * (.7 + .3 * S(T * 24 * t)) * .5);
  }
  play(name, { gain = 1, pos, rate = 1, gap = 0 } = {}) {
    if (!this.ctx || !this.buf[name]) return; const t = this.ctx.currentTime; if (gap && t - (this.last[name] || -9) < gap) return; this.last[name] = t;
    let g = gain, pan = 0; if (pos && this.ear) { const dx = pos.x - this.ear.x, dz = pos.z - this.ear.z, d = Math.hypot(dx, dz, (pos.y || 0) - this.ear.y); g *= 1 / (1 + d * .085); if (g < .012) return; pan = d > .5 ? clamp((dx * Math.cos(this.yaw) - dz * Math.sin(this.yaw)) / d, -1, 1) * .75 : 0; }
    const s = this.ctx.createBufferSource(), a = this.ctx.createGain(); s.buffer = this.buf[name]; s.playbackRate.value = rate * rnd(.95, 1.05); a.gain.value = g; s.connect(a);
    if (this.ctx.createStereoPanner) { const p = this.ctx.createStereoPanner(); p.pan.value = pan; a.connect(p).connect(this.out); } else a.connect(this.out); s.start();
  }
  loop(name, freq) { const s = this.ctx.createBufferSource(), g = this.ctx.createGain(), f = this.ctx.createBiquadFilter(); s.buffer = this.buf[name]; s.loop = true; f.type = 'lowpass'; f.frequency.value = freq; g.gain.value = 0; s.connect(f).connect(g).connect(this.out); s.start(); return g.gain; }
  music() { this.rain = this.loop('noise', 3800); this.wind = this.loop('noise', 420); this.rotor = this.loop('rotor', 900); this.wind.value = .1; this.beat = 0; this.next = 0; }
  update(eye, yaw, dt, st) {
    this.ear = eye; this.yaw = yaw; if (!this.ctx) return; this.rain.value = damp(this.rain.value, st.rain * .28, 2, dt); this.rotor.value = damp(this.rotor.value, st.rotor * .16, 4, dt);
    this.level = damp(this.level, st.heat, .6, dt); const t = this.ctx.currentTime; if (this.next < t) this.next = t + .05; // 戰鬥越激烈，鼓點層次越多
    while (this.next < t + .15) { const b = this.beat++ % 32, l = st.play ? this.level : 0; if (l > .12) { if (b % 8 === 0) this.note(55, .28, .3 * l, 'sine', 30); if (l > .45 && (b % 8 === 6 || b % 16 === 10)) this.note(70, .16, .2 * l, 'triangle', 40); if (b % 2 === 0) this.note([110, 110, 130.8, 110, 146.8, 130.8, 110, 98][b / 4 | 0] * (b % 8 === 4 ? 2 : 1), .13, .055 * l, 'sawtooth'); } else if (b === 0 && st.menu) { for (const f of [220, 277.2, 329.6]) this.note(f, 3.2, .022, 'sine'); } this.next += .125; }
  }
  note(f, d, v, type, to) { const c = this.ctx, o = c.createOscillator(), g = c.createGain(), l = c.createBiquadFilter(); l.type = 'lowpass'; l.frequency.value = 1100; o.type = type; o.frequency.setValueAtTime(f * (to ? 2 : 1), this.next); if (to) o.frequency.exponentialRampToValueAtTime(to, this.next + d); g.gain.setValueAtTime(v, this.next); g.gain.exponentialRampToValueAtTime(.0001, this.next + d); o.connect(l).connect(g).connect(this.out); o.start(this.next); o.stop(this.next + d + .02); }
}

/* ---------- 輸入：鍵鼠、觸控、手把 ---------- */
export class Input {
  constructor(el) {
    this.el = el; this.k = {}; this.hit = {}; this.lx = this.ly = 0; this.mx = this.mz = 0; this.fire = this.ads = false; this.locked = false; this.canLock = true; this.touch = false; this.active = false; this.edge = [0, 0]; this.tb = {};
    addEventListener('keydown', e => { if (/INPUT|TEXTAREA/.test(e.target.tagName)) return; if (this.active && /^(Space|Tab|Arrow|Key|Digit|Slash|Quote)/.test(e.code)) e.preventDefault(); if (!e.repeat) this.hit[e.code] = 1; this.k[e.code] = 1; });
    addEventListener('keyup', e => { this.k[e.code] = 0; }); addEventListener('blur', () => { this.k = {}; this.fire = this.ads = false; });
    document.addEventListener('pointerlockchange', () => { const was = this.locked; this.locked = document.pointerLockElement === el; if (was && !this.locked && this.active) this.onUnlock?.(); });
    document.addEventListener('pointerlockerror', () => { this.canLock = false; });
    el.addEventListener('mousedown', e => { if (!this.active || this.touch) return; if (!this.locked && this.canLock) this.lock(); if (e.button === 0) { this.fire = true; this.hit.Fire = 1; } if (e.button === 2) this.ads = true; });
    addEventListener('mouseup', e => { if (e.button === 0) this.fire = false; if (e.button === 2) this.ads = false; }); el.addEventListener('contextmenu', e => e.preventDefault());
    addEventListener('mousemove', e => { if (!this.active || this.touch) return; this.lx += clamp(e.movementX, -180, 180); this.ly += clamp(e.movementY, -180, 180); const w = innerWidth, h = innerHeight, m = .06; this.edge = [e.clientX < w * m ? -1 : e.clientX > w * (1 - m) ? 1 : 0, e.clientY < h * m ? -1 : e.clientY > h * (1 - m) ? 1 : 0]; });
    addEventListener('wheel', e => { if (this.active) this.hit[e.deltaY > 0 ? 'WheelDn' : 'WheelUp'] = 1; }, { passive: true });
  }
  lock() { try { const p = this.el.requestPointerLock?.(); p?.catch?.(() => { this.canLock = false; }); if (!this.el.requestPointerLock) this.canLock = false; } catch { this.canLock = false; } }
  unlock() { if (document.pointerLockElement) document.exitPointerLock(); }
  down(...c) { return c.some(x => this.k[x] || this.tb[x]); }
  press(...c) { let r = false; for (const x of c) if (this.hit[x]) { r = true; this.hit[x] = 0; } return r; }
  poll(dt) {
    let x = 0, z = 0; if (this.k.KeyA) x--; if (this.k.KeyD) x++; if (this.k.KeyW) z--; if (this.k.KeyS) z++; if (this.stick) { x += this.stick[0]; z += this.stick[1]; }
    if (this.k.ArrowLeft) this.lx -= 620 * dt; if (this.k.ArrowRight) this.lx += 620 * dt; if (this.k.ArrowUp) this.ly -= 420 * dt; if (this.k.ArrowDown) this.ly += 420 * dt;
    if (!this.locked && !this.touch && this.active) { this.lx += this.edge[0] * 700 * dt; this.ly += this.edge[1] * 350 * dt; }
    this.padFire = this.padAds = this.padUse = this.padNade = this.padRun = false;
    const g = navigator.getGamepads && [...navigator.getGamepads()].find(Boolean);
    if (g) { const dz = v => Math.abs(v) < .16 ? 0 : v, b = i => g.buttons[i]?.pressed, ed = (i, n) => { const p = b(i); if (p && !this['p' + i]) this.hit[n] = 1; this['p' + i] = p; };
      x += dz(g.axes[0]); z += dz(g.axes[1]); const ax = dz(g.axes[2] || 0), ay = dz(g.axes[3] || 0); this.lx += ax * Math.abs(ax) * 1500 * dt; this.ly += ay * Math.abs(ay) * 900 * dt; this.padFire = b(7); this.padAds = b(6); this.padUse = b(2); this.padNade = b(5); this.padRun = b(10); ed(7, 'Fire'); ed(0, 'Space'); ed(1, 'KeyC'); ed(2, 'KeyR'); ed(3, 'WheelDn'); ed(9, 'Escape'); ed(11, 'KeyV'); }
    const l = Math.hypot(x, z); if (l > 1) { x /= l; z /= l; } this.mx = x; this.mz = z;
  }
  look() { const r = [this.lx, this.ly]; this.lx = this.ly = 0; return r; }
  clear() { this.hit = {}; }
}
