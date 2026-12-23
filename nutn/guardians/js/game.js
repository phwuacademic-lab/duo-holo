// 主程式：啟動、六種模式的流程、選單與主迴圈
import * as THREE from 'three';
import { V3, Sound, Input, clamp, lerp, damp, rnd, pick, angDiff } from './core.js';
import { buildWorld, makeMats, Weather, BUILDINGS, kit } from './world.js';
import { makeWeapons, mateModel, FX } from './models.js';
import { DIFF, BASE, GUN, ZOOM, MODES, EXTRA, MEDAL, WAVE, WX } from './data.js';
import { $, $$, txt, fmt, toast, show, objective, titleCard, makeHud } from './hud.js';
import { makeFoes } from './foes.js';
import { makeBoss } from './boss.js';
import { makePlayer } from './player.js';
import { Net } from './net.js';
const UP = new V3(0, 1, 0), dbg = location.hash === '#dev';
const store = { get(k) { try { return JSON.parse(localStorage.getItem('nutnfps.' + k)) || {}; } catch { return {}; } }, set(k, v) { try { localStorage.setItem('nutnfps.' + k, JSON.stringify(v)); } catch { } } };
const cfg = { mode: 'mission', diff: 'fresh', sens: 1, vol: .8, fov: 74, inv: false, q: 'auto', wx: 'sun', cap: 60, assist: 1, muzzle: 'std', grip: 'std', zoom: 0, ui: 1, op: .8, nick: '', ...store.get('cfg') }, save = () => store.set('cfg', cfg);
const log = { best: {}, medals: {}, runs: [], cp: null, ...store.get('log') }, saveLog = () => store.set('log', log);

const cv = $('#c'); let renderer; const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(74, 1, .06, 700), vs = new THREE.Scene(), vc = new THREE.PerspectiveCamera(54, 1, .01, 6); vs.add(vc);
const vl = new THREE.DirectionalLight(0xffffff, 2.4), vh = new THREE.HemisphereLight(0xffffff, 0x6b5b48, 1.1); vl.position.set(-1.2, 2.2, 1); vc.add(vl, vl.target); vs.add(vh);
const snd = new Sound(), inp = new Input(cv), mates = new Map(), bolts = []; let W, M, ph, wx, fx, foes, boss, pl, net, hud, run = null, state = 'load', time = 0, fps = 60, evs = [], evn = 0;
const me = { pos: new V3(), vel: new V3(), yaw: 0, pitch: 0, hp: 100, eye: new V3(), h: 1.8, alive: true, down: false, bob: 0, lean: 0, ads: 0, slide: 0, slideCd: 0, ground: true, coy: 0, jb: 0, hurtT: 9, still: 0, rec: [0, 0], shake: 0, land: 0, shield: 0, nade: 3, nadeT: -1, swap: 0, stepUp: 0, fv: 74, runv: 0, deaths: 0, stats: { shots: 0, hits: 0 } };
const D = k => DIFF[run?.diff || cfg.diff][k] ?? BASE[k], DE = (t, k) => DIFF[run?.diff || cfg.diff][t]?.[k] ?? BASE[t][k];
const coop = () => net?.live && net.kind === 'coop', pvp = () => net?.live && net.kind === 'team', isGuest = () => coop() && !net.host;
const emitEv = (...d) => { evs.push([++evn, ...d]); if (evs.length > 14) evs.shift(); };
const heroes = () => { const L = []; if (me.alive && !me.down) L.push(me); if (coop()) for (const m of mates.values()) if (m.hp > 0) L.push(m); return L; };
const chest = h => h === me ? new V3(me.pos.x, me.pos.y + me.h * .62, me.pos.z) : new V3(h.pos.x, h.pos.y + 1.1, h.pos.z);
const targetOf = p => { let b = null, d = 1e9; for (const h of heroes()) { const q = p.distanceToSquared(h.pos); if (q < d) { d = q; b = h; } } return b; };
const medal = k => { if (!MEDAL[k] || log.medals[k] || net?.live) return; log.medals[k] = Date.now(); saveLog(); toast('獲得成就：' + MEDAL[k][0]); snd.play('ok'); };
const say = (...a) => hud.say(...a);

/* ---------- 傷害 ---------- */
function hurt(d, from) {
  if (!me.alive || me.down || state === 'end' || me.shield > 0 || !run || run.over || run.id === 'train') return; const flat = DIFF[run.diff].flat; if (flat && !pvp()) d = flat;
  me.hp = Math.max(0, me.hp - d); me.hurtT = 0; me.shake = Math.min(1, me.shake + .3); snd.play('hurt', { gain: .8, gap: .07 }); if (from) hud.hitDir(from); if (me.hp > 0) return;
  snd.play('boom', { gain: .4 }); if (pvp()) { me.alive = false; me.deaths++; me.respawn = 3; toast('你的機器人停機了，3 秒後重啟'); } else if (coop()) { me.down = true; say('你倒下了，等隊友過來按住「操作」把你扶起來。'); } else { me.alive = false; finish(false, '小南倒下了'); }
}
function damage(f, d, part, dir, remote) {
  const weak = part === 'weak', mark = k => { if (!remote) hud.hitmark(k, part); };
  if (f.peer !== undefined) { net.hitPeer(f, Math.round(d * .8)); return mark(false); }
  if (isGuest()) { net.hitFoe(f === boss ? -1 : f.id, d, weak); f.flash = .1; return mark(f !== boss && f.hp - d <= 0); }
  if (f === boss) return mark(boss.hurt(d)); f.hp -= d; f.flash = .1; if (dir && f.type === 'drone') f.vel.addScaledVector(dir, 1.5); if (f.mode === 'patrol') foes.wake(f); mark(f.hp <= 0); if (f.hp <= 0 && f.alive) foes.die(f, part);
}
function bolt(a, b, spd, dmg) {
  let q = bolts.find(x => !x.on); if (!q) { if (bolts.length > 40) return; const m = new THREE.Mesh(new THREE.BoxGeometry(.05, .05, 1.1), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xff6a30).multiplyScalar(2), toneMapped: false })); scene.add(m); bolts.push(q = { m, p: new V3(), d: new V3() }); }
  q.on = true; q.p.copy(a); q.d.subVectors(b, a).normalize(); q.s = spd; q.dmg = dmg; q.l = 60; q.from = a.clone(); q.m.visible = true; q.m.position.copy(a); q.m.lookAt(b); fx.sparks(a, q.d, 3, [1, .5, .2], 2); snd.play('zap', { pos: a, gain: .75 });
}
function updBolts(dt) {
  for (const q of bolts) {
    if (!q.on) continue; const off = () => { q.on = false; q.m.visible = false; }, L = q.s * dt, h = ph.ray(q.p, q.d, L), l = h ? h.dist : L;
    if (me.alive && !me.down) { const v = chest(me).sub(q.p), t = clamp(v.dot(q.d), 0, l), x = v.x - q.d.x * t, y = (v.y - q.d.y * t) / (me.h * 1.45), z = v.z - q.d.z * t; if (x * x + y * y + z * z < .1156) { hurt(q.dmg, q.from); off(); continue; } }
    if (h) { fx.sparks(h.point, h.normal, 5); fx.hole(h.point, h.normal); snd.play('stone', { pos: h.point, gain: .5 }); off(); continue; } q.p.addScaledVector(q.d, L); q.m.position.copy(q.p); if ((q.l -= L) < 0) off();
  }
}

