// 遊戲中的介面：小地圖、方位、標記、提示
import { V3, clamp } from './core.js';
import { BUILDINGS, BOUNDS } from './world.js';
import { GUN } from './data.js';
export const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
export const txt = (s, t) => { const e = typeof s === 'string' ? $(s) : s; if (e.textContent !== t) e.textContent = t; };
export const fmt = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
export const toast = t => { const d = document.createElement('div'); d.textContent = t; $('#feed').prepend(d); while ($('#feed').children.length > 4) $('#feed').lastChild.remove(); setTimeout(() => d.remove(), 3200); };
export const show = id => { for (const e of $$('.scr')) e.hidden = e.id !== id; };
export const objective = (a, b = '', p = null) => { txt('#ot', a); txt('#od', b); $('#obw').hidden = p === null; if (p !== null) $('#ob').style.transform = `scaleX(${clamp(p, 0, 1)})`; };
export const titleCard = t => { const e = $('#tc'); txt('#tc b', t); e.classList.remove('on'); e.offsetWidth; e.classList.add('on'); };

export function makeHud(g) {
  const { me, W, cam, foes } = g, mapC = document.createElement('canvas'); let t = 0;
  const say = (s, sec = 5.5) => { $('#radio p').textContent = s; $('#radio').classList.add('on'); clearTimeout(say.t); say.t = setTimeout(() => $('#radio').classList.remove('on'), sec * 1000); g.snd.play('radio', { gain: .5 }); };
  { // 預先畫好整張校園地圖
    const MS = 4, c = mapC, q = c.getContext('2d'); c.width = (BOUNDS.x1 - BOUNDS.x0) * MS; c.height = (BOUNDS.z1 - BOUNDS.z0) * MS; q.scale(MS, MS); q.translate(-BOUNDS.x0, -BOUNDS.z0); q.fillStyle = '#e4d9c3'; q.fillRect(-90, -60, 200, 220);
    q.fillStyle = '#b9c492'; for (const r of [[-1, -47, 21, 14], [-20, -50, 15, 14], [38, -50, 28, 21], [-72, 53, 38, 77], [22, 74, 44, 24]]) q.fillRect(...r);
    q.fillStyle = '#a39c92'; q.fillRect(24, -52, 12, 36); q.fillRect(-60, -15.6, 102, 3); q.lineWidth = 8; q.strokeStyle = '#c9796a'; q.beginPath(); q.arc(-5.3, 62, 18, Math.PI, 0); q.lineTo(12.7, 118); q.arc(-5.3, 118, 18, 0, Math.PI); q.closePath(); q.stroke(); q.fillStyle = '#6d93b8'; q.fillRect(29, 52, 21, 19);
    for (const b of BUILDINGS) { q.fillStyle = b.id === 'red' ? '#a53a24' : '#6d6257'; q.fillRect(b.x0, b.z0, b.x1 - b.x0, b.z1 - b.z0); } q.fillStyle = '#a53a24'; q.fillRect(-11, -33, 5, 5); q.fillStyle = '#e4d9c3'; q.fillRect(5.4, -12, 5.2, 23);
    for (const [x, z, k] of W.trees) { q.fillStyle = k ? '#e3b51e' : '#6a8747'; q.beginPath(); q.arc(x, z, 1.4, 0, 7); q.fill(); }
    q.fillStyle = '#fff'; q.font = '900 3.6px "Noto Sans TC",sans-serif'; q.textAlign = 'center'; q.textBaseline = 'middle'; for (const b of BUILDINGS) q.fillText(b.n, (b.x0 + b.x1) / 2, (b.z0 + b.z1) / 2);
  }
  function minimap(mk) {
    const c = $('#mm'), q = c.getContext('2d'), n = c.width, k = n / 74; q.setTransform(1, 0, 0, 1, 0, 0); q.fillStyle = '#cfc3ab'; q.fillRect(0, 0, n, n); q.translate(n / 2, n / 2); q.scale(k, k); q.translate(-me.pos.x, -me.pos.z); q.drawImage(mapC, BOUNDS.x0, BOUNDS.z0, BOUNDS.x1 - BOUNDS.x0, BOUNDS.z1 - BOUNDS.z0);
    for (const f of foes.list) if (f.alive && (f.mode !== 'patrol' || f.pos.distanceTo(me.pos) < 14)) { q.fillStyle = '#d21f0a'; q.beginPath(); q.arc(f.pos.x, f.pos.z, 1.3, 0, 7); q.fill(); }
    for (const m of mk) { const x = me.pos.x + clamp(m.p.x - me.pos.x, -32, 32), z = me.pos.z + clamp(m.p.z - me.pos.z, -32, 32); q.fillStyle = m.g ? '#1f7a57' : m.b ? '#2f5f94' : '#f2bf25'; q.beginPath(); q.arc(x, z, 3.2, 0, 7); q.fill(); q.fillStyle = m.g || m.b ? '#fff' : '#1d1a18'; q.font = '900 4.4px "Noto Sans TC",sans-serif'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(m.s, x, z + .2); }
    q.translate(me.pos.x, me.pos.z); q.rotate(-me.yaw); q.fillStyle = '#fff'; q.strokeStyle = '#1d1a18'; q.lineWidth = .7; q.beginPath(); q.moveTo(0, -3.4); q.lineTo(2.3, 2.5); q.lineTo(0, 1.3); q.lineTo(-2.3, 2.5); q.closePath(); q.fill(); q.stroke();
  }
  function compass(mk) {
    const c = $('#cp'), q = c.getContext('2d'), w = c.width, h = c.height, hd = (-me.yaw * 180 / Math.PI % 360 + 360) % 360, N = { 0: '北', 45: '東北', 90: '東', 135: '東南', 180: '南', 225: '西南', 270: '西', 315: '西北' }; q.clearRect(0, 0, w, h); q.textAlign = 'center';
    for (let a = 0; a < 360; a += 15) { const d = (a - hd + 540) % 360 - 180; if (Math.abs(d) > 62) continue; const x = w / 2 + d * w / 124; q.globalAlpha = 1 - (Math.abs(d) / 62) ** 3; q.fillStyle = '#f6efe2'; q.fillRect(x - 1, h - 12, 2, a % 45 ? 6 : 10); if (N[a]) { q.font = `900 ${a % 90 ? 22 : 27}px "Noto Sans TC",sans-serif`; q.fillText(N[a], x, h - 20); } } q.globalAlpha = 1;
    for (const m of mk) { const a = Math.atan2(m.p.x - me.pos.x, -(m.p.z - me.pos.z)) * 180 / Math.PI, d = clamp((a - hd + 900) % 360 - 180, -58, 58); q.fillStyle = m.g ? '#58c79a' : m.b ? '#7db4ee' : '#f2bf25'; q.beginPath(); q.arc(w / 2 + d * w / 124, h - 7, 6, 0, 7); q.fill(); }
    q.fillStyle = '#f2bf25'; q.beginPath(); q.moveTo(w / 2 - 7, 0); q.lineTo(w / 2 + 7, 0); q.lineTo(w / 2, 9); q.fill();
  }
  function markers(mk) {
    const box = $('#mk'), v = new V3(), w = innerWidth, h = innerHeight; while (box.children.length < mk.length) { const d = document.createElement('div'); d.append(document.createElement('b'), document.createElement('span')); box.append(d); }
    [...box.children].forEach((e, i) => { const m = mk[i]; e.hidden = !m; if (!m) return; v.set(m.p.x, (m.p.y || 0) + (m.b ? 2.2 : m.s === '王' ? 5.9 : 2.5), m.p.z).project(cam); const f = v.z < 1; let x = f ? v.x : -Math.sign(v.x || 1), y = f ? v.y : -.4; x = clamp(x, -.93, .93); y = clamp(y, -.62, .68); e.className = m.g ? 'g' : m.b ? 'b' : ''; e.style.transform = `translate(${(x + 1) / 2 * w}px,${(1 - y) / 2 * h}px)`; txt(e.children[0], m.s); txt(e.children[1], Math.round(me.pos.distanceTo(m.p)) + ' m'); });
  }
  function update(dt, mk, s, cur, spread, peace) {
    const q = GUN[cur]; txt('#hpv', String(Math.ceil(me.hp))); $('#hpb').style.transform = `scaleX(${me.hp / 100})`; $('#hp').classList.toggle('low', me.hp < 35);
    txt('#gn', q.n); txt('#am', String(s.ammo).padStart(2, '0')); txt('#rs', s.res === Infinity ? '／∞' : '／' + s.res); const low = s.ammo <= q.mag * .25; $('#am').classList.toggle('low', low); txt('#gst', s.rl > 0 ? '換彈匣中' : low ? '快沒子彈了' : ''); txt('#nd', '●'.repeat(me.nade) + '○'.repeat(Math.max(0, 5 - me.nade)));
    for (const b of $$('[data-gun]')) b.classList.toggle('on', b.dataset.gun === cur);
    markers(mk); if ((t -= dt) < 0) { t = .06; minimap(mk); compass(mk); }
    $('#cr').style.setProperty('--g', (spread * 900 + 5).toFixed(1) + 'px'); $('#cr').hidden = me.ads > .55 || peace; $('#scope').hidden = !(cur === 'sniper' && me.ads > .86); $('#vig').style.opacity = clamp((1 - me.hp / 100) * .85 + Math.max(0, .35 - me.hurtT), 0, .95);
  }
  const hitDir = p => { const d = document.createElement('i'); d.style.transform = `rotate(${Math.atan2(p.x - me.pos.x, -(p.z - me.pos.z)) + me.yaw}rad)`; $('#hd').append(d); setTimeout(() => d.remove(), 900); };
  const hitmark = (k, part) => { const h = $('#hit'); h.className = k ? 'k' : part === 'weak' ? 'w' : ''; h.style.animation = 'none'; h.offsetWidth; h.style.animation = k ? 'hm .4s' : 'hm .22s'; g.snd.play(k ? 'kill' : 'hit', { gain: .5, gap: .03, rate: part === 'weak' ? 1.3 : 1 }); };
  return { say, update, hitDir, hitmark };
}
