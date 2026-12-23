// 免登入的房間（GitHub 版使用）。
// 兩個公用中繼站負責互相找到對方；找到後改用瀏覽器直接連線。
// 若網路不允許直連，就繼續走中繼站，只是更新次數較少。
const RELAYS = ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt'];
const ICE = [{ urls: 'stun:stun.cloudflare.com:3478' }, { urls: 'stun:stun.l.google.com:19302' }];
const ROOT = 'nutn-guardians/v1/', enc = new TextEncoder(), dec = new TextDecoder(), MAX = 6000, CAP = 12, GONE = 9000;
const rid = n => [...crypto.getRandomValues(new Uint8Array(n))].map(b => (b % 36).toString(36)).join('');

/* 最小的中繼站用戶端（MQTT 3.1.1，只用不保證送達的等級） */
class Relay {
  constructor(url, topic, onMsg, onUp) { Object.assign(this, { url, topic, onMsg, onUp, up: false, dead: false, wait: 1000 }); this.open(); }
  static str(s) { const b = enc.encode(s); return [b.length >> 8, b.length & 255, ...b]; }
  static pack(head, body) { let n = body.length; const len = []; do { let d = n % 128; n = n / 128 | 0; if (n) d |= 128; len.push(d); } while (n); const o = new Uint8Array(1 + len.length + body.length); o[0] = head; o.set(len, 1); o.set(body, 1 + len.length); return o; }
  open() {
    let w; try { w = this.w = new WebSocket(this.url, 'mqtt'); } catch { return; } w.binaryType = 'arraybuffer'; let buf = new Uint8Array(0);
    w.onopen = () => w.send(Relay.pack(16, [...Relay.str('MQTT'), 4, 2, 0, 40, ...Relay.str('ng' + rid(14))]));
    w.onmessage = e => {
      const a = new Uint8Array(e.data), j = new Uint8Array(buf.length + a.length); j.set(buf); j.set(a, buf.length); buf = j;
      for (; ;) { let i = 1, n = 0, m = 1, b; do { if (i >= buf.length || i > 4) { if (i > 4) w.close(); return; } b = buf[i++]; n += (b & 127) * m; m *= 128; } while (b & 128); if (buf.length < i + n) return; this.packet(buf[0], buf.subarray(i, i + n)); buf = buf.slice(i + n); }
    };
    w.onclose = () => { clearInterval(this.ping); this.up = false; if (this.dead) return; setTimeout(() => this.dead || this.open(), this.wait); this.wait = Math.min(15000, this.wait * 2); };
  }
  packet(h, p) {
    if (h >> 4 === 2) { if (p[1]) return this.w.close(); this.w.send(Relay.pack(130, [0, 1, ...Relay.str(this.topic), 0])); this.ping = setInterval(() => this.raw(new Uint8Array([192, 0])), 18000); }
    if (h >> 4 === 9) { this.up = true; this.wait = 1000; this.onUp(); }
    if (h >> 4 === 3) { const n = p[0] << 8 | p[1], at = 2 + n + (h & 6 ? 2 : 0); if (p.length - at <= MAX * 2) this.onMsg(dec.decode(p.subarray(at))); }
  }
  raw(b) { if (this.w?.readyState === 1 && this.w.bufferedAmount < 60000) this.w.send(b); }
  send(s) { if (this.up) this.raw(Relay.pack(48, [...Relay.str(this.topic), ...enc.encode(s)])); }
  close() { this.dead = true; clearInterval(this.ping); try { this.w?.close(); } catch { } }
}

