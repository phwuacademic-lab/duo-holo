// 機房主機（頭目）：雷射、落彈、近身排氣，體力剩 66% 與 32% 時換階段
import * as THREE from 'three';
import { V3, rnd, clamp, angDiff } from './core.js';
import { bossModel } from './models.js';
const UP = new V3(0, 1, 0);

export function makeBoss(g) {
  const { scene, ph, fx, snd, me } = g, m = bossModel(); m.g.visible = false; scene.add(m.g);
  const wm = new THREE.MeshBasicMaterial({ color: 0xff3b19, transparent: true, opacity: .85, depthWrite: false, side: 2, toneMapped: false });
  const r1 = new THREE.Mesh(new THREE.RingGeometry(.93, 1, 56), wm), r2 = r1.clone(), disc = new THREE.Mesh(new THREE.CircleGeometry(1, 40), new THREE.MeshBasicMaterial({ color: 0xff3b19, transparent: true, opacity: .16, depthWrite: false }));
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 10), wm), sh = new THREE.Mesh(new THREE.SphereGeometry(.22, 14, 10), new THREE.MeshBasicMaterial({ color: 0xffcf65, toneMapped: false }));
  for (const r of [r1, r2, disc]) r.rotation.x = -Math.PI / 2;
  const all = [r1, r2, disc, beam, sh]; for (const a of all) { a.visible = false; scene.add(a); }
  const B = { m, pos: new V3(), on: false, hp: 0, max: 1, stage: 0, act: '', rem: 0, dur: 1, src: new V3(), tgt: new V3(), dir: new V3(), len: 0, rad: 0, hint: '', n: 0, fl: 0, box: null };
  const hide = () => all.forEach(a => a.visible = false);
  const eyeP = h => h === me ? new V3(me.pos.x, me.pos.y + Math.min(1, me.h * .6), me.pos.z) : g.chest(h);

  B.start = () => {
    if (B.on) return;
    B.pos.set(8, 0, -23); if (B.pos.distanceTo(me.pos) < 6) B.pos.set(-12, 0, -21);
    B.max = B.hp = g.D('boss'); B.stage = 1; B.n = 0; B.on = true; B.act = 'cool'; B.rem = 2.75; B.hint = '主機出現了，瞄準發光的核心';
    m.g.visible = true; m.g.position.copy(B.pos);
    B.box = ph.add(B.pos.x - 1.7, 0, B.pos.z - 1.7, B.pos.x + 1.7, 4.4, B.pos.z + 1.7, { noRay: true });
    fx.smoke(B.pos, 14, 2, .5, 1.6, 2); snd.play('boom', { pos: B.pos }); fx.shake = .8;
    g.say('機房主機衝出來堵在紅樓前面了！瞄準發光的核心，看到紅色預警就移開。');
  };
  B.stop = () => { if (B.box) ph.remove(B.box); B.box = null; B.on = false; m.g.visible = false; hide(); };
  B.hurt = d => {
    if (!B.on) return false;
    B.hp = Math.max(0, B.hp - d); B.fl = .12;
    if (!B.hp) {
      const p = B.pos.clone().setY(2.4), run = g.run(); fx.boom(p, 2.2); setTimeout(() => fx.boom(p.clone().add(new V3(1, 1, 0)), 1.3), 180);
      snd.play('boom', { pos: p, gain: 2, rate: .7 }); fx.shake = 1.2; B.stop(); run.kills++; run.score += 1500; run.bossDone = true; g.toast('機房主機 停機'); return true;
    }
    const s = B.hp <= B.max * .32 ? 3 : B.hp <= B.max * .66 ? 2 : 1;
    if (s > B.stage) { B.stage = s; B.act = 'cool'; B.rem = 1.4; B.n = 0; hide(); B.hint = s === 2 ? '運算過載，留意地面紅圈' : '核心過熱，小心近距離排氣'; fx.sparks(B.pos.clone().setY(3), UP, 26); snd.play('metal', { pos: B.pos, gain: 1.4, rate: .5 }); }
    return false;
  };
  B.warn = (k, t) => {
    B.act = k; B.src.copy(B.pos).setY(2.95); B.tgt.copy(k === 'steam' ? B.pos : t);
    B.rad = k === 'steam' ? 5.6 : k === 'shell' ? 2.7 : .79; B.rem = B.dur = k === 'steam' ? 2.12 : k === 'shell' ? 1.72 : B.stage === 1 ? 1.64 : 1.31;
    B.hint = k === 'beam' ? '雷射鎖定中，往側面移動' : k === 'shell' ? '落彈警告，離開紅圈' : '高溫排氣，退到大圈外';
    const gy = ph.ground(B.tgt.x, B.tgt.z, B.tgt.y + .3) + .07; hide();
    for (const r of [r1, r2, disc]) { r.visible = k !== 'beam'; r.position.set(B.tgt.x, gy, B.tgt.z); r.scale.setScalar(B.rad); }
    if (k === 'beam') { B.dir.subVectors(B.tgt, B.src).normalize(); B.len = ph.ray(B.src, B.dir, 65)?.dist ?? 65; beam.visible = true; beam.position.copy(B.src).addScaledVector(B.dir, B.len / 2); beam.quaternion.setFromUnitVectors(UP, B.dir); beam.scale.set(.034, B.len, .034); }
    sh.visible = k === 'shell'; snd.play('warn', { pos: B.src, gain: 1.5, rate: k === 'beam' ? .75 : .5 });
  };
  function fire() {
    let hit = false; const p = me.pos, e = eyeP(me);
    if (B.act === 'beam') {
      const d = e.clone().sub(B.src), a = d.dot(B.dir); hit = a > 0 && a <= B.len + .1 && d.addScaledVector(B.dir, -a).lengthSq() < .52 && ph.los(B.src, e);
      beam.scale.x = beam.scale.z = .19; fx.sparks(B.src.clone().addScaledVector(B.dir, B.len), UP, 16); snd.play('sniper', { pos: B.src, rate: 1.6 });
    } else {
      hit = Math.hypot(p.x - B.tgt.x, p.z - B.tgt.z) < B.rad && Math.abs(p.y - B.tgt.y) < 2.6;
      if (B.act === 'steam') { for (let i = 0; i < 12; i++) fx.smoke(B.pos.clone().add(new V3(Math.cos(i) * 3, .7, Math.sin(i) * 3)), 2, 1.5, .85, .9, 2); snd.play('steam', { pos: B.pos, gain: 1.6 }); }
      else { fx.boom(B.tgt, 1); snd.play('boom', { pos: B.tgt }); }
      sh.visible = false;
    }
    if (hit) g.hurt(g.D('pow') * (B.act === 'steam' ? 35 : B.act === 'shell' ? 29 : 24), B.src);
    B.act = 'flash'; B.rem = .22; B.hint = '趁冷卻時攻擊核心';
  }
  B.update = (dt, time) => {
    if (!B.on) return;
    B.rem -= dt; B.fl -= dt; const w = /beam|shell|steam/.test(B.act), T = g.targetOf(B.pos);
    if (T && B.act === 'cool') m.tur.rotation.y += clamp(angDiff(m.tur.rotation.y, Math.atan2(-(T.pos.x - B.pos.x), -(T.pos.z - B.pos.z))), -2.6 * dt, 2.6 * dt);
    m.tur.position.y = Math.sin(time * 9) * .012 - Math.max(0, B.fl) * .3;
    m.cm.color.set(B.fl > .05 ? 0xfff6d5 : w ? 0xff3921 : B.stage === 3 ? 0xff6636 : 0xff9b3b).multiplyScalar(1.4 + .4 * Math.sin(time * (w ? 18 : 6)));
    if (Math.random() < dt * B.stage * 2) fx.smoke(B.pos.clone().add(new V3(rnd(-1, 1), 5.6, .4)), 1, .8, .3, 1.2, .4);
    if (B.act === 'shell') { const t = 1 - Math.max(0, B.rem) / B.dur; sh.position.lerpVectors(B.src.clone().setY(5.2), B.tgt, t); sh.position.y += 26 * t * (1 - t); }
    if (w || B.act === 'flash') { wm.color.set(B.act === 'flash' ? 0xffed96 : 0xff3b19); wm.opacity = B.act === 'flash' ? .97 : .75 + .2 * Math.cos(time * 16); r2.scale.setScalar(B.rad * Math.max(.08, B.rem / B.dur)); }
    if (w && B.rem <= 0) fire();
    else if (B.act === 'flash' && B.rem <= 0) { hide(); B.act = 'cool'; B.rem = [0, 2.1, 1.72, 1.32][B.stage]; }
    else if (B.act === 'cool' && B.rem <= 0 && !g.isGuest() && T) {
      const e = eyeP(T), s = B.pos.clone().setY(2.95), d = B.pos.distanceTo(T.pos);
      if (d > 43 || !ph.los(s, e)) { B.rem = .26; B.hint = '回到紅樓前面，找出發光的核心'; }
      else { const k = B.stage === 3 && d < 6 ? 'steam' : B.stage >= 2 && B.n++ % 2 === 0 ? 'shell' : 'beam', t = k === 'beam' ? e : T.pos.clone(); B.warn(k, t); g.emitEv('W', k, +t.x.toFixed(2), +t.y.toFixed(2), +t.z.toFixed(2)); }
    }
  };
  return B;
}
