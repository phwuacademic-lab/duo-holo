{
const $ = i => document.getElementById(i), still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const KEY = 'znr-photo', store = (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } })();
const done = new Set(store.done || []); let cur = clamp(store.cur | 0, 0, 7), L, s, ready = false, dirty = true, T = 0, shotT = 0, tm;
const lab = { src: 'street', v: { ev: 0, hi: 0, sh: 0, con: 0, bp: 0, warm: 0, vib: 0, ...store.lab }, hist: [] };
const save = () => { try { localStorage.setItem(KEY, JSON.stringify({ done: [...done], cur, lab: lab.v })); } catch {} };
const toast = t => { $('toast').textContent = t; $('toast').hidden = false; clearTimeout(tm); tm = setTimeout(() => $('toast').hidden = true, 2200); };
const cx = g2($('cv'));

// 對比圖：手指放在照片任何位置都能左右拉；隱形滑桿只留給鍵盤與報讀軟體（iOS 的滑桿必須按準圓點才會動）
for (const c of document.querySelectorAll('.cmp')) {
  c.querySelector('input').addEventListener('input', e => setCmp(c, e.target.value));
  let on = false, x0 = 0, y0 = 0, side = false;
  const to = x => { const r = c.getBoundingClientRect(), w = c.offsetWidth; setCmp(c, clamp(((x - r.left - r.width / 2) / w + .5) * 100, 0, 100)); };
  c.addEventListener('pointerdown', e => { if (e.button) return; on = true; try { c.setPointerCapture(e.pointerId); } catch {} to(e.clientX); });
  c.addEventListener('pointermove', e => { if (on) to(e.clientX); });
  for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) c.addEventListener(n, () => on = false);
  c.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; side = false; }, { passive: true });
  c.addEventListener('touchmove', e => { // 橫拉時不讓頁面或 App 搶走手勢；直滑仍可捲動頁面
    const t = e.touches[0]; if (!side && Math.abs(t.clientX - x0) > Math.abs(t.clientY - y0)) side = true;
    if (side) { if (e.cancelable) e.preventDefault(); e.stopPropagation(); to(t.clientX); }
  }, { passive: false });
}
const setCmp = (c, v) => { c.querySelector('input').value = v; c.style.setProperty('--p', v + '%'); };

