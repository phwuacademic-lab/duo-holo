// 八堂課：每課有狀態、畫面、任務、真機步驟、測驗
const MEMO = {}, memo = (k, f) => MEMO[k] || (MEMO[k] = f());
const scene = { // 老街加上真南人
  bg: () => memo('bg', () => crop(IMG.street, 1.25, .5, .5)),
  man: () => memo('man', () => { const c = mk(), h = 500, w = h * .83; g2(c).drawImage(IMG.man, 128, H - h, w, h); return c; }),
  face: [.43, .46]
};
const isFace = (x, y) => Math.hypot((x - .43) * W, (y - .47) * H) < 105;
const sgn = (v, d = 1) => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toFixed(d);
const bgAt = (key, img, ev, o = {}) => memo(key + ev.toFixed(1), () => grade(img(), mk(), { ev, ...o }));

const nightSmall = () => memo('night', () => crop(IMG.night, 1));
const skyMask = () => memo('mask', () => { // 只讓煙火出現在天空
  const c = mk(135, 180), x = g2(c); x.drawImage(nightSmall(), 0, 0, 135, 180);
  const id = x.getImageData(0, 0, 135, 180), d = id.data;
  const top = []; for (let i = 0; i < 135; i++) { let y = 0; for (; y < 66; y++) { const k = (y * 135 + i) * 4; if (!(d[k + 2] > 40 && d[k + 2] > d[k] * 1.7)) break; } top[i] = y; }
  for (let i = 0; i < 135; i++) for (let y = 0; y < 180; y++) { const k = (y * 135 + i) * 4; d[k + 3] = y < top[i] ? 255 : 0; }
  x.putImageData(id, 0, 0); return c;
});
const fwLayer = {};
function fireScene(x, t, ev) {
  const e = ev + 1.3, q = Math.round(e * 5) / 5;
  x.drawImage(bgAt('fn', nightSmall, q * .75 - .9), 0, 0);
  const l = fwLayer.c || (fwLayer.c = mk()), y = l.getContext('2d');
  y.globalCompositeOperation = 'source-over'; y.clearRect(0, 0, W, H); fireworks(y, t, e);
  x.globalCompositeOperation = 'lighter';
  x.save(); x.beginPath(); x.rect(0, H * .42, W, H * .58); x.clip(); x.globalAlpha = clamp(.2 + e * .1, .06, .4); x.translate(0, H * .95); x.scale(1, -1.1); x.drawImage(l, 0, 0); x.restore();
  y.globalCompositeOperation = 'destination-in'; y.drawImage(skyMask(), 0, 0, W, H);
  x.drawImage(l, 0, 0); x.globalCompositeOperation = 'source-over';
}
function duo(x, ev) { // 背景與逆光的人分開算
  x.drawImage(bgAt('dbg', scene.bg, Math.round(ev * 6) / 10), 0, 0);
  const t = fwLayer.m || (fwLayer.m = mk()); x.drawImage(grade(scene.man(), t, { ev: ev - 1.8, warm: .25 }), 0, 0);
}
const LENS = { '.5': 1, '1': 1.75, '2': 3.5, '8': 13 };
const lens = z => memo('z' + z, () => crop(IMG.street, LENS[z], z === '.5' ? .5 : .51, z === '.5' ? .5 : z === '1' ? .55 : .535));
const FS = [1.4, 1.8, 2.2, 2.8, 4, 5.6, 8, 11, 16];
const dull = { ev: -.75, con: -.25, warm: .75, vib: -.35 };
const EDIT = [['ev', '曝光', 20, 55], ['sh', '陰影', 10, 50], ['warm', '暖色調', -60, -20], ['vib', '自然飽和度', 10, 45]];
const evBar = s => `<div class="sl"><label for="ev">曝光</label><input type="range" id="ev" min="-3" max="3" step=".1" value="${s.ev}"><output>${sgn(s.ev)}</output></div>`;