async function join(name) {
  const me = rid(12), peers = new Map(), subs = new Set(), self = { peer: me, kind: 'viewer', sameTab: true, isMe: true, presence: {} }; let snap = [self], seq = 0, last = 0, dirty = false, over = false;
  const tell = (c = {}) => { snap = [self, ...[...peers.values()].map(p => p.pub)]; const msg = { peers: snap, joined: [], left: [], updated: [], ...c }; for (const f of [...subs]) f(msg); };
  const relayed = (k, d, to) => { const s = JSON.stringify({ f: me, k, d, to, i: ++seq }); for (const r of relays) r.send(s); };
  function seen(id) {
    let p = peers.get(id); if (p) { p.at = Date.now(); return p; } if (peers.size >= CAP) return null;
    p = { id, at: Date.now(), i: 0, si: 0, pub: { peer: id, kind: 'viewer', sameTab: false, isMe: false, presence: {} }, dc: null, pc: null }; peers.set(id, p); if (me < id) offer(p); return p;
  }
  const state = (p, d, i) => { if (!d || typeof d !== 'object' || Array.isArray(d) || !(i > p.i)) return; p.i = i; const fresh = !p.known; p.known = true; p.pub = { ...p.pub, presence: d }; tell(fresh ? { joined: [p.pub] } : { updated: [p.pub] }); };
  const drop = p => { peers.delete(p.id); try { p.pc?.close(); } catch { } tell({ left: [p.pub] }); };
  const direct = p => p.dc?.readyState === 'open';

  /* 直接連線：代號較小的一方發起 */
  function link(p) {
    try { p.pc?.close(); } catch { } if (!window.RTCPeerConnection) return null; const pc = p.pc = new RTCPeerConnection({ iceServers: ICE }); p.dc = null;
    pc.onconnectionstatechange = () => { if (p.pc === pc && pc.connectionState === 'failed') p.dc = null; }; return pc;
  }
  const wire = (p, dc) => { p.dc = dc; dc.onmessage = e => { if (typeof e.data !== 'string' || e.data.length > MAX) return; try { const m = JSON.parse(e.data); p.at = Date.now(); state(p, m.d, m.i); } catch { } }; dc.onclose = () => { if (p.dc === dc) p.dc = null; }; };
  const gathered = pc => new Promise(r => { if (pc.iceGatheringState === 'complete') return r(); const t = setTimeout(r, 1800); pc.addEventListener('icegatheringstatechange', () => { if (pc.iceGatheringState === 'complete') { clearTimeout(t); r(); } }); });
  async function offer(p) { p.ot = Date.now(); try { const pc = link(p); if (!pc) return; wire(p, pc.createDataChannel('g', { ordered: false, maxRetransmits: 0 })); await pc.setLocalDescription(await pc.createOffer()); await gathered(pc); if (p.pc === pc) { p.ask = pc.localDescription.sdp; relayed('o', p.ask, p.id); clearTimeout(p.re); p.re = setTimeout(() => { if (!direct(p) && p.pc === pc && pc.signalingState === 'have-local-offer') relayed('o', p.ask, p.id); }, 2500); } } catch { } }
  async function answer(p, sdp) { try { if (p.got === sdp && p.pc) { if (p.reply) relayed('a', p.reply, p.id); return; } p.got = sdp; p.reply = null; const pc = link(p); if (!pc) return; pc.ondatachannel = e => wire(p, e.channel); await pc.setRemoteDescription({ type: 'offer', sdp }); await pc.setLocalDescription(await pc.createAnswer()); await gathered(pc); if (p.pc === pc) { p.reply = pc.localDescription.sdp; relayed('a', p.reply, p.id); } } catch { } }

  function onRelay(s) {
    let m; try { m = JSON.parse(s); } catch { return; } if (over || !m || typeof m.f !== 'string' || m.f === me || !/^[a-z0-9]{12}$/.test(m.f) || (m.to && m.to !== me) || typeof m.i !== 'number') return;
    if (m.k === 'x') { const p = peers.get(m.f); if (p) drop(p); return; } const p = seen(m.f); if (!p) return;
    if (m.k === 's') { if (m.i > p.i) state(p, m.d, m.i); return; } if (m.i <= p.si && m.k !== 'h') return; // 兩個中繼站會各送一次，只處理第一次
    if (m.k === 'h') { if (m.i > (p.hi || 0)) { p.hi = m.i; push(true); } return; } p.si = m.i;
    if (typeof m.d !== 'string') return; if (m.k === 'o' && m.f < me) answer(p, m.d); if (m.k === 'a' && me < m.f && p.pc?.signalingState === 'have-local-offer') p.pc.setRemoteDescription({ type: 'answer', sdp: m.d }).catch(() => { });
  }
  function push(all) { // 直連的人即時送；其餘每秒最多 8 次走中繼
    const t = Date.now(), i = ++seq, s = JSON.stringify({ d: self.presence, i }); let need = !!all; for (const p of peers.values()) { if (direct(p)) { if (p.dc.bufferedAmount < 30000) try { p.dc.send(s); } catch { } } else need = true; }
    if (t - last > 2500) need = true; if (need && (all || t - last > 120)) { last = t; dirty = false; const m = JSON.stringify({ f: me, k: 's', d: self.presence, i }); for (const r of relays) r.send(m); } else if (need) dirty = true;
  }
  let ready; const first = new Promise(r => ready = r), relays = []; for (const u of RELAYS) relays.push(new Relay(u, ROOT + name, onRelay, () => { ready(true); relayed('h', 0); push(true); }));
  const beat = setInterval(() => { const t = Date.now(); if (dirty || t - last > 2500) push(true); for (const p of [...peers.values()]) { if (t - p.at > GONE) drop(p); else if (me < p.id && !direct(p) && t - (p.ot || t) > 7000 && (p.tries = (p.tries || 0) + 1) < 6) offer(p); } }, 500);
  const shut = () => { if (over) return; over = true; relayed('x', 0); clearInterval(beat); removeEventListener('pagehide', shut); setTimeout(() => relays.forEach(r => r.close()), 300); for (const p of peers.values()) try { p.pc?.close(); } catch { } peers.clear(); subs.clear(); }; addEventListener('pagehide', shut);
  if (!await Promise.race([first, new Promise(r => setTimeout(() => r(false), 9000))])) { shut(); throw Error('no relay'); }
  return {
    name, peers: () => snap, connected: () => relays.some(r => r.up) || [...peers.values()].some(direct), links: () => [...peers.values()].map(p => direct(p) ? '直連' : '中繼'),
    async presence(patch) { const q = { ...self.presence, ...patch }; for (const k in q) if (q[k] === null) delete q[k]; self.presence = q; push(); if ('n' in patch && !('p' in patch)) tell(); },
    onPeers(f) { subs.add(f); queueMicrotask(() => f({ peers: snap, joined: snap, left: [], updated: [] })); return () => subs.delete(f); }, async leave() { shut(); }
  };
}
export const webRoom = { join, web: true };