function head() {
  $('tabs').innerHTML = LESSONS.map((l, i) => `<button data-i="${i}" class="${done.has(i) ? 'ok' : ''}" aria-current="${i === cur}">${i + 1} ${l.s}</button>`).join('');
  $('bar').style.width = done.size / 8 * 100 + '%';
  $('bar').parentNode.setAttribute('aria-label', `課程進度：完成 ${done.size} 課，共 8 課`);
  $('no').textContent = `第 ${cur + 1} 課，共 8 課・已完成 ${done.size} 課`;
  $('start').textContent = done.size === 8 ? '再複習一次' : done.size || cur ? `接著上第 ${cur + 1} 課` : '開始第一課';
}
function ticks() { const k = L.tasks.map(t => !!t[1](s)); $('task').innerHTML = L.tasks.map((t, i) => `<li class="${k[i] ? 'ok' : ''}">${t[0]}</li>`).join(''); return k; }
function ui(tray = true) {
  const f = document.activeElement?.id;
  $('ptop').innerHTML = L.top(s); if (tray) { $('tray').innerHTML = L.tray(s); if (f && /^(rot|ev|f|ed)$/.test(f)) $(f)?.focus(); }
  $('over').innerHTML = L.over ? L.over(s) : ''; $('lock').hidden = !s.locked; ticks(); dirty = true;
}
function open(i, go) {
  cur = i; L = LESSONS[i]; s = L.init(); save(); head();
  $('tt').textContent = L.t; $('say').textContent = L.say; $('res').hidden = true; $('vf').classList.toggle('scroll', !!s.scroll); $('vf').classList.toggle('pany', L.drag === 'rot');
  $('real').innerHTML = L.real.map(t => `<li>${t}</li>`).join(''); $('tip').textContent = L.tip;
  $('q').textContent = '真南人考你：' + L.q; $('qa').hidden = true;
  const ord = [0, 1, 2].map((_, k) => (k + i) % 3); $('opt').innerHTML = ord.map(k => `<button data-o="${k}">${L.o[k]}</button>`).join('');
  ui();
  const b = $('tabs').children[i]; $('tabs').scrollTo({ left: b.offsetLeft - 60 });
  if (go) $('class').scrollIntoView();
}
function result(pass, msg) {
  const [b, a] = $('cmp').querySelectorAll('canvas');
  L.before(g2(b), s, shotT); L.draw(g2(a), s, { clean: 1, t: shotT });
  $('res').hidden = false; $('win').hidden = !pass; $('win').style.backgroundImage = `url(img/${done.size === 8 ? 'hero' : cur % 2 ? 'wink' : 'grin'}.webp)`;
  $('rt').textContent = pass ? done.size === 8 ? '八課全部完成，帶手機出門吧！' : '過關！左右拉拉看' : '還差一點'; $('rx').textContent = pass ? L.why : msg;
  $('next').hidden = !pass; $('next').textContent = cur < 7 ? `下一課：${LESSONS[cur + 1].s}` : '去練習台修自己的照片';
  setCmp($('cmp'), 50); $('res').scrollIntoView({ block: 'nearest' });
}
function judge() {
  ui(); const k = ticks(), pass = k.every(Boolean), m = L.miss?.(s) || '還沒做到：' + L.tasks.filter((_, i) => !k[i]).map(t => t[0]).join('、') + '。';
  if (pass) { done.add(cur); save(); head(); $('say').textContent = '就是這樣！往下看前後差在哪裡。'; } else $('say').textContent = m;
  result(pass, m);
}
function shoot() {
  if (!ready || s.run) return; shotT = T;
  if (L.shot) { const r = L.shot(s); if (r) { $('say').textContent = r[0]; ui(); return; } }
  if (cur === 4) {
    if (!s.sec) return judge();
    s.path = []; s.ox = s.oy = 0; s.run = .001; const t0 = performance.now(), ph = Math.random() * 6;
    $('shoot').classList.add('busy'); ui();
    const step = n => {
      if (L !== LESSONS[4]) return $('shoot').classList.remove('busy');
      const u = (n - t0) / 3000; s.run = clamp(u, .001, 1);
      const g = Math.min(1, u * 2.5); s.cx = clamp(g * (46 * Math.sin(u * 5 + ph) + 9 * Math.sin(u * 11)) + s.ox, -150, 150); s.cy = clamp(g * (40 * Math.cos(u * 4 + ph) - 14) + s.oy, -150, 150);
      if (s.path.length < u * 22) s.path.push([s.cx, s.cy]); dirty = true;
      if (u < 1) requestAnimationFrame(step); else { s.run = 0; $('shoot').classList.remove('busy'); ui(); judge(); }
    };
    return requestAnimationFrame(step);
  }
  judge();
}
$('shoot').onclick = shoot;

// 取景畫面上的手勢
let P = null;
const pos = e => { const r = $('vf').getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
const focusAt = ([x, y], lock) => {
  s.box = [x, y];
  if (L.focus === 'face') { s.face = isFace(x, y); s.ev = s.face ? 2.3 : y < .4 ? -.8 : .4; s.locked = lock && s.face; $('say').textContent = !s.face ? '你點到背景了，我的臉還是黑的。點我的臉！' : lock ? '鎖住了。上下拖畫面，讓天空的雲回來。' : '臉亮了！不過天空也白了。按住不放可以鎖定。'; }
  else { s.locked = !!lock; $('say').textContent = lock ? '鎖住了，手機不會再自己調亮。往下拖！' : '只點一下，手機等等又會自己調亮。要長按。'; }
  ui();
};
$('vf').addEventListener('pointerdown', e => {
  if (!ready || e.target.closest('button') || !(L.drag || L.focus)) return; const p = pos(e); $('vf').setPointerCapture(e.pointerId);
  P = { p, l: p, ev: s.ev, mv: 0, long: 0 }; if (L.focus) P.h = setTimeout(() => { if (P) { P.long = 1; focusAt(p, true); } }, 600);
});
$('vf').addEventListener('pointermove', e => {
  if (!P) return; const p = pos(e), dx = p[0] - P.l[0], dy = p[1] - P.l[1]; P.l = p;
  if (L.drag === 'rot') { s.a = clamp(s.a + dx * 22, -10, 10); ui(); }
  else if (L.drag === 'hold') { if (s.run) { s.ox += dx * W; s.oy += dy * H; } }
  else if (P.mv || Math.hypot(p[0] - P.p[0], p[1] - P.p[1]) > .025) { clearTimeout(P.h); P.mv = 1; if (s.box) { s.ev = Math.round(clamp(s.ev - dy * 6, -3, 3) * 100) / 100; ui(); } }
});
const up = () => { if (P) { clearTimeout(P.h); if (L.focus && !P.mv && !P.long) focusAt(P.p, false); } P = null; };
$('vf').addEventListener('pointerup', up); $('vf').addEventListener('pointercancel', () => { if (P) clearTimeout(P.h); P = null; });
$('vf').addEventListener('contextmenu', e => e.preventDefault());
addEventListener('keydown', e => { const d = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12] }[e.key]; if (s?.run && d) { s.ox += d[0]; s.oy += d[1]; e.preventDefault(); } });