/* ---------- 任務場景物件 ---------- */
const GATE = new V3(28, 0, -48.6), ZONE = new V3(8, 0, -20.5), ITEM = {}; let ring, npc;
function setupExtras() {
  ring = new THREE.Group(); const m = ring.mat = new THREE.MeshBasicMaterial({ color: 0xf2bf25, transparent: true, opacity: .75, side: 2, depthWrite: false, toneMapped: false }), a = new THREE.Mesh(new THREE.RingGeometry(6.8, 7, 72), m), b = new THREE.Mesh(new THREE.CylinderGeometry(7, 7, .7, 72, 1, true), new THREE.MeshBasicMaterial({ color: 0xf2bf25, transparent: true, opacity: .13, side: 2, depthWrite: false })); a.rotation.x = -Math.PI / 2; a.position.y = .07; b.position.y = .35; ring.add(a, b); ring.position.copy(ZONE); ring.visible = false; scene.add(ring);
  const mk = (k, x, y, z) => { const g = k.mesh(M.vc); g.position.set(x, y, z); g.visible = false; scene.add(g); return g; }; ITEM.fuse = mk(kit().box(.5, .24, .3, '#a53a24', 0, .12, 0).box(.52, .04, .32, '#26282b', 0, .26, 0).cyl(.02, .2, '#8b9094', 0, .34, 0, 0, 0, Math.PI / 2), -17, 1.1, -31); ITEM.cable = mk(kit().cyl(.42, .06, '#8a6040', 0, .42, -.17, Math.PI / 2).cyl(.42, .06, '#8a6040', 0, .42, .17, Math.PI / 2).cyl(.32, .3, '#1f2326', 0, .42, 0, Math.PI / 2).cyl(.33, .1, '#f2bf25', 0, .42, 0, Math.PI / 2), 40.6, 0, -4.4);
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .85 }), sk = '#d9a98a', u = kit().slab([[-.1, .82], [.1, .82], [.13, 1.36], [-.12, 1.38]], .34, '#3e6b8f', 0, 0, 0, .05).sph(.125, sk, 0, 1.58, 0).cyl(.05, .1, sk, 0, 1.44, 0).box(.3, .4, .16, '#c9682b', 0, 1.14, .19).box(.27, .025, .04, '#1d1d1f', 0, 1.6, -.115); u.add(new THREE.SphereGeometry(.142, 16, 12, 0, 6.3, 0, 1.6), '#251b16', 0, 1.6, .02, .25); npc = { g: new THREE.Group(), pos: new V3(), vel: new V3(), yaw: 0, w: 0, pt: 0 }; npc.g.add(u.mesh(mat));
  npc.l = [-1, 1].map(s => { const l = new THREE.Group(), q = new THREE.Group(); l.position.set(s * .09, .84, 0); l.add(kit().cyl(.065, .76, '#3b3f49', 0, -.38, 0, 0, 0, 0, .08).box(.11, .08, .25, '#efe9dc', 0, -.79, -.04).mesh(mat)); q.position.set(s * .21, 1.32, 0); q.add(kit().cyl(.04, .5, '#3e6b8f', 0, -.24, 0, 0, 0, 0, .052).sph(.045, sk, 0, -.52, 0).mesh(mat)); npc.g.add(l, q); return [l, q]; }); npc.g.visible = false; scene.add(npc.g);
}
function setBox(b, cut) { b.cut = cut; b.beacon.emissive.set(cut ? 0x3fe08a : 0xff4a22); b.beacon.emissiveIntensity = 2.4; }
function resupply(n = 90) { const s = pl.slots; s.rifle.res = Math.min(240, s.rifle.res + n); s.sniper.res = Math.min(35, s.sniper.res + 10); me.nade = Math.min(5, me.nade + 1); }

