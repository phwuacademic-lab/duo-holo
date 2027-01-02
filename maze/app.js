{
const $=i=>document.getElementById(i),all=(q,f)=>document.querySelectorAll(q).forEach(f);
let sv={};try{sv=JSON.parse(localStorage.zhenMaze2||'{}')}catch(e){}
const num=(v,d,m)=>Number.isInteger(v)&&v>=0&&v<m?v:d;
let done=sv.done||{},book=new Set(sv.book||[]),wi=num(sv.wi,0,30),di=num(sv.di,1,4),ki=num(sv.ki,0,3),copies=num(sv.copies,1,4)||1,key=sv.key!==false;
const o={m:num(sv.m,0,3),ln:num(sv.ln,1,3),bg:num(sv.bg,0,3),on:sv.on||[1,1,1,1]};
let tab=wi/10|0,G,at,trail,seen,got,add,t0,ended,help,sol,que=[],bg,busy,pos,last=0,drag=false,wrong;
const save=()=>{try{localStorage.zhenMaze2=JSON.stringify({done,book:[...book],wi,di,ki,copies,key,...o})}catch(e){}};
const cv=$('cv'),X=cv.getContext('2d'),face=new Image();face.onload=()=>draw();face.src='img/face.webp';
const tm=s=>(s/60|0)+':'+String(s%60).padStart(2,'0'),now=()=>add+(t0?Math.floor((Date.now()-t0)/1000):0),say=t=>$('msg').textContent=t;
const newSeed=()=>1+Math.random()*1e6|0;
function start(seed,keep){G=make(wi,di,ki,seed||newSeed());at=G.a;trail=[at];seen={[at]:1};got=[];wrong={};add=0;t0=0;ended=false;help=null;sol=false;que=[];pos=G.xy(at);
 if(keep){let p=G.a;for(const i of(keep.trail||[]).slice(1)){if(!G.open(p).includes(i))break;trail.push(i);seen[i]=1;p=i;const h=G.ch[i];if(o.m===1&&h&&h.i===got.length)got.push(h.c)}at=p;pos=G.xy(at);add=keep.sec|0;if(trail.length>1&&at!==G.b)t0=Date.now()}
 bg=null;$('win').hidden=true;$('name').textContent=G.w.n;say(['按住真南人，拖著走到「終」。','沿路撿字，拼出一句話。撿錯加 5 秒。','邊走邊數，走到「終」要回答經過幾顆星星。'][o.m]);$('ans').textContent='看解答';
 $('no').textContent=`正確的路要經過 ${G.sol.length} 格・編號 ${G.seed}`;ui();save();draw()}
function ui(){all('#worlds button[data-i]',b=>{const i=+b.dataset.i;b.setAttribute('aria-pressed',i===wi);b.classList.toggle('done',!!done[i])});all('#worlds input',b=>b.checked=book.has(+b.dataset.i));all('#tabs button',(b,i)=>b.setAttribute('aria-pressed',i===tab));
 for(const[id,v]of[['mode',o.m],['diff',di],['shape',ki],['ln',o.ln],['bgs',o.bg],['cop',copies-1]])[...$(id).children].forEach((b,i)=>b.setAttribute('aria-pressed',i===v));
 [...$('on').children].forEach((b,i)=>b.setAttribute('aria-pressed',!!o.on[i]));$('key').setAttribute('aria-pressed',key);
 $('word').hidden=o.m!==1;$('word').innerHTML=[...G.w.w].map((_,i)=>`<span class="${got[i]?'on':''}">${got[i]||''}</span>`).join('');$('clock').textContent=tm(now());
 const n=book.size*copies;$('sm').textContent=book.size?`已選 ${book.size} 個輪廓，共 ${n+(key?Math.ceil(n/4):0)} 頁。`:'在上面輪廓的左上角打勾，就會加進這一本。';for(const i of['bv','bp','bt'])$(i).disabled=!book.size}
function tiles(){$('worlds').innerHTML=WORLDS.slice(tab*10,tab*10+10).map((w,k)=>{const i=tab*10+k,r=w.r?` transform="rotate(${w.r} 250 250)"`:'';return`<div><button data-i="${i}"><svg viewBox="0 0 500 500" aria-hidden="true"><g${r}><path d="${w.p}" fill="${i%2?CY:'#fff'}"/><path d="${(w.k||'')+(w.h||'')}" fill="${INK}"/></g></svg>${w.t}</button><label><input type="checkbox" data-i="${i}" aria-label="把${w.t}加進整本"></label></div>`}).join('')}
function draw(){if(!G)return;const px=Math.round((cv.clientWidth||360)*Math.min(3,devicePixelRatio||1));if(cv.width!==px){cv.width=cv.height=px;bg=null}
 if(!bg){bg=mk(px);const c=bg.getContext('2d');c.scale(px/S,px/S);base(c,G,o)}
 X.setTransform(1,0,0,1,0,0);X.drawImage(bg,0,0);X.setTransform(px/S,0,0,px/S,0,0);const s=G.s;
 X.fillStyle='rgba(18,237,244,.28)';for(const i in seen){const[x,y]=G.xy(+i);X.beginPath();X.arc(x,y,s*.36,0,7);X.fill()}
 if(sol)line(X,G,G.sol,RED,s*.2);line(X,G,trail,CY,s*.38);if(help)line(X,G,help,RED,s*.24,[s*.1,s*.42]);
 if(o.m===1)for(const i in G.ch)if(!wrong[i]&&!(G.ch[i].i>=0&&G.ch[i].i<got.length))glyph(X,G,+i,G.ch[i].c);
 if(o.m===2)marks(X,G,2);ends(X,G);
 const[x,y]=pos,r=Math.max(15,s*.5);X.save();X.beginPath();X.arc(x,y,r,0,7);X.fillStyle='#fff';X.fill();X.clip();if(face.complete&&face.naturalWidth)X.drawImage(face,x-r,y-r,r*2,r*2);X.restore();
 X.strokeStyle=CY;X.lineWidth=4;X.beginPath();X.arc(x,y,r,0,7);X.stroke();X.strokeStyle=INK;X.lineWidth=1.5;X.beginPath();X.arc(x,y,r+2.5,0,7);X.stroke()}
function step(i){if(ended||!G.open(at).includes(i))return false;if(!t0)t0=Date.now();if(trail[trail.length-2]===i)trail.pop();else trail.push(i);at=i;seen[i]=1;help=null;
 const h=G.ch[i];if(o.m===1&&h&&!wrong[i]){if(h.i===got.length){got.push(h.c);say(`撿到「${h.c}」。`);ui()}else if(h.i<0){wrong[i]=1;add+=5;say(`「${h.c}」不是這句話的字，加 5 秒。`)}}
 if(i===G.b)finish();return true}
function tick(t){if(!que.length){pos=G.xy(at);busy=false;draw();return}
 const d=Math.max(9,46-que.length*4);let k=(t-last)/d;while(k>=1&&que.length){if(!step(que.shift()))que=[];last+=d;k-=1}
 if(que.length)pos=mix(G.xy(at),G.xy(que[0]),Math.max(0,k));else pos=G.xy(at);draw();requestAnimationFrame(tick)}
function wake(){if(!busy&&que.length){busy=true;last=performance.now();requestAnimationFrame(tick)}}
// 往某個方向走到下一個岔路
function run(k){if(ended||busy)return;const dir=[Math.PI,-Math.PI/2,0,Math.PI/2][k],c=G.xy(at);let b,w=.95;for(const j of G.open(at)){const p=G.xy(j);let a=Math.abs(Math.atan2(p[1]-c[1],p[0]-c[0])-dir);a=Math.min(a,2*Math.PI-a);if(a<w){w=a;b=j}}
 if(b===undefined)return;let i=at,j=b;const p=[];while(1){p.push(j);if(j===G.b)break;const n=G.open(j).filter(x=>x!==i);i=j;if(n.length!==1)break;j=n[0]}que=p;wake()}
function finish(){ended=true;que=[];add=now();t0=0;if(!sol)done[wi]=1;save();ui();say('走到終點了。');if(o.m===2)ask();else result('')}
function ask(){const n=G.stars,a=Math.max(1,n-(1+G.seed%3)),q=[a,a+1,a+2,a+3];$('wt').textContent='路上經過幾顆星星？';$('wf').textContent='憑印象選一個。';$('wa').hidden=true;$('next').hidden=true;$('pick').hidden=false;$('pick').innerHTML=q.map(v=>`<button data-v="${v}">${v}</button>`).join('');show()}
function result(x){$('pick').hidden=true;$('next').hidden=$('wa').hidden=false;$('wt').textContent=sol?'看著解答走完了':`通關，${tm(add)}`;$('wf').textContent=x+(o.m===1?`「${G.w.w}」。`:'')+G.w.f;$('wq').textContent=G.w.q;$('next').textContent='下一關：'+WORLDS[(wi+1)%30].t;show()}
const show=()=>setTimeout(()=>{if(ended)$('win').hidden=false},$('win').hidden?450:0);
$('pick').onclick=e=>{const v=+e.target.dataset.v;if(v)result(v===G.stars?`答對，就是 ${v} 顆。`:`其實是 ${G.stars} 顆。`)};
const near=e=>{const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*S,y=(e.clientY-r.top)/r.height*S;return[x,y,Math.hypot(x-pos[0],y-pos[1])]};
cv.addEventListener('touchstart',e=>{if(near(e.touches[0])[2]<60)e.preventDefault()},{passive:false});
cv.addEventListener('pointerdown',e=>{if(near(e)[2]<60){drag=true;cv.setPointerCapture(e.pointerId)}});
cv.addEventListener('pointermove',e=>{if(!drag||ended)return;const[x,y]=near(e);let b=-1,w=G.s*.85;for(const i of G.big){const p=G.xy(i),d=Math.hypot(p[0]-x,p[1]-y);if(d<w){w=d;b=i}}if(b<0)return;
 const end=que.length?que[que.length-1]:at;if(b===end)return;const p=G.path(end,b);if(p.length<=8){que=que.length?G.path(que[0],b):p.slice(1);wake()}});
for(const v of['pointerup','pointercancel'])cv.addEventListener(v,()=>drag=false);
addEventListener('keydown',e=>{const k=['ArrowLeft','ArrowUp','ArrowRight','ArrowDown'].indexOf(e.key);if(k<0||ended||e.target.type==='checkbox')return;e.preventDefault();run(k)});
$('pad').onclick=e=>{const b=e.target.closest('button');if(b)run(+b.dataset.k)};
const fill=(id,a)=>$(id).innerHTML=a.map(t=>`<button>${t}</button>`).join(''),on=(id,f)=>$(id).onclick=e=>{const i=[...$(id).children].indexOf(e.target);if(i>=0)f(i)};
fill('tabs',GROUPS);fill('mode',PLAYS);fill('diff',LEVELS.map(l=>l[0]));fill('shape',SHAPES);fill('ln',['粗','中','細']);fill('bgs',['淡淡的','清楚','不要']);fill('on',['名稱','小知識','聊一聊','姓名日期']);fill('cop',['1 張','2 張','3 張']);
const redraw=()=>{bg=null;ui();save();draw()};
on('tabs',i=>{tab=i;tiles();ui()});on('mode',i=>{o.m=i;start(G.seed)});on('diff',i=>{di=i;start()});on('shape',i=>{ki=i;start()});on('ln',i=>{o.ln=i;redraw()});on('bgs',i=>{o.bg=i;redraw()});on('on',i=>{o.on[i]=o.on[i]?0:1;ui();save()});on('cop',i=>{copies=i+1;ui();save()});
$('key').onclick=()=>{key=!key;ui();save()};
$('worlds').onclick=e=>{const b=e.target.closest('button');if(b){wi=+b.dataset.i;start()}};$('worlds').onchange=e=>{const i=+e.target.dataset.i;e.target.checked?book.add(i):book.delete(i);ui();save()};
$('grp').onclick=()=>{for(let i=tab*10;i<tab*10+10;i++)book.add(i);ui();save()};$('clr').onclick=()=>{book.clear();$('pv').innerHTML='';ui();save()};
$('new').onclick=()=>start();$('next').onclick=()=>{wi=(wi+1)%30;if((wi/10|0)!==tab){tab=wi/10|0;tiles()}start()};
$('ans').onclick=()=>{if(ended)return;sol=!sol;$('ans').textContent=sol?'收起解答':'看解答';draw()};
$('hint').onclick=()=>{if(ended||busy)return;const f=$('flash');f.hidden=false;setTimeout(()=>f.hidden=true,380);if(!t0)t0=Date.now();add+=10;help=G.path(at,G.b).slice(0,9);say('跟著紅點走。提示一次加 10 秒。');draw()};
setInterval(()=>{if(t0&&!ended)$('clock').textContent=tm(now())},500);new ResizeObserver(()=>draw()).observe(cv);

// 整本的題目固定下來，預覽和下載才會是同一份
let plan,sig;function bookMazes(){const s=[...book].sort((a,b)=>a-b),k=JSON.stringify([s,copies,di,ki]);if(k!==sig){sig=k;plan=s.flatMap(i=>Array.from({length:copies},(_,c)=>({i,seed:newSeed(),no:copies>1?c+1:0})))}return plan.map(p=>Object.assign(make(p.i,di,ki,p.seed),{no:p.no}))}
const rest=()=>new Promise(r=>setTimeout(r)),jpg=c=>new Promise(r=>c.toBlob(r,'image/jpeg',.88)).then(b=>b.arrayBuffer()).then(b=>new Uint8Array(b));
async function fonts(){const t=[...new Set(WORLDS.map(w=>w.n+w.w+w.f+w.q).join('')+DECOY.join('')+rule(0)+rule(1)+rule(2)+'解答難度輕鬆普通挑戰高手我撿到的字小知識聊一姓名日期用時分共有顆星（）0123456789_')].join('');await Promise.all([500,700,900].map(v=>document.fonts.load(`${v} 30px "Noto Sans TC"`,t))).catch(()=>{})}
function pdf(js){const e=new TextEncoder(),out=[],off=[];let len=0;const put=b=>{if(typeof b==='string')b=e.encode(b);out.push(b);len+=b.length},obj=(i,f)=>{off[i]=len;put(i+' 0 obj\n');f();put('\nendobj\n')};
 put('%PDF-1.4\n');obj(1,()=>put('<</Type/Catalog/Pages 2 0 R>>'));obj(2,()=>put(`<</Type/Pages/Count ${js.length}/Kids[${js.map((_,i)=>3+i*3+' 0 R').join(' ')}]>>`));
 js.forEach((j,i)=>{const n=3+i*3,q='q 595 0 0 842 0 0 cm /I Do Q';obj(n,()=>put(`<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</XObject<</I ${n+1} 0 R>>>>/Contents ${n+2} 0 R>>`));
  obj(n+1,()=>{put(`<</Type/XObject/Subtype/Image/Width 1240/Height 1754/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${j.length}>>stream\n`);put(j);put('\nendstream')});obj(n+2,()=>put(`<</Length ${q.length}>>stream\n${q}\nendstream`))});
 const x=len;put(`xref\n0 ${off.length}\n0000000000 65535 f \n`+off.slice(1).map(a=>String(a).padStart(10,'0')+' 00000 n \n').join('')+`trailer<</Size ${off.length}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`);return new Blob(out,{type:'application/pdf'})}
async function asPdf(gs,ans,m){const js=[];for(let i=0;i<gs.length;i++){m(`正在畫第 ${i+1} 張，共 ${gs.length} 張…`);js.push(await jpg(page(gs[i],o)));await rest()}if(ans)for(let i=0;i<gs.length;i+=4){js.push(await jpg(keyPage(gs.slice(i,i+4),o)));await rest()}return pdf(js)}
async function asPpt(gs,ans,m){m('正在準備 PPT…');if(!window.PptxGenJS)await new Promise((r,j)=>{const s=document.createElement('script');s.src='lib/pptxgen.bundle.js';s.onload=r;s.onerror=j;document.body.append(s)});
 const p=new PptxGenJS();p.defineLayout({name:'A4P',width:7.5,height:10.61});p.layout='A4P';const url=c=>c.toDataURL('image/jpeg',.88),f={fontFace:'Microsoft JhengHei',color:'0A0A0F',margin:0,valign:'middle'};
 for(let i=0;i<gs.length;i++){const g=gs[i],s=p.addSlide();m(`正在畫第 ${i+1} 張，共 ${gs.length} 張…`);
  if(o.on[0])s.addText(g.w.n,{x:.55,y:.4,w:4.9,h:.55,fontSize:26,bold:true,...f});s.addText('難度 '+LEVELS[g.li][0],{x:5.4,y:.45,w:1.55,h:.45,fontSize:13,align:'right',...f});s.addText(rule(o.m),{x:.55,y:1.02,w:6.4,h:.35,fontSize:14,...f});
  const c=mk(1100),x=c.getContext('2d');x.scale(2.2,2.2);base(x,g,o,1);marks(x,g,o.m);ends(x,g);s.addImage({data:url(c),x:.55,y:1.45,w:6.4,h:6.4});
  let y=8.05;const T=(t,h=.4)=>{s.addText(t,{x:.55,y,w:6.4,h,fontSize:14,...f});y+=h+.03};if(o.m===1)T('我撿到的字　'+'□ '.repeat([...g.w.w].length));if(o.m===2)T('路上一共有 ________ 顆星星');if(o.on[1])T('小知識　'+g.w.f,.5);if(o.on[2])T('聊一聊　'+g.w.q);if(o.on[3])s.addText('姓名 ____________　日期 ____________　用時 ______ 分',{x:.55,y:9.85,w:6.4,h:.4,fontSize:13,...f});await rest()}
 if(ans)for(let i=0;i<gs.length;i+=4){p.addSlide().addImage({data:url(keyPage(gs.slice(i,i+4),o)),x:0,y:0,w:7.5,h:10.61});await rest()}
 return p.write({outputType:'blob'})}
let working=false;
async function give(name,fn,id){if(working)return;working=true;const m=t=>$(id).textContent=t;m('正在準備…');try{await fonts();const b=await fn(m);window.lastFile=b;const d=window.claude?.use?await claude.use('downloads'):null;if(!d){const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),6e4);m('已開始下載：'+name);return}m('檔案做好了，請在跳出的視窗按儲存。');await d.save({filename:name,data:b});m('已存好：'+name)}catch(e){console.warn(e);m('這次沒有存成，再按一次就能重試。')}finally{working=false}}
$('s1').onclick=()=>give(`真南人迷宮-${G.w.t}.pdf`,m=>asPdf([G],true,m),'dm');$('s2').onclick=()=>give(`真南人迷宮-${G.w.t}.pptx`,m=>asPpt([G],true,m),'dm');
$('s3').onclick=()=>give(`真南人迷宮-${G.w.t}.png`,()=>new Promise(r=>page(G,o).toBlob(r,'image/png')),'dm');
$('bp').onclick=()=>give('真南人迷宮-整本.pdf',m=>asPdf(bookMazes(),key,m),'sm');$('bt').onclick=()=>give('真南人迷宮-整本.pptx',m=>asPpt(bookMazes(),key,m),'sm');
$('bv').onclick=async()=>{if(working)return;working=true;try{await fonts();const v=$('pv');v.innerHTML='';const gs=bookMazes();for(let i=0;i<gs.length;i++){v.append(page(gs[i],o,.4));await rest()}if(key)for(let i=0;i<gs.length;i+=4)v.append(keyPage(gs.slice(i,i+4),o,.4))}finally{working=false}};
const boot=d=>{const k=d&&d.seed;if(k){wi=d.wi;di=d.di;ki=d.ki;o.m=d.m;tab=wi/10|0}tiles();start(k&&d.seed,k&&d)};
document.fonts?.ready.then(()=>{bg=null;draw()});window.claude?.hot?.snapshot(()=>({wi,di,ki,m:o.m,seed:G.seed,trail,sec:now()}));
window.zm={get G(){return G}};window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data);
}