const LESSONS = [
  { t: '先把照片拍正', s: '格線與水平', say: '這條老街歪掉了！先打開格線，再左右拖畫面，把它轉正。',
    init: () => ({ a: -6.5, grid: false }), drag: 'rot',
    top: s => `<button class="pill ${s.grid ? 'on' : ''}" data-k="grid" aria-pressed="${s.grid}">格線與水平儀</button>`,
    tray: s => `<div class="sl"><label for="rot">手機角度</label><input type="range" id="rot" min="-10" max="10" step=".1" value="${s.a}"><output>${sgn(s.a)}°</output></div>`,
    draw(x, s, o) {
      x.save(); x.translate(W / 2, H / 2); x.rotate(s.a * Math.PI / 180); x.scale(1.24, 1.24); x.drawImage(memo('full', () => crop(IMG.street)), -W / 2, -H / 2); x.restore();
      if (s.grid && !o.clean) {
        x.strokeStyle = '#fff9'; x.lineWidth = 1.5; x.beginPath(); for (const k of [1 / 3, 2 / 3]) { x.moveTo(W * k, 0); x.lineTo(W * k, H); x.moveTo(0, H * k); x.lineTo(W, H * k); } x.stroke();
        const ok = Math.abs(s.a) < .6, c = W / 2, m = H / 2; x.strokeStyle = ok ? '#ffd60a' : '#fff'; x.lineWidth = 4; x.beginPath(); x.moveTo(c - 130, m); x.lineTo(c - 75, m); x.moveTo(c + 75, m); x.lineTo(c + 130, m);
        const r = ok ? 0 : s.a * Math.PI / 180; x.moveTo(c - 66 * Math.cos(r), m - 66 * Math.sin(r)); x.lineTo(c + 66 * Math.cos(r), m + 66 * Math.sin(r)); x.stroke();
      } },
    before(x) { LESSONS[0].draw(x, { a: -6.5 }, { clean: 1 }); },
    tasks: [['打開格線與水平儀', s => s.grid], ['轉到中間的線連成一條黃線', s => Math.abs(s.a) < .6]],
    why: '柱子直了，視線就順著石板路走到廟門。主體可以放在格線交叉點；像這種左右對稱的街道，放正中央反而更有氣勢。',
    real: ['打開「設定」，點「相機」。', '開啟「格線」和「水平儀」。', '回到相機，慢慢轉手機，直到中間的線變成一條。'], tip: '拍完才發現歪了，也能在「照片」的「編輯」裡用裁切工具轉正，但會切掉一點邊緣。',
    q: '想讓人物看起來不呆板，通常可以把他放在哪裡？', o: ['格線的交叉點附近', '永遠放在正中央', '貼著畫面最邊緣'], a: 0, x: '放在交叉點附近，旁邊留出空間，視線比較有方向。正中央適合對稱的場景，不是不能用。',
    c: '格線開著別關', cb: '設定 → 相機 → 格線、水平儀' },

  { t: '逆光時救回臉', s: '對焦與曝光', say: '太陽在我背後，臉都黑了。點一下我的臉，再把太陽圖示往下拖一點，別讓天空變白。',
    init: () => ({ ev: 0, box: null, face: false, locked: false }), focus: 'face',
    top: () => `<span>拍照</span><button class="pill" data-k="face">點臉部</button><button class="pill" data-k="lock">長按鎖定</button>`, tray: evBar,
    draw(x, s, o) { duo(x, s.ev); if (!o.clean) sun(x, s); },
    before(x) { duo(x, 0); },
    tasks: [['點一下真南人的臉', s => s.face], ['長按不放，直到出現鎖定字樣', s => s.locked], ['上下拖曳，讓曝光停在 +0.8 到 +1.7', s => s.ev >= .75 && s.ev <= 1.75]],
    why: '手機原本照著明亮的天空決定亮度，所以人變暗。點臉是告訴它「這裡才重要」，再把曝光收一點，天空的雲就留得住。',
    real: ['打開「相機」，點一下人的臉。', '按住不放，直到出現「自動曝光/自動對焦鎖定」。', '在方框旁上下拖太陽圖示，調整明暗。', '拍完點一下畫面其他地方就解除鎖定。'], tip: '還是太黑時，請對方轉個方向，或站到屋簷邊，效果通常比硬調亮好。',
    q: '點了臉以後，背後的天空變成一片白，接下來怎麼做？', o: ['往下拖太陽，降低一點曝光', '往上拖太陽，再亮一點', '打開連拍'], a: 0, x: '往下拖會變暗，亮部的雲和顏色才會回來。全白的地方沒有細節，事後很難救。',
    c: '點臉、長按、拖太陽', cb: '逆光或要連拍同一場景時用' },

  { t: '換鏡頭，不要硬放大', s: '鏡頭倍率', say: '三個任務、三顆鏡頭。看任務選倍率，再按快門。',
    init: () => ({ z: '1', hit: [], scroll: 1 }),
    top: s => `<span>${s.hit.length < 3 ? '任務：' + ['拍下整條老街和天空', '拍出走在街上的感覺', '拍清楚遠方的廟門'][s.hit.length] : '三個任務完成'}</span>`,
    tray: s => `<div class="row">${['.5', '1', '2', '8'].map(z => `<button class="pill ${s.z === z ? 'on' : ''}" data-z="${z}" aria-pressed="${s.z === z}">${z}×</button>`).join('')}</div><div style="text-align:center">${{ '.5': '超廣角：裝得下最多', '1': '主鏡頭：畫質最穩', '2': '拉近：背景變乾淨', '8': '數位放大：細節糊掉' }[s.z]}</div>`,
    draw(x, s) { x.drawImage(lens(s.z), 0, 0); }, before(x) { x.drawImage(lens('1'), 0, 0); },
    shot(s) { const want = ['.5', '1', '2'][s.hit.length]; if (!want) return; if (s.z === want) { s.hit.push(want); return s.hit.length < 3 ? ['很好！下一個任務在手機上方，換一顆鏡頭。', 1] : 0; }
      return [s.z === '8' ? '放到 8 倍，你看細節都糊了。退回 2 倍，真的不夠近就往前走。' : want === '.5' ? '街道裝不下。試試數字最小的鏡頭。' : want === '1' ? '想要自然的臨場感，用主鏡頭。' : '廟門還太小，把鏡頭拉近。', 1]; },
    tasks: [['用 .5× 裝下整條街', s => s.hit.length > 0], ['用 1× 拍自然的街景', s => s.hit.length > 1], ['用 2× 拍廟門', s => s.hit.length > 2]],
    why: '同一個位置，1 倍會拍進兩旁的雜物，2 倍只留下廟門和燈籠。先決定「要看什麼」，再選鏡頭。',
    real: ['在快門上方點 .5、1、2 等倍率。', '拍人用 2 倍或更高的望遠鏡頭，臉比較不會變形。', '倍率不夠時先往前走，再考慮放大。'], tip: '每款 iPhone 的鏡頭不一樣，畫面上出現的倍率按鈕也不同。',
    q: '用 .5× 近距離拍人臉，最容易發生什麼事？', o: ['臉的邊緣被拉長變形', '背景完全消失', '照片變成黑白'], a: 0, x: '超廣角會拉伸靠近邊緣的東西。拍人改用 2 倍，往後站一步就好。',
    c: '先走近，再放大', cb: '風景 .5×、日常 1×、人和細節 2×' },

  { t: '讓人從背景跳出來', s: '人像景深', say: '背景太搶戲了！切到人像，再調光圈數字。數字越小，背景越糊。',
    init: () => ({ mode: 0, f: 8 }),
    top: s => `<span>${s.mode ? 'ƒ' + FS[s.f] : ''}</span>`,
    tray: s => `${s.mode ? `<div class="sl"><label for="f">景深</label><input type="range" id="f" min="0" max="8" value="${s.f}"><output>ƒ${FS[s.f]}</output></div>` : ''}<div class="row"><button class="pill ${s.mode ? '' : 'on'}" data-m="0">拍照</button><button class="pill ${s.mode ? 'on' : ''}" data-m="1">人像</button></div>`,
    draw(x, s) { const r = s.mode ? [20, 16, 12, 9, 6, 4, 2, 1, 0][s.f] : 0; x.drawImage(r ? memo('b' + r, () => blur(scene.bg(), r)) : scene.bg(), 0, 0); x.drawImage(memo('ml', () => grade(scene.man(), mk(), { ev: -.15, warm: .2 })), 0, 0); },
    before(x) { LESSONS[3].draw(x, { mode: 0 }); },
    tasks: [['切換到「人像」', s => s.mode], ['把景深調到 ƒ1.8 到 ƒ4 之間', s => s.mode && s.f >= 1 && s.f <= 4]],
    why: '石板路和燈籠糊掉以後，眼睛只剩一個地方可看。ƒ1.4 最夢幻，但頭髮邊緣也最容易被切錯，所以先從 ƒ2.8 試起。',
    real: ['打開「相機」，滑到「人像」。', '點「相機控制項目」，再點「景深」。', '左右拖滑桿調整模糊程度，按快門。', '拍完也能在「照片」的「編輯」裡改。'], tip: '人離背景遠一點，效果最自然；不要讓人貼著牆站。',
    q: '想讓背景「更模糊」，ƒ 後面的數字要怎麼調？', o: ['調小，例如 ƒ2.8', '調大，例如 ƒ16', '數字和模糊無關'], a: 0, x: 'ƒ 數字越小，背景越糊；越大，前後越清楚。拍合照想每個人都清楚，就調大。',
    c: 'ƒ 越小越糊', cb: '單人 ƒ2.8、多人 ƒ5.6 以上' },

  { t: '夜景靠一個「穩」字', s: '夜間模式', say: '晚上光線少，手機要多收幾秒的光。選 3 秒，按快門，然後拖住畫面，讓兩個十字疊在一起！',
    init: () => ({ sec: 0, run: 0, path: [], ox: 0, oy: 0 }), drag: 'hold',
    top: s => `<button class="pill ${s.sec ? 'on' : ''}" data-k="sec" aria-pressed="${!!s.sec}">夜間模式 ${s.sec ? s.sec + ' 秒' : '關'}</button>`,
    tray: s => `<div style="text-align:center">${s.run ? '不要動！拖曳畫面讓十字重疊' : s.path.length ? '拍好了' : s.sec ? '準備好就按快門' : '先點左上角打開夜間模式'}</div>`,
    draw(x, s, o) {
      if (!s.path.length) return x.drawImage(memo('dark', () => grade(nightSmall(), mk(), { ev: -2.5, vib: -.5, noise: 62 })), 0, 0);
      const n = nightSmall(); let i = 0; x.fillStyle = '#000'; x.fillRect(0, 0, W, H);
      for (const [a, b] of s.path) { x.globalAlpha = 1 / ++i; x.drawImage(n, a * .45 - 12, b * .45 - 16, W + 24, H + 32); } x.globalAlpha = 1;
      if (s.run && !o.clean) { x.fillStyle = `rgba(0,0,0,${.75 * (1 - s.run)})`; x.fillRect(0, 0, W, H); cross(x, 0, 0, '#fff'); cross(x, s.cx, s.cy, '#ffd60a'); x.fillStyle = '#ffd60a'; x.font = '900 52px sans-serif'; x.textAlign = 'center'; x.fillText(Math.ceil(3 * (1 - s.run)), W / 2, 90); } },
    before(x) { LESSONS[4].draw(x, { path: [] }, {}); },
    tasks: [['打開夜間模式 3 秒', s => s.sec], ['拍攝時讓十字盡量重疊', s => !s.run && s.path.length && shake(s) < 27]],
    miss: s => s.path.length ? '手晃了，燈光拖出線條。手肘靠著身體或欄杆，再拍一次。' : 0,
    why: '同一個地方，多收三秒的光，木船的紋路和水面倒影都出來了，雜點也少。代價是手不能動，會動的人也會變模糊。',
    real: ['暗處打開「相機」，夜間模式會自動開啟。', '想收更多光，點「相機控制項目」裡的「夜間模式」選更長時間。', '按快門後保持不動，直到拍完。', '看到十字就把它們對齊。'], tip: '把手機靠在欄杆、桌面或三腳架上，再用倒數計時按快門，會更清楚。',
    q: '夜間模式拍到一半，朋友揮手走過去，會怎樣？', o: ['朋友變成模糊的影子', '朋友特別清楚', '照片自動取消'], a: 0, x: '曝光好幾秒，移動的東西會留下殘影。拍夜間人像要請對方一起不動。',
    c: '靠著、憋氣、別動', cb: '夜間模式會自動開，按完先別放下手機' },

  { t: '煙火不要一團白', s: '煙火', say: '天一黑，手機就拚命調亮，煙火全變白的。長按天空鎖定，再把曝光往下拉！',
    init: () => ({ ev: 0, box: null, locked: false }), focus: 'sky', live: true,
    top: () => `<span>拍照</span><button class="pill" data-k="sky">長按天空鎖定</button>`, tray: evBar,
    draw(x, s, o) { fireScene(x, o.t, s.ev); if (!o.clean) sun(x, s); },
    before(x, s, t) { const b = mk(); fireScene(g2(b), t, 0); x.drawImage(b, 0, 0); x.globalAlpha = .4; x.drawImage(b, 5, 3); x.globalAlpha = 1; },
    tasks: [['長按天空，鎖定對焦與曝光', s => s.locked], ['曝光降到 −1 到 −2', s => s.ev <= -.95 && s.ev >= -2.05]],
    miss: s => s.ev < -2.05 ? '太暗了，橋和屋頂都不見了。往上拉回一點。' : 0,
    why: '同一瞬間的煙火，壓低曝光以後，紅是紅、青是青，每一條線都分得開，橋和倒影還能當前景。',
    real: ['倒數前先架好，找好前景和高度。', '第一發升空時長按天空，出現鎖定字樣。', '往下拖太陽圖示，直到煙火有顏色。', '拍影片用 4K、30 格就夠，光少時通常比 60 格乾淨。'], tip: '站在上風處，並搶拍前幾波；後面煙越積越多，畫面會灰掉。拍照時可以開著「原況照片」，事後挑最漂亮的瞬間。',
    q: '煙火拍起來灰灰霧霧的，最有效的做法是？', o: ['站上風處，拍前幾波', '把對比降到 −80', '打開閃光燈'], a: 0, x: '霧是真的煙。降對比只會讓整張更平，閃光燈則照不到天空，還會照亮眼前的煙。',
    c: '鎖定、壓暗、等開花', cb: '曝光 −1 到 −2，站上風處' },

  { t: '把流水變成絲綢', s: '長時間曝光', say: '不用腳架大砲，用「原況照片」就行。打開原況，按快門，再到照片裡換效果。',
    init: () => ({ on: false, stage: 0, menu: false, fx: 0, mix: 0, scroll: 1 }),
    top: s => s.stage ? `<button class="pill on" data-k="menu" aria-expanded="${s.menu}">${s.fx ? '長時間曝光' : '原況'} ▾</button><span>照片</span>` : `<span>拍照</span><button class="pill ${s.on ? 'on' : ''}" data-k="on" aria-pressed="${s.on}">原況照片 ${s.on ? '開' : '關'}</button>`,
    over: s => s.menu ? `<div class="menu">${['原況', '長時間曝光', '關閉'].map((t, i) => `<button data-fx="${i}">${t}</button>`).join('')}</div>` : '',
    tray: s => `<div style="text-align:center">${s.stage ? s.fx ? '水流變柔了，石頭還是清楚的' : '已拍好。點左上角的「原況」選效果' : '把手機拿穩，對準瀑布'}</div>`,
    draw(x, s) { x.drawImage(memo('fa', () => crop(IMG.falls)), 0, 0); if (s.fx) { x.globalAlpha = s.mix; x.drawImage(memo('si', () => crop(IMG.silk)), 0, 0); x.globalAlpha = 1; } },
    before(x) { x.drawImage(memo('fa', () => crop(IMG.falls)), 0, 0); },
    shot(s) { if (s.stage) return; if (!s.on) return ['原況照片還沒開，拍下來就沒有前後幾秒的動作了。先點右上角。', 1]; s.stage = 1; return ['拍到了！現在是「照片」App，點左上角的「原況」。', 1]; },
    tasks: [['打開「原況照片」', s => s.on], ['按下快門', s => s.stage], ['在選單選「長時間曝光」', s => s.fx]],
    why: '原況照片會記錄按下快門前後各 1.5 秒。手機把這段時間疊起來，動的水變柔，不動的石頭保持清楚。',
    real: ['在「相機」打開「原況照片」，拿穩後按快門。', '到「照片」打開這張。', '點左上角的「原況」。', '選「長時間曝光」。'], tip: '夜晚的車流也適合，會拉出光軌。手晃會讓石頭也糊掉，最好找地方靠著。',
    q: '哪個場景最適合這個效果？', o: ['瀑布、溪流或夜晚車流', '小孩跑步的表情', '靜物特寫'], a: 0, x: '要有「會動的」和「不動的」一起出現才好看。小孩跑步會整個糊掉，靜物則看不出變化。',
    c: '原況 → 長時間曝光', cb: '拍水、車流，手要穩' },

  { t: '三十秒救一碗麵', s: '修圖', say: '餐廳燈光讓牛肉麵又黃又暗。調四個項目，把滑桿停在青色區段。',
    init: () => ({ ev: 0, sh: 0, warm: 0, vib: 0, k: 0, hist: [], scroll: 1 }),
    top: s => `<button class="pill" data-k="undo" ${s.hist.length ? '' : 'disabled'}>復原</button><span>編輯 · 調整</span>`,
    tray: s => { const [k, n, a, b] = EDIT[s.k]; return `<div class="row">${EDIT.map((e, i) => `<button class="pill ${i === s.k ? 'on' : ''}" data-e="${i}">${e[1]}</button>`).join('')}</div><div class="sl"><label for="ed">${n}</label><span class="band" style="--l:${(a + 100) / 200};--w:${(b - a) / 200}"><input type="range" id="ed" min="-100" max="100" value="${s[k]}"></span><output>${sgn(s[k], 0)}</output></div>`; },
    draw(x, s) { const b = memo('dull', () => grade(crop(IMG.food), mk(), dull)), t = fwLayer.e || (fwLayer.e = mk()); x.drawImage(grade(b, t, { ev: s.ev / 50, sh: s.sh / 100, warm: s.warm / 62, vib: s.vib / 62 }), 0, 0); },
    before(x) { LESSONS[7].draw(x, { ev: 0, sh: 0, warm: 0, vib: 0 }); },
    tasks: EDIT.map(([k, n, a, b]) => [`${n}：${sgn(a, 0)} 到 ${sgn(b, 0)}`, s => s[k] >= a && s[k] <= b]),
    why: '順序很重要：先調亮度，再救暗部，接著把顏色拉回正常，最後才加一點鮮豔。白色的碗看起來是白的，食物顏色就對了。',
    real: ['在「照片」打開圖，點「編輯」，再點「調整」。', '左右滑動找到曝光、陰影、暖色調、自然飽和度。', '拖下方滑桿，點圖示可以切換前後。', '點勾號完成；不滿意隨時能回復原始照片。'], tip: '坐窗邊、關掉閃光燈，往往比修圖更有用。',
    q: '想讓顏色鮮豔，又不想讓食物像塑膠，先用哪一個？', o: ['自然飽和度', '把飽和度拉到最滿', '銳利度'], a: 0, x: '自然飽和度主要加強原本較淡的顏色，已經很鮮豔的辣油不會爆掉。飽和度是全部一起加。',
    c: '亮度 → 暗部 → 色溫 → 鮮豔', cb: '看到白色是白的就停' }
];
const shake = s => s.path.reduce((a, [x, y]) => a + Math.hypot(x, y), 0) / s.path.length;
function cross(x, a, b, c) { x.strokeStyle = c; x.lineWidth = 4; x.beginPath(); x.moveTo(W / 2 + a - 34, H / 2 + b); x.lineTo(W / 2 + a + 34, H / 2 + b); x.moveTo(W / 2 + a, H / 2 + b - 34); x.lineTo(W / 2 + a, H / 2 + b + 34); x.stroke(); }
function sun(x, s) {
  if (!s.box) return; const a = clamp(s.box[0] * W, 70, W - 120), b = clamp(s.box[1] * H, 90, H - 90), r = 58;
  x.strokeStyle = x.fillStyle = '#ffd60a'; x.lineWidth = 3; x.strokeRect(a - r, b - r, r * 2, r * 2);
  const sx = a + r + 26, sy = b - s.ev * 24; x.beginPath(); x.moveTo(sx, b - 84); x.lineTo(sx, sy - 22); x.moveTo(sx, sy + 22); x.lineTo(sx, b + 84);
  for (let i = 0; i < 8; i++) { const k = i * Math.PI / 4; x.moveTo(sx + Math.cos(k) * 13, sy + Math.sin(k) * 13); x.lineTo(sx + Math.cos(k) * 19, sy + Math.sin(k) * 19); } x.stroke();
  x.beginPath(); x.arc(sx, sy, 8, 0, 7); x.fill();
}
