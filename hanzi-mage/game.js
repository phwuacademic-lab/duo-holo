{
const $=i=>document.getElementById(i),R='#d4000a',C='#12edf4',K='#0a0a0f',W='#ffffff';
const EL={fire:'火',water:'水',light:'光',wood:'木',hit:'重擊',wind:'風'};
// 咒語表：el 屬性、d 傷害、h 補血、s 護盾、st 暈眩秒、p 推開、b 下一招倍率、all 全體、wk 對手減弱、crit 下一招必中弱點
const SP={
火:{n:'火球',el:'fire',d:26},水:{n:'水柱',el:'water',d:24},木:{n:'藤蔓纏住',el:'wood',d:22,st:1.5},日:{n:'日光',el:'light',d:25},
月:{n:'月光療癒',el:'light',d:8,h:12},山:{n:'山壁護盾',s:30},石:{n:'落石',el:'hit',d:30},土:{n:'土牆',s:18},人:{n:'分身一拳',el:'hit',d:16},
大:{n:'下一招兩倍',b:2},小:{n:'對手變弱',wk:1},刀:{n:'一刀',el:'hit',d:20},力:{n:'下一招加強',b:1.6},口:{n:'大喊暈眩',st:3},手:{n:'推開',el:'hit',d:14,p:.35},
目:{n:'看穿弱點',crit:1},心:{n:'補體力',h:24},田:{n:'收成補體力',h:20},雨:{n:'大雨',el:'water',d:32,all:1},風:{n:'狂風',el:'wind',d:32,p:.3},犬:{n:'叫小狗幫忙',el:'hit',d:26},
生:{n:'恢復活力',h:22,s:10},女:{n:'溫柔補血',h:12},子:{n:'補一點血',h:12},鳥:{n:'飛鳥俯衝',el:'wind',d:40},
林:{n:'樹林夾擊',el:'wood',d:52,st:1.5},森:{n:'森林暴走',el:'wood',d:95,all:1,st:2},炎:{n:'烈炎',el:'fire',d:58},焚:{n:'焚燒全場',el:'fire',d:100,all:1},
明:{n:'光明爆發',el:'light',d:62,all:1},昌:{n:'雙日齊照',el:'light',d:54},晶:{n:'三日水晶砲',el:'light',d:105,all:1},休:{n:'樹下休息',h:50},好:{n:'一切都好',h:45,s:20},
男:{n:'下田的力氣',el:'hit',d:58},岩:{n:'巨岩壓頂',el:'hit',d:62,s:20},雷:{n:'天打雷劈',el:'hit',d:80,all:1,st:2},鳴:{n:'百鳥齊鳴',el:'wind',d:66,all:1,st:2},吠:{n:'狂吠嚇退',el:'hit',d:44,st:2.5,p:.4},
尖:{n:'尖刺突擊',el:'hit',d:54},夯:{n:'重重一夯',el:'hit',d:72},伏:{n:'埋伏突襲',el:'hit',d:60},看:{n:'仔細看穿',crit:1,b:2},沐:{n:'泡澡回復',h:42},召:{n:'召喚分身團',el:'hit',d:72,all:1},
星:{n:'流星',el:'light',d:74},嵐:{n:'山中暴風',el:'wind',d:78,all:1,p:.4},思:{n:'深思熟慮',h:15,b:2.5}};
const FU=['木木林','林木森','火火炎','林火焚','日月明','日日昌','昌日晶','人木休','女子好','田力男','山石岩','雨田雷','口鳥鳴','口犬吠','小大尖','大力夯','人犬伏','手目看','水木沐','刀口召','日生星','山風嵐','田心思'];
const PAIR={},PARTS={};FU.forEach(f=>{const [a,b,c]=f;PAIR[a+b]=PAIR[b+a]=c;PARTS[c]=[a,b]});
const BASE=Object.keys(SP).filter(c=>!PARTS[c]);
const MO={ice:{n:'冰墨怪',w:'fire',hp:58,say:'冰墨怪怕火'},fire:{n:'火墨怪',w:'water',hp:60,say:'火墨怪怕水'},dark:{n:'黑影怪',w:'light',hp:72,say:'黑影怪怕光'},mud:{n:'泥巴怪',w:'wood',hp:76,say:'泥巴怪怕木'},rock:{n:'石頭怪',w:'hit',hp:90,say:'石頭怪怕重擊'},cloud:{n:'烏雲怪',w:'wind',hp:76,say:'烏雲怪怕風'},boss:{n:'錯字大王',hp:190,say:'錯字大王只怕合體字',boss:1}};
const WV=[['ice'],['fire','ice'],['dark','dark'],['mud','cloud'],['boss'],['rock','fire'],['cloud','dark','ice'],['mud','rock','fire'],['dark','cloud','rock'],['boss','boss']];
const HINT={fire:['火','炎'],water:['水','雨'],light:['日','明'],wood:['木','林'],hit:['石','刀','犬'],wind:['風','鳥']};
Recog.init(CH,CH0);
const P={};for(const c in CH)P[c]=CH[c].s.map(d=>new Path2D(d));
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let sv={found:[],best:0};try{sv=Object.assign(sv,JSON.parse(localStorage.getItem('zhennanren-hanzi')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('zhennanren-hanzi',JSON.stringify(sv))}catch(e){}};
const img=s=>{const i=new Image;i.src='img/'+s+'.webp';return i},MAN=img('man');['snap','hero','echo'].forEach(img);
const cv=$('cv'),x=cv.getContext('2d'),pc=$('pc'),q=pc.getContext('2d');
let G=null,run=false,paused=true,cutting=0,strokes=[],cur=null,last=0,guide=null,gT=0,flash=null;

// ---------- 聲音 ----------
let ac;const audio=()=>{try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume()}catch(e){}};
function tone(f,t,ty='square',v=.06,to=f,dl=0){if(!ac)return;const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime+dl;o.type=ty;o.frequency.setValueAtTime(f,n);o.frequency.exponentialRampToValueAtTime(Math.max(20,to),n+t);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.0001,n+t);o.connect(g).connect(ac.destination);o.start(n);o.stop(n+t)}
function noise(t,v=.15,f=900,dl=0){if(!ac)return;const b=ac.createBuffer(1,ac.sampleRate*t,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length);const s=ac.createBufferSource(),g=ac.createGain(),l=ac.createBiquadFilter();l.type='lowpass';l.frequency.value=f;g.gain.value=v;s.buffer=b;s.connect(l).connect(g).connect(ac.destination);s.start(ac.currentTime+dl)}
const sfx={cast(){tone(420,.18,'triangle',.12,980)},hit(){noise(.22,.3,1400);tone(160,.2,'square',.07,60)},fuse(){[523,659,784,1047].forEach((f,i)=>tone(f,.25,'triangle',.12,f,i*.08));noise(.5,.2,3000,.1)},heal(){tone(620,.2,'sine',.12,830);tone(830,.25,'sine',.12,1100,.12)},hurt(){tone(200,.3,'sawtooth',.09,70);noise(.2,.2,600)},bad(){tone(240,.16,'square',.05,170)},win(){[523,659,784,1047,1319].forEach((f,i)=>tone(f,.3,'triangle',.12,f,i*.11))}};
function say(t){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t),v=speechSynthesis.getVoices().filter(v=>/zh[-_](TW|Hant)/i.test(v.lang));u.lang='zh-TW';u.voice=v.find(v=>/yunjhe|男|male(?!.*fe)/i.test(v.name))||v[0]||null;u.pitch=.8;u.rate=1.05;speechSynthesis.speak(u)}catch(e){}}