/* ---------- 開局 ---------- */
function start(id, o = {}) {
  snd.init(); foes.clear(); pl.clear(); for (const b of bolts) { b.on = false; b.m.visible = false; } boss.stop(); evs = []; pl.resetGuns(); me.nade = 3; me.stats = { shots: 0, hits: 0 }; me.deaths = 0; me.shield = 0; ring.visible = npc.g.visible = ITEM.fuse.visible = ITEM.cable.visible = false;
  const kind = id === 'duel' ? 'mission' : id === 'relay' ? 'rescue' : id, boxes = W.props.boxes, elec = /mission|timed/.test(kind);
  run = { id, kind, diff: o.diff || cfg.diff, t: o.t || 0, score: 0, kills: o.kills || 0, queue: [], qt: 0, over: false, exit: false, goal: null, hold: 0, wave: 0, rest: WAVE.first, stage: 0, pursuit: 0, pt: 0, peace: id === 'explore', retries: o.retries || 0, integ: 1, sec: 90, hunt: /night|defend/.test(kind) };
  for (const b of boxes) setBox(b, !elec || id === 'duel' || !!o.cut?.includes(b.s)); run.cut = boxes.filter(b => b.cut).length; for (const b of W.props.barrels) if (!b.live) { b.live = true; b.hp = 40; b.m.visible = true; b.box = ph.add(b.x - .3, 0, b.z - .3, b.x + .3, .96, b.z + .3, { surf: 'metal', noNav: true, barrel: b }); }
  const patrol = () => { if (isGuest()) return; const P = [[4, -24], [-23, -10], [3, 13], [34, 8], [-14, -24]].map(p => new V3(p[0], 0, p[1])), [a, b] = D('patrol'); let i = 0; for (let n = 0; n < a; n++) foes.spawn('drone', P[i++ % 5]); for (let n = 0; n < b; n++) foes.spawn('dog', ph.randomNear(P[i++ % 5], 0, 4) || P[0]); };
  const at = (x, z, tx, tz) => pl.place(new V3(x + (o.slot || 0) * 1.5, 0, z), Math.atan2(-(tx - x), -(tz - z)));
  at(GATE.x, GATE.z, 14, -20);
  if (id === 'mission') { if (run.cut < 3) patrol(); else run.bossT = 2; say('小南，寒假值班第一天就出事。巡邏機器人更新失敗，把校園封住了。三座配電箱在供電：雅音樓、思誠樓、阿勃勒廣場，全部關掉。', 9); }
  if (id === 'timed') { run.sec = 120; patrol(); say('兩分鐘，關掉三座配電箱，再衝回校門。快！'); }
  if (id === 'duel') { at(26, -31, 8, -23); run.bossT = 1.2; }
  if (kind === 'rescue') {
    run.limit = id === 'relay' ? 35 : 75; npc.pos.set(33, 0, 17.5); npc.vel.set(0, 0, 0); npc.yaw = 0; npc.path = null; npc.g.visible = true;
    if (id === 'relay') { run.stage = 4; at(33.4, 14.6, 33, 18); } else { run.stage = 1; ITEM.fuse.visible = ITEM.cable.visible = true; setBox(boxes[1], false); patrol(); say('有個研究生卡在格致樓出不來。先找保險絲和電纜，把思誠樓的配電箱修好，門禁才會解除。', 8); }
  }
  if (id === 'night') { at(8, -31.5, 8, -12); say('撐住！機器會一輪一輪過來。每輪打完我會送補給。'); }
  if (id === 'defend') { at(18, -33, ZONE.x, ZONE.z); ring.visible = true; say('進到紅樓前面的圈子裡守住。每守 30 秒就有補給。'); }
  if (id === 'explore') say('今天放假，慢慢逛。鐘樓東側有樓梯可以上去。');
  if (id === 'train') { at(26, -36, 6, -27); for (const [x, z, y] of [[8, -33, 2.4], [-2, -26, 3.2], [15, -23, 2]]) { const f = foes.spawn('drone', new V3(x, 0, z), { dummy: true, y }); f.yaw = -1; } say('先熟悉操作，照著上方的提示做就好。'); }
  if (id === 'team') teamSpawn();
  $('#hud').hidden = false; $('#title').classList.add('gone'); $('#gunbox').hidden = run.peace; $('#feed').replaceChildren(); if (id === 'team' || id === 'duel') $('#radio').classList.remove('on'); show(null); play(); titleCard(id === 'team' ? '分隊對戰' : (EXTRA[id] || MODES[id])[0]);
}
function teamSpawn() { const r = net.team; pl.place(new V3((r ? -24 : 37) + rnd(-1, 1), 0, -24 + rnd(-5, 5)), r ? -Math.PI / 2 : Math.PI / 2); me.shield = 2; }