document.querySelector('.phone').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || b.id === 'shoot') return; const d = b.dataset;
  if (d.k === 'grid') s.grid = !s.grid; else if (d.k === 'sec') { if (s.run) return; s.sec = s.sec ? 0 : 3; s.path = []; }
  else if (d.k === 'on') s.on = !s.on; else if (d.k === 'menu') s.menu = !s.menu;
  else if (d.k === 'face') return focusAt(scene.face, false); else if (d.k === 'lock') return focusAt(s.box || scene.face, true); else if (d.k === 'sky') return focusAt([.5, .2], true);
  else if (d.k === 'undo') { const h = s.hist.pop(); if (h) { s[h[0]] = h[1]; s.k = EDIT.findIndex(x => x[0] === h[0]); } }
  else if (d.z) s.z = d.z; else if (d.m) s.mode = +d.m; else if (d.e) s.k = +d.e;
  else if (d.fx) { s.menu = false; s.fx = d.fx === '1' ? 1 : 0; s.mix = still ? 1 : 0; if (s.fx) { $('say').textContent = '看水！'; setTimeout(() => s.fx && L === LESSONS[6] && judge(), still ? 0 : 1100); } }
  ui();
});
$('tray').addEventListener('pointerdown', e => { if (e.target.id === 'ed') s.was = s[EDIT[s.k][0]]; });
$('tray').addEventListener('input', e => {
  const v = +e.target.value, o = $('tray').querySelector('output');
  if (e.target.id === 'rot') { s.a = v; o.textContent = sgn(v) + '°'; } if (e.target.id === 'ev') { s.ev = v; o.textContent = sgn(v); } if (e.target.id === 'f') { s.f = v; o.textContent = 'ƒ' + FS[v]; }
  if (e.target.id === 'ed') { const k = EDIT[s.k][0]; if (s.was === undefined) s.was = s[k]; s[k] = v; o.textContent = sgn(v, 0); }
  ui(false);
});
$('tray').addEventListener('change', e => { if (e.target.id === 'ed') { s.hist.push([EDIT[s.k][0], s.was]); s.was = undefined; ui(false); } });
$('tabs').onclick = e => { const b = e.target.closest('button'); if (b) open(+b.dataset.i); };
$('next').onclick = () => cur < 7 ? open(cur + 1, 1) : $('lab').scrollIntoView();
$('again').onclick = () => open(cur, 1);
$('opt').onclick = e => { const b = e.target.closest('button'); if (!b) return; const ok = +b.dataset.o === L.a; for (const c of $('opt').children) c.className = ''; b.className = ok ? 'y' : 'n'; $('qa').textContent = (ok ? '答對了。' : '再想想。') + L.x; $('qa').hidden = false; };

// 畫面迴圈：只有煙火與淡入需要連續更新
let last = 0;
function loop(n) {
  const dt = Math.min(.05, (n - last) / 1000); last = n;
  if (L.live && !still) { T += dt; const r = $('vf').getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) dirty = true; }
  if (s.fx && s.mix < 1) { s.mix = Math.min(1, s.mix + dt); dirty = true; }
  if (dirty && ready) { dirty = false; L.draw(cx, s, { t: T }); }
  requestAnimationFrame(loop);
}

