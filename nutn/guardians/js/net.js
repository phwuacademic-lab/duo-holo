// 連線：雙人合作與 3 對 3。每位玩家只廣播自己的狀態，合作模式由房主負責敵人與任務。
import { V3 } from './core.js';
import { $, txt, toast, show } from './hud.js';
import { webRoom } from './webroom.js';
const num = (v, d = 0) => typeof v === 'number' && isFinite(v) ? v : d, r2 = v => Math.round(v * 100) / 100, r1 = v => Math.round(v * 10) / 10, vec = (a, i) => new V3(num(a[i]), num(a[i + 1]), num(a[i + 2]));

export class Net {
  constructor(g) {
    this.g = g; this.live = false; this.kind = ''; this.room = null; this.reset();
    $('#mk1').onclick = () => this.join(String(Math.floor(100000 + Math.random() * 900000)), true);
    $('#jn').onclick = () => { const c = $('#code').value.replace(/\D/g, ''); if (c.length !== 6) this.msg('請輸入六位數房號。'); else this.join(c, false); };
    $('#nst').onclick = () => this.begin();
    $('#inv').onclick = async () => { const u = `${location.origin}${location.pathname}?${this.kind === 'coop' ? 'c' : 't'}=${this.code}`; try { await navigator.clipboard.writeText(u); this.msg('邀請連結已複製，貼到 LINE 給朋友就能加入。'); } catch { const i = $('#invurl'); i.hidden = false; i.value = u; i.select(); this.msg('長按下面的連結複製，傳給朋友。'); } }; $('#nick').value = g.cfg.nick; $('#nick').oninput = e => { g.cfg.nick = e.target.value.slice(0, 8); g.save(); this.put(); };
  }
  reset() { this.acc = 0; this.hits = []; this.hn = 0; this.seen = {}; this.cuts = []; this.rev = []; this.gone = [0, 0]; this.arrived = false; }
  msg(t) { txt('#nmsg', t); }
  open(kind) {
    this.kind = kind; this.g.setState('lobby'); show('lobby'); txt('#nh', kind === 'coop' ? '雙人合作' : '分隊對戰');
    txt('#nd2', kind === 'coop' ? '兩個人一起完成任務。可選守護校園、生存或守點，倒下時隊友能把你扶起來。' : '最多 3 對 3，各自操控訓練機器人。3 分鐘內先擊停對方 15 次獲勝。');
    $('#roomin').hidden = true; $('#roomout').hidden = false; $('#mk1').disabled = $('#jn').disabled = true; this.msg('正在確認連線功能…');
    this.api ||= window.claude?.use ? Promise.resolve(window.claude.use('room')).catch(() => null) : Promise.resolve(webRoom);
    return this.api.then(a => { this.a = a; $('#webnote').hidden = !a?.web; $('#mk1').disabled = $('#jn').disabled = !a; this.msg(a ? '開一個房間，或輸入朋友給的房號。' : '這個畫面不能連線。請登入 Claude，並由作者邀請你開啟這個頁面。'); });
  }
  async join(code, mk) {
    this.msg('連線中…'); try { this.room = await this.a.join((this.kind === 'coop' ? 'c' : 't') + code); } catch (e) { this.msg(e?.code === 'not_permitted' ? '你沒有加入房間的權限，請作者邀請你。' : '連線沒有成功，請再試一次。'); return; }
    this.t0 = Date.now(); this.code = code; txt('#rc', code); $('#roomout').hidden = true; $('#roomin').hidden = false; $('#inv').hidden = !this.a.web; this.put({ go: null, mk: mk ? 1 : 0 }); this.off = this.room.onPeers(c => this.sync(c), () => this.drop()); this.msg('把房號傳給朋友，請對方選同一種連線玩法再輸入。');
  }
  put(x = {}) { this.room?.presence({ n: this.g.cfg.nick || '小南', j: this.t0, ...x }).catch(() => { }); }
  list() { return (this.room?.peers() || []).filter(p => p.kind === 'viewer' && num(p.presence.j)).sort((a, b) => num(b.presence.mk) - num(a.presence.mk) || a.presence.j - b.presence.j || (a.peer < b.peer ? -1 : 1)).slice(0, this.kind === 'coop' ? 2 : 6); }
  sync(c) {
    this.meP = this.room.peers().find(p => p.sameTab); if (this.live) { for (const p of c.left) this.bye(p.peer); return; }
    const L = this.list(), i = L.findIndex(p => p.sameTab); this.host = i === 0;
    $('#seats').replaceChildren(...L.map((p, k) => { const e = document.createElement('li'); e.textContent = String(p.presence.n || '玩家').slice(0, 8) + (p.sameTab ? '（你）' : ''); e.className = this.kind === 'team' && k % 2 ? 'red' : 'blue'; return e; }));
    $('#nst').hidden = !this.host; $('#nst').disabled = L.length < 2; if (i < 0) this.msg('房間已滿。'); else if (!this.host) this.msg('等房主開始。'); const go = L[0]?.presence.go; if (i > 0 && go) this.launch(go);
  }
  begin() { const m = this.g.cfg.mode, go = { m: this.kind === 'team' ? 'team' : ['mission', 'night', 'defend'].includes(m) ? m : 'mission', d: this.g.cfg.diff, s: this.list().map(p => p.peer) }; this.put({ go }); this.launch(go); }
  launch(go) {
    const s = Array.isArray(go.s) ? go.s.slice(0, 6) : [], i = s.indexOf(this.meP?.peer); if (i < 0 || !['team', 'mission', 'night', 'defend'].includes(go.m)) return;
    this.reset(); this.seats = s; this.host = i === 0; this.team = i % 2; this.live = true; this.at = Date.now(); this.g.start(go.m, { diff: ['fresh', 'soph', 'senior', 'grad'].includes(go.d) ? go.d : 'fresh', slot: i });
  }
  left() { return 180 - (Date.now() - this.at) / 1000; }
  score() { const s = [...this.gone]; s[1 - this.team] += this.g.me.deaths; for (const m of this.g.mates.values()) s[1 - m.team] += m.deaths; return s; }
  mate(p) {
    let m = this.g.mates.get(p.peer); if (m) return m; const i = this.seats.indexOf(p.peer); if (i < 0) return null; const team = this.kind === 'team' ? i % 2 : 0;
    m = { peer: p.peer, team, m: this.g.mateModel(team ? '#b8391f' : '#2f5f94'), pos: new V3(0, 0, -45), np: new V3(0, 0, -45), vel: new V3(), yaw: 0, ny: 0, pitch: 0, hp: 100, deaths: 0, sh: 0, w: 0, name: '隊友' }; m.m.g.traverse(o => { if (o.isMesh) o.castShadow = true; }); this.g.scene.add(m.m.g); this.g.mates.set(p.peer, m); return m;
  }
  bye(id) {
    const g = this.g, m = g.mates.get(id); if (!m) return; this.gone[1 - m.team] += m.deaths; g.scene.remove(m.m.g); g.mates.delete(id); toast(m.name + ' 離線了');
    if (this.kind === 'coop') { if (!this.host) { this.host = true; for (const f of g.foes.list) f.puppet = false; g.say('隊友離線了，由你繼續完成任務。'); } if (g.me.down) g.finish(false, '隊友離線了'); }
  }
  hitPeer(m, d) { this.log([++this.hn, m.peer, d]); } hitFoe(id, d, weak) { this.log([++this.hn, id, Math.round(d), weak ? 1 : 0]); }
  log(h) { this.hits.push(h); if (this.hits.length > 14) this.hits.shift(); }
  cut(s) { this.cuts.push(s); } revive(m) { this.rev = [(this.rev[0] || 0) + 1, m.peer]; }
  event(e, m, isHost) {
    const g = this.g, k = e[1], mine = this.meP.peer; if (k === 'N') g.pl.lob(vec(e, 2), vec(e, 5), false); if (k === 'O' && g.W.props.barrels[e[2]]) g.pl.hitBarrel(g.W.props.barrels[e[2]], 999, true); if (!isHost || this.host || this.kind !== 'coop') return;
    if (k === 'B') g.bolt(vec(e, 2), vec(e, 5), num(e[8], 80), Math.min(60, num(e[9]))); if (k === 'L' && e[2] === mine) g.hurt(Math.min(60, num(e[3])), new V3(num(e[4]), 0, num(e[5]))); if (k === 'K') { const f = g.foes.list.find(f => f.id === e[2]); if (f?.alive) g.foes.die(f, '', true); }
    if (k === 'W' && g.boss.on && ['beam', 'shell', 'steam'].includes(e[2])) g.boss.warn(e[2], vec(e, 3)); if (k === 'F') g.finish(!!e[2], String(e[3] || '').slice(0, 20));
  }
  tick(dt) {
    if (!this.live || !this.room) return; const g = this.g, me = g.me, R = g.run(), mine = this.meP.peer; if (!R) return;
    for (const p of this.room.peers()) {
      if (p.sameTab || p.kind !== 'viewer') continue; const q = p.presence, m = this.mate(p); if (!m || !Array.isArray(q.p)) continue; m.name = String(q.n || '隊友').slice(0, 8); m.np.copy(vec(q.p, 0)); if (m.np.distanceTo(m.pos) > 9) m.pos.copy(m.np); m.ny = num(q.p[3]); m.pitch = num(q.p[4]); m.low = !!q.p[5]; m.hp = num(q.h, 100); m.down = !!q.dn; m.deaths = Math.max(m.deaths, num(q.de)); m.arr = !!q.ar;
      const sh = num(q.sh); if (sh > m.sh && m.sh) { const a = new V3(m.pos.x, m.pos.y + 1.3, m.pos.z), d = new V3(-Math.sin(m.ny) * Math.cos(m.pitch), Math.sin(m.pitch), -Math.cos(m.ny) * Math.cos(m.pitch)), h = g.ph.ray(a, d, 80); g.fx.tracer(a.clone().addScaledVector(d, .8), h ? h.point : a.clone().addScaledVector(d, 80), 0xffc060); g.snd.play('rifle', { pos: m.pos, gain: .6, gap: .05 }); } if (sh) m.sh = sh;
      const S = this.seen[p.peer] ||= { h: 0, e: 0, r: 0 };
      for (const h of Array.isArray(q.x) ? q.x : []) { if (!Array.isArray(h) || !(num(h[0]) > S.h)) continue; S.h = h[0]; const d = Math.max(0, num(h[2])); if (this.kind === 'team') { if (h[1] === mine && m.team !== this.team) g.hurt(Math.min(100, d), m.pos); } else if (this.host) { const f = h[1] === -1 ? g.boss : g.foes.list.find(f => f.id === h[1]); if (f && (f.alive || f.on)) g.damage(f, Math.min(520, d), h[3] ? 'weak' : 'body', null, true); } }
      if (Array.isArray(q.r) && num(q.r[0]) > S.r) { S.r = q.r[0]; if (q.r[1] === mine && me.down) { me.down = false; me.hp = 50; me.shield = 2; g.say('起來了，繼續！'); } }
      const isHost = p.peer === this.seats[0]; for (const e of Array.isArray(q.e) ? q.e : []) if (Array.isArray(e) && num(e[0]) > S.e) { S.e = e[0]; this.event(e, m, isHost); }
      if (this.host && this.kind === 'coop') for (const s of Array.isArray(q.c) ? q.c : []) { const b = g.W.props.boxes.find(b => b.s === s); if (b && !b.cut) g.onCut(b); } if (isHost && !this.host && this.kind === 'coop' && q.w) this.world(q.w, R);
    }
    if ((this.acc += dt) < .05) return; this.acc = 0;
    const o = { p: [r2(me.pos.x), r2(me.pos.y), r2(me.pos.z), r2(me.yaw), r2(me.pitch), me.crouch || me.prone ? 1 : 0], h: me.alive ? Math.ceil(me.hp) : 0, dn: me.down ? 1 : 0, sh: me.stats.shots, x: this.hits, e: g.evs(), de: me.deaths, c: this.cuts, r: this.rev, ar: this.arrived ? 1 : 0 };
    if (this.host && this.kind === 'coop') o.w = { f: g.foes.list.filter(f => f.alive).slice(0, 20).map(f => [f.id, f.type === 'dog' ? 1 : 0, r1(f.pos.x), r1(f.pos.y + f.hop), r1(f.pos.z), r2(f.yaw), Math.ceil(f.hp), f.act === 'tele' || f.act === 'crouch' ? 1 : 0]), c: g.W.props.boxes.filter(b => b.cut).map(b => b.s), b: g.boss.on ? [Math.ceil(g.boss.hp), g.boss.max, g.boss.stage] : 0, x: R.exit ? 1 : 0, v: [R.wave, Math.ceil(R.rest), R.score, R.leftN || 0, r1(R.sec), r2(R.integ), R.on ? 1 : 0, R.kills] };
    this.put(o);
  }
  world(w, R) { // 隊員照房主的敵人與任務狀態更新
    const g = this.g, L = g.foes.list; if (Array.isArray(w.f)) { const ids = new Set(); for (const a of w.f.slice(0, 24)) { if (!Array.isArray(a)) continue; ids.add(a[0]); let f = L.find(f => f.id === a[0]); const p = vec(a, 2); if (!f) { f = g.foes.spawn(a[1] ? 'dog' : 'drone', p, { y: p.y || .1, hunt: true }); f.id = a[0]; f.puppet = true; f.pos.copy(p); f.mode = 'engage'; } if (!f.alive) continue; f.np = p; f.ny = num(a[5]); f.hp = num(a[6]); f.hot = !!a[7]; } for (const f of [...L]) if (f.alive && f.puppet) { f.miss = ids.has(f.id) ? 0 : f.miss + 1; if (f.miss > 30) g.foes.drop(f); } }
    for (const s of Array.isArray(w.c) ? w.c : []) { const b = g.W.props.boxes.find(b => b.s === s); if (b && !b.cut) g.onCut(b, true); }
    const B = g.boss; if (Array.isArray(w.b)) { if (!B.on && !R.bossDone) B.start(); B.hp = num(w.b[0]); B.max = num(w.b[1], 1); B.stage = num(w.b[2], 1); } else if (B.on) { B.hp = 1; B.hurt(5); }
    R.exit = !!w.x; if (Array.isArray(w.v)) { const v = w.v.map(x => num(x)); if (v[0] > R.wave) toast('第 ' + v[0] + ' 輪'); [R.wave, R.rest, R.score, R.leftN, R.sec, R.integ] = v; R.on = !!v[6]; R.kills = v[7]; }
  }
  drop() { if (this.live) toast('連線中斷了'); this.leave(); this.msg('連線中斷，請重新開房。'); }
  invited() { // 從邀請連結開啟時，直接帶進房間
    const q = new URLSearchParams(location.search), k = q.get('c') ? 'coop' : q.get('t') ? 'team' : '', c = (q.get('c') || q.get('t') || '').replace(/\D/g, ''); if (!k || c.length !== 6) return false; history.replaceState(null, '', location.pathname); this.open(k).then(() => { $('#code').value = c; if (this.a) this.join(c, false); }); return true;
  }
  leave() { this.off?.(); this.off = null; this.room?.leave?.().catch?.(() => { }); this.room = null; this.live = false; for (const m of this.g.mates.values()) this.g.scene.remove(m.m.g); this.g.mates.clear(); }
}