/* ---------- 流程 ---------- */
const LINES = ['第一座關了。機器收到警報，正往你那邊去。', '第二座也關了！剩一座，彈藥補給送到。', '三座都關了！等等……機房那邊有東西出來了。'];
const queue = (a, b, o = {}) => { for (const t of [...Array(a).fill('drone'), ...Array(b).fill('dog')].sort(() => Math.random() - .5)) run.queue.push([t, o]); };
function onCut(b, sync) {
  if (b.cut) return; setBox(b, true); run.cut++; snd.play('ok'); snd.play('metal', { rate: .5 }); fx.sparks(b.pos.clone().setY(1.6), UP, 22); resupply(); medal('fix'); toast(`配電箱${b.s} 已關閉`); say(run.kind === 'timed' && run.cut === 3 ? '全關了，快跑回校門！' : LINES[run.cut - 1]); if (run.kind === 'mission' && run.cut === 3) medal('three'); if (sync) return;
  queue(...D('waves')[run.cut - 1]); run.pt = 0; run.pursuit = run.cut === 3 ? 0 : D('extra'); if (run.cut === 3) { if (run.kind === 'mission') run.bossT = 3.2; else run.exit = true; }
  if (run.id === 'mission' && !net?.live) { log.cp = { cut: W.props.boxes.filter(x => x.cut).map(x => x.s), diff: run.diff, t: run.t, kills: run.kills, retries: run.retries }; saveLog(); }
}
function spawner(dt, max, gap) {
  run.qt -= dt; if (!run.queue.length || run.qt > 0 || foes.alive() >= max) return; const H = heroes(); if (!H.length) return; const c = pick(H).pos; let best = null;
  for (let i = 0; i < 10; i++) { const p = ph.randomNear(c, 19, 34); if (!p) continue; const seen = H.some(h => ph.los(chest(h), p.clone().setY(1))); if (!best || !seen) best = p; if (!seen) break; } if (!best) return;
  const [t, o] = run.queue.shift(), f = foes.spawn(t, best, { ...o, hunt: true }); f.goal = c.clone(); run.qt = gap;
}
function hold(p, need, label, dt, r = 2.2) { // 靠近並按住操作
  if (!me.alive || me.down || Math.hypot(me.pos.x - p.x, me.pos.z - p.z) > r || Math.abs(me.pos.y - (p.y || 0)) > 1.6) return false; run.holdable = true; const h = inp.down('KeyE', 'KeyF') || inp.padUse || inp.tb.use; run.hold = h ? run.hold + dt : Math.max(0, run.hold - dt * 2);
  $('#use').hidden = false; txt('#use span', label + '（按住）'); $('#use').style.setProperty('--p', clamp(run.hold / need, 0, 1)); if (h) snd.play('zap', { gain: .12, gap: .2, rate: .6 }); if (run.hold < need) return false; run.hold = 0; return true;
}
const FLOW = {
  mission(dt, R, G) {
    for (const b of W.props.boxes) if (!b.cut && hold(b.use, 2.4, '關掉配電箱' + b.s, dt)) { if (G) net.cut(b.s); onCut(b, G); }
    if (!G) {
      if (R.bossT > 0 && (R.bossT -= dt) <= 0) boss.start(); if (R.bossDone && !R.exit) { R.exit = true; say('主機停了！路通了，快到校門搭車！'); R.pursuit = 3; }
      if (R.pursuit > 0 && !boss.on && (R.pt += dt) > D('every')) { R.pt = 0; if (foes.alive() + R.queue.length < 3) { R.pursuit--; const d = Math.random() < .5; queue(+d, +!d); } } spawner(dt, D('max'), 1.1);
    }
    if (R.kind === 'timed' && (R.sec -= dt) <= 0) return finish(false, '時間到，車子開走了'); const T = R.kind === 'timed' ? fmt(R.sec) + '　' : '';
    if (boss.on) objective(`機房主機　第 ${boss.stage} 階段`, boss.hint, boss.hp / boss.max); else if (R.exit) objective(T + '到校門搭接駁車', '接駁車停在北側校門內'); else objective(T + (R.cut === 3 ? '小心……' : R.cut === 2 ? '關掉最後一座配電箱' : `關掉 ${3 - R.cut} 座配電箱`), '配電箱　' + '●'.repeat(R.cut) + '○'.repeat(3 - R.cut));
    if (R.exit && me.alive && me.pos.distanceTo(W.stop) < 2.8) { if (G) net.arrived = true; else finish(true); } if (R.exit && coop() && !G) for (const m of mates.values()) if (m.arr) finish(true);
  },
  rescue(dt, R) {
    spawner(dt, 5, 1.6); const P = me.pos, S = R.stage, b = W.props.boxes[1];
    if (S === 1) { R.goal = { s: '零', p: ITEM.fuse.position }; objective('找保險絲', '鐘樓西側的木箱上'); if (hold(ITEM.fuse.position.clone().setY(0), .65, '拿保險絲', dt, 2.6)) { ITEM.fuse.visible = false; R.stage = 2; snd.play('ok'); say('很好。接著找電纜，在音樂廳西側牆邊。'); } }
    else if (S === 2) { R.goal = { s: '零', p: ITEM.cable.position }; objective('找電纜', '音樂廳西側的電纜捲'); if (hold(ITEM.cable.position, .65, '拿電纜', dt, 2.6)) { ITEM.cable.visible = false; R.stage = 3; snd.play('ok'); say('零件齊了，去思誠樓修配電箱。'); queue(1, 1); } }
    else if (S === 3) { R.goal = { s: '乙', p: b.use }; objective('修復配電箱', '思誠樓東側'); if (hold(b.use, 2.4, '接通電源', dt)) { setBox(b, true); R.stage = 4; snd.play('ok'); medal('fix'); resupply(); say('門禁解除了！研究生在格致樓前面等你。'); queue(1, 2); } }
    else if (S === 4) { R.goal = { s: '人', p: npc.pos }; objective('接應研究生', `格致樓前，接到後倒數 ${R.limit} 秒`); if (hold(npc.pos, R.id === 'relay' ? .3 : 1, '開始護送', dt, 2.8)) { R.stage = 5; R.left = R.limit; say('「等等，我的論文還沒存檔……好啦，走！」跟他保持 6 公尺內。'); if (R.id !== 'relay') queue(2, 1); } }
    else {
      R.left -= dt; const go = npc.pos.distanceTo(P) < 6, v = new V3(); R.goal = go ? { s: '車', p: W.stop, g: 1 } : { s: '人', p: npc.pos }; objective(`${fmt(Math.max(0, R.left))}　護送到校門`, go ? '他跟上了，繼續走' : '離太遠了，回去帶他', R.left / R.limit);
      if (go) { if (!npc.path || (npc.pt -= dt) < 0) { npc.path = ph.path(npc.pos, W.stop); npc.pt = 1; } if (npc.path) { while (npc.path.length > 1 && Math.hypot(npc.path[0].x - npc.pos.x, npc.path[0].z - npc.pos.z) < .6) npc.path.shift(); v.set(npc.path[0].x - npc.pos.x, 0, npc.path[0].z - npc.pos.z); if (v.length() > .3) v.setLength(4.3); } }
      npc.vel.lerp(v, 1 - Math.exp(-8 * dt)); npc.pos.addScaledVector(npc.vel, dt); ph.push(npc.pos, .3, 1.6); if (npc.pos.distanceTo(W.stop) < 2.6) return finish(true); if (R.left <= 0) return finish(false, '沒趕上接駁車');
    }
    const s = Math.hypot(npc.vel.x, npc.vel.z); npc.yaw += (s > .4 ? angDiff(npc.yaw, Math.atan2(-npc.vel.x, -npc.vel.z)) * 8 : angDiff(npc.yaw, Math.atan2(-(P.x - npc.pos.x), -(P.z - npc.pos.z))) * 3) * dt; npc.w += s * dt * 2.3; npc.g.position.copy(npc.pos); npc.g.rotation.y = npc.yaw; npc.l.forEach(([l, a], i) => { const q = Math.sin(npc.w + i * Math.PI) * clamp(s / 3, 0, 1) * .8; l.rotation.x = q; a.rotation.x = -q; });
  },
  night(dt, R, G) {
    if (!G) { if (R.rest > 0) { if ((R.rest -= dt) <= 0) { R.wave++; const n = WAVE.count(R.wave), d = Math.round(n * WAVE.dog(R.wave)); queue(n - d, d, { hp: WAVE.hp(R.wave), dmg: WAVE.dmg(R.wave) }); titleCard(`第 ${R.wave} 輪`); snd.play('warn'); } } else { spawner(dt, D('max') + WAVE.more(R.wave), WAVE.gap(R.wave)); if (!R.queue.length && !foes.alive()) { R.rest = WAVE.rest; R.score += 500; R.cleared = R.wave; resupply(); me.hp = Math.min(100, me.hp + 35); if (R.wave >= 3) medal('night'); say(`第 ${R.wave} 輪守住了！彈藥和補給送到，喘口氣。`); } } R.leftN = R.queue.length + foes.alive(); } else R.cleared = R.rest > 0 ? R.wave : R.wave - 1;
    objective(R.rest > 0 ? `下一輪 ${Math.ceil(R.rest)} 秒後` : `第 ${R.wave} 輪　剩 ${R.leftN} 台`, `分數 ${R.score.toLocaleString()}　最高 ${(log.best.night || 0).toLocaleString()}`);
  },
  defend(dt, R, G) {
    const inside = heroes().some(h => Math.hypot(h.pos.x - ZONE.x, h.pos.z - ZONE.z) < 7); ring.mat.color.set(inside ? 0x58e0a0 : 0xf2bf25); ring.mat.opacity = .6 + .25 * Math.sin(time * 4);
    if (!R.on) { R.goal = { s: '守', p: ZONE }; objective('進入紅樓前的圈子', '踏進圈內就開始倒數'); if (inside && !G) { R.on = true; queue(2, 2); } return; }
    if (!G) { if (inside) { const o = R.sec; R.sec -= dt; R.integ = Math.min(1, R.integ + dt / 24); if (R.sec <= 0) return finish(true); if (Math.ceil(o / 30) > Math.ceil(R.sec / 30)) { resupply(); say('補給送到，繼續守！'); queue(1, 1); } } else if ((R.integ -= dt / 18) <= 0) return finish(false, '防線失守'); if ((R.pt += dt) > D('every') * .62) { R.pt = 0; if (foes.alive() + R.queue.length < D('max') - 1) queue(+(Math.random() < .55), +(Math.random() < .6)); } spawner(dt, D('max'), 1.1); }
    objective(`守住 ${Math.ceil(R.sec)} 秒`, inside ? '防線穩定' : '快回到圈內！', R.integ);
  },
  explore() { const P = me.pos; let n = '府城校區', bd = 12; for (const b of BUILDINGS) { const d = Math.hypot(Math.max(b.x0 - P.x, 0, P.x - b.x1), Math.max(b.z0 - P.z, 0, P.z - b.z1)); if (d < bd) { bd = d; n = b.n; } } const tw = Math.hypot(P.x - W.tower.x, P.z - W.tower.z); if (tw < 8) n = '鐘樓'; objective(n, inp.touch ? '到「設定」切換天氣' : '按 T 切換天氣'); if (P.y > 4.8 && tw < 6) medal('explore'); if (inp.press('KeyT')) { const k = Object.keys(WX), q = k[(k.indexOf(cfg.wx) + 1) % k.length]; setWx(q); toast('天氣：' + WX[q]); } },
  train(dt, R) {
    const T = inp.touch, cur = pl.gun(), s = [['走動看看', T ? '左手拖曳搖桿' : 'W A S D 移動，滑鼠看四周', () => me.pos.distanceTo(new V3(26, 0, -36)) > 4], ['衝刺', T ? '搖桿推到最上面' : '按住 Shift 往前跑', () => me.sprint && (R.sp = (R.sp || 0) + dt) > .8], ['蹲下', T ? '點「蹲」' : '按 C，再按一次站起來', () => me.crouch], ['瞄準', T ? '點「瞄準」' : '按住滑鼠右鍵', () => me.ads > .9], ['打下三架練習無人機', T ? '按住「射擊」' : '按滑鼠左鍵', () => !foes.alive()], ['換彈匣', T ? '點「換彈」' : '按 R', () => pl.slots[cur].rl > 0], ['丟手榴彈', T ? '按住「手榴彈」看落點，放開丟出' : '按住 G 看落點，放開丟出', () => pl.nades().length], ['換武器', T ? '點下方的武器' : '按 1、2、3 或滾輪', () => cur !== 'rifle']][R.stage];
    if (!s) return finish(true); objective(s[0], s[1], R.stage / 8); if (R.stage === 5 && pl.slots[cur].ammo >= GUN[cur].mag) pl.slots[cur].ammo--; if (R.stage < 5) pl.slots.rifle.res = 150; if (s[2]()) { R.stage++; snd.play('ok', { gain: .7 }); }
  },
  team(dt, R) { R.sec = net.left(); const [a, b] = net.score(); objective(fmt(Math.max(0, R.sec)), `我方 ${net.team ? b : a}　對方 ${net.team ? a : b}　先到 15`); if (!me.alive && (me.respawn -= dt) <= 0) { teamSpawn(); pl.resetGuns(); me.nade = 2; } if (a >= 15 || b >= 15 || R.sec <= 0) { const w = a === b ? null : a > b === !net.team; finish(w !== false, w === null ? '平手' : w ? '我方獲勝' : '對方獲勝'); } }
};
FLOW.timed = FLOW.mission;
function flow(dt) {
  const R = run; if (R.over) return; R.t += dt; R.holdable = false; R.goal = null; $('#use').hidden = true; const h0 = R.hold;
  if (coop()) { for (const m of mates.values()) if (m.down && hold(m.pos, 2.5, '扶起 ' + m.name, dt)) net.revive(m); if (net.host && me.down && [...mates.values()].every(m => m.hp <= 0)) return finish(false, '全隊倒下了'); }
  FLOW[R.kind](dt, R, isGuest()); if (!R.holdable && h0) R.hold = 0;
}
function marks() {
  const L = [], R = run; if (!R || R.over) return L; if (R.goal) L.push(R.goal); else if (/mission|timed/.test(R.kind)) for (const b of W.props.boxes) if (!b.cut) L.push({ s: b.s, p: b.use });
  if (boss.on) L.push({ s: '王', p: boss.pos }); else if (R.exit) L.push({ s: '車', p: W.stop, g: 1 }); if (net?.live) for (const m of mates.values()) if (!pvp() || m.team === net.team) L.push({ s: '友', p: m.pos, b: 1 }); return L;
}
function finish(win, why = '') { const R = run; if (!R || R.over) return; R.over = true; R.win = win; if (coop() && net.host) emitEv('F', win ? 1 : 0, why); setTimeout(() => { if (run === R) result(win, why); }, win ? 700 : 1300); }
function result(win, why) {
  state = 'end'; inp.active = false; inp.unlock(); document.body.classList.remove('ingame'); const R = run, s = me.stats, acc = s.shots ? Math.round(s.hits / s.shots * 100) : 0, solo = !net?.live; let N = [['花費時間', fmt(R.t)], ['命中率', acc + '%'], ['擊倒機器', R.kills], ['重來次數', R.retries]];
  if (R.kind === 'night') { N = [['守過幾輪', R.cleared || 0], ['分數', R.score.toLocaleString()], ['擊倒機器', R.kills], ['命中率', acc + '%']]; if (solo && R.score > (log.best.night || 0)) log.best.night = R.score; } if (R.kind === 'team') { const [a, b] = net.score(); N = [['我方', net.team ? b : a], ['對方', net.team ? a : b], ['停機次數', me.deaths], ['命中率', acc + '%']]; } if (R.id === 'train') N = [['花費時間', fmt(R.t)], ['命中率', acc + '%']];
  const good = win && !/team|train/.test(R.kind); txt('#es', R.kind === 'team' ? '分隊對戰' : (EXTRA[R.id] || MODES[R.id])[0]); txt('#eh', win ? { mission: '準時下班', rescue: '平安上車', defend: '紅樓守住了', timed: '趕上了', train: '教學完成', team: why }[R.kind] : why || '小南倒下了'); $('#stamp').hidden = !good; txt('#stamp', R.retries === 0 && acc >= 50 && R.t < 300 ? '全校之光' : acc >= 40 ? '值班之星' : '平安下班');
  $('#nums').replaceChildren(...N.map(([a, b]) => { const d = document.createElement('div'), x = document.createElement('span'), y = document.createElement('b'); x.textContent = a; y.textContent = b; d.append(x, y); return d; })); txt('#again', win ? '再來一次' : '重新出發'); $('#again').hidden = !solo;
  if (good && solo) { medal(R.id); if (R.id === 'mission') log.cp = null; } if (!/train|explore/.test(R.kind)) { log.runs.unshift({ m: R.id, w: win ? 1 : 0, t: Math.round(R.t), s: R.score, d: R.diff }); log.runs.length = Math.min(12, log.runs.length); } saveLog(); snd.play(win ? 'ok' : 'hurt'); $('#hud').hidden = $('#pad').hidden = true; show('end');
}

