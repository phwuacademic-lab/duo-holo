// 立體檢視：單指旋轉、雙指縮放平移，Z 軸朝上
class View3D {
  constructor(host) {
    if (!window.THREE) throw Error('立體元件沒有載入，請確認網路後重新整理');
    this.box = document.createElement('div'); this.box.className = 'cv'; host.append(this.box); this.g = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); this.g.setPixelRatio(Math.min(2, devicePixelRatio)); this.box.append(this.g.domElement);
    this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(38, 1, .01, 1e5); this.cam.up.set(0, 0, 1); this.scene.add(new THREE.HemisphereLight(0xffffff, 0x55565a, .95)); const l = new THREE.DirectionalLight(0xffffff, .55); l.position.set(3, -5, 8); this.scene.add(l);
    this.root = new THREE.Group(); this.scene.add(this.root); this.t = new THREE.Vector3(); this.az = -.9; this.el = .5; this.r = 10; const P = new Map(), c = this.g.domElement; c.style.touchAction = 'none';
    c.onpointerdown = e => { c.setPointerCapture(e.pointerId); P.set(e.pointerId, [e.clientX, e.clientY]); };
    c.onpointerup = c.onpointercancel = e => P.delete(e.pointerId);
    c.onpointermove = e => { const o = P.get(e.pointerId); if (!o) return; const dx = e.clientX - o[0], dy = e.clientY - o[1]; if (P.size === 2) { const q = [...P].find(([k]) => k !== e.pointerId)[1], D = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]); this.r *= D(o, q) / (D([e.clientX, e.clientY], q) || 1); this.pan(dx / 2, dy / 2); } else if (e.buttons === 2 || e.shiftKey) this.pan(dx, dy); else { this.az -= dx * .008; this.el = clamp(this.el + dy * .008, -1.5, 1.55); } P.set(e.pointerId, [e.clientX, e.clientY]); this.draw(); };
    c.oncontextmenu = e => e.preventDefault(); c.addEventListener('wheel', e => { e.preventDefault(); this.r *= Math.exp(e.deltaY * .001); this.draw(); }, { passive: false });
    this.ro = new ResizeObserver(() => { const r = this.box.getBoundingClientRect(); if (!r.width) return; this.g.setSize(r.width, r.height); this.cam.aspect = r.width / r.height; this.cam.updateProjectionMatrix(); if (this.bb) this.fit(this.bb, true); this.draw(); }); this.ro.observe(this.box);
  }
  pan(dx, dy) { const s = this.r * .0012, m = this.cam.matrix.elements; this.t.addScaledVector(new THREE.Vector3(m[0], m[1], m[2]), -dx * s).addScaledVector(new THREE.Vector3(m[4], m[5], m[6]), dy * s); }
  clear() { const kill = o => { o.geometry?.dispose(); o.material?.dispose?.(); }; this.root.traverse(kill); this.root.clear(); }
  fit(bb, keep) { this.bb = bb; const s = bb.getSize(new THREE.Vector3()); bb.getCenter(this.t); if (!keep) { this.az = -.9; this.el = .45; } this.reach(); this.draw(); }
  reach() { // 算出剛好容納整個外框的距離
    const b = this.bb, T = Math.tan(19 * Math.PI / 180), A = this.cam.aspect || 1.5, c = Math.cos(this.el), s = Math.sin(this.el), ca = Math.cos(this.az), sa = Math.sin(this.az); let r = 0; for (let i = 0; i < 8; i++) { const x = (i & 1 ? b.max.x : b.min.x) - this.t.x, y = (i & 2 ? b.max.y : b.min.y) - this.t.y, z = (i & 4 ? b.max.z : b.min.z) - this.t.z, d = x * c * ca + y * c * sa + z * s, R = -x * sa + y * ca, U = -x * s * ca - y * s * sa + z * c; r = Math.max(r, Math.abs(R) / T / A + d, Math.abs(U) / T + d); } this.r = r * 1.07;
  }
  draw() { if (this.raf) return; this.raf = requestAnimationFrame(() => { this.raf = 0; const c = Math.cos(this.el); this.cam.position.set(this.t.x + this.r * c * Math.cos(this.az), this.t.y + this.r * c * Math.sin(this.az), this.t.z + this.r * Math.sin(this.el)); this.cam.near = this.r / 200; this.cam.far = this.r * 50; this.cam.updateProjectionMatrix(); this.cam.lookAt(this.t); this.g.render(this.scene, this.cam); }); }
}
// 三角網最近點搜尋
class BVH {
  constructor(T) { this.T = T; const n = T.length / 9; this.ix = Uint32Array.from({ length: n }, (_, i) => i); this.c = new Float32Array(n * 3); for (let i = 0; i < n; i++) for (let a = 0; a < 3; a++) this.c[i * 3 + a] = (T[i * 9 + a] + T[i * 9 + 3 + a] + T[i * 9 + 6 + a]) / 3; this.root = n ? this.build(0, n) : null; }
  build(s, e) {
    const b = [1e30, 1e30, 1e30, -1e30, -1e30, -1e30], T = this.T; for (let i = s; i < e; i++) { const o = this.ix[i] * 9; for (let k = 0; k < 9; k++) { const a = k % 3, v = T[o + k]; if (v < b[a]) b[a] = v; if (v > b[a + 3]) b[a + 3] = v; } }
    if (e - s <= 6) return { b, s, e }; const d = [b[3] - b[0], b[4] - b[1], b[5] - b[2]], a = d.indexOf(Math.max(...d)), sub = this.ix.slice(s, e).sort((p, q) => this.c[p * 3 + a] - this.c[q * 3 + a]); this.ix.set(sub, s); const m = (s + e) >> 1; return { b, l: this.build(s, m), r: this.build(m, e) };
  }
  near(x, y, z) { // 回傳距離與最近點
    let best = 1e30, bt = -1, bx = 0, by = 0, bz = 0; const T = this.T, bd = n => { const b = n.b, a = Math.max(b[0] - x, 0, x - b[3]), c = Math.max(b[1] - y, 0, y - b[4]), d = Math.max(b[2] - z, 0, z - b[5]); return a * a + c * c + d * d; }, st = [this.root];
    while (st.length) { const n = st.pop(); if (bd(n) >= best) continue; if (n.l) { const a = bd(n.l), b = bd(n.r); a < b ? st.push(n.r, n.l) : st.push(n.l, n.r); continue; } for (let i = n.s; i < n.e; i++) { const o = this.ix[i] * 9, q = triNear(x, y, z, T, o), d = (q[0] - x) ** 2 + (q[1] - y) ** 2 + (q[2] - z) ** 2; if (d < best) { best = d; bt = o; [bx, by, bz] = q; } } }
    const a = T.subarray(bt, bt + 9), nx = (a[4] - a[1]) * (a[8] - a[2]) - (a[5] - a[2]) * (a[7] - a[1]), ny = (a[5] - a[2]) * (a[6] - a[0]) - (a[3] - a[0]) * (a[8] - a[2]), nz = (a[3] - a[0]) * (a[7] - a[1]) - (a[4] - a[1]) * (a[6] - a[0]);
    const L = Math.hypot(nx, ny, nz) || 1; return { n: [nx / L, ny / L, nz / L], d: Math.sqrt(best), s: nx * (x - bx) + ny * (y - by) + nz * (z - bz) < 0 ? -1 : 1, x: bx, y: by, z: bz };
  }
}
function triNear(px, py, pz, T, o) {
  const ax = T[o], ay = T[o + 1], az = T[o + 2], abx = T[o + 3] - ax, aby = T[o + 4] - ay, abz = T[o + 5] - az, acx = T[o + 6] - ax, acy = T[o + 7] - ay, acz = T[o + 8] - az, d1 = abx * (px - ax) + aby * (py - ay) + abz * (pz - az), d2 = acx * (px - ax) + acy * (py - ay) + acz * (pz - az), P = (u, v) => [ax + abx * u + acx * v, ay + aby * u + acy * v, az + abz * u + acz * v];
  if (d1 <= 0 && d2 <= 0) return P(0, 0); const bx = px - T[o + 3], by = py - T[o + 4], bz = pz - T[o + 5], d3 = abx * bx + aby * by + abz * bz, d4 = acx * bx + acy * by + acz * bz; if (d3 >= 0 && d4 <= d3) return P(1, 0);
  const vc = d1 * d4 - d3 * d2; if (vc <= 0 && d1 >= 0 && d3 <= 0) return P(d1 / (d1 - d3 || 1), 0); const cx = px - T[o + 6], cy = py - T[o + 7], cz = pz - T[o + 8], d5 = abx * cx + aby * cy + abz * cz, d6 = acx * cx + acy * cy + acz * cz; if (d6 >= 0 && d5 <= d6) return P(0, 1);
  const vb = d5 * d2 - d1 * d6; if (vb <= 0 && d2 >= 0 && d6 <= 0) return P(0, d2 / (d2 - d6 || 1)); const va = d3 * d6 - d5 * d4; if (va <= 0 && d4 - d3 >= 0 && d5 - d6 >= 0) { const w = (d4 - d3) / (d4 - d3 + d5 - d6 || 1); return P(1 - w, w); } const D = 1 / (va + vb + vc); return P(vb * D, vc * D);
}
// 檔案讀取：點雲與模型
const Geo = {
  MAX: 300000,
  async cloud(f) {
    const n = f.name.toLowerCase(); if (n.endsWith('.laz')) throw Error('LAZ 是壓縮格式，請先轉成 LAS'); if (n.endsWith('.e57') || n.endsWith('.rcp')) throw Error('請先匯出成 LAS、PLY 或 XYZ'); const b = await f.arrayBuffer(); let P;
    if (n.endsWith('.las')) P = Geo.las(b); else if (n.endsWith('.ply')) P = Geo.ply(b); else P = Geo.xyz(new TextDecoder().decode(b)); if (P.length < 30) throw Error('檔案裡找不到足夠的點座標'); return P;
  },
  xyz(t) { const L = t.split('\n'), k = Math.max(1, Math.ceil(L.length / Geo.MAX)), o = []; for (let i = 0; i < L.length; i += k) { const a = L[i].trim().split(/[\s,;]+/).map(Number); if (a.length >= 3 && a.slice(0, 3).every(Number.isFinite)) o.push(a[0], a[1], a[2]); } return Float64Array.from(o); },
  las(b) { const v = new DataView(b); if (v.getUint32(0, false) !== 0x4c415346) throw Error('這不是有效的 LAS 檔'); const off = v.getUint32(96, true), rl = v.getUint16(105, true); if (v.getUint8(104) & 128) throw Error('這個檔案是壓縮的 LAZ，請先轉成 LAS'); let n = v.getUint32(107, true); if (!n && v.getUint8(25) >= 4) n = Number(v.getBigUint64(247, true)); n = Math.min(n, Math.floor((b.byteLength - off) / rl)); const s = [131, 139, 147, 155, 163, 171].map(p => v.getFloat64(p, true)), k = Math.max(1, Math.ceil(n / Geo.MAX)), o = []; for (let i = 0; i < n; i += k) for (let a = 0; a < 3; a++) o.push(v.getInt32(off + i * rl + a * 4, true) * s[a] + s[a + 3]); return Float64Array.from(o); },
  ply(b, mesh) {
    const hd = new TextDecoder('latin1').decode(b.slice(0, 8192)), e = hd.indexOf('end_header'); if (e < 0) throw Error('這不是有效的 PLY 檔'); const st = hd.indexOf('\n', e) + 1, el = [], S = { char: 1, int8: 1, uchar: 1, uint8: 1, short: 2, int16: 2, ushort: 2, uint16: 2, int: 4, int32: 4, uint: 4, uint32: 4, float: 4, float32: 4, double: 8, float64: 8 }; let F = '';
    for (const l of hd.slice(0, e).split('\n')) { const a = l.trim().split(/\s+/); if (a[0] === 'format') F = a[1]; if (a[0] === 'element') el.push({ n: a[1], c: +a[2], p: [] }); if (a[0] === 'property') el.at(-1).p.push(a[1] === 'list' ? { l: a[2], t: a[3], n: a[4] } : { t: a[1], n: a[2] }); }
    const P = [], T = []; let get, next = () => { }; if (F === 'ascii') { const L = new TextDecoder().decode(b.slice(st)).split(/\s+/); let i = L[0] === '' ? 1 : 0; get = () => +L[i++]; } else { const v = new DataView(b), le = F.includes('little'); let i = st; get = t => { const s = S[t], u = /^u/.test(t), r = t[0] === 'f' ? v.getFloat32(i, le) : t[0] === 'd' ? v.getFloat64(i, le) : s === 1 ? (u ? v.getUint8(i) : v.getInt8(i)) : s === 2 ? (u ? v.getUint16(i, le) : v.getInt16(i, le)) : u ? v.getUint32(i, le) : v.getInt32(i, le); i += s; return t === 'float64' ? (i -= s, i += 8, v.getFloat64(i - 8, le)) : r; }; }
    for (const E of el) { const k = mesh || E.n !== 'vertex' ? 1 : Math.max(1, Math.ceil(E.c / Geo.MAX)); if (E.n !== 'vertex' && !mesh) break; for (let i = 0; i < E.c; i++) { const r = {}; for (const p of E.p) { if (p.l) { const n = get(p.l), a = []; for (let j = 0; j < n; j++) a.push(get(p.t)); r[p.n] = a; } else r[p.n] = get(p.t); } if (E.n === 'vertex') { if (i % k === 0) P.push(r.x, r.y, r.z); } else { const a = r.vertex_indices || r.vertex_index; if (a) for (let j = 2; j < a.length; j++) for (const q of [a[0], a[j - 1], a[j]]) T.push(P[q * 3], P[q * 3 + 1], P[q * 3 + 2]); } } }
    return Float64Array.from(mesh ? T : P);
  },
  async model(f, unit) {
    const n = f.name.toLowerCase(), b = await f.arrayBuffer(); let T; if (n.endsWith('.ifc')) return Geo.ifc(b);
    if (n.endsWith('.obj')) { const P = []; T = []; for (const l of new TextDecoder().decode(b).split('\n')) { const a = l.trim().split(/\s+/); if (a[0] === 'v') P.push(a.slice(1, 4).map(Number)); else if (a[0] === 'f') { const q = a.slice(1).map(s => { const i = parseInt(s); return P[i < 0 ? P.length + i : i - 1]; }); for (let j = 2; j < q.length; j++) if (q[0] && q[j - 1] && q[j]) T.push(...q[0], ...q[j - 1], ...q[j]); } } T = Float64Array.from(T); }
    else if (n.endsWith('.stl')) { const v = new DataView(b), c = b.byteLength > 84 ? v.getUint32(80, true) : 0; if (84 + c * 50 === b.byteLength) { T = new Float64Array(c * 9); for (let i = 0; i < c; i++) for (let k = 0; k < 9; k++) T[i * 9 + k] = v.getFloat32(84 + i * 50 + 12 + k * 4, true); } else T = Float64Array.from([...new TextDecoder().decode(b).matchAll(/vertex\s+(\S+)\s+(\S+)\s+(\S+)/g)].flatMap(m => [+m[1], +m[2], +m[3]])); }
    else if (n.endsWith('.ply')) T = Geo.ply(b, true); else throw Error('模型請使用 IFC、OBJ、STL 或 PLY'); if (T.length < 9) throw Error('模型裡沒有三角面'); return unit === 'mm' ? T.map(v => v / 1000) : T;
  },
  script(u) { return new Promise((r, j) => { const s = document.createElement('script'); s.src = u; s.onload = r; s.onerror = () => j(Error('IFC 讀取元件載入失敗，請確認網路，或改用 OBJ')); document.head.append(s); }); },
  // IFC 元件原本會動態產生程式碼，頁面安全政策不允許，改以固定函式完成同樣的參數轉換
  fn(Real) {
    const S = function (...a) { const body = a.pop(), n = a.filter(s => /^argType\d+$/.test(s)).length, stack = body.includes('var destructors = []'), self = body.includes('var thisWired ='), ret = body.includes('return ret;'); return (...v) => { const [bad, invoker, target, run, rt, cls] = v, T = v.slice(6, 6 + n), D = a.slice(6 + n).map((s, i) => [s === 'thisWired_dtor' ? -1 : parseInt(s.slice(3)), v[6 + n + i]]); return function (...g) { if (g.length !== n) bad(`參數數量不符：${g.length}／${n}`); const ds = stack ? [] : null, me = self ? cls.toWireType(ds, this) : 0, w = T.map((t, i) => t.toWireType(ds, g[i])), r = self ? invoker(target, me, ...w) : invoker(target, ...w); if (stack) run(ds); else for (const [i, f] of D) f(i < 0 ? me : w[i]); if (ret) return rt.fromWireType(r); }; }; };
    S.prototype = Real.prototype; return S;
  },
  async ifc(b) {
    if (!Geo.api) { toast('首次讀取 IFC，正在載入元件（約 7 MB）'); if (!window.WebIFC) await Geo.script('https://cdn.jsdelivr.net/npm/web-ifc@0.0.68/web-ifc-api-iife.js'); if (!window.IFC_WASM) await Geo.script('ifc-wasm.js'); const bin = Uint8Array.from(atob(IFC_WASM), c => c.charCodeAt(0)), F = window.fetch, a = new WebIFC.IfcAPI(); const Fn = window.Function; window.Function = Geo.fn(Fn); window.fetch = (u, o) => String(u?.url || u).includes('web-ifc') && String(u?.url || u).endsWith('.wasm') ? Promise.resolve(new Response(bin, { headers: { 'Content-Type': 'application/wasm' } })) : F(u, o); try { await a.Init(p => p, true); } finally { window.fetch = F; window.Function = Fn; } Geo.api = a; }
    const A = Geo.api, id = A.OpenModel(new Uint8Array(b)), T = []; A.StreamAllMeshes(id, m => { for (let i = 0; i < m.geometries.size(); i++) { const g = m.geometries.get(i), M = g.flatTransformation, G = A.GetGeometry(id, g.geometryExpressID), v = A.GetVertexArray(G.GetVertexData(), G.GetVertexDataSize()), ix = A.GetIndexArray(G.GetIndexData(), G.GetIndexDataSize()); for (const j of ix) { const x = v[j * 6], y = v[j * 6 + 1], z = v[j * 6 + 2], X = M[0] * x + M[4] * y + M[8] * z + M[12], Y = M[1] * x + M[5] * y + M[9] * z + M[13], Z = M[2] * x + M[6] * y + M[10] * z + M[14]; T.push(X, -Z, Y); } G.delete(); } }); A.CloseModel(id); if (!T.length) throw Error('IFC 裡沒有可用的幾何'); return Float64Array.from(T);
  },
};
