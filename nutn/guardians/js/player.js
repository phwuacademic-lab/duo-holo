// 玩家：移動手感、武器、手榴彈與第一人稱手部動作
import * as THREE from 'three';
import { V3, clamp, lerp, damp, rnd, angDiff } from './core.js';
import { GUN, ZOOM, DIFF } from './data.js';
import { kit } from './world.js';
const UP = new V3(0, 1, 0), IDS = Object.keys(GUN);

export function makePlayer(g) {
  const { me, inp, ph, fx, snd, cam, vc, guns, cfg, scene, W, foes, bolts } = g, slots = {}; let cur = 'rifle', nades = [], time = 0, sway = [0, 0], py = 0, pp = 0;
  const flash = new THREE.PointLight(0x9befff, 0, 2); flash.position.set(0, .02, -.7); vc.add(flash);
  const firing = () => inp.fire || inp.padFire || inp.tb.fire, boss = () => g.boss;
  const lookDir = () => { const y = me.yaw + me.rec[1], p = me.pitch + me.rec[0]; return new V3(-Math.sin(y) * Math.cos(p), Math.sin(p), -Math.cos(y) * Math.cos(p)); };

  function resetGuns() { for (const k of IDS) slots[k] = { ammo: GUN[k].mag, res: GUN[k].res, rl: 0, rt: 1, cd: 0, bloom: 0, kick: 0 }; cur = 'rifle'; me.swap = 1; }
  function place(p, yaw) { me.pos.copy(p); me.vel.set(0, 0, 0); me.yaw = py = yaw; me.pitch = pp = 0; Object.assign(me, { hp: 100, alive: true, down: false, crouch: false, prone: false, sprint: false, slide: 0, h: 1.8, ads: 0, hurtT: 9, shake: 0, still: 0, nadeT: -1, rec: [0, 0], stepUp: 0, ground: true }); inp.tb.ads = false; }
  const spread = () => { const q = GUN[cur], s = slots[cur], mv = Math.min(1, Math.hypot(me.vel.x, me.vel.z) / 4.2), st = cfg.grip === 'steady' ? .7 : cfg.grip === 'light' ? 1.25 : 1; return lerp(q.hip * (me.prone ? .6 : me.crouch ? .75 : 1), q.aim, me.ads) + q.mv * mv * lerp(1, .3, me.ads) * st + (me.ground ? 0 : .022) + s.bloom * lerp(1, .3, me.ads); };
  function assist() { // 觸控瞄準輔助：準星經過可見敵人時減速
    if (!inp.touch || !cfg.assist || g.run()?.peace) return 1; const d = lookDir(); let hit = false; for (const f of foes.list) { if (!f.alive) continue; const v = f.pos.clone(); if (f.type === 'dog') v.y += .6; v.sub(me.eye); const l = v.length(); if (l < 45 && v.multiplyScalar(1 / l).angleTo(d) < .085) hit = true; } return hit ? (cfg.assist > 1 ? .5 : .68) : 1;
  }
  function move(dt, t) {
    time = t; const run = g.run(), [lx, ly] = inp.look(), act = me.alive && !me.down, k = .0021 * cfg.sens * (cam.fov / 74) * (inp.touch ? 1.6 : 1) * assist(); me.yaw -= lx * k; me.pitch = clamp(me.pitch - ly * k * (cfg.inv ? -1 : 1), -1.5, 1.5);
    const mx = act ? inp.mx : 0, mz = act ? inp.mz : 0, mv = Math.hypot(mx, mz);
    if (act) {
      if (inp.press('KeyC', 'ControlLeft')) { if (me.sprint && me.ground && me.slideCd <= 0) { me.slide = .72; me.slideCd = 1.6; me.crouch = true; me.sd = new V3(me.vel.x, 0, me.vel.z).normalize(); snd.play('steam', { gain: .2, rate: 1.6 }); } else { me.crouch = !me.crouch || me.prone; me.prone = false; } }
      if (inp.press('KeyX')) { me.prone = !me.prone; me.crouch = false; }
      if (inp.press('Space')) { if (me.prone || me.crouch && me.slide <= 0) { if (ph.ceiling(me.pos.x, me.pos.z, me.pos.y + 1) > me.pos.y + 1.8) me.prone = me.crouch = false; } else me.jb = .16; }
    }
    me.jb -= dt; me.slide -= dt; me.slideCd -= dt; me.coy = me.ground ? .1 : me.coy - dt; if (me.jb > 0 && me.coy > 0) { me.vel.y = 6.5; me.jb = me.coy = 0; me.ground = false; me.slide = 0; me.crouch = false; }
    const want = act && !run.peace && (inp.ads || inp.padAds || inp.tb.ads) && slots[cur].rl <= 0 && me.swap <= 0 && me.nadeT < 0, adsT = GUN[cur].ads * (cfg.grip === 'light' ? .8 : cfg.grip === 'steady' ? 1.15 : 1) * (cfg.muzzle === 'brake' ? 1.08 : 1); me.ads = clamp(me.ads + (want ? dt : -dt) / adsT, 0, 1);
    me.sprint = act && !!(inp.down('ShiftLeft', 'ShiftRight') || inp.padRun || inp.tb.run) && mz < -.3 && !me.crouch && !me.prone && !want && !(firing() && !run.peace);
    let sp = me.prone ? 1.05 : me.crouch ? 2.2 : me.sprint ? 6.9 : 4.15; if (me.ads > .4 && !me.prone) sp = Math.min(sp, cur === 'pistol' ? 2.8 : 2.1);
    const sy = Math.sin(me.yaw), cy = Math.cos(me.yaw), wx = (mx * cy + mz * sy) * sp, wz = (-mx * sy + mz * cy) * sp;
    if (me.slide > 0) { const v = lerp(3.6, 9.4, me.slide / .72); me.vel.x = me.sd.x * v; me.vel.z = me.sd.z * v; } else { const a = (me.ground ? (mv > .1 ? 46 : 38) : 13) * dt, dx = wx - me.vel.x, dz = wz - me.vel.z, d = Math.hypot(dx, dz), f = d > a ? a / d : 1; me.vel.x += dx * f; me.vel.z += dz * f; }
    const th = me.prone ? .72 : me.crouch ? 1.15 : 1.8; if (th <= me.h || ph.ceiling(me.pos.x, me.pos.z, me.pos.y + .5) >= me.pos.y + th) me.h = damp(me.h, th, 14, dt);
    me.vel.y -= 24.5 * dt; const n = Math.ceil(Math.hypot(me.vel.x, me.vel.z) * dt / .2) || 1; for (let i = 0; i < n; i++) { me.pos.x += me.vel.x * dt / n; me.pos.z += me.vel.z * dt / n; ph.push(me.pos, .32, me.h); }
    const gy = ph.ground(me.pos.x, me.pos.z, me.pos.y + .46); me.pos.y += me.vel.y * dt; if (me.vel.y > 0) { const c = ph.ceiling(me.pos.x, me.pos.z, me.pos.y + 1); if (me.pos.y + me.h > c) { me.pos.y = c - me.h; me.vel.y = 0; } }
    if (me.pos.y <= gy || me.ground && me.vel.y <= 0 && me.pos.y - gy < .42) { if (!me.ground && me.vel.y < -4) { me.land = clamp(-me.vel.y * .016, 0, .16); snd.play('step', { gain: .9 }); } if (Math.abs(gy - me.pos.y) > .06) me.stepUp -= gy - me.pos.y; me.pos.y = gy; me.vel.y = 0; me.ground = true; } else me.ground = false;
    me.stepUp = clamp(damp(me.stepUp, 0, 14, dt), -.5, .5); const hv = Math.hypot(me.vel.x, me.vel.z), pb = me.bob; if (me.ground && me.slide <= 0) me.bob += hv * dt / (me.sprint ? 2.3 : 1.42); if (Math.floor(me.bob) > Math.floor(pb) && hv > 1) snd.play('step', { gain: me.crouch ? .14 : me.sprint ? .55 : .34, rate: rnd(.85, 1.15) });
    me.still = hv < .4 ? me.still + dt : 0; me.hurtT += dt; me.shield -= dt; const DD = DIFF[run.diff]; if (act && me.hp < 100 && (DD.flat ? me.still > 2 : me.hurtT > DD.regenDelay)) me.hp = Math.min(100, me.hp + DD.regen * dt);
    const lt = act && !me.sprint ? (inp.down('KeyQ') ? 1 : 0) - (inp.down('KeyE') && !run.holdable ? 1 : 0) : 0; me.lean = damp(me.lean, lt, 9, dt); me.land = damp(me.land, 0, 9, dt); me.shake = damp(me.shake, 0, 4, dt); const shk = me.shake + fx.shake * .5, amp = me.sprint ? .034 : me.ads > .5 ? .003 : .014;
    const ey = me.down ? .4 : me.alive ? me.h - .14 : .3, off = new V3(-me.lean * .42, 0, 0).applyAxisAngle(UP, me.yaw); if (Math.abs(me.lean) > .02) { const h = ph.ray(new V3(me.pos.x, me.pos.y + ey, me.pos.z), off.clone().normalize(), off.length() + .2); if (h) off.setLength(Math.max(0, h.dist - .2)); }
    me.eye.set(me.pos.x, me.pos.y + ey + me.stepUp - me.land + Math.abs(Math.sin(me.bob * Math.PI)) * amp * 1.6, me.pos.z).add(off); cam.position.copy(me.eye); cam.rotation.set(me.pitch + me.rec[0] + Math.sin(time * 47) * shk * .016, me.yaw + me.rec[1] + Math.sin(time * 39) * shk * .016, me.lean * .16 - mx * .012 + Math.sin(time * 43) * shk * .02 + (me.alive ? 0 : .5), 'YXZ');
    me.rec[0] = damp(me.rec[0], 0, 7.6, dt); me.rec[1] = damp(me.rec[1], 0, 7.6, dt); const zf = ZOOM[cur][clamp(cfg.zoom, 0, 2)][1], e = me.ads * me.ads * (3 - 2 * me.ads), tf = lerp(cfg.fov + (me.sprint ? 7 : 0), zf, cur === 'sniper' ? clamp(me.ads * 2 - 1, 0, 1) : e); me.fv = damp(me.fv, tf, me.ads > 0 ? 40 : 11, dt); cam.fov = me.fv; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  }
  const swap = id => { if (id === cur || !GUN[id]) return; slots[cur].rl = 0; cur = id; me.swap = 1; me.ads = 0; snd.play('mag', { gain: .4, rate: 1.3 }); };
  const reload = () => { const q = GUN[cur], s = slots[cur]; if (s.rl > 0 || s.ammo >= q.mag || s.res <= 0) return; s.rl = s.rt = q.reload[s.ammo ? 0 : 1]; };
  function use(dt) {
    const q = GUN[cur], s = slots[cur], run = g.run(); for (const k of IDS) { const o = slots[k]; o.cd -= dt; o.bloom = damp(o.bloom, 0, k === 'pistol' ? 6 : 5, dt); o.kick = damp(o.kick, 0, 13, dt); } me.swap = Math.max(0, me.swap - dt * 2.6);
    if (!me.alive || me.down || run.peace) { me.nadeT = -1; arc(false); return; }
    for (const [c, id] of [['Digit1', 'rifle'], ['Digit2', 'sniper'], ['Digit3', 'pistol']]) if (inp.press(c)) swap(id); if (inp.press('WheelDn')) swap(IDS[(IDS.indexOf(cur) + 1) % 3]); if (inp.press('WheelUp')) swap(IDS[(IDS.indexOf(cur) + 2) % 3]); if (inp.press('KeyZ')) { cfg.zoom = (cfg.zoom + 1) % 3; g.toast('倍率 ' + ZOOM[cur][cfg.zoom][0]); g.save(); }
    if (s.rl > 0) { const p = s.rl; s.rl -= dt; for (const [w, n] of [[.8, 'mag'], [.38, 'mag'], [.1, 'click']]) if (p / s.rt > w && s.rl / s.rt <= w) snd.play(n, { gain: .55 }); if (s.rl <= 0) { const n = Math.min(q.mag - s.ammo, s.res); s.ammo += n; s.res -= n; } }
    if (inp.press('KeyR') && !run.holdable) reload(); const click = inp.press('Fire');
    if (inp.down('KeyG') || inp.padNade || inp.tb.nade) { if (me.nade > 0 && me.nadeT < 0 && s.rl <= 0) { me.nadeT = 0; snd.play('click', { gain: .7 }); } if (me.nadeT >= 0) me.nadeT += dt; } else if (me.nadeT >= 0) { me.nade--; const v = nadeV(), p = me.eye.clone().addScaledVector(lookDir(), .4); lob(p, v, true); g.emitEv('N', ...[p, v].flatMap(a => [a.x, a.y, a.z].map(b => +b.toFixed(2)))); snd.play('step', { rate: 1.8 }); me.nadeT = -1; } arc(me.nadeT >= 0);
    if ((q.auto ? firing() || click : click || inp.touch && firing() && s.cd < -.12) && s.cd <= 0 && me.swap <= .15 && s.rl <= 0 && me.nadeT < 0 && !me.sprint) { if (s.ammo <= 0) { snd.play('click', { gap: .25 }); reload(); } else shoot(q, s); }
  }
  function hitTest(o, d, max) { // 射線對敵人、頭目與對手
    let b = null; const sph = (f, x, y, z, r, part, w) => { const X = x - o.x, Y = y - o.y, Z = z - o.z, t = X * d.x + Y * d.y + Z * d.z; if (t < 0 || t > max) return; const q = X * X + Y * Y + Z * Z - t * t; if (q > r * r) return; const k = t - Math.sqrt(r * r - q); if (!b || k < b.dist) b = { f, dist: k, part, w }; };
    for (const f of foes.list) { if (!f.alive) continue; const x = -Math.sin(f.yaw), z = -Math.cos(f.yaw), p = f.pos; if (f.type === 'drone') { sph(f, p.x, p.y, p.z, .42, 'body', 1); sph(f, p.x + x * .33, p.y, p.z + z * .33, .16, 'weak', 1.6); } else { for (const q of [.24, -.22]) sph(f, p.x + x * q, p.y + .64, p.z + z * q, .3, 'body', 1); sph(f, p.x + x * .62, p.y + .7, p.z + z * .62, .2, 'weak', 1.7); } }
    const B = boss(); if (B.on) { const y = B.m.tur.rotation.y, x = -Math.sin(y), z = -Math.cos(y), p = B.pos; for (const q of [.8, 2, 3.2, 4.3]) sph(B, p.x, q, p.z, 1.5, 'body', 1); const c = b; if (!c || c.f === B) { b = null; sph(B, p.x + x * .98, 2.95, p.z + z * .98, .72, 'weak', 2); const facing = d.x * x + d.z * z < 0; if (!b || !facing) b = c; } }
    if (g.pvp()) for (const m of g.mates.values()) if (m.hp > 0 && m.team !== g.net.team) { sph(m, m.pos.x, m.pos.y + (m.low ? .5 : .95), m.pos.z, .38, 'body', 1); sph(m, m.pos.x, m.pos.y + (m.low ? .95 : 1.62), m.pos.z, .19, 'weak', 1.6); }
    return b;
  }
  function shoot(q, s) {
    s.ammo--; s.cd = 60 / q.rpm; const r = spread() * Math.sqrt(Math.random()), a = rnd(6.283), d = lookDir(), rt = new V3(Math.cos(me.yaw), 0, -Math.sin(me.yaw)), u = new V3().crossVectors(rt, d); d.addScaledVector(rt, Math.cos(a) * r).addScaledVector(u, Math.sin(a) * r).normalize();
    s.bloom = Math.min(.03, s.bloom + (cur === 'pistol' ? .0085 : .0045)); s.kick = 1; const k = (cfg.muzzle === 'brake' ? .72 : 1) * (me.prone ? .65 : me.crouch ? .85 : 1); me.rec[0] += q.kick[0] * k * .58; me.pitch = Math.min(1.5, me.pitch + q.kick[0] * k * .19); me.rec[1] += rnd(-1, 1) * q.kick[1] * k; me.stats.shots++;
    snd.play(cur, { gain: cur === 'pistol' ? .6 : .75 }); const G = guns[cur]; G.fl.visible = true; G.fl.rotation.z = rnd(6); G.flT = .045; flash.intensity = 3; foes.noise(me.pos, 56);
    const w = ph.ray(me.eye, d, 320), f = hitTest(me.eye, d, w ? w.dist : 320), end = me.eye.clone().addScaledVector(d, f ? f.dist : w ? w.dist : 160), aim = me.ads > .5; fx.tracer(me.eye.clone().addScaledVector(d, .7).addScaledVector(rt, aim ? 0 : .13).addScaledVector(u, aim ? -.04 : -.1), end);
    if (f) { me.stats.hits++; const wk = f.part === 'weak'; g.damage(f.f, q.dmg * f.w, f.part, d); fx.sparks(end, d.clone().negate(), wk ? 12 : 7, wk ? [1, .8, .3] : [1, .6, .3]); snd.play('metal', { pos: end, gain: .7 }); }
    else if (w) { const mt = w.box.surf === 'metal'; fx.hole(end, w.normal); if (w.box.barrel) hitBarrel(w.box.barrel, q.dmg); fx.sparks(end, w.normal, 4, mt ? [1, .8, .5] : [.8, .7, .55], 3); fx.smoke(end, 1, .22, .62, .5, .4); snd.play(mt ? 'metal' : 'stone', { pos: end, gain: .7 }); }
  }
  /* 手榴彈與能量桶 */
  function explode(p, r, d, own = true) {
    fx.boom(p, r > 4 ? 1.3 : .9); fx.shake = Math.min(1.4, fx.shake + 3.5 / (1 + p.distanceTo(me.pos) * .35)); snd.play('boom', { pos: p, gain: 1.4 }); foes.noise(p, 60); const q = p.clone().setY(p.y + .35), B = boss();
    if (own) { for (const f of [...foes.list]) { if (!f.alive) continue; const c = f.pos.clone(); if (f.type === 'dog') c.y += .6; const l = c.distanceTo(p); if (l < r && ph.los(q, c)) g.damage(f, d * (1 - l / r * .7), 'body'); } if (B.on) { const l = Math.max(0, B.pos.distanceTo(p) - 1.9); if (l < r) g.damage(B, d * (1 - l / r), 'body'); } if (g.pvp()) for (const m of g.mates.values()) if (m.hp > 0 && m.team !== g.net.team) { const l = m.pos.distanceTo(p); if (l < r) g.damage(m, d * .7 * (1 - l / r * .7), 'body'); } }
    const c = g.chest(me), l = c.distanceTo(p); if (l < r * .85 && ph.los(q, c)) g.hurt(Math.min(70, d * .32 * (1 - l / r)), p); for (const b of W.props.barrels) if (b.live && Math.hypot(b.x - p.x, b.z - p.z) < r) setTimeout(() => hitBarrel(b, 99, !own), 130);
  }
  function hitBarrel(b, d, remote) { if (!b.live) return; b.hp -= d; fx.sparks(new V3(b.x, .7, b.z), UP, 6); if (b.hp <= 0) { b.live = false; b.m.visible = false; ph.remove(b.box); if (!remote) g.emitEv('O', W.props.barrels.indexOf(b)); explode(new V3(b.x, .5, b.z), 5.2, 170, !remote); } }
  const nadeV = () => { const d = lookDir(); d.y += .17; return d.normalize().multiplyScalar(15.5).add(new V3(me.vel.x * .4, 0, me.vel.z * .4)); };
  const nm = kit().sph(.06, '#2d3a35', 0, 0, 0).cyl(.03, .05, '#f2bf25', 0, .06, 0).mesh(new THREE.MeshStandardMaterial({ vertexColors: true }));
  function lob(p, v, own) { const m = nm.clone(); m.position.copy(p); scene.add(m); nades.push({ m, v, t: 2.4, own }); }
  const line = new THREE.Line(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(120), 3)), new THREE.LineBasicMaterial({ color: 0xf2bf25, transparent: true, opacity: .8 })), spot = new THREE.Mesh(new THREE.RingGeometry(.35, .45, 30), new THREE.MeshBasicMaterial({ color: 0xf2bf25, side: 2 })); line.frustumCulled = false; line.visible = spot.visible = false; spot.rotation.x = -Math.PI / 2; scene.add(line, spot);
  function arc(on) { line.visible = spot.visible = on; if (!on) return; const p = me.eye.clone().addScaledVector(lookDir(), .4), v = nadeV(), a = line.geometry.attributes.position; let hit = false; for (let i = 0; i < 40; i++) { a.setXYZ(i, p.x, p.y - (i ? 0 : .12), p.z); if (hit) continue; const s = v.clone().multiplyScalar(.05), l = s.length(), h = ph.ray(p, s.clone().multiplyScalar(1 / l), l); if (h) { p.copy(h.point); hit = true; } else p.add(s); v.y -= .7; } a.needsUpdate = true; spot.position.copy(p).y += .03; }
  function updNades(dt) { for (const n of [...nades]) { n.t -= dt; n.v.y -= 14 * dt; const s = n.v.clone().multiplyScalar(dt), l = s.length(); if (l > .001) { const h = ph.ray(n.m.position, s.clone().multiplyScalar(1 / l), l + .06); if (h) { n.v.reflect(h.normal).multiplyScalar(.42); n.m.position.copy(h.point).addScaledVector(h.normal, .07); snd.play('metal', { pos: h.point, gain: .4, rate: .7, gap: .08 }); } else n.m.position.add(s); } n.m.rotation.x += dt * 9; if (n.t <= 0) { scene.remove(n.m); nades.splice(nades.indexOf(n), 1); explode(n.m.position.clone(), 5.8, 165, n.own); } } }
  function view(dt) { // 手持武器的晃動、後座、換彈
    const G = guns[cur], s = slots[cur], e = me.ads * me.ads * (3 - 2 * me.ads), b = me.bob * Math.PI, m = lerp(1, .1, e) * Math.min(1, Math.hypot(me.vel.x, me.vel.z) / 4); for (const k of IDS) guns[k].g.visible = k === cur && !(cur === 'sniper' && me.ads > .86) && me.alive && !me.down;
    sway[0] = damp(sway[0], clamp(angDiff(py, me.yaw) * 1.6, -.05, .05), 12, dt); sway[1] = damp(sway[1], clamp((me.pitch - pp) * 1.6, -.05, .05), 12, dt); py = me.yaw; pp = me.pitch; me.runv = damp(me.runv, me.sprint ? 1 : 0, 9, dt); const c = clamp(1.7777 / vc.aspect, .8, 2), pi = cur === 'pistol', nd = me.nadeT >= 0 ? 1 : 0;
    const r = s.rl > 0 ? 1 - s.rl / s.rt : 0, up = r ? clamp(Math.min(r * 6, (1 - r) * 6), 0, 1) : 0, mt = r > .15 && r < .62 ? Math.min(1, (r - .15) * 9, (.62 - r) * 9) : 0; G.mag.position.set(0, -mt * .22, mt * .05); G.mag.visible = !(r > .3 && r < .42); G.L.position.copy(G.L0).lerp(new V3(-.01, -.13 - mt * .1, pi ? .09 : -.03), r ? clamp(Math.min(r * 8, (1 - r) * 7), 0, 1) : 0); if (G.slide && pi) G.slide.position.z = s.ammo ? clamp(s.kick * 1.4 - .4, 0, 1) * .035 : .035;
    G.g.position.set(lerp(.135 / c ** .4, 0, e) - up * .035 + nd * .1 + Math.sin(b) * .011 * m - sway[0] * .35 * (1 - e * .8), lerp(pi ? -.142 : -.16, -G.sy, e) + up * .025 - nd * .12 - Math.abs(Math.cos(b)) * .013 * m - me.swap * .24 - me.runv * .03 + sway[1] * .25 * (1 - e) - me.land * .25 + Math.sin(time * 1.3) * .0012 * (1 - e), lerp(pi ? -.36 : cur === 'rifle' ? -.39 : -.33, pi ? -.3 : cur === 'rifle' ? -.165 : -.17, e) + s.kick * lerp(.032, .02, e));
    G.g.rotation.set(up * .32 + s.kick * lerp(.035, .006, e) - me.swap * .7 - me.runv * .22 + sway[1], lerp(.045, 0, e) + sway[0] + me.runv * .55, -up * .42 + nd * .3 + me.runv * .12 + sway[0] * .8 * (1 - e)); G.flT -= dt; if (!(G.flT > 0)) G.fl.visible = false; flash.intensity *= Math.exp(-28 * dt); if (G.ret) G.ret.visible = cur === 'rifle' && me.ads > .3;
  }
  resetGuns();
  return { slots, move, use, view, place, resetGuns, spread, swap, lob, hitBarrel, updNades, nades: () => nades, gun: () => cur, clear() { for (const n of nades) scene.remove(n.m); nades = []; } };
}