/* ---------- 狀態切換 ---------- */
function play() { state = 'play'; inp.active = true; inp.clear(); inp.look(); if (!inp.touch) inp.lock(); $('#pad').hidden = !inp.touch; document.body.classList.add('ingame'); }
function pause() { if (state !== 'play' || run.over) return; state = net?.live ? 'soft' : 'pause'; inp.active = false; inp.fire = inp.ads = false; inp.unlock(); show('pause'); $('#re').hidden = !!net?.live; $('#pad').hidden = true; if (state === 'pause') $('#hud').hidden = true; }
function resume() { show(null); $('#hud').hidden = false; play(); }
function menu() { net.leave(); state = 'menu'; run = null; inp.active = false; inp.unlock(); foes.clear(); pl.clear(); boss.stop(); for (const b of bolts) { b.on = false; b.m.visible = false; } ring.visible = npc.g.visible = ITEM.fuse.visible = ITEM.cable.visible = false; $('#hud').hidden = $('#pad').hidden = true; $('#title').classList.remove('gone'); document.body.classList.remove('ingame'); show('menu'); refresh(); }
function setWx(k) { cfg.wx = k; wx.set(k); lit(); save(); }
function lit() { const k = wx.kind; vs.environment = scene.environment; vs.environmentIntensity = k === 'night' ? .4 : .7; vl.intensity = k === 'night' ? .7 : k === 'rain' || k === 'cloud' ? 1.5 : 2.4; vh.intensity = k === 'night' ? .5 : 1.1; vl.color.copy(wx.sun.color); lit.k = k; }