// 練習台
const KN = [['ev', '曝光'], ['hi', '亮部'], ['sh', '陰影'], ['con', '對比'], ['bp', '黑點'], ['warm', '暖色調'], ['vib', '自然飽和度']];
const PRE = { 美食: { ev: 18, sh: 20, warm: 8, vib: 25 }, 人像: { ev: 15, hi: -20, sh: 25, warm: 10, vib: 8 }, 風景: { hi: -35, sh: 25, con: 12, bp: 10, vib: 30 }, 夜景: { ev: -8, hi: -40, sh: 15, con: 15, bp: 20, vib: 15 } };
const SRC = { street: '老街', food: '牛肉麵', night: '夜景', falls: '瀑布' };
const [lb, la] = $('lcmp').querySelectorAll('canvas'); let lq = 0, lw;
const ldraw = () => { lq = 0; const v = lab.v; grade(lb, la, { ev: v.ev / 50, hi: v.hi / 100, sh: v.sh / 100, con: v.con / 100, bp: v.bp / 100, warm: v.warm / 100, vib: v.vib / 100 }); };
const lreq = () => { if (!lq && ready) lq = requestAnimationFrame(ldraw); };
const lsrc = im => { const a = im.naturalWidth, b = im.naturalHeight, k = Math.min(1, 800 / Math.max(a, b)); for (const c of [lb, la]) { c.width = Math.round(a * k); c.height = Math.round(b * k); } g2(lb).drawImage(im, 0, 0, lb.width, lb.height); lreq(); };
const lhead = () => { $('src').innerHTML = Object.keys(SRC).map(k => `<button class="btn ${lab.src === k ? 'on' : ''}" data-s="${k}">${SRC[k]}</button>`).join('') + `<label class="btn ${lab.src === 'me' ? 'on' : ''}">放自己的照片<input type="file" id="file" accept="image/*"></label>`; };
const lk = () => { $('knobs').innerHTML = KN.map(([k, n]) => `<div class="sl"><label for="k-${k}">${n}</label><input type="range" id="k-${k}" min="-100" max="100" value="${lab.v[k]}"><output>${sgn(lab.v[k], 0) || 0}</output></div>`).join(''); lreq(); save(); };
const push = () => { lab.hist.push({ ...lab.v }); };
$('pre').innerHTML = Object.keys(PRE).map(k => `<button class="btn" data-p="${k}">${k}起手式</button>`).join('');
$('src').onclick = e => { const k = e.target.dataset.s; if (k && ready) { lab.src = k; lsrc(IMG[k]); lhead(); } };
$('src').onchange = e => { const f = e.target.files?.[0]; if (!f) return; const u = URL.createObjectURL(f), i = new Image(); i.onload = () => { lab.src = 'me'; lsrc(i); lhead(); URL.revokeObjectURL(u); }; i.onerror = () => toast('這張打不開，請換成 JPG 或 PNG'); i.src = u; };
$('pre').onclick = e => { const k = e.target.dataset.p; if (!k) return; push(); for (const [n] of KN) lab.v[n] = PRE[k][n] || 0; lk(); };
$('knobs').addEventListener('input', e => { if (!lw) { push(); lw = 1; } lab.v[e.target.id.slice(2)] = +e.target.value; e.target.nextElementSibling.textContent = sgn(+e.target.value, 0) || 0; lreq(); });
$('knobs').addEventListener('change', () => { lw = 0; save(); });
$('lundo').onclick = () => { const h = lab.hist.pop(); if (!h) return toast('沒有上一步了'); lab.v = h; lk(); };
$('lreset').onclick = () => { push(); for (const [n] of KN) lab.v[n] = 0; lk(); toast('已歸零，可以復原'); };
$('lcopy').onclick = async () => { const t = KN.filter(([k]) => lab.v[k]).map(([k, n]) => `${n} ${sgn(lab.v[k], 0)}`).join('、') || '全部為 0'; try { await navigator.clipboard.writeText(t); toast('已複製：' + t); } catch { toast(t); } };

$('cheat').innerHTML = LESSONS.map(l => `<div><dt>${l.s}</dt><dd><b>${l.c}</b>${l.cb}</dd></div>`).join('');
$('wipe').onclick = () => { $('sure').hidden = false; $('wipe').hidden = true; }; $('no2').onclick = () => { $('sure').hidden = true; $('wipe').hidden = false; };
$('yes').onclick = () => { done.clear(); lab.v = Object.fromEntries(KN.map(([k]) => [k, 0])); lab.hist = []; lk(); open(0); $('no2').onclick(); toast('已清除'); };

lhead(); lk(); open(cur); requestAnimationFrame(loop);
load(['street', 'man', 'night', 'food', 'falls', 'silk']).then(() => {
  ready = true; dirty = true; $('say').textContent = L.say; lsrc(IMG.street);
  const [b, a] = $('hero').querySelectorAll('canvas'), c = mk(360, 640), i = IMG.street, w = i.naturalHeight * 9 / 16;
  g2(c).drawImage(i, (i.naturalWidth - w) / 2, 0, w, i.naturalHeight, 0, 0, 360, 640);
  grade(c, b, { ev: -1, con: -.6, warm: -.5, vib: -.7, sh: .2 }); grade(c, a, { vib: .15, con: .1 });
}).catch(() => $('say').textContent = '照片沒有載入成功，請重新整理頁面。');
}
