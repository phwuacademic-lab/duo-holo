// 共用工具：DOM、檔案、CSV、ZIP、亂數與雜訊
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = (n, d = 2) => Number.isFinite(+n) ? (+n).toLocaleString('zh-TW', { minimumFractionDigits: d, maximumFractionDigits: d }) : '–';
const sgn = (n, d = 2) => (n > 0 ? '+' : n < 0 ? '−' : '±') + fmt(Math.abs(n), d);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const tick = () => new Promise(r => setTimeout(r, 0));
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const TOOLS = {};

let toastT;
function toast(msg, bad) {
  const t = $('#toast'); t.textContent = msg; t.className = 'on' + (bad ? ' bad' : '');
  clearTimeout(toastT); toastT = setTimeout(() => t.className = '', bad ? 6000 : 3200);
}
async function guard(fn, busyEl) {
  if (busyEl) busyEl.classList.add('busy');
  try { await tick(); return await fn(); } catch (e) { console.warn(e); toast(e.message || '處理失敗', true); } finally { busyEl?.classList.remove('busy'); }
}

// 下載：在 Claude 內用下載功能，單獨開啟檔案時退回一般下載
const cap = {}; const capReady = (async () => {
  if (!window.claude?.use) return;
  for (const n of ['downloads', 'sample']) claude.use(n).then(async v => {
    cap[n] = v; if (n === 'sample' && v) { const l = await v.limits().catch(() => null); if (l?.images) document.body.classList.add('ai'); }
  }).catch(() => { });
})();
async function save(filename, data) {
  if (cap.downloads) {
    try { await cap.downloads.save({ filename, data }); toast('已儲存 ' + filename); }
    catch (e) { if (e.code !== 'declined') toast(e.code === 'host_unavailable' ? '這個應用程式無法存檔，請改用瀏覽器開啟' : '存檔沒有成功：' + (e.code || ''), true); }
    return;
  }
  if (window.claude?.use) return toast('下載功能尚未就緒，請稍候再試', true);
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data])); a.download = filename; a.click();
}
async function askClaude(prompt, blob) {
  if (!cap.sample) throw Error('這個檢視無法使用 Claude 判讀');
  try { return await cap.sample.json(prompt, { images: [blob] }); }
  catch (e) {
    throw Error({ not_granted: '尚未允許使用 Claude 判讀', rate_limited: '使用次數已達上限，請稍後再試', invalid_json: '回覆格式無法解析，請再試一次', image_rejected: '這張圖無法讀取，請換一張' }[e.code] || 'Claude 判讀沒有成功，請再試一次');
  }
}

const toCSV = rows => '\ufeff' + rows.map(r => r.map(v => { v = String(v ?? ''); if (/^[=+@]/.test(v) && isNaN(v)) v = "'" + v; return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }).join(',')).join('\r\n');
function parseCSV(t) {
  const rows = []; let r = [], c = '', q = false; t = t.replace(/^\ufeff/, '');
  for (let i = 0; i < t.length; i++) {
    const h = t[i];
    if (q) { if (h === '"') { if (t[i + 1] === '"') { c += '"'; i++; } else q = false; } else c += h; }
    else if (h === '"') q = true; else if (h === ',' || h === '\t') { r.push(c.trim()); c = ''; }
    else if (h === '\n') { r.push(c.trim()); if (r.some(x => x)) rows.push(r); r = []; c = ''; } else if (h !== '\r') c += h;
  }
  r.push(c.trim()); if (r.some(x => x)) rows.push(r); return rows;
}
async function readText(f) { // UTF-8 讀不通時改用 Big5
  const b = await f.arrayBuffer(); try { return new TextDecoder('utf-8', { fatal: true }).decode(b); } catch { return new TextDecoder('big5').decode(b); }
}
function zip(files) { // 不壓縮的 ZIP
  const T = zip.t ||= Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
  const enc = new TextEncoder(), out = [], cen = []; let off = 0;
  for (const [name, d] of Object.entries(files)) {
    const nb = enc.encode(name), b = typeof d === 'string' ? enc.encode(d) : new Uint8Array(d); let c = ~0;
    for (const x of b) c = T[(c ^ x) & 255] ^ (c >>> 8); c = ~c >>> 0;
    const h = (sig, extra) => { const v = new DataView(new ArrayBuffer(sig === 0x04034b50 ? 30 : 46)); let p = 0; const w = (n, s) => { s === 4 ? v.setUint32(p, n, true) : v.setUint16(p, n, true); p += s; }; w(sig, 4); if (extra) w(20, 2); w(20, 2); w(0x800, 2); w(0, 2); w(0, 2); w(0x5a21, 2); w(c, 4); w(b.length, 4); w(b.length, 4); w(nb.length, 2); w(0, 2); if (extra) { w(0, 2); w(0, 2); w(0, 2); w(0, 4); w(off, 4); } return v.buffer; };
    out.push(h(0x04034b50), nb, b); cen.push(h(0x02014b50, true), nb); off += 30 + nb.length + b.length;
  }
  const cl = cen.reduce((s, x) => s + x.byteLength, 0), n = Object.keys(files).length, e = new DataView(new ArrayBuffer(22));
  e.setUint32(0, 0x06054b50, true); e.setUint16(8, n, true); e.setUint16(10, n, true); e.setUint32(12, cl, true); e.setUint32(16, off, true);
  return new Blob([...out, ...cen, e.buffer], { type: 'application/zip' });
}

const mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.round(w); c.height = Math.round(h); return c; };
const ctx2 = c => c.getContext('2d', { willReadFrequently: true });
async function loadImage(f, max = 2400) {
  let b; try { b = await createImageBitmap(f); } catch { throw Error(`無法讀取「${f.name}」，請改用 JPG、PNG 或 WebP`); }
  const k = Math.min(1, max / Math.max(b.width, b.height)), c = mk(b.width * k, b.height * k);
  ctx2(c).drawImage(b, 0, 0, c.width, c.height); c.k = k; c.name = f.name; c.ow = b.width; c.oh = b.height; return c;
}
const blobOf = (c, t = 'image/png') => new Promise(r => c.toBlob(r, t, .9));
const scaled = (c, w, h = w * c.height / c.width) => { const o = mk(w, h); ctx2(o).drawImage(c, 0, 0, o.width, o.height); return o; };

function rng(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function noise(seed) {
  const r = rng(seed), g = Float32Array.from({ length: 4096 }, r), at = (x, y) => g[(x & 63) + (y & 63) * 64];
  const n = (x, y) => { const X = Math.floor(x), Y = Math.floor(y); let u = x - X, v = y - Y; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); return (at(X, Y) * (1 - u) + at(X + 1, Y) * u) * (1 - v) + (at(X, Y + 1) * (1 - u) + at(X + 1, Y + 1) * u) * v; };
  return (x, y, o = 4) => { let s = 0, a = .5, t = 0; for (; o--; x *= 2.03, y *= 2.03, a /= 2) { s += a * n(x, y); t += a; } return s / t; };
}

// 檔案選擇與表單小元件
function filePick(label, accept, cb, multi) {
  const l = document.createElement('label'); l.className = 'btn file'; l.append(label);
  const i = document.createElement('input'); i.type = 'file'; i.accept = accept; i.multiple = !!multi;
  i.onchange = () => { const f = [...i.files]; i.value = ''; if (f.length) cb(multi ? f : f[0]); }; l.append(i); return l;
}
const btn = (t, fn, cls = '') => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn ' + cls; b.textContent = t; b.onclick = fn; return b; };
const num = (id, label, v, a = '') => `<label class="f">${label}<input id="${id}" type="number" inputmode="decimal" value="${v}" ${a}></label>`;
const sel = (id, label, opts, v) => `<label class="f">${label}<select id="${id}">${opts.map(o => { const [a, b] = Array.isArray(o) ? o : [o, o]; return `<option value="${esc(a)}"${a == v ? ' selected' : ''}>${esc(b)}</option>`; }).join('')}</select></label>`;
const rangeF = (id, label, v, min, max, step) => `<label class="f r">${label}<output>${v}</output><input id="${id}" type="range" value="${v}" min="${min}" max="${max}" step="${step}"></label>`;
document.addEventListener('input', e => { if (e.target.type === 'range') { const o = e.target.parentNode.querySelector('output'); if (o) o.textContent = e.target.value; } });
const figs = a => a.map(([k, v, u = '', c = '']) => `<div class="${c}"><b>${v}<small>${u}</small></b><span>${k}</span></div>`).join('');
const table = (head, rows, empty = '目前沒有資料') => rows.length ? `<table class="stack"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table>` : `<p class="empty">${empty}</p>`;