/* ---------- 選單 ---------- */
const seg = (id, opts, get, set) => { const e = $(id); e.replaceChildren(...opts.map(([v, t]) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.setAttribute('aria-pressed', String(get() === v)); b.onclick = () => { for (const x of e.children) x.setAttribute('aria-pressed', String(x === b)); set(v); save(); refresh(); }; return b; })); };
function refresh() { txt('#mdesc', MODES[cfg.mode][1]); txt('#ddesc', { fresh: '每次受傷只扣 2 點，站定 2 秒就會回血。', soph: '標準強度，躲好 5.5 秒後回血。', senior: '機器更耐打、反應更快。', grad: '一次四台圍攻。祝你畢業順利。' }[cfg.diff]); $('#cont').hidden = !log.cp; if (log.cp) txt('#cont', `接續上次：已關 ${log.cp.cut.length} 座，${DIFF[log.cp.diff].n}`); }
function panel(t) { $('#panel').hidden = false; for (const p of $$('.pane')) p.hidden = p.id !== 'p-' + t; $$('[data-tab]').forEach(b => b.setAttribute('aria-selected', String(b.dataset.tab === t))); if (t === 'log') drawLog(); if (t === 'gear') drawGear(); }
function drawLog() {
  const mk = (tag, t, c) => { const e = document.createElement(tag); if (t) e.textContent = t; if (c) e.className = c; return e; }, name = r => (EXTRA[r.m] || MODES[r.m] || ['分隊對戰'])[0];
  $('#side').replaceChildren(...['duel', 'relay'].map(k => { const d = mk('div', '', 'side'), need = EXTRA[k][2], open = !!log.medals[need], b = mk('button', open ? '出發' : '未解鎖', 'btn'); b.disabled = !open; b.onclick = () => { $('#panel').hidden = true; start(k); }; d.append(mk('b', EXTRA[k][0]), mk('p', open ? EXTRA[k][1] : `先取得成就「${MEDAL[need][0]}」才能挑戰。`), b); return d; }));
  $('#medals').replaceChildren(...Object.entries(MEDAL).map(([k, [n, d]]) => { const e = mk('div', '', log.medals[k] ? 'got' : ''); e.append(mk('b', n), mk('span', d)); return e; })); $('#runs').replaceChildren(...(log.runs.length ? log.runs.map(r => mk('li', `${name(r)}　${DIFF[r.d]?.n || ''}　${r.w ? '完成' : '未完成'}　${fmt(r.t)}${r.m === 'night' ? '　' + r.s.toLocaleString() + ' 分' : ''}`)) : [mk('li', '還沒有紀錄。完成一趟就會出現在這裡。')]));
}
let gsel = 'rifle';
function drawGear() { const q = GUN[gsel]; seg('#gsel', Object.entries(GUN).map(([k, v]) => [k, v.n]), () => gsel, v => { gsel = v; drawGear(); }); $('#gbars').replaceChildren(...[['傷害', q.dmg / 2.6, q.dmg], ['每分鐘發數', q.rpm / 7.5, q.rpm], ['開鏡時間', q.ads * 330, q.ads.toFixed(2) + ' 秒'], ['腰射散布', q.hip * 2000, ''], ['彈匣', q.mag / .3, q.mag + ' 發']].map(([n, v, t]) => { const d = document.createElement('div'), a = document.createElement('span'), b = document.createElement('i'), c = document.createElement('em'); a.textContent = n; b.style.setProperty('--v', clamp(v, 4, 100) + '%'); c.textContent = t; d.append(a, b, c); return d; })); seg('#s-zoom', ZOOM[gsel].map((z, i) => [i, z[0]]), () => cfg.zoom, v => cfg.zoom = v); }
function wire() {
  seg('#modes', Object.entries(MODES).map(([k, v]) => [k, v[0]]), () => cfg.mode, v => cfg.mode = v); seg('#diffs', Object.entries(DIFF).map(([k, v]) => [k, v.n]), () => cfg.diff, v => cfg.diff = v); seg('#s-wx', Object.entries(WX), () => cfg.wx, setWx); seg('#s-q', [['auto', '自動'], ['eco', '省電'], ['smooth', '流暢'], ['norm', '一般'], ['high', '精緻']], () => cfg.q, v => { cfg.q = v; quality(v); });
  seg('#s-cap', [[30, '30'], [60, '60'], [999, '不限']], () => cfg.cap, v => cfg.cap = v); seg('#s-inv', [[false, '一般'], [true, '上下顛倒']], () => cfg.inv, v => cfg.inv = v); seg('#s-mz', [['std', '原廠'], ['brake', '制退器']], () => cfg.muzzle, v => cfg.muzzle = v); seg('#s-gr', [['std', '標準'], ['steady', '穩定'], ['light', '輕量']], () => cfg.grip, v => cfg.grip = v); seg('#s-as', [[0, '關'], [1, '弱'], [2, '標準']], () => cfg.assist, v => cfg.assist = v);
  for (const [id, k, f] of [['sens', 'sens', v => v.toFixed(2) + ' 倍'], ['vol', 'vol', v => Math.round(v * 100) + '%'], ['fov', 'fov', v => v + '°'], ['uis', 'ui', v => Math.round(v * 100) + '%'], ['uio', 'op', v => Math.round(v * 100) + '%']]) { const e = $('#r-' + id), up = () => { cfg[k] = +e.value; $('#o-' + id).textContent = f(cfg[k]); snd.setVol(cfg.vol); document.body.style.setProperty('--ui', cfg.ui); document.body.style.setProperty('--op', cfg.op); }; e.value = cfg[k]; up(); e.oninput = () => { up(); save(); }; }
  $('#go').onclick = () => start(cfg.mode); $('#cont').onclick = () => start('mission', log.cp); $$('[data-open]').forEach(b => b.onclick = () => panel(b.dataset.open)); $$('[data-tab]').forEach(b => b.onclick = () => panel(b.dataset.tab)); $('#pclose').onclick = () => { $('#panel').hidden = true; }; $('#train').onclick = $('#train2').onclick = () => { $('#panel').hidden = true; if (net.live) return; start('train'); }; $('#res').onclick = resume;
  $('#re').onclick = $('#again').onclick = () => { const r = run, cp = r.id === 'mission' && !r.win && log.cp && state === 'end' ? log.cp : {}; start(r.id, { ...cp, diff: r.diff, retries: $('#stamp').hidden || state === 'pause' ? r.retries + 1 : 0 }); }; $$('.tomenu').forEach(b => b.onclick = menu); $$('[data-gun]').forEach(b => b.addEventListener('pointerdown', e => { e.preventDefault(); if (state === 'play') pl.swap(b.dataset.gun); })); $('#gear2').onclick = pause;
  $('#fs').onclick = () => { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.().catch(() => toast('這個畫面不能全螢幕')); }; document.addEventListener('click', e => { if (e.target.closest('button')) { snd.init(); snd.play('click', { gain: .4 }); } }); $$('[data-net]').forEach(b => b.onclick = () => net.open(b.dataset.net)); $('#nback').onclick = menu;
  addEventListener('keydown', e => { if (e.repeat) return; if (e.code === 'Escape' || e.code === 'KeyP' && !/INPUT/.test(e.target.tagName)) { if (!$('#panel').hidden) $('#panel').hidden = true; else if (state === 'play') pause(); else if (state === 'pause' || state === 'soft') resume(); } }); inp.onUnlock = () => { if (state === 'play') pause(); }; addEventListener('blur', () => { if (state === 'play' && !net.live && !dbg) pause(); }); touchPad();
}
function touchPad() { // 雙拇指操作
  addEventListener('touchstart', () => { if (inp.touch) return; inp.touch = true; document.body.classList.add('touch'); if (state === 'play') $('#pad').hidden = false; }, { passive: true, capture: true }); const st = $('#stk'), kn = $('#knb'), mz = $('#mz'); let sid = null, o;
  mz.addEventListener('pointerdown', e => { e.preventDefault(); if (sid !== null) return; sid = e.pointerId; mz.setPointerCapture(sid); o = [e.clientX, e.clientY]; st.style.left = o[0] + 'px'; st.style.top = o[1] + 'px'; st.classList.add('on'); }); mz.addEventListener('pointermove', e => { if (e.pointerId !== sid) return; let x = (e.clientX - o[0]) / 52, y = (e.clientY - o[1]) / 52; const d = Math.hypot(x, y); inp.tb.run = y < -1.25 && Math.abs(x) < .9; if (d > 1) { x /= d; y /= d; } inp.stick = [x, y]; kn.style.transform = `translate(${x * 40}px,${y * 40}px)`; st.classList.toggle('run', !!inp.tb.run); });
  const end = e => { if (e.pointerId !== sid) return; sid = null; inp.stick = null; inp.tb.run = false; st.classList.remove('on', 'run'); kn.style.transform = ''; }; for (const n of ['pointerup', 'pointercancel']) mz.addEventListener(n, end);
  const drag = (el, dn, up) => { let id = null, p; el.addEventListener('pointerdown', e => { e.preventDefault(); if (id !== null) return; id = e.pointerId; el.setPointerCapture(id); p = [e.clientX, e.clientY]; dn?.(); el.classList.add('on'); }); el.addEventListener('pointermove', e => { if (e.pointerId !== id) return; inp.lx += (e.clientX - p[0]) * 1.9; inp.ly += (e.clientY - p[1]) * 1.6; p = [e.clientX, e.clientY]; }); const q = e => { if (e.pointerId !== id) return; id = null; up?.(); el.classList.remove('on'); }; el.addEventListener('pointerup', q); el.addEventListener('pointercancel', q); }, tb = k => [() => inp.tb[k] = 1, () => inp.tb[k] = 0];
  drag($('#lz')); drag($('#bf'), () => { inp.tb.fire = 1; inp.hit.Fire = 1; }, () => inp.tb.fire = 0); drag($('#ba'), () => { inp.tb.ads = !inp.tb.ads; }); drag($('#bn'), ...tb('nade')); drag($('#bu'), ...tb('use')); for (const [i, k] of [['#bj', 'Space'], ['#bc', 'KeyC'], ['#br', 'KeyR'], ['#bp', 'KeyX']]) $(i).addEventListener('pointerdown', e => { e.preventDefault(); inp.hit[k] = 1; }); $('#pad').addEventListener('contextmenu', e => e.preventDefault());
}