// ---------- 遊戲流程 ----------
function start(slow,from){audio();G={slow,w:from||0,hp:100,sh:0,score:0,ms:[],q:[],fx:[],parts:[],t:0,held:null,hT:0,b:1,crit:0,cast:0,good:0,fresh:[],redo:{},shake:0,gap:0,tut:from?9:0,pose:0,ally:0};
  $('title').hidden=$('end').hidden=$('book').hidden=true;run=true;paused=false;clearPad();wave()}
function wave(){const w=G.w,l=w<WV.length?WV[w]:Array.from({length:3},()=>{const k=Object.keys(MO);return k[Math.random()*(k.length-1)|0]}).concat(w%3==2?['boss']:[]);
  G.q=l.slice();G.gap=.8;msg(l[0]==='boss'?'錯字大王來了':'第 '+(w+1)+' 關');hud()}
function spawn(){const k=G.q.shift(),m=MO[k],f=1+Math.max(0,G.w-4)*.09;
  G.ms.push({k,...m,hp:G.tut===0?105:m.hp*f,max:G.tut===0?105:m.hp*f,x:1.12,stun:0,wk:0,hit:0,at:0,ph:Math.random()*9,die:0});
  if(G.tut===0){coach('冰墨怪怕火。照著紅線寫「火」！');setGuide('火')}else coach(m.say+(m.boss?'，把兩個字寫成一個！':'！'));chips()}
const front=()=>G.ms.filter(m=>!m.die).sort((a,b)=>a.x-b.x)[0];
function msg(t){const e=$('msg');e.textContent=t;e.classList.add('on');clearTimeout(msg.t);msg.t=setTimeout(()=>e.classList.remove('on'),1300)}
const coach=t=>$('coach').textContent=t;
function hud(){$('hp').style.width=Math.max(0,G.hp)+'%';$('sh').style.width=Math.min(100,G.sh)+'%';$('wv').textContent='第 '+(G.w+1)+' 關';$('sc').textContent=G.score;
  const h=$('held');h.hidden=!G.held;if(G.held)h.textContent='手上有「'+G.held+'」，再寫一個字合體'}
function chips(){const m=front(),o=[];
  if(G.held)for(const k in PAIR)if(k[0]===G.held&&!PARTS[k[1]])o.push([k[1],PAIR[k],1]);
  if(m&&m.w)HINT[m.w].filter(c=>!PARTS[c]).forEach(c=>o.push([c,SP[c].n]));
  else if(!G.held)['日','木','火','人','大'].forEach(c=>o.push([c,'可合體']));
  if(G.hp<65)o.push(['心',SP.心.n]);if(G.hp<65)o.push(['山',SP.山.n]);
  const s=new Set,b=$('chips');b.replaceChildren();
  o.forEach(([c,t,f])=>{if(s.has(c))return;s.add(c);const e=document.createElement('button'),g=document.createElement('b');g.textContent=c;e.append(g,f?'變成「'+t+'」':t);if(f)e.className='f';e.onclick=()=>{setGuide(c);coach('照著紅線寫「'+c+'」')};b.append(e)});b.scrollLeft=0}

