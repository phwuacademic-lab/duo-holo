// 巡邏機器：無人機與機械犬的感知、移動、攻擊與動作
import { V3, clamp, lerp, damp, rnd, pick, angDiff } from './core.js';
import { BASE } from './data.js';
import { droneModel, dogModel } from './models.js';
const UP = new V3(0, 1, 0);

export function makeFoes(g) {
  const { scene, ph, fx, snd, me } = g, list = [], pools = { drone: [], dog: [] }; let id = 0, tokT = 0, time = 0;
  const flat = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
  function spawn(type, p, o = {}) {
    let f = pools[type].find(q => !q.used);
    if (!f) { f = { type, m: type === 'drone' ? droneModel() : dogModel(), pos: new V3(), vel: new V3() }; const rm = f.m.rot?.[0]?.material; f.m.g.traverse(q => { if (q.isMesh) { q.castShadow = q.material !== rm; q.receiveShadow = true; } }); scene.add(f.m.g); pools[type].push(f); }
    const alt = rnd(3.4, 6.2), hp = g.DE(type, 'hp') * (o.hp || 1);
    Object.assign(f, { used: true, id: ++id, alive: true, dead: 0, yaw: rnd(6.28), hp, max: hp, dm: o.dmg || 1, mode: o.hunt ? 'hunt' : 'patrol', los: false, see: 0, lost: 0, cd: rnd(.6, 1.8), act: '', actT: 0, shots: 0, tok: false, path: null, pt: 0, ph: rnd(6.28), flash: 0, walk: 0, lunge: rnd(1, 3), alt, side: pick([-1, 1]), lt: rnd(.2), dummy: !!o.dummy, roll: 0, puppet: false, hop: 0, hot: false, wp: null, wt: 0, up: 0, goal: null, miss: 0 });
    f.pos.copy(p); f.vel.set(0, 0, 0); f.pos.y = type === 'drone' ? o.y || alt + 3 : ph.ground(p.x, p.z, .6); f.home = f.pos.clone();
    f.m.g.visible = f.m.eye.visible = true; f.m.g.rotation.set(0, 0, 0); if (f.m.body) { f.m.body.rotation.z = 0; f.m.body.position.y = .62; }
    list.push(f); return f;
  }
  function drop(f) { f.used = false; f.tok = false; f.m.g.visible = false; const i = list.indexOf(f); if (i >= 0) list.splice(i, 1); }
  const alive = () => list.filter(f => f.alive).length;
  function wake(f) {
    if (f.dummy) return;
    if (f.mode === 'patrol') { const run = g.run(); snd.play(f.type === 'dog' ? 'bark' : 'warn', { pos: f.pos, gain: .8, gap: .3 }); if (!run.said) { run.said = 1; g.say('被發現了！小心機械犬撲過來，也別忘了抬頭看無人機。'); } for (const o of list) if (o !== f && o.alive && !o.dummy && o.mode === 'patrol' && o.pos.distanceTo(f.pos) < 18) { o.mode = 'hunt'; o.goal = me.pos.clone(); } }
    f.mode = 'engage'; f.lost = 0;
  }
  const noise = (p, r) => { for (const f of list) if (f.alive && !f.dummy && f.mode === 'patrol' && f.pos.distanceTo(p) < r * .6) { f.mode = 'hunt'; f.goal = p.clone(); f.lost = 0; } };
  function die(f, part, quiet) {
    f.alive = false; f.tok = false; f.dead = f.type === 'dog' ? 5 : 2.5; f.vel.y = 1; f.roll = rnd(-4, 4);
    const p = f.pos.clone(); if (f.type === 'dog') p.y += .6; fx.sparks(p, UP, 20); fx.smoke(p, 5, .7, .25, 1.3, .8); snd.play('boom', { pos: p, gain: .4, rate: 1.7 });
    if (quiet) return; const run = g.run(); run.kills++; run.score += f.type === 'drone' ? 100 : 250; g.toast((f.type === 'drone' ? '無人機' : '機械犬') + ' 停機' + (part === 'weak' ? '，命中要害' : '')); g.emitEv('K', f.id);
  }
  function follow(f, to, sp, dt) {
    f.pt -= dt; if (!f.path || f.pt <= 0) { f.path = ph.path(f.pos, to); f.pt = .5 + rnd(.4); } const v = new V3();
    if (f.path?.length) { while (f.path.length > 1 && flat(f.path[0], f.pos) < .7) f.path.shift(); v.set(f.path[0].x - f.pos.x, 0, f.path[0].z - f.pos.z); const l = v.length(); if (l < .5 && f.path.length === 1) v.set(0, 0, 0); else v.multiplyScalar(sp / l); }
    f.vel.x = damp(f.vel.x, v.x, 7, dt); f.vel.z = damp(f.vel.z, v.z, 7, dt); return v;
  }
  function wreck(f, dt) {
    f.dead -= dt;
    if (f.type === 'drone') {
      f.vel.y -= 14 * dt; f.pos.addScaledVector(f.vel, dt);
      if (f.pos.y < ph.ground(f.pos.x, f.pos.z, f.pos.y + .3) + .15) { fx.boom(f.pos, .55); snd.play('boom', { pos: f.pos, gain: .6, rate: 1.4 }); return drop(f); }
      f.m.g.rotation.z += f.roll * dt; f.m.g.rotation.x += f.roll * .6 * dt; f.m.g.position.copy(f.pos); if (Math.random() < .5) fx.smoke(f.pos, 1, .4, .2, .8, .3);
    } else { f.m.body.rotation.z = damp(f.m.body.rotation.z, 1.45, 6, dt); f.m.body.position.y = damp(f.m.body.position.y, .3, 6, dt); f.m.eye.visible = false; if (Math.random() < .08) fx.smoke(f.pos.clone().setY(f.pos.y + .5), 1, .35, .22, 1.2, .3); if (f.dead <= 0) drop(f); }
  }
  function moveDrone(f, T, tp, face, dt) {
    let gx, gz, gy = f.alt, sp = 3;
    if (f.mode === 'engage' && T) { const a = Math.atan2(f.pos.x - T.pos.x, f.pos.z - T.pos.z) + f.side * .5, r = clamp(flat(f.pos, T.pos), 9, 19); gx = T.pos.x + Math.sin(a) * r; gz = T.pos.z + Math.cos(a) * r; sp = f.act ? 2.6 : 6.4; gy = T.pos.y + f.alt; if (Math.random() < dt * .3) f.side *= -1; if (tp) face(tp, 4); }
    else { if (f.mode === 'hunt') { f.wp = f.goal || f.home; sp = 8; } else if (!f.wp || flat(f.wp, f.pos) < 2) f.wp = new V3(f.home.x + rnd(-11, 11), 0, f.home.z + rnd(-11, 11)); gx = f.wp.x; gz = f.wp.z; face(f.wp, 2.4); }
    const v = new V3(gx - f.pos.x, 0, gz - f.pos.z), l = v.length(); if (l > .4) v.multiplyScalar(Math.min(sp, l * 1.6) / l);
    if (l > 1) { const hb = ph.ray(f.pos, v.clone().normalize(), 3.4); if (hb) { f.up = 1.4; if (hb.dist < 1.5) v.multiplyScalar(-.3); if (Math.random() < .03) f.side *= -1; } }
    f.up = Math.max(0, f.up - dt); if (f.up > 0) gy = 13; // 遇到建築就拉高飛越
    for (const o of list) if (o !== f && o.alive && o.type === 'drone') { const q = f.pos.distanceTo(o.pos); if (q < 2.4 && q > .01) v.addScaledVector(f.pos.clone().sub(o.pos), 1.3 / q); }
    f.vel.x = damp(f.vel.x, v.x, 2.6, dt); f.vel.z = damp(f.vel.z, v.z, 2.6, dt); f.vel.y = damp(f.vel.y, clamp((gy + Math.sin(time * 1.6 + f.ph) * .3 - f.pos.y) * 1.8, -4, 5), 3, dt); f.pos.addScaledVector(f.vel, dt);
    const p = f.pos.clone(); p.y -= .3; ph.push(p, .55, .6, 0); f.pos.x = p.x; f.pos.z = p.z; f.pos.y = Math.max(f.pos.y, 1.4);
  }
  function moveDog(f, T, tp, dist, face, dt) {
    const run = g.DE('dog', 'run');
    if (f.act === 'leap') {
      f.actT -= dt; f.pos.x += f.vel.x * dt; f.pos.z += f.vel.z * dt; f.hop = Math.sin(clamp(1 - f.actT / .46, 0, 1) * Math.PI) * .7;
      if (!f.bit && T && flat(T.pos, f.pos) < 1.15 && Math.abs(T.pos.y - f.pos.y) < 1.4) { f.bit = 1; const dm = g.DE('dog', 'lunge') * f.dm; if (T === me) g.hurt(dm, f.pos); else g.emitEv('L', T.peer, Math.round(dm), +f.pos.x.toFixed(1), +f.pos.z.toFixed(1)); }
      if (f.actT <= 0) { f.act = ''; f.hop = 0; f.cd = 1; }
    } else if (f.act === 'crouch') {
      f.actT -= dt; if (tp) face(tp, 6); f.vel.multiplyScalar(Math.exp(-9 * dt));
      if (f.actT <= 0) { f.act = 'leap'; f.actT = .46; f.bit = 0; f.lunge = 4.6; const v = T ? new V3(T.pos.x - f.pos.x, 0, T.pos.z - f.pos.z).normalize() : new V3(); f.vel.set(v.x * 11.2, 0, v.z * 11.2); snd.play('bark', { pos: f.pos, gain: 1.1, rate: .8 }); }
    } else {
      let to = null, sp = 1.8;
      if (f.mode === 'engage' && T) {
        if (dist < (f.hp < f.max * .5 ? 6.5 : 4.4) && f.lunge <= 0 && f.los && !f.act) { f.act = 'crouch'; f.actT = .42; snd.play('warn', { pos: f.pos, gain: .7, rate: .7 }); }
        if (dist > 13) { to = T.pos; sp = run; } else if (f.act) sp = 0; else { f.wt -= dt; if (!f.wp || f.wt < 0 || flat(f.wp, f.pos) < 1) { f.wp = ph.randomNear(T.pos, 4.5, 11) || T.pos.clone(); f.wt = 3; } to = f.wp; sp = run * .72; }
      } else if (f.mode === 'hunt') { if (!f.goal) f.goal = (T ? T.pos : f.home).clone(); sp = run; to = g.run().hunt && T ? T.pos : f.goal; if (flat(to, f.pos) < 2 && f.lost > 2) f.goal = ph.randomNear(f.pos, 5, 14); }
      else { if (!f.wp || flat(f.wp, f.pos) < 1.2) f.wp = ph.randomNear(f.home, 2, 11) || f.home; to = f.wp; }
      if (to && sp) { const v = follow(f, to, sp, dt); if (f.mode === 'engage' && tp && f.los) face(tp, 3.6); else if (v.lengthSq() > .1) face(f.pos.clone().add(v), 5); } else f.vel.multiplyScalar(Math.exp(-8 * dt));
      f.pos.x += f.vel.x * dt; f.pos.z += f.vel.z * dt;
    }
    for (const o of list) if (o !== f && o.alive && o.type === 'dog') { const q = flat(f.pos, o.pos); if (q < 1.2 && q > .01) { f.pos.x += (f.pos.x - o.pos.x) / q * (1.2 - q) * .3; f.pos.z += (f.pos.z - o.pos.z) / q * (1.2 - q) * .3; } }
    ph.push(f.pos, .38, .9, .4); f.pos.y = damp(f.pos.y, ph.ground(f.pos.x, f.pos.z, f.pos.y + .45), 12, dt);
  }
  function step(f, dt) {
    if (!f.alive) return wreck(f, dt);
    if (f.puppet) { f.vel.subVectors(f.np, f.pos).multiplyScalar(6); f.pos.lerp(f.np, 1 - Math.exp(-14 * dt)); f.yaw += angDiff(f.yaw, f.ny) * (1 - Math.exp(-14 * dt)); return pose(f, dt); }
    if (f.dummy) return pose(f, dt);
    const D = g.D, DE = g.DE, T = g.targetOf(f.pos), eye = f.type === 'drone' ? f.pos.clone() : new V3(f.pos.x, f.pos.y + .75, f.pos.z); let dist = 99, tp = null;
    f.lt -= dt; f.cd -= dt; f.lunge -= dt; if (T) { tp = g.chest(T); dist = tp.distanceTo(eye); if (f.lt <= 0) { f.lt = .16 + rnd(.08); f.los = dist < 46 && ph.los(eye, tp); } } else f.los = false;
    if (f.los) { const a = Math.abs(angDiff(f.yaw, Math.atan2(-(tp.x - eye.x), -(tp.z - eye.z)))); if (f.mode !== 'patrol' || dist < 38 && a < 1.36) { f.see += dt * (D('see') / .13) * (dist < 8 ? 3 : 1) * (T === me && (me.crouch || me.prone) ? .6 : 1); f.lost = 0; (f.goal ||= new V3()).copy(T.pos); if (f.see > (f.mode === 'patrol' ? .85 : .25) && f.mode !== 'engage') wake(f); } }
    else { f.see = Math.max(0, f.see - dt * .5); f.lost += dt; }
    if (f.mode === 'engage' && f.lost > 1.3) f.mode = 'hunt'; if (f.mode === 'hunt' && f.lost > 16 && !g.run().hunt) { f.mode = 'patrol'; f.home.copy(f.pos); f.goal = null; }
    if (f.act !== 'tele' && f.act !== 'fire') f.tok = false;
    const face = (q, r) => { f.yaw += clamp(angDiff(f.yaw, Math.atan2(-(q.x - f.pos.x), -(q.z - f.pos.z))), -r * dt, r * dt); };
    if (f.act === 'tele') { f.actT -= dt; if (tp) face(tp, 5); if (f.actT <= 0) { f.act = 'fire'; f.shots = DE(f.type, 'burst'); f.actT = 0; } }
    if (f.act === 'fire') {
      f.actT -= dt; if (tp) face(tp, 4);
      if (f.actT <= 0) { f.actT = BASE[f.type].gap; f.shots--;
        if (tp && dist < 50) { const [s0, s1] = DE(f.type, 'sp'), sp = lerp(s0, s1, clamp(dist / 30, 0, 1)) * dist * (Math.hypot(T.vel.x, T.vel.z) > 4 ? 1.7 : 1), e = new V3(-Math.sin(f.yaw), 0, -Math.cos(f.yaw)), a = eye.clone().addScaledVector(e, .55), b = tp.clone().add(new V3(rnd(-sp, sp), rnd(-sp, sp), rnd(-sp, sp))), v = f.type === 'drone' ? 86 : 62, dm = DE(f.type, 'dmg') * f.dm; a.y += f.type === 'drone' ? -.16 : .17; g.bolt(a, b, v, dm); g.emitEv('B', ...[a, b].flatMap(q => [q.x, q.y, q.z].map(n => +n.toFixed(1))), v, Math.round(dm)); }
        if (f.shots <= 0) { f.act = ''; f.cd = rnd(...DE(f.type, 'cd')); tokT = time; } }
    }
    if (f.mode === 'engage' && f.los && !f.act && f.cd <= 0 && list.filter(q => q.tok).length < D('tok') && time - tokT > D('gap') * .5 && dist < (f.type === 'drone' ? 36 : 17)) { f.act = 'tele'; f.actT = DE(f.type, 'tele'); f.tok = true; snd.play('warn', { pos: f.pos, gain: .5 }); }
    if (f.type === 'drone') moveDrone(f, T, tp, face, dt); else moveDog(f, T, tp, dist, face, dt);
    pose(f, dt); if (f.hp < f.max * .35 && Math.random() < dt * 9) fx.smoke(eye, 1, .3, .18, .9, .3);
  }
  function pose(f, dt) {
    const m = f.m, hot = f.act === 'tele' || f.act === 'crouch' || f.hot; f.flash -= dt; m.mat.emissive.setHex(f.flash > 0 ? 0x884422 : 0);
    m.eye.material.color.set(hot ? 0xffe9a0 : f.mode === 'patrol' ? 0x55d8c0 : 0xff4a22); m.eye.scale.setScalar(hot ? 1.35 + Math.sin(time * 40) * .3 : 1); m.g.position.copy(f.pos); m.g.rotation.order = 'YXZ'; m.g.rotation.y = f.yaw;
    if (f.type === 'drone') { const s = Math.sin(f.yaw), c = Math.cos(f.yaw), side = f.vel.x * c - f.vel.z * s, fwd = f.vel.x * s + f.vel.z * c; m.g.rotation.x = damp(m.g.rotation.x, clamp(fwd * .045, -.35, .35), 6, dt); m.g.rotation.z = damp(m.g.rotation.z, clamp(-side * .045, -.35, .35), 6, dt); m.rot.forEach((r, i) => r.rotation.z += dt * (i % 2 ? 47 : -47)); return; }
    const v = Math.hypot(f.vel.x, f.vel.z), pw = f.walk; f.walk += v * dt * 3.3; const a = clamp(v / 4, 0, 1) * .55, lp = f.act === 'leap', cr = f.act === 'crouch'; m.body.position.y = damp(m.body.position.y, cr ? .42 : .62, 12, dt); m.g.position.y += f.hop;
    for (const l of m.legs) { l.h.rotation.x = lp ? (l.h.position.z < 0 ? .9 : -.9) : .38 + Math.sin(f.walk + l.ph) * a + (cr ? .35 : 0); l.n.rotation.x = lp ? -.2 : -.76 - Math.max(0, Math.cos(f.walk + l.ph)) * a * 1.1 - (cr ? .7 : 0); }
    if (f.mode !== 'patrol') m.head.rotation.x = clamp(Math.atan2(me.eye.y - f.pos.y - .7, flat(me.eye, f.pos)), -.4, .5);
    if (Math.floor(f.walk / Math.PI) > Math.floor(pw / Math.PI)) snd.play('metal', { pos: f.pos, gain: .13, rate: .6, gap: .06 });
  }
  return { list, spawn, drop, alive, wake, noise, die, update(dt, t) { time = t; for (const f of [...list]) step(f, dt); }, clear() { for (const f of [...list]) drop(f); tokT = 0; } };
}