/* ---------- 畫質與主迴圈 ---------- */
let qk = 'norm', last = 0, slow = 0;
function quality(k) { if (k === 'auto') k = navigator.maxTouchPoints > 1 && /iPhone|iPad|Mac|Android/.test(navigator.userAgent) ? 'smooth' : 'norm'; qk = k; const [r, s] = { eco: [.7, 0], smooth: [1, 1024], norm: [1.25, 2048], high: [2, 4096] }[k], on = s > 0; renderer.setPixelRatio(Math.min(devicePixelRatio || 1, r)); if (renderer.shadowMap.enabled !== on) { renderer.shadowMap.enabled = on; scene.traverse(o => { if (o.material) for (const m of [].concat(o.material)) m.needsUpdate = true; }); } const h = wx.sun.shadow; if (on && h.mapSize.x !== s) { h.mapSize.set(s, s); h.map?.dispose(); h.map = null; } size(); }
function size() { const w = innerWidth, h = innerHeight; renderer.setSize(w, h, false); cam.aspect = vc.aspect = w / h; cam.updateProjectionMatrix(); vc.fov = w < h ? 74 : 54; vc.updateProjectionMatrix(); }
function frame(t) { requestAnimationFrame(frame); if (t - last < 1000 / cfg.cap - 2) return; const dt = Math.min(.05, (t - last) / 1000 || .016); last = t; tick(dt); if (cfg.q === 'auto' && state === 'play' && !document.hidden) { fps = lerp(fps, 1 / dt, .03); slow = fps < 27 ? slow + dt : 0; if (slow > 5) { slow = 0; const n = { norm: 'smooth', smooth: 'eco' }[qk]; if (n) { quality(n); toast('已自動降低畫質，讓畫面更順'); } } } }
function tick(dt, draw = true) {
  time += dt; const live = state === 'play' || state === 'soft';
  if (live) {
    inp.poll(dt); if (state === 'soft') { inp.mx = inp.mz = 0; inp.look(); } else if (inp.press('Escape')) return pause(); pl.move(dt, time); pl.use(dt); foes.update(dt, time); updBolts(dt); pl.updNades(dt); boss.update(dt, time); flow(dt); net.tick(dt); hud.update(dt, marks(), pl.slots[pl.gun()], pl.gun(), pl.spread(), run.peace);
    for (const m of mates.values()) { const v = m.np.distanceTo(m.pos) * 13, k = 1 - Math.exp(-13 * dt); m.vel.subVectors(m.np, m.pos).multiplyScalar(13); m.pos.lerp(m.np, k); m.yaw += angDiff(m.yaw, m.ny) * k; m.w += v * dt * 2; const g = m.m.g; g.position.copy(m.pos); g.rotation.order = 'YXZ'; g.rotation.set(m.hp > 0 ? 0 : -1.4, m.yaw, 0); g.scale.y = m.low ? .68 : 1; m.m.up.rotation.x = clamp(m.pitch, -.5, .5) * .6; m.m.legs.forEach((l, i) => l.rotation.x = Math.sin(m.w + i * Math.PI) * clamp(v / 4, 0, 1) * .7); g.visible = !(pvp() && m.hp <= 0); }
  } else if (/menu|load|lobby/.test(state)) { const a = Math.sin(time * .045) * .5 - .1, w = innerWidth > innerHeight; cam.position.set(8 + Math.sin(a) * 30, 4.2 + Math.sin(time * .1) * .5, -12 - Math.cos(a) * 26); cam.fov = w ? 46 : 62; cam.lookAt(w ? 17 : 8, 5.4, -12); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
  if (state === 'pause') return; wx.update(dt, cam, W.lamps, time); if (lit.k !== wx.kind) lit(); fx.update(dt, renderer.domElement.height * .9); for (const u of W.update) u(time); for (const b of W.props.boxes) if (!b.cut) b.beacon.emissiveIntensity = 1.8 + 1.4 * Math.sin(time * 5);
  let near = 0, hot = 0; for (const f of foes.list) if (f.alive) { if (f.type === 'drone') near = Math.max(near, 1 - f.pos.distanceTo(me.pos) / 30); if (f.mode !== 'patrol' && !f.dummy) hot++; } snd.update(cam.position, live ? me.yaw : cam.rotation.y, dt, { rain: wx.rain, rotor: live ? near : 0, heat: boss.on ? 1 : clamp(hot * .3, 0, .9), play: live, menu: state === 'menu' });
  if (!draw) return; renderer.clear(); renderer.render(scene, cam); if (live && !run.peace) { pl.view(dt); renderer.clearDepth(); renderer.shadowMap.autoUpdate = false; renderer.render(vs, vc); renderer.shadowMap.autoUpdate = true; }
}
const step = async (p, t) => { txt('#ldt', t); $('#ldb').style.width = p + '%'; await new Promise(r => setTimeout(r, 30)); };
async function boot() {
  renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' }); renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = .92; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.autoClear = false;
  await step(8, '鋪設校園地面'); await Promise.race([Promise.all([document.fonts.load('900 40px "Noto Serif TC"', '國立臺南大學紅樓誠正格致雅音廳啟明苑思文萃中山館源配電箱公告接駁車府城校區－撤離專'), document.fonts.load('900 20px "Noto Sans TC"', '北東南西校園電力維護中請勿進入')]).catch(() => { }), new Promise(r => setTimeout(r, 3500))]);
  M = makeMats(); await step(34, '蓋紅樓與教學大樓'); W = buildWorld(scene, M); ph = W.ph; await step(62, '調整天光'); wx = new Weather(scene, renderer, M); fx = new FX(scene); await step(74, '檢查裝備');
  const g = { me, inp, scene, cam, vc, vs, cfg, save, ph, fx, snd, W, mates, bolts, D, DE, run: () => run, evs: () => evs, chest, targetOf, hurt, damage, bolt, emitEv, isGuest, pvp, toast, say, start, finish, onCut, mateModel, setState: s => state = s }; g.guns = makeWeapons(vc); foes = g.foes = makeFoes(g); boss = g.boss = makeBoss(g); pl = g.pl = makePlayer(g); hud = makeHud(g); g.hud = hud; setupExtras(); await step(86, '啟動巡邏機器'); net = g.net = new Net(g);
  wire(); setWx(cfg.wx); quality(cfg.q); await step(94, '整理制服'); for (const t of ['drone', 'dog']) foes.spawn(t, new V3(0, 0, -30)); renderer.compile(scene, cam); renderer.compile(vs, vc); foes.clear(); state = 'menu'; tick(.016); await step(100, '準備完成');
  setTimeout(() => { $('#load').classList.add('off'); setTimeout(() => $('#load').remove(), 700); show('menu'); refresh(); net.invited(); }, 250); if (dbg) window.G = { ...g, tick, menu, setWx, quality, renderer, state: () => state, log, frame }; else requestAnimationFrame(frame);
}
addEventListener('resize', () => renderer && size());
boot().catch(e => { console.error(e); txt('#ldt', '這台裝置無法啟動 3D 畫面，請換用新版瀏覽器再試一次。'); });