function cast(ch,ord){
  G.cast++;if(ord.ok)G.good++;else G.redo[ch]=(G.redo[ch]||0)+1;
  let c=ch,fused=false;const p=G.held&&PAIR[G.held+ch];
  if(p){c=p;fused=true}else if(PARTS[ch])fused=true;
  if(!sv.found.includes(c)){sv.found.push(c);save();if(PARTS[c])G.fresh.push(c)}
  const from=p?[G.held,ch]:PARTS[c];
  const more=Object.keys(PAIR).some(k=>k[0]===c);
  G.held=more?c:null;G.hT=18;G.pose=1;
  const pw=ord.ok?1.3:1;
  if(fused){cutin(c,from);cutting=still?.7:1.35;sfx.fuse()}else sfx.cast();
  say(fused&&from?from[0]+'，'+from[1]+'，'+c:c);
  G.fx.push({c,t:fused?-.05:0,pw,fused,done:0,tg:front()});
  if(G.tut===0){G.tut=1;coach('火球命中！再寫一次「火」，兩個火會變成「炎」');setGuide('火')}
  else if(G.tut===1&&fused){G.tut=2;coach('這就是合體字，威力大很多！')}
  else coach((ord.ok?'筆順正確，威力加三成。':ord.why==='筆數'?'筆畫數不太對，字冊可以看示範。':'筆順再練練，字冊可以看示範。')+'「'+c+'」'+SP[c].n);
  hud();chips()}
function apply(f){const s=SP[f.c];let pw=f.pw;
  if(s.d){pw*=G.b;G.b=1;const crit=G.crit;G.crit=0;const L=s.all?G.ms.filter(m=>!m.die):[f.tg&&!f.tg.die?f.tg:front()].filter(Boolean);
    L.forEach(m=>{let d=s.d*pw,weak=m.w&&(crit||m.w===s.el);if(weak)d*=1.8;if(m.boss&&!f.fused)d*=.12;d=Math.max(1,Math.round(d));m.hp-=d;m.hit=.35;
      if(s.st)m.stun=Math.max(m.stun,s.st);if(s.p)m.x=Math.min(1.1,m.x+s.p*(m.boss?.4:1));else m.x=Math.min(1.1,m.x+.04);
      burst(m,s.el,f.fused);num(m,d,weak?'弱點！':m.boss&&!f.fused?'沒效':'');
      if(m.hp<=0&&!m.die){m.die=.001;G.score+=m.boss?500:100;if(!still)G.shake=.4}});
    sfx.hit();if(!still)G.shake=Math.max(G.shake,f.fused?.5:.2)}
  else{G.ms.forEach(m=>{if(s.st){m.stun=Math.max(m.stun,s.st);num(m,'暈','')}if(s.wk){m.wk=14;num(m,'變弱','')}})}
  if(s.h){G.hp=Math.min(100,G.hp+Math.round(s.h*f.pw));sfx.heal();me('＋'+Math.round(s.h*f.pw))}
  if(s.s){G.sh=Math.min(80,G.sh+Math.round(s.s*f.pw));sfx.heal();me('護盾')}
  if(s.b){G.b=s.b;me('下一招加強')}if(s.crit){G.crit=1;me('看穿弱點')}
  if(f.c==='召'||f.c==='人')G.ally=1.2;hud();chips()}
function me(t){G.parts.push({k:'n',x:manX(),y:H*.36,vx:0,vy:-40,l:1.1,t,c:C})}
function num(m,d,t){const y=H*.42;G.parts.push({k:'n',x:mx(m),y,vx:0,vy:-60,l:1.1,t:d+(t?' '+t:''),c:t==='弱點！'?R:K})}
function burst(m,el,big){const n=still?6:big?34:18;for(let i=0;i<n;i++){const a=Math.random()*6.28,v=80+Math.random()*(big?380:220);G.parts.push({k:el||'hit',x:mx(m),y:H*.66,vx:Math.cos(a)*v,vy:Math.sin(a)*v-80,l:.5+Math.random()*.5,s:8+Math.random()*(big?22:13),r:a,c:i%3?(el==='fire'?R:el==='water'||el==='light'||el==='wind'?C:K):W})}}
function cutin(c,from){const d=document.createElement('div');d.className='cut';d.style.backgroundImage='url(img/'+(c==='召'?'echo':'hero')+'.webp)';d.style.backgroundPosition=innerWidth<innerHeight?'0 22%':'50% 22%';
  const mk=(col,o)=>'<g fill="'+col+'" transform="translate('+o+',0)">'+CH[c].s.map(s=>'<path d="'+s+'"/>').join('')+'</g>';
  d.innerHTML='<svg viewBox="0 0 1024 1024"><g transform="scale(1,-1) translate(0,-900)" stroke="#fff" stroke-width="40" stroke-linejoin="round" paint-order="stroke">'+mk(C,-26)+mk(R,26)+mk(K,0)+'</g></svg><p>'+(from?from.join('＋')+'＝':'')+c+'　'+SP[c].n+'</p>';
  document.body.append(d);setTimeout(()=>d.remove(),still?700:1350)}
function finish(win){run=false;paused=true;sv.best=Math.max(sv.best,G.score);save();if(win)sfx.win();clearPad();
  $('epic').style.backgroundImage='url(img/'+(win?'end':'echo')+'.webp)';
  const e=$('ein'),rd=Object.keys(G.redo).sort((a,b)=>G.redo[b]-G.redo[a]).slice(0,8),pc=G.cast?Math.round(G.good/G.cast*100):0;
  e.innerHTML='<h2>'+(win?'十關全破，這支筆你可以拿走了':'墨水潑了一身，再來一次')+'</h2><div class="n"><div><b>'+G.score+'</b>分數</div><div><b>'+G.cast+'</b>寫了幾個字</div><div><b>'+pc+'%</b>筆順正確</div></div>'+
  '<p>這場新發現的合體字：'+(G.fresh.join('、')||'沒有，下次試試「人」加「木」')+'</p>'+(rd.length?'<h3>這些字的筆順再練一次</h3><div class="g" id="rd"></div>':'')+
  '<div class="act">'+(win?'<button class="cy" id="more">繼續挑戰</button>':'<button class="cy" id="re">從第 '+(G.w+1)+' 關再試</button>')+'<button class="hot" id="again">重新開始</button><button id="eb">看字冊</button></div>';
  if(rd.length)rd.forEach(c=>$('rd').append(card(c)));
  $('again').onclick=()=>start(G.slow);$('eb').onclick=book;const w=G.w,s=G.slow;
  if(win)$('more').onclick=()=>start(s,w+1);else $('re').onclick=()=>start(s,w);
  $('end').hidden=false;$('end').scrollTop=0}

// ---------- 字冊 ----------
function desc(c){const s=SP[c],a=[];if(s.el)a.push(EL[s.el]+' '+s.d);if(s.h)a.push('補 '+s.h);if(s.s)a.push('護盾 '+s.s);if(s.all)a.push('全體');return s.n+(a.length?'（'+a.join('、')+'）':'')}
function card(c,hide){const b=document.createElement('button'),g=document.createElement('b'),h=document.createElement('span'),p=document.createElement('span');
  g.textContent=hide?'？':c;h.textContent=PARTS[c]?PARTS[c][0]+'＋'+(hide?'？':PARTS[c][1]):CH[c].s.length+' 畫';p.textContent=hide?'還沒發現':desc(c);if(hide)b.className='no';b.append(g,h,p);
  b.onclick=()=>{const t=hide?PARTS[c][0]:c;practice(t)};return b}
function book(){paused=true;$('book').hidden=false;const n=FU.filter(f=>sv.found.includes(f[2])).length,e=$('bin');
  e.innerHTML='<p>點一個字，就到米字格看筆順、跟著寫。</p><h3>合體字　已發現 '+n+'／'+FU.length+'</h3><div class="g" id="bf"></div><h3>基本字　'+BASE.length+' 個</h3><div class="g" id="bb"></div><p class="sm">筆順示範採用開源筆畫資料，少數字可能與教育部《常用國字標準字體筆順手冊》不同，課堂使用請以手冊為準。筆畫資料 © 1999 Arphic Technology Co., Ltd.，依<a href="ARPHICPL.txt">文鼎公眾授權</a>使用，本遊戲只節錄用到的字。</p>';
  FU.forEach(f=>$('bf').append(card(f[2],!sv.found.includes(f[2]))));BASE.forEach(c=>$('bb').append(card(c)))}
function closeBook(){$('book').hidden=true;if(run)paused=false}
let prac=false;
function practice(c){$('book').hidden=true;if(run){paused=false;setGuide(c);coach('照著紅線寫「'+c+'」');return}
  audio();prac=true;$('title').hidden=$('end').hidden=true;clearPad();setGuide(c);coach('練習「'+c+'」：先看筆順，再跟著寫');
  const b=$('chips');b.replaceChildren();const e=document.createElement('button');e.textContent='回主畫面';e.onclick=home;b.append(e);G=G||null}
function home(){prac=false;clearPad();$('title').hidden=false}

// ---------- 寫字區 ----------
let PW,PH,W2,H,dpr;
function size(){dpr=Math.min(2,devicePixelRatio||1);for(const [c,k] of [[cv,x],[pc,q]]){c.width=c.clientWidth*dpr;c.height=c.clientHeight*dpr;k.setTransform(dpr,0,0,dpr,0,0)}W2=cv.clientWidth;H=cv.clientHeight;PW=pc.clientWidth;PH=pc.clientHeight}
new ResizeObserver(size).observe(cv);new ResizeObserver(size).observe(pc);size();
const box=()=>{const s=Math.min(PH-24,PW-24-(PW-PH<100?84:0)),w=PW-PH<100?PW-84:PW;return{s,x:Math.max(12,(w-s)/2),y:(PH-s)/2}};
function setGuide(c){guide=c;gT=0;strokes=[];cur=null}
function clearPad(){strokes=[];cur=null;guide=null}
const pos=e=>{const r=pc.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
pc.addEventListener('pointerdown',e=>{if(!(run||prac)||paused&&!prac||cutting>0||cur)return;e.preventDefault();try{pc.setPointerCapture(e.pointerId)}catch(_){}audio();cur=[pos(e)];cur.id=e.pointerId});
pc.addEventListener('pointermove',e=>{if(!cur||cur.id!==e.pointerId)return;(e.getCoalescedEvents?.().length?e.getCoalescedEvents():[e]).forEach(v=>{const p=pos(v),l=cur[cur.length-1];if(Math.hypot(p[0]-l[0],p[1]-l[1])>2)cur.push(p)})});
const up=e=>{if(!cur||cur.id!==e.pointerId)return;if(cur.length===1)cur.push([cur[0][0]+3,cur[0][1]+5]);strokes.push(cur);cur=null;last=performance.now()};
pc.addEventListener('pointerup',up);pc.addEventListener('pointercancel',up);
pc.addEventListener('touchstart',e=>e.preventDefault(),{passive:false});
function judge(){if(!strokes.length)return;const s=strokes.map(a=>a.map(p=>p.slice()));let r=Recog.read(s);
  // 跟著示範寫時，對那個字寬容一點
  if(guide&&r.ch!==guide&&s.length===CH[guide].s.length){const g=r.list.find(o=>o.c===guide);if(g&&g.d<.17)r={ch:guide}}
  const G0=guide;strokes=[];
  if(r.ch&&!r.unknown){const o=Recog.order(s,r.ch);guide=null;flash={s,t:1,ok:1};
    if(prac){sfx.heal();say(r.ch);coach(r.ch===G0?(o.ok?'「'+r.ch+'」筆順正確！再寫一次也可以':'字對了，'+(o.why||'筆順')+'再看一次示範'):'你寫的是「'+r.ch+'」');setGuide(G0||r.ch);return}
    cast(r.ch,o)}
  else{flash={s,t:1};sfx.bad();if(r.unknown)coach('看起來像「'+r.ch+'」，這個字還沒有咒語');else coach(r.near?'有點像「'+r.near+'」，再寫一次看看':'看不出是什麼字，寫大一點再試');if(G0)setGuide(G0)}}
function drawPad(dt){const b=box();q.clearRect(0,0,PW,PH);q.lineCap=q.lineJoin='round';
  q.strokeStyle=K;q.lineWidth=4;q.strokeRect(b.x,b.y,b.s,b.s);q.strokeStyle='#e3a5a8';q.lineWidth=1.5;q.setLineDash([8,8]);q.beginPath();const m=b.x+b.s/2,n=b.y+b.s/2;
  q.moveTo(m,b.y);q.lineTo(m,b.y+b.s);q.moveTo(b.x,n);q.lineTo(b.x+b.s,n);q.moveTo(b.x,b.y);q.lineTo(b.x+b.s,b.y+b.s);q.moveTo(b.x+b.s,b.y);q.lineTo(b.x,b.y+b.s);q.stroke();q.setLineDash([]);
  if(guide){const k=b.s*.92/1024,ox=b.x+b.s*.04,oy=b.y+b.s*.04;q.save();q.translate(ox,oy);q.scale(k,-k);q.translate(0,-900);q.fillStyle='#dfe1e6';P[guide].forEach(p=>q.fill(p));q.restore();
    const M=CH[guide].m,done=strokes.length+(cur?1:0);if(!cur)gT+=dt;const i=Math.min(done,M.length-1);
    if(done<M.length||cur){const j=cur?done-1:i,pt=([X,Y])=>[ox+X*k,oy+(900-Y)*k],a=M[j]&&M[j].map(pt);if(a){const L=[0];for(let z=1;z<a.length;z++)L[z]=L[z-1]+Math.hypot(a[z][0]-a[z-1][0],a[z][1]-a[z-1][1]);const T=L[L.length-1],u=still||cur?T:Math.min(1,(gT%1.7)/1.1)*T;
      q.strokeStyle='rgba(212,0,10,.55)';q.lineWidth=b.s*.035;q.beginPath();q.moveTo(...a[0]);let e=a[0];for(let z=1;z<a.length;z++){if(L[z]<=u){q.lineTo(...a[z]);e=a[z]}else{const f=(u-L[z-1])/(L[z]-L[z-1]);if(f>0){e=[a[z-1][0]+(a[z][0]-a[z-1][0])*f,a[z-1][1]+(a[z][1]-a[z-1][1])*f];q.lineTo(...e)}break}}q.stroke();
      q.fillStyle=R;q.beginPath();q.arc(a[0][0],a[0][1],b.s*.036,0,7);q.fill();q.fillStyle=W;q.font='900 '+b.s*.045+'px "Noto Sans TC",sans-serif';q.textAlign='center';q.textBaseline='middle';q.fillText(j+1,a[0][0],a[0][1]);if(!cur&&u<T){q.fillStyle=R;q.beginPath();q.arc(e[0],e[1],b.s*.02,0,7);q.fill()}}}}
  const ink=(ss,al,col)=>{q.globalAlpha=al;for(const [c,o] of [[C,-4],[R,4],[col,0]]){q.strokeStyle=c;q.lineWidth=b.s*.036;ss.forEach(s=>{q.beginPath();q.moveTo(s[0][0]+o,s[0][1]);for(let i=1;i<s.length-1;i++)q.quadraticCurveTo(s[i][0]+o,s[i][1],(s[i][0]+s[i+1][0])/2+o,(s[i][1]+s[i+1][1])/2);const l=s[s.length-1];q.lineTo(l[0]+o,l[1]);q.stroke()})}q.globalAlpha=1};
  if(flash){flash.t-=dt*(flash.ok?3:1.6);if(flash.t<=0)flash=null;else ink(flash.s,flash.t,flash.ok?K:'#777')}
  const all=cur?strokes.concat([cur]):strokes;if(all.length)ink(all,1,K);
  else if(!guide&&!flash){q.fillStyle='#8a8d96';q.font='900 '+Math.min(22,b.s*.07)+'px "Noto Sans TC",sans-serif';q.textAlign='center';q.textBaseline='middle';q.fillText('在這裡寫字施法',m,b.y+b.s*.84)}
  if(strokes.length&&!cur&&performance.now()-last>(guide&&strokes.length>=CH[guide].s.length?350:guide?2600:G&&G.slow?1500:950))judge()}

// ---------- 戰鬥畫面 ----------
const manX=()=>W2*(W2>H*1.2?.22:.2),mx=m=>W2*(.42+.5*m.x);
function glyph(c,X,Y,s,col=W,o=4){const k=s/1024;for(const [cc,d] of [[C,-o],[R,o],[col,0]]){x.save();x.translate(X-s/2+d,Y-s/2);x.scale(k,-k);x.translate(0,-900);x.fillStyle=cc;if(!d){x.strokeStyle=K;x.lineWidth=60;x.lineJoin='round';P[c].forEach(p=>x.stroke(p))}P[c].forEach(p=>x.fill(p));x.restore()}}
function bg(t){const w=G?G.w%5:0,boss=G&&G.ms.some(m=>m.boss),cx=W2*.62,cy=H*.5,r=Math.min(W2,H)*.46;
  const S=boss?[R,K,'#8f0007']:[[W,C,K],[W,R,K],[C,W,'#0aa9b0'],[W,C,K],[R,C,'#8f0007']][w];
  x.fillStyle=S[0];x.fillRect(0,0,W2,H);x.fillStyle=S[2];const n=46,D=W2+H;
  for(let i=0;i<n;i++){const a=i/n*6.283+Math.sin(i*7.3)*.05+(still?0:Math.floor(t*6)%3*.012),e=.008+.02*Math.abs(Math.sin(i*3.7)),s=r*(1.12+.5*Math.abs(Math.sin(i*5.1)));x.beginPath();x.moveTo(cx+Math.cos(a)*s,cy+Math.sin(a)*s);x.lineTo(cx+Math.cos(a-e)*D,cy+Math.sin(a-e)*D);x.lineTo(cx+Math.cos(a+e)*D,cy+Math.sin(a+e)*D);x.fill()}
  x.fillStyle=S[1];x.beginPath();x.arc(cx,cy,r,0,7);x.fill();
  x.fillStyle=K;x.beginPath();x.moveTo(0,H*.9);x.lineTo(W2,H*.86);x.lineTo(W2,H);x.lineTo(0,H);x.fill();
  x.fillStyle=W;for(let i=0;i<9;i++)x.fillRect((i*W2/8+20)%W2,H*(.93+.03*(i%2)),W2*.05,2)}
function man(t){const h=Math.min(H*.8,W2*.66),w=h*760/916,X=Math.max(-w*.05,manX()-w*.5),j=G&&G.pose>0?Math.sin(G.pose*3.14)*W2*.03:0,b=still?0:Math.sin(t*2.2)*2,y=H-h+b+2;
  x.fillStyle=R;x.strokeStyle=K;x.lineWidth=4;x.beginPath();const cy=y+h*.32;x.moveTo(X+w*.55+j,cy);x.quadraticCurveTo(X+w*.1,cy+h*.1,X-w*.16+Math.sin(t*3)*8,H);x.lineTo(X+w*1.02+Math.sin(t*2.6)*6,H);x.quadraticCurveTo(X+w*.98,cy+h*.2,X+w*.55+j,cy);x.fill();x.stroke();
  if(!MAN.complete||!MAN.naturalWidth)return;
  if(G&&G.ally>0){x.globalAlpha=Math.min(1,G.ally)*.75;for(let i=2;i;i--)x.drawImage(MAN,X+j+i*w*.32,y,w,h);x.globalAlpha=1}
  x.drawImage(MAN,X+j,y,w,h);
  if(G&&G.sh>0){x.strokeStyle=C;x.lineWidth=7;x.beginPath();x.arc(X+w*.55,H*.6,h*.62,-1.1,1.1);x.stroke();x.strokeStyle=K;x.lineWidth=2;x.stroke()}
  if(G&&G.held){const a=t*1.6;glyph(G.held,X+w*.98+Math.cos(a)*6,H*.34+Math.sin(a)*6,Math.max(34,H*.15),C,2)}}
function blob(k,t,s){ // 每種墨怪的外形
  const p=new Path2D,n=k==='rock'||k==='ice'?9:40;for(let i=0;i<=n;i++){const a=i/n*6.283-1.57;let r=s;const up=Math.max(0,-Math.sin(a));
    if(k==='ice')r*=(i%2?.82:1.16);else if(k==='rock')r*=.92+.16*Math.sin(i*2.7);else if(k==='fire')r*=1+up*.45*Math.abs(Math.sin(a*4+Math.floor(t*8)*.5));else if(k==='cloud')r*=.9+.16*Math.abs(Math.sin(a*3));else if(k==='mud')r*=1+.09*Math.sin(a*3+t*3);else if(k==='dark')r*=1+.1*Math.sin(a*7+t*5);else r*=1+.13*Math.abs(Math.sin(a*6+t*2));
    const X=Math.cos(a)*r*(k==='mud'||k==='cloud'?1.25:1),Y=Math.min(Math.sin(a)*r*(k==='mud'?.8:1),s*.9);i?p.lineTo(X,Y):p.moveTo(X,Y)}p.closePath();return p}
function monster(m,t){const s=H*(m.boss?.25:.165)*(m.die?1-m.die:1),X=mx(m)+(m.hit>0?Math.sin(t*70)*6:0)-(m.at>.8?14:0),Y=H*.87-s*.9+(m.k==='cloud'||m.k==='dark'?-H*.06+Math.sin(t*2+m.ph)*6:0);
  if(s<2)return;x.save();x.translate(X,Y);x.lineJoin='round';const p=blob(m.k,still?0:t+m.ph,s);
  if(m.k==='dark'||m.boss)for(let i=0;i<5;i++){x.strokeStyle=K;x.lineWidth=s*.16;x.lineCap='round';x.beginPath();x.moveTo((i-2)*s*.35,s*.6);x.quadraticCurveTo((i-2)*s*.6,s*1,(i-2)*s*.55+Math.sin(t*4+i)*8,s*.88+(m.boss?0:H*.05));x.stroke()}
  for(const [c,o] of [[C,-6],[R,6]]){x.save();x.translate(o,0);x.fillStyle=c;x.fill(p);x.restore()}
  x.fillStyle=m.hit>0?W:K;x.fill(p);x.strokeStyle=W;x.lineWidth=3;x.stroke(p);
  const F=m.hit>0?K:W,e=s*.2;
  if(m.k==='dark'){x.fillStyle=F;x.beginPath();x.ellipse(-s*.1,-s*.12,s*.36,s*.3,0,0,7);x.fill();x.fillStyle=R;x.beginPath();x.arc(-s*.2,-s*.1,s*.15,0,7);x.fill()}
  else for(const g of [-1,1]){x.fillStyle=F;x.beginPath();x.ellipse(g*s*.34-s*.12,-s*.14,e,e*1.15,0,0,7);x.fill();x.fillStyle=m.hit>0?W:K;x.beginPath();x.arc(g*s*.34-s*.19,-s*.1,e*.48,0,7);x.fill();
    x.strokeStyle=m.hit>0?W:K;x.lineWidth=s*.13;x.beginPath();x.moveTo(g*s*.34-s*.12-g*e*1.2,-s*.24);x.lineTo(g*s*.34-s*.12+g*e*1.2,-s*.46);x.stroke()}
  x.fillStyle=m.hit>0?W:R;x.beginPath();x.moveTo(-s*.5,s*.26);x.quadraticCurveTo(-s*.1,s*.4,s*.32,s*.26);x.quadraticCurveTo(-s*.08,s*(m.at>.8?1:.78),-s*.5,s*.26);x.fill();x.fillStyle=F;for(let i=0;i<3;i++){x.beginPath();x.moveTo(-s*.36+i*s*.2,s*.3);x.lineTo(-s*.22+i*s*.2,s*.32);x.lineTo(-s*.29+i*s*.2,s*.46);x.fill()}
  if(m.boss){x.fillStyle=C;x.strokeStyle=K;x.lineWidth=4;x.beginPath();x.moveTo(-s*.62,-s*.86);x.lineTo(-s*.7,-s*1.5);x.lineTo(-s*.3,-s*1.15);x.lineTo(0,-s*1.62);x.lineTo(s*.3,-s*1.15);x.lineTo(s*.7,-s*1.5);x.lineTo(s*.62,-s*.86);x.closePath();x.fill();x.stroke()}
  x.restore();
  if(!m.die){const bw=Math.max(84,s*1.8),by=Math.max(82,Y-s*(m.boss?1.7:1.5)-20),bx=Math.min(W2-bw-8,Math.max(8,X-bw/2));x.fillStyle=K;x.fillRect(bx-3,by-22,bw+6,36);x.fillStyle='#555';x.fillRect(bx,by+2,bw,8);x.fillStyle=R;x.fillRect(bx,by+2,bw*Math.max(0,m.hp/m.max),8);x.fillStyle=W;x.font='900 13px "Noto Sans TC",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(m.stun>0?'暈眩中':m.n,bx+bw/2,by-9)}}
function parts(dt){for(const p of G.parts){p.l-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.k!=='n')p.vy+=420*dt;if(p.l<=0)continue;x.save();x.translate(p.x,p.y);
    if(p.k==='n'){x.globalAlpha=Math.min(1,p.l*2);x.font='900 '+Math.max(20,H*.07)+'px "Noto Sans TC",sans-serif';x.textAlign='center';x.lineJoin='round';x.lineWidth=7;x.strokeStyle=p.c===K?W:K;x.strokeText(p.t,0,0);x.fillStyle=p.c;x.fillText(p.t,0,0)}
    else{const s=p.s*Math.min(1,p.l*2);x.rotate(p.r+p.l*4);x.fillStyle=p.c;x.strokeStyle=K;x.lineWidth=2;x.beginPath();if(p.k==='water'){x.arc(0,0,s*.6,0,7)}else if(p.k==='light'){for(let i=0;i<8;i++){const r=i%2?s*.3:s;x.lineTo(Math.cos(i*.785)*r,Math.sin(i*.785)*r)}}else if(p.k==='wood'){x.ellipse(0,0,s,s*.4,0,0,7)}else if(p.k==='wind'){x.arc(0,0,s,0,2.4);x.arc(0,s*.3,s*.8,2.2,.2,true)}else{x.moveTo(-s*.6,s*.5);x.lineTo(0,-s);x.lineTo(s*.6,s*.5)}x.closePath();x.fill();x.stroke()}x.restore()}
  G.parts=G.parts.filter(p=>p.l>0)}
let pt=performance.now();
function loop(n){requestAnimationFrame(loop);const dt=Math.min(.05,(n-pt)/1000);pt=n;const t=n/1000;
  if(cutting>0)cutting-=dt;
  if(run&&!paused||prac)drawPad(dt);
  if(!G||!run||paused){if(prac){bg(t);man(t)}return}
  const writing=cur||strokes.length,go=cutting>0?0:dt*(writing?.3:1),sp=go*(G.slow?.55:1);G.t+=go;
  if(go){
    if(G.held&&(G.hT-=sp)<=0){G.held=null;hud();chips()}
    for(const m of G.ms){m.hit-=dt;if(m.die){m.die+=dt*2.4;continue}if(m.wk>0)m.wk-=sp;if(m.stun>0){m.stun-=go;continue}
      const stop=.02+G.ms.filter(o=>!o.die&&o!==m&&o.x<m.x).length*.38;
      if(m.x>stop){m.x-=sp/(m.boss?13:15);m.at=0}else if(stop<.1){m.at+=sp/4.2;if(m.at>=1){m.at=0;let d=(m.boss?17:11)*(m.wk>0?.5:1);if(G.tut<2)d=4;const a=Math.min(G.sh,d);G.sh-=a;G.hp=G.hp-(d-a);sfx.hurt();if(!still)G.shake=.35;me(a>=d?'擋住了':'－'+Math.round(d-a));hud();chips();if(G.hp<=0){finish(false);return}}}}
    const b=G.ms.length;G.ms=G.ms.filter(m=>m.die<1);if(b!==G.ms.length)chips();
    G.gap-=sp;const al=G.ms.filter(m=>!m.die).length;
    if(G.q.length&&G.gap<=0&&(al===0||al<2&&G.w>1&&!G.ms.some(m=>m.boss))){spawn();G.gap=11}
    else if(G.q.length&&!al)G.gap=Math.min(G.gap,.7);
    else if(!G.q.length&&!G.ms.length&&!G.fx.length){G.score+=50;if(G.w===WV.length-1){finish(true);return}G.hp=Math.min(100,G.hp+15);G.w++;wave()}}
  if(G.pose>0)G.pose-=dt*2;if(G.ally>0)G.ally-=go;
  x.save();if(G.shake>0){G.shake-=dt;x.translate((Math.random()-.5)*16*G.shake*2,(Math.random()-.5)*16*G.shake*2)}
  bg(t);man(t);G.ms.slice().sort((a,b)=>b.x-a.x).forEach(m=>monster(m,t));
  for(const f of G.fx){if(cutting<=0)f.t+=dt*1.7;const s=SP[f.c],u=Math.min(1,Math.max(0,f.t)),tx=s.d||s.st||s.wk?(f.tg?mx(f.tg):W2*.7):manX()+W2*.06,e=u*u,X=manX()+W2*.14+(tx-manX()-W2*.14)*e,Y=H*.42+H*.18*e-Math.sin(u*3.14)*H*.1;
    glyph(f.c,X,Y,H*(f.fused?.42:.28)*(.6+.6*u),f.fused?C:W,5);if(f.t>=1&&!f.done){f.done=1;apply(f)}}
  G.fx=G.fx.filter(f=>!f.done);parts(dt);x.restore()}
requestAnimationFrame(loop);

$('s0').onclick=()=>start(true);$('s1').onclick=()=>start(false);$('s2').onclick=()=>{audio();book()};
$('bx').onclick=closeBook;$('bk').onclick=()=>{audio();book()};
$('cl').onclick=()=>{strokes=[];cur=null;if(!prac)guide=null};$('go').onclick=()=>{if(cutting<=0)judge()};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&run)paused=true;else if(run&&$('book').hidden)paused=false});
const hot=window.claude?.hot;hot?.snapshot(()=>run&&G?{w:G.w,slow:G.slow,score:G.score}:{});hot?.ready?.(d=>{if(d&&d.w>=0){start(d.slow,d.w);G.score=d.score;hud()}});
window.__zn={get G(){return G},box,judge,size};
}
