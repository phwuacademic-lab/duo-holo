// 真南人練墨坊：書桌、真南人示範與講評、裝裱
{
const $=i=>document.getElementById(i),{Ink,Brush,PAPERS}=InkCore,ZI=window.ZI,EM=1024;
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,wait=ms=>new Promise(r=>setTimeout(r,ms));
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,KEY='zhennanren-mo-1';
let S={tie:'永',paper:'raw',mode:'miao',ink:1,snd:true,done:{},wall:[],yin:'真南人'};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));return true}catch(e){return false}};
const say=t=>{$('msg').textContent=t;$('msg').scrollTop=0};
let tt;const toast=t=>{$('toast').textContent=t;$('toast').classList.add('on');clearTimeout(tt);tt=setTimeout(()=>$('toast').classList.remove('on'),1700)};

const INKS=[['焦',1.3,.5,'#0b0a0b'],['濃',1,.8,'#1b1a1b'],['重',.52,.92,'#4a4745'],['淡',.22,1.06,'#8d8880'],['清',.08,1.15,'#c4bdae'],['朱',1,.6,'#b5351f']];
const PENS=[['小楷',.021],['中楷',.036],['大楷',.060],['斗筆',.105]];
const TIES=[['基本功',['永','一二三','大小','人天','真南人','東西南北']],['吉祥話',['福','春','壽','平安','吉祥如意','恭賀新年']],['箴言',['和氣','自強','寧靜致遠','厚積薄發','仁義禮智信']],
 ['詩句',['床前明月光','春眠不覺曉','白日依山盡','黃河入海流']],['整首詩',['床前明月光疑是地上霜舉頭望明月低頭思故鄉','白日依山盡黃河入海流欲窮千里目更上一層樓','春眠不覺曉處處聞啼鳥夜來風雨聲花落知多少']]];

// ---------- 聲音 ----------
let AC,nz,bq,bg;
function audio(){if(AC||!S.snd)return;try{AC=new (window.AudioContext||webkitAudioContext)();const b=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){l=l*.3+(Math.random()*2-1)*.7;d[i]=l}
 nz=b;const s=AC.createBufferSource();s.buffer=b;s.loop=true;bq=AC.createBiquadFilter();bq.type='bandpass';bq.Q.value=.7;bg=AC.createGain();bg.gain.value=0;s.connect(bq).connect(bg).connect(AC.destination);s.start()}catch(e){AC=null}}
const hiss=(v,f)=>{if(AC){bg.gain.setTargetAtTime(S.snd?v:0,AC.currentTime,.035);bq.frequency.setTargetAtTime(f,AC.currentTime,.05)}};
function thud(f=95,v=.5,t=.16){if(!AC||!S.snd)return;const o=AC.createOscillator(),g=AC.createGain(),n=AC.currentTime;o.frequency.setValueAtTime(f,n);o.frequency.exponentialRampToValueAtTime(f*.5,n+t);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+t);o.connect(g).connect(AC.destination);o.start();o.stop(n+t)}
function qin(list){if(!AC||!S.snd)return;list.forEach(([f,t])=>{const N=Math.round(AC.sampleRate/f),b=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<N;i++)d[i]=(Math.random()*2-1)*.5;for(let i=N;i<d.length;i++)d[i]=(d[i-N]+d[i-N+1])*.4985;const s=AC.createBufferSource(),q=AC.createBiquadFilter();q.type='lowpass';q.frequency.value=1500;s.buffer=b;s.connect(q).connect(AC.destination);s.start(AC.currentTime+t)})}

// ---------- 引擎與版面 ----------
let ink;try{ink=new Ink($('pap'))}catch(e){say('這台裝置的瀏覽器不支援仿真筆墨需要的繪圖功能（WebGL2），請改用較新的 Chrome、Safari 或 Edge。');throw e}
const br=new Brush(ink),yan={amt:.85,conc:.95},bowl={d:0};ink.recT=()=>performance.now()-t0;ink.recOn=true;let t0=performance.now();
let autoP=1,autoR=20,cells=[],cs=0,cols=1,rows=1,pw=1,ph=1,dpr=1,pen=1,demoSheet=false,busy=0,cell0=null;
const noGuide=()=>S.tie==='';
function grid(n){if(!n)return[0,0];if(n<=3&&n>1)return[1,n];if(n===1)return[1,1];if(n===4)return[2,2];if(n===5)return[1,5];if(n<=6)return[2,3];if(n<=9)return[3,3];if(n===20)return[4,5];if(n===28)return[4,7];const c=Math.ceil(Math.sqrt(n*.85));return[c,Math.ceil(n/c)]}
function layout(){const D=$('desk').getBoundingClientRect(),W=D.width-22,H=D.height-68,n=[...S.tie].length;[cols,rows]=grid(n);
 if(n===5&&W>H*1.1)[cols,rows]=[3,2];
 if(!n){pw=W;ph=Math.min(H,W*1.25);if(W>H*1.5)pw=H*1.5}else{cs=Math.min(W/(cols+.16),H/(rows+.16));pw=cs*(cols+.16);ph=cs*(rows+.16)}
 pw=Math.floor(pw);ph=Math.floor(ph);dpr=Math.min(devicePixelRatio||1,3);const area=pw*ph*dpr*dpr,mx=innerWidth<900?1.25e6:1.9e6;if(area>mx)dpr*=Math.sqrt(mx/area);
 const st=$('sheet').style;st.width=pw+'px';st.height=ph+'px';st.left=(D.width-pw)/2+'px';st.top=Math.max(12,(D.height-44-ph)/2)+'px';
 const w=Math.round(pw*dpr),h=Math.round(ph*dpr);ink.size(w,h);ink.setPaper(S.paper);$('guide').width=w;$('guide').height=h;cs*=dpr;cells=[];
 if(n){const ox=(w-cols*cs)/2,oy=(h-rows*cs)/2;[...S.tie].forEach((c,i)=>{const k=Math.floor(i/rows),j=i%rows;cells.push({c,z:ZI[c],x:ox+(cols-1-k)*cs,y:oy+j*cs,done:new Set(),err:[],dev:[],ok:false})})}
 const top=Math.max(12,(D.height-44-ph)/2);{const t=top-4,e=$('w1').style;e.width=Math.min(pw*.5,210)+'px';e.left=(D.width-Math.min(pw*.5,210))/2+'px';e.top=t+'px'}
 let ew=0,en=0;for(const C of cells)if(C.z)for(const m of C.z.m)for(let i=2;i<m.length;i+=3)ew+=m[i],en++;
 const unit=n?cs*.84/EM*(en?ew/en:34)*1.32:Math.min(w,h)*.036,sh=Math.min(w,h);pen=PENS.reduce((b,p,i)=>Math.abs(p[1]*sh-unit)<Math.abs(PENS[b][1]*sh-unit)?i:b,0);autoP=pen;autoR=unit;ink.ks=n?clamp(cs/(620*Math.max(1,dpr*.6)),.3,1):1;setPen(pen);
 cell0=null;demoSheet=false;t0=performance.now();guide();desk(D);prog();hideScore()}
function setPen(i){pen=i;br.R=autoR*PENS[i][1]/PENS[autoP][1];[...$('pens').children].forEach((b,k)=>b.setAttribute('aria-pressed',k===i))}
function setInk(i,dip=true){S.ink=i;[...$('inks').children].forEach((b,k)=>b.setAttribute('aria-pressed',k===i));if(dip)fill(1);save()}
function fill(a){const k=INKS[S.ink];br.cin=S.ink===5;br.wet=k[2];const c=br.cin?1:k[1]*lerp(.25,1,yan.conc);br.conc=br.load<.05?c:lerp(br.conc,c,clamp(a*1.4));br.load=clamp(br.load+a)}

// 木桌與毛氈
function desk(D){const c=$('grain'),d=Math.min(devicePixelRatio||1,2),w=c.width=D.width*d,h=c.height=D.height*d,x=c.getContext('2d');const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#9a764d');g.addColorStop(1,'#7c5a38');x.fillStyle=g;x.fillRect(0,0,w,h);
 for(let i=0;i<150;i++){const y=Math.random()*h,a=Math.random();x.strokeStyle=a>.5?`rgba(50,28,12,${.05+a*.10})`:`rgba(255,226,170,${.04+a*.08})`;x.lineWidth=(.5+Math.random()*2.4)*d;x.beginPath();x.moveTo(0,y);for(let k=0;k<=w;k+=w/7)x.lineTo(k,y+Math.sin(k*.004+i*.3)*5*d+Math.random()*2*d);x.stroke()}
 const s=$('sheet').style,m=13*d,X=parseFloat(s.left)*d-m,Y=parseFloat(s.top)*d-m,W=pw*d+m*2,H=ph*d+m*2;x.shadowColor='#0008';x.shadowBlur=9*d;x.shadowOffsetY=4*d;x.fillStyle='#55605c';x.fillRect(X,Y,W,H);x.shadowColor='transparent';x.save();x.beginPath();x.rect(X,Y,W,H);x.clip();
 for(let i=0;i<W*H/(70*d*d);i++){x.fillStyle=Math.random()>.5?'#ffffff14':'#00000018';x.fillRect(X+Math.random()*W,Y+Math.random()*H,(1+Math.random()*3)*d,d*.8)}x.restore()}

const P2={};const path=(c,i)=>(P2[c+i]??=new Path2D(ZI[c].s[i]));
function glyph(x,C,f){x.save();const k=cs*.84/EM;x.translate(C.x+cs*.08,C.y+cs*.08);x.scale(k,-k);x.translate(0,-900);f(k);x.restore()}
let blink=-1;
function guide(){const c=$('guide'),x=c.getContext('2d');x.clearRect(0,0,c.width,c.height);if(noGuide())return;const red=S.paper==='red',L=red?'rgba(90,20,8,':'rgba(178,48,30,';
 for(const C of cells){x.strokeStyle=L+'.55)';x.lineWidth=Math.max(1,dpr);x.strokeRect(C.x,C.y,cs,cs);x.setLineDash([6*dpr,5*dpr]);x.strokeStyle=L+'.30)';x.beginPath();x.moveTo(C.x,C.y);x.lineTo(C.x+cs,C.y+cs);x.moveTo(C.x+cs,C.y);x.lineTo(C.x,C.y+cs);x.moveTo(C.x+cs/2,C.y);x.lineTo(C.x+cs/2,C.y+cs);x.moveTo(C.x,C.y+cs/2);x.lineTo(C.x+cs,C.y+cs/2);x.stroke();x.setLineDash([]);
  if(S.mode==='bei')continue;
  if(C.z)glyph(x,C,k=>{const nx=next(C);C.z.s.forEach((_,i)=>{const hot=!demoSheet&&i===nx&&(!C.ok)&&(cell0?C===cell0:C===cells.find(q=>!q.ok));if(S.mode==='miao'){x.fillStyle=L+(hot?'.34)':'.15)');x.fill(path(C.c,i))}else{x.strokeStyle=L+(hot?'.85)':'.42)');x.lineWidth=1.3*dpr/k;x.stroke(path(C.c,i))}});
    if(nx>=0&&!demoSheet&&!C.ok&&(cell0?C===cell0:C===cells.find(q=>!q.ok))){const m=C.z.m[nx],n=m.length,a=[m[0],m[1]],b=[m[3*Math.min(3,n/3-1)],m[3*Math.min(3,n/3-1)+1]];x.scale(1,-1);x.translate(0,-900);x.fillStyle=L+'.95)';x.beginPath();x.arc(a[0],a[1],30,0,7);x.fill();x.fillStyle=red?'#ffe9c0':'#fff';x.font='700 44px "LXGW WenKai TC",serif';x.textAlign='center';x.textBaseline='middle';x.fillText(nx+1,a[0],a[1]+2);
     const t=Math.atan2(b[1]-a[1],b[0]-a[0]);x.translate(a[0],a[1]);x.rotate(t);x.fillStyle=L+'.95)';x.beginPath();x.moveTo(72,0);x.lineTo(42,-17);x.lineTo(42,17);x.fill()}});
  else{x.font=`400 ${cs*.8}px "LXGW WenKai TC","Kaiti TC",serif`;x.textAlign='center';x.textBaseline='middle';if(S.mode==='miao'){x.fillStyle=L+'.17)';x.fillText(C.c,C.x+cs/2,C.y+cs/2)}else{x.strokeStyle=L+'.42)';x.lineWidth=1.3*dpr;x.strokeText(C.c,C.x+cs/2,C.y+cs/2)}}}}
const next=C=>{if(!C.z)return-1;for(let i=0;i<C.z.m.length;i++)if(!C.done.has(i))return i;return-1};
function prog(){const C=cell0||cells.find(q=>!q.ok);const all=Object.keys(S.done).length;$('prog').textContent=busy?'':noGuide()?'自由揮毫':C&&C.z?`「${C.c}」第 ${Math.min(C.done.size+1,C.z.m.length)}／${C.z.m.length} 筆`+(cells.length>1?`｜第 ${cells.indexOf(C)+1}／${cells.length} 字`:''):C?`「${C.c}」照著描寫`:`這張寫完了｜累計練過 ${all} 字`}

// ---------- 真南人示範 ----------
let tok=0;
const frame=()=>new Promise(r=>requestAnimationFrame(r));
async function demo(list=cells,first=false){const my=++tok;busy=1;hideScore();ink.snap().tag=stat();ink.clear();cells.forEach(C=>{C.done=new Set;C.ok=false});cell0=null;demoSheet=true;guide();prog();
 const rate=calm?30:list.length>6?2.4:list.length>1?1.5:1;const keep=[br.R,S.ink];br.demo=true;br.cin=false;br.wet=.8;br.conc=1;br.load=1;
 for(const C of list){if(!C.z)continue;if(!first||list.length>1)say(`看我寫「${C.c}」，共 ${C.z.m.length} 筆。注意每一筆的起、行、收。`);
  for(let i=0;i<C.z.m.length;i++){const m=C.z.m[i],n=m.length/3,k=cs*.84/EM,ax=C.x+cs*.08,ay=C.y+cs*.08,X=j=>ax+m[j*3]*k,Y=j=>ay+m[j*3+1]*k,W=j=>m[j*3+2]*k*1.04;
   br.R=cs*.05;
   if(br.load<.17){const q=$('yan').getBoundingClientRect(),p=toPx(q.left+q.width*.5,q.top+q.height*.5);if(!calm)await hop(p.x,p.y,my,260/rate);if(my!==tok)return end();br.load=1;rip(yan,.5,.5);if(!calm)await wait(200/rate)}
   if(!calm)await hop(X(0),Y(0),my,170/rate);if(my!==tok)return end();
   br.begin(X(0),Y(0));br.r=W(0)*.5;hand.on=1;
   let j=0,t=0,last=performance.now();
   while(j<n-1){await frame();if(my!==tok)return end();const now=performance.now(),dt=Math.min(40,now-last);last=now;
    let go=dt*cs*.00105*rate*(j<1.2?.45:j>n-2.5?.5:1);
    while(go>0&&j<n-1){const a=Math.floor(j),d=Math.hypot(X(a+1)-X(a),Y(a+1)-Y(a))||1,st=Math.min(go,(a+1-j)*d,2.5*dpr);j=Math.min(n-1,j+st/d+1e-4);go-=st;const q=Math.min(n-2,Math.floor(j)),f=j-q;br.to(lerp(X(q),X(q+1),f),lerp(Y(q),Y(q+1),f),lerp(W(q),W(q+1),f),j>n*.6?.75:.3)}
    hiss(.05,1500+br.r*12);handAt(br.x,br.y)}
   hiss(0,900);if(!calm)await wait(70/rate)}}
 end();function end(){hiss(0,900);br.demo=false;br.R=keep[0];br.load=1;fill(1);hand.on=0;if(my===tok){busy=0;guide();prog();say(first?'換你了。直接在紙上下筆，我會換一張新紙給你；第一筆從紅點開始。':'示範完畢。換你寫，一下筆就會換上新紙。')}}}
async function hop(x,y,my,ms){const a=hand.x,b=hand.y,t=performance.now();hand.on=1;hand.up=1;for(;;){await frame();if(my!==tok)return;const k=clamp((performance.now()-t)/ms),e=k*k*(3-2*k);handAt(lerp(a,x,e),lerp(b,y,e),Math.sin(Math.PI*k)*.8+.02);if(k>=1)break}hand.up=0}
const deskR=()=>$('desk').getBoundingClientRect();
const toPx=(cx,cy)=>{const r=deskR(),s=$('sheet').style;return{x:(cx-r.left-parseFloat(s.left))*ink.w/pw,y:(cy-r.top-parseFloat(s.top))*ink.h/ph}};
const stat=()=>({d:cells.map(C=>({done:[...C.done],err:[...C.err],dev:[...C.dev],ok:C.ok})),demo:demoSheet});
const unstat=t=>{if(!t)return;t.d.forEach((s,i)=>{const C=cells[i];if(C)Object.assign(C,{done:new Set(s.done),err:s.err,dev:s.dev,ok:s.ok})});demoSheet=t.demo;cell0=null;guide();prog()};

// ---------- 手中的筆 ----------
const hand={x:0,y:0,on:0,up:0,lift:0,a:0};
function handAt(x,y,l=0){hand.x=x;hand.y=y;hand.lift=l}
function drawHand(){const c=$('hand'),d=Math.min(devicePixelRatio||1,2),W=innerWidth,H=innerHeight;if(c.width!==Math.round(W*d)||c.height!==Math.round(H*d)){c.width=Math.round(W*d);c.height=Math.round(H*d)}
 const x=c.getContext('2d');hand.a+=((hand.on?1:0)-hand.a)*.3;if(hand.a<.02){if(hand.dr){x.clearRect(0,0,c.width,c.height);hand.dr=0}return}hand.dr=1;
 x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,W,H);const r=deskR(),k=pw/ink.w,px=r.left+parseFloat($('sheet').style.left)+hand.x*k,py=r.top+parseFloat($('sheet').style.top)+hand.y*k,R=clamp(br.R*k,5,34),hair=R*3.5,L=Math.max(150,R*9),up=hand.lift*34;
 const pr=hand.up?0:clamp(br.r/br.R),tx=px+(hand.up?0:br.lx*k),ty=py+(hand.up?0:br.ly*k),ux=.44,uy=-.9,fx=px+ux*hair*(1-.25*pr),fy=py+uy*hair*(1-.25*pr)-up,ex=fx+ux*L,ey=fy+uy*L,nx=-uy,ny=ux;x.globalAlpha=hand.a;
 // 影子
 x.save();x.globalAlpha=hand.a*.22;x.strokeStyle='#1a0f06';x.lineCap='round';x.lineWidth=R*.75;x.filter='none';x.beginPath();x.moveTo(px+4+up*.5,py+3+up*.3);x.lineTo(px+ux*(hair+L)*.95+34+up,py+uy*(hair+L)*.62+22);x.stroke();x.restore();
 // 筆桿
 const q=R*.42,g=x.createLinearGradient(fx-nx*q,fy-ny*q,fx+nx*q,fy+ny*q);g.addColorStop(0,'#6d4a1e');g.addColorStop(.3,'#e2bd79');g.addColorStop(.55,'#c39a55');g.addColorStop(1,'#5a3a16');x.fillStyle=g;x.beginPath();x.moveTo(fx-nx*q,fy-ny*q);x.lineTo(ex-nx*q*.82,ey-ny*q*.82);x.lineTo(ex+nx*q*.82,ey+ny*q*.82);x.lineTo(fx+nx*q,fy+ny*q);x.fill();
 x.strokeStyle='#4a2f1288';x.lineWidth=1.2;for(const t of[.34,.71]){const a=fx+ux*L*t,b=fy+uy*L*t;x.beginPath();x.moveTo(a-nx*q,b-ny*q);x.lineTo(a+nx*q,b+ny*q);x.stroke()}
 x.fillStyle='#231712';x.beginPath();x.moveTo(ex-nx*q,ey-ny*q);x.lineTo(ex+ux*9-nx*q*.7,ey+uy*9-ny*q*.7);x.lineTo(ex+ux*9+nx*q*.7,ey+uy*9+ny*q*.7);x.lineTo(ex+nx*q,ey+ny*q);x.fill();
 const g2=x.createLinearGradient(fx-nx*q,fy-ny*q,fx+nx*q,fy+ny*q);g2.addColorStop(0,'#1c1210');g2.addColorStop(.35,'#7d655a');g2.addColorStop(1,'#120b09');x.fillStyle=g2;x.beginPath();const qq=q*1.14;x.moveTo(fx-nx*qq,fy-ny*qq);x.lineTo(fx+ux*R*1.1-nx*qq,fy+uy*R*1.1-ny*qq);x.lineTo(fx+ux*R*1.1+nx*qq,fy+uy*R*1.1+ny*qq);x.lineTo(fx+nx*qq,fy+ny*qq);x.fill();
 // 筆毛
 const bx=lerp(fx,px,.55),by=lerp(fy,py-up,.55),bw=R*(.78+.35*pr),tyy=ty-up,dark=br.cin?'#8e2716':br.conc>.4?'#161314':'#6d675f',g3=x.createLinearGradient(fx,fy,tx,tyy);g3.addColorStop(0,'#e9dcc0');g3.addColorStop(clamp(.55-br.load*.4,.1,.6),'#a5967b');g3.addColorStop(clamp(.75-br.load*.4,.3,.8),br.load>.02||br.conc>.1?dark:'#c9bb9d');g3.addColorStop(1,dark);
 x.fillStyle=g3;x.beginPath();x.moveTo(fx-nx*q,fy-ny*q);x.bezierCurveTo(bx-nx*bw,by-ny*bw,px-nx*bw*.7,py-up-ny*bw*.7,tx,tyy);x.bezierCurveTo(px+nx*bw*.7,py-up+ny*bw*.7,bx+nx*bw,by+ny*bw,fx+nx*q,fy+ny*q);x.fill();
 x.strokeStyle='#00000030';x.lineWidth=.7;for(let i=-2;i<3;i++){x.beginPath();x.moveTo(fx+nx*q*i*.35,fy+ny*q*i*.35);x.quadraticCurveTo(bx+nx*bw*i*.3,by+ny*bw*i*.3,tx,tyy);x.stroke()}
 x.strokeStyle='#ffffff4a';x.lineWidth=R*.1;x.beginPath();x.moveTo(fx-nx*q*.4,fy-ny*q*.4);x.quadraticCurveTo(bx-nx*bw*.42,by-ny*bw*.42,lerp(bx,px,.6)-nx*bw*.25,lerp(by,py-up,.6)-ny*bw*.25);x.stroke();x.globalAlpha=1}

// ---------- 硯台、水盂 ----------
const rips=[];function rip(o,x,y){rips.push({o,x,y,t:performance.now()})}
function speck(x,w,n,a,b){for(let i=0;i<n;i++){x.fillStyle=Math.random()>.5?a:b;x.fillRect(Math.random()*w,Math.random()*w,1+Math.random()*1.6,1)}}
const base={};
function stone(n){if(base[n])return base[n];const c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d'),m=n/2;x.shadowColor='#000b';x.shadowBlur=n*.05;x.shadowOffsetY=n*.03;
 const g=x.createRadialGradient(m*.7,m*.6,n*.05,m,m,n*.5);g.addColorStop(0,'#6b6a6b');g.addColorStop(.7,'#3d3c3f');g.addColorStop(1,'#232225');x.fillStyle=g;x.beginPath();x.arc(m,m*.97,n*.45,0,7);x.fill();x.shadowColor='transparent';x.save();x.clip();speck(x,n,n*n/30,'#ffffff12','#0000002a');x.restore();
 x.lineWidth=n*.012;x.strokeStyle='#97949488';x.beginPath();x.arc(m,m*.97,n*.435,3.5,5.3);x.stroke();const g2=x.createRadialGradient(m,m*1.12,n*.1,m,m,n*.35);g2.addColorStop(0,'#3b3a3c');g2.addColorStop(.85,'#2a292b');g2.addColorStop(1,'#111');x.fillStyle=g2;x.beginPath();x.arc(m,m*.97,n*.345,0,7);x.fill();x.strokeStyle='#aaa5a53a';x.lineWidth=n*.008;x.beginPath();x.arc(m,m*.97,n*.345,.4,2.6);x.stroke();return base[n]=c}
function pool(x,n,o){const m=n/2,cy=m*.97,r=n*.335*Math.sqrt(clamp(o.amt*.85+.12)),c=o.conc,now=performance.now();x.save();x.beginPath();x.arc(m,cy,r,0,7);x.clip();const a=lerp(.25,1,c);x.fillStyle=`rgba(9,8,11,${a})`;x.fillRect(0,0,n,n);
 const g=x.createLinearGradient(m-r,cy-r,m+r*.5,cy+r);g.addColorStop(0,'rgba(215,220,232,.42)');g.addColorStop(.33,'rgba(140,148,165,.08)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,n,n);
 x.fillStyle='rgba(240,243,250,.34)';x.beginPath();x.ellipse(m-r*.42,cy-r*.5,r*.24,r*.09,-.7,0,7);x.fill();waves(x,n,o,now,'rgba(200,206,220,');x.restore();x.strokeStyle='rgba(190,190,200,.28)';x.lineWidth=n*.006;x.beginPath();x.arc(m,cy,r,0,7);x.stroke()}
function waves(x,n,o,now,col){for(const p of rips)if(p.o===o){const t=(now-p.t)/900;if(t<1)for(let i=0;i<3;i++){const q=t-i*.14;if(q>0){x.strokeStyle=col+(.38*(1-t)).toFixed(3)+')';x.lineWidth=n*.009;x.beginPath();x.ellipse(p.x*n,p.y*n,q*n*.36,q*n*.34,0,0,7);x.stroke()}}}}
function bowlDraw(x,n){const m=n/2,k=n;x.save();x.shadowColor='#000a';x.shadowBlur=n*.05;x.shadowOffsetY=n*.03;let g=x.createRadialGradient(m*.75,m*.65,n*.1,m,m,n*.45);g.addColorStop(0,'#f6faf6');g.addColorStop(.75,'#cfdcd6');g.addColorStop(1,'#93a8a2');x.fillStyle=g;x.beginPath();x.arc(m,m*.97,n*.43,0,7);x.fill();x.restore();
 x.strokeStyle='#33566f';x.lineWidth=n*.012;x.beginPath();x.arc(m,m*.97,n*.395,0,7);x.stroke();x.lineWidth=n*.007;for(let i=0;i<16;i++){const a=i*Math.PI/8;x.beginPath();x.arc(m+Math.cos(a)*n*.415,m*.97+Math.sin(a)*n*.415,n*.012,0,7);x.stroke()}
 x.save();x.beginPath();x.arc(m,m*.97,n*.345,0,7);x.clip();g=x.createRadialGradient(m,m,n*.05,m,m,n*.35);const d=bowl.d;g.addColorStop(0,`rgb(${lerp(214,70,d)},${lerp(230,70,d)},${lerp(226,74,d)})`);g.addColorStop(1,`rgb(${lerp(150,36,d)},${lerp(176,36,d)},${lerp(174,40,d)})`);x.fillStyle=g;x.fillRect(0,0,k,k);x.fillStyle='#ffffff8c';x.beginPath();x.ellipse(m*.72,m*.66,n*.09,n*.033,-.7,0,7);x.fill();waves(x,n,bowl,performance.now(),'rgba(255,255,255,');x.restore()}
let trayT=0;
function tray(force){const n=performance.now();while(rips.length&&n-rips[0].t>950)rips.shift(),force=1;if(!force&&!rips.length&&n-trayT<400)return;trayT=n;
 for(const[id,f]of[['yan',(x,w)=>{x.drawImage(stone(w),0,0);pool(x,w,yan)}],['shui',bowlDraw]]){const c=$(id),w=Math.round(c.clientWidth*Math.min(devicePixelRatio||1,2))||200;if(c.width!==w)c.width=c.height=w;const x=c.getContext('2d');x.clearRect(0,0,w,w);f(x,w)}
 const g=$('gauge').firstChild;g.style.width=br.load*100+'%';g.style.background=br.cin?'#cf5038':br.conc<.3?'#b9c5c2':'#e9dec6'}
function hold(id,tick,out){const el=$(id);let on=0,t;const loc=e=>{const r=el.getBoundingClientRect();return[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]};let last=[.5,.5],was=0;
 const go=()=>{if(!on)return;tick(last);t=setTimeout(go,70)};
 el.addEventListener('pointerdown',e=>{e.preventDefault();audio();stopDemo();el.setPointerCapture(e.pointerId);on=1;was=0;last=loc(e);hand.on=1;hand.up=1;mv(e);rip(id==='yan'?yan:bowl,...last);go()});
 const mv=e=>{const p=toPx(e.clientX,e.clientY);handAt(p.x,p.y,0)};
 el.addEventListener('pointermove',e=>{if(!on)return;const p=loc(e);mv(e);if(Math.hypot(p[0]-last[0],p[1]-last[1])>.09)rip(id==='yan'?yan:bowl,...p);last=p;const o=Math.hypot(p[0]-.5,p[1]-.49)>.36;if(o&&!was&&out)out();was=o});
 const off=()=>{if(on){on=0;clearTimeout(t);hand.on=0;hand.up=0;hiss(0,900);tray(1)}};el.addEventListener('pointerup',off);el.addEventListener('pointercancel',off);
 el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();for(let i=0;i<8;i++)tick([.5,.5]);tray(1)}})}
hold('yan',p=>{if(Math.hypot(p[0]-.5,p[1]-.49)>.36)return;if(S.ink!==5&&yan.amt<.05){say('硯台快乾了。按「磨墨」加點水，再磨一池。');return}const b=br.load;fill(.1);if(S.ink!==5)yan.amt=clamp(yan.amt-(br.load-b)*.045);hiss(.012,500)},()=>{br.load*=.72;hiss(.05,2100);setTimeout(()=>hiss(0,900),120);say('逼墨：在硯邊刮掉多餘的墨，筆鋒就收攏了。')});
hold('shui',()=>{const g=br.conc*br.load;br.conc*=.8;br.load=clamp(lerp(br.load,.55,.2));br.cin=false;br.wet=1;bowl.d=clamp(bowl.d+g*.02);hiss(.025,700);if(br.conc<.06)say('筆洗乾淨了，現在筆上是清水。直接寫是水痕，蘸一點墨就成淡墨。')},()=>{br.load*=.6});

// ---------- 下筆 ----------
let act=null,pts=[],raw=[],lastMove=0;
const pad=$('sheet');
function stopDemo(){if(busy){tok++;busy=0;hand.on=0;hiss(0,900);br.demo=false;setPen(pen);demoSheet=true}}
function fresh(anim=true){hideScore();ink.snap().tag=stat();ink.undoS[ink.undoS.length-1].old=ink.rec;ink.clear();cells.forEach(C=>{C.done=new Set;C.err=[];C.dev=[];C.ok=false});cell0=null;demoSheet=false;t0=performance.now();guide();prog();if(anim){pad.classList.remove('swap');void pad.offsetWidth;pad.classList.add('swap')}hiss(.06,3000);setTimeout(()=>hiss(0,900),260)}
let sealing=null;
pad.addEventListener('pointerdown',e=>{if(act!==null||e.button>0)return;if(e.target.closest('#score'))return;e.preventDefault();audio();stopReplay();if(busy)stopDemo();const p=toPx(e.clientX,e.clientY);
 if(sealing){doSeal(p);return}
 if(demoSheet){fresh(false);say(S.mode==='miao'?'新紙鋪好了。從紅點起筆，順著箭頭走。':'新紙鋪好了，慢慢寫。')}
 hideScore();try{pad.setPointerCapture(e.pointerId)}catch(_){}act=e.pointerId;ink.snap().tag=stat();br.begin(p.x,p.y);pts=[p];raw=[[p.x,p.y]];pad._t=performance.now();lastMove=pad._t;pad._pen=e.pointerType==='pen';pad._w=0;pad._n=0;hand.on=1;hand.up=0;handAt(p.x,p.y);if(br.load<.02)toast('筆乾了，去硯台蘸墨')});
pad.addEventListener('pointermove',e=>{if(act===null){if(e.pointerType==='mouse'&&!busy){const p=toPx(e.clientX,e.clientY);hand.on=1;hand.up=1;handAt(p.x,p.y,.25)}return}if(e.pointerId!==act)return;e.preventDefault();
 const list=e.getCoalescedEvents?.()||[];for(const v of list.length?list:[e]){const q=toPx(v.clientX,v.clientY),l=pts[pts.length-1],a=.62,p={x:lerp(l.x,q.x,a),y:lerp(l.y,q.y,a)},now=v.timeStamp||performance.now(),dt=Math.max(4,now-(pad._lt||now-8));pad._lt=now;const d=Math.hypot(p.x-l.x,p.y-l.y);if(d<.4)continue;
  lastMove=performance.now();const sp=d/dt/(Math.max(br.R,6*dpr)*.05),age=lastMove-pad._t;let t;
  if(pad._pen&&v.pressure>0){const tilt=Math.hypot(v.tiltX||0,v.tiltY||0)/90;t=Math.pow(v.pressure,.75)*1.15+Math.max(0,tilt-.45)*.6}else t=clamp(.9-sp*.36,.24,1)*Math.min(1,.34+age/300);
  const rt=br.R*(.1+.9*clamp(t,0,1.15));pts.push(p);raw.push([p.x,p.y]);const n=pts.length;
  if(n===2)br.to((pts[0].x+p.x)/2,(pts[0].y+p.y)/2,rt,sp*.5);else{const A=pts[n-3],B=pts[n-2],m0=[(A.x+B.x)/2,(A.y+B.y)/2],m1=[(B.x+p.x)/2,(B.y+p.y)/2],N=Math.max(2,Math.ceil(d/(4*dpr)));for(let i=1;i<=N;i++){const k=i/N,u=1-k;br.to(u*u*m0[0]+2*u*k*B.x+k*k*m1[0],u*u*m0[1]+2*u*k*B.y+k*k*m1[1],rt,sp*.5)}}
  pad._w+=br.r;pad._n++;hiss(clamp(.02+sp*.05,0,.11),1300+sp*900)}handAt(br.x,br.y)});
const up=e=>{if(e.pointerId!==act)return;act=null;pad._lt=0;const l=pts[pts.length-1];if(pts.length>1&&performance.now()-lastMove<60)br.to(l.x,l.y,br.r,br.sp),br.lift();else if(pts.length===1)for(let i=0;i<4;i++)br.hold(50);hand.on=e.pointerType==='mouse'?1:0;hand.up=1;hiss(0,900);judge()};
pad.addEventListener('pointerup',up);pad.addEventListener('pointercancel',up);pad.addEventListener('pointerleave',()=>{if(act===null&&!busy)hand.on=0});
pad.addEventListener('touchstart',e=>{if(!e.target.closest('#score'))e.preventDefault()},{passive:false});

// ---------- 講評 ----------
function samp(p,n){const L=[0];for(let i=1;i<p.length;i++)L.push(L[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));const T=L[L.length-1]||1,o=[];let j=0;for(let i=0;i<n;i++){const t=T*i/(n-1);while(j<p.length-2&&L[j+1]<t)j++;const k=p.length<2?0:clamp((t-L[j])/((L[j+1]-L[j])||1)),b=p[Math.min(j+1,p.length-1)];o.push([lerp(p[j][0],b[0],k),lerp(p[j][1],b[1],k)])}return o}
const med=(C,i)=>{const m=C.z.m[i],o=[];for(let k=0;k<m.length;k+=3)o.push([m[k],m[k+1]]);return o};
const dist=(a,b)=>a.reduce((s,p,i)=>s+Math.hypot(p[0]-b[i][0],p[1]-b[i][1]),0)/a.length;
const pick=a=>a[Math.random()*a.length|0];
function judge(){if(noGuide()||br.cin){return}const mid=raw[raw.length>>1],C=cells.find(c=>mid[0]>=c.x&&mid[0]<c.x+cs&&mid[1]>=c.y&&mid[1]<c.y+cs);if(!C)return;if(!C.z){say(`「${C.c}」我沒有筆順資料，先照著紅字描，我不打分數。`);return}
 if(C.ok)return;cell0=C;const k=cs*.84/EM,u=samp(raw.map(p=>[(p[0]-C.x-cs*.08)/k,(p[1]-C.y-cs*.08)/k]),16),nx=next(C);let best=-1,bd=1e9,rev=false;
 for(let i=0;i<C.z.m.length;i++){if(C.done.has(i))continue;const m=samp(med(C,i),16),d=dist(u,m)+(i===nx?0:28),r=dist([...u].reverse(),m)+45;if(d<bd)bd=d,best=i,rev=false;if(r<bd)bd=r,best=i,rev=true}
 const num=C.done.size+1;
 if(bd>185){say(`這一筆離範字有點遠。看紅點：第 ${nx+1} 筆從那裡起筆。不滿意可以按「復原」。`);C.err.push('位置');prog();return}
 const first=C.done.size===0;if(first)C.last=-9;C.dev.push(bd);
 const w=pad._n?pad._w/pad._n/k:0,m=C.z.m[best],ew=m.filter((_,i)=>i%3===2).reduce((a,b)=>a+b,0)/(m.length/3);
 if(rev){C.err.push('方向');say(`第 ${best+1} 筆方向反了，要從另一頭起筆。`)}
 else if(best!==nx&&best!==C.last+1){C.err.push('筆順');say(`筆順要留意：你先寫了第 ${best+1} 筆，應該先寫第 ${nx+1} 筆。`)}
 else if(w<ew*.5)say(`第 ${num} 筆位置對了，但太輕。慢一點，把筆按下去。`);
 else if(w>ew*1.8)say(`第 ${num} 筆位置對了，但太重。筆提起來一點。`);
 else if(bd<55)say(pick([`第 ${num} 筆很穩！`,`第 ${num} 筆，到位。`,`好，第 ${num} 筆有筋骨。`]));
 else say(pick([`第 ${num} 筆可以，再靠近中線一點更好。`,`第 ${num} 筆過關。收筆再停一下。`]));
 C.done.add(best);C.last=best;
 if(br.load<.14)say($('msg').textContent+' 墨快沒了，記得蘸墨。');
 if(C.done.size===C.z.m.length)finish(C);else{guide();prog()}}
function finish(C){C.ok=true;cell0=null;ink.flush();const n=96,a=ink.read(C.x,C.y,cs,cs,n),mk=w=>{const c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d',{willReadFrequently:true});x.setTransform(n/cs,0,0,n/cs,-C.x*n/cs,-C.y*n/cs);glyph(x,C,()=>{x.lineJoin='round';x.lineWidth=w;C.z.s.forEach((_,i)=>{x.fill(path(C.c,i));if(w)x.stroke(path(C.c,i))})});const d=x.getImageData(0,0,n,n).data;return i=>d[i*4+3]>110};
 const T=mk(0),F=mk(46);let t=0,h=0,k=0,o=0;for(let i=0;i<n*n;i++){const v=a[i]>.16;if(T(i)){t++;if(v)h++}if(v){k++;if(!F(i))o++}}
 const cov=h/Math.max(t,1),out=o/Math.max(k,1),avg=C.dev.reduce((s,v)=>s+v,0)/Math.max(1,C.dev.length);
 const s={形:clamp(1.08-avg/190),筆順:clamp(1-C.err.length/C.z.m.length),飽滿:clamp(cov*1.12),乾淨:clamp(1-out*2.6)},sum=Math.round((s.形*.35+s.筆順*.25+s.飽滿*.25+s.乾淨*.15)*100);
 const low=Object.entries(s).sort((a,b)=>a[1]-b[1])[0][0],tip={形:'字的位置還有點飄。先看米字格的中線，再下筆。',筆順:'筆順再熟一點。按「示範」看我寫一次，跟著數筆畫。',飽滿:'筆畫偏瘦。慢下來，把筆腹按進紙裡。',乾淨:'墨跑出範字了。換小一號的筆，或先在硯邊逼墨。'}[low];
 const old=S.done[C.c]||0;S.done[C.c]=Math.max(old,sum);const ok=save();guide();prog();qin([[196,0],[262,.16],[294,.32]]);
 const left=cells.filter(c=>!c.ok).length;say(sum>=85?`「${C.c}」寫得好！${left?'下一個字。':'可以蓋印了。'}`:`「${C.c}」寫完了。${tip}`);
 if(left)return;const b=$('score');b.hidden=false;$('ex').hidden=$('prog').hidden=true;b.textContent='';const H=document.createElement('h2');H.textContent=`「${C.c}」${sum} 分`+(old?`，過去最佳 ${old} 分`:'');b.append(H);
 for(const q in s){const r=document.createElement('div');r.className='bar';r.innerHTML='<span></span><i><b></b></i><span></span>';r.children[0].textContent=q;r.children[1].firstChild.style.width=s[q]*100+'%';r.children[2].textContent=Math.round(s[q]*100);b.append(r)}
 const p=document.createElement('p');p.textContent=(Math.min(...Object.values(s))>=.85?'四項都穩，可以換「背寫」挑戰。':tip)+' 分數只比對範字的位置與墨跡，不是書法好壞的定論。'+(ok?'':'（這台裝置無法保存紀錄）');const R=document.createElement('div');R.className='row';
 for(const[t,f,q]of[['蓋印',seal0],['再寫一張',()=>{fresh();say('再來一張，這次慢一點。')},1],['看看作品',hideScore,1]]){const B=document.createElement('button');B.className='btn'+(q?' q':'');B.textContent=t;B.onclick=f;R.append(B)}b.append(p,R)}
function hideScore(){$('score').hidden=true;if($('ex'))$('ex').hidden=$('prog').hidden=false}

// ---------- 印章 ----------
async function yinTex(){const c=document.createElement('canvas'),n=c.width=c.height=256,x=c.getContext('2d'),T=[...S.yin].slice(0,4);try{await document.fonts.load('700 100px "LXGW WenKai TC"',S.yin)}catch(e){}
 x.fillStyle='#000';x.fillRect(0,0,n,n);x.fillStyle='#fff';x.beginPath();x.roundRect?x.roundRect(8,8,n-16,n-16,20):x.rect(8,8,n-16,n-16);x.fill();for(let i=0;i<16;i++){x.fillStyle='#000';const a=Math.random()*n,e=Math.random()>.5;x.beginPath();x.arc(e?a:(Math.random()>.5?6:n-6),e?(Math.random()>.5?6:n-6):a,2+Math.random()*6,0,7);x.fill()}
 x.fillStyle='#000';x.textAlign='center';x.textBaseline='middle';const k=T.length,put=(t,cx,cy,w,h)=>{x.save();x.translate(cx,cy);x.scale(w/100,h/100);x.font='700 104px "LXGW WenKai TC","Kaiti TC",serif';x.fillText(t,0,4);x.restore()};
 if(k===1)put(T[0],128,128,205,205);else if(k===2){put(T[0],128,72,180,102);put(T[1],128,182,180,102)}else if(k===3){put(T[0],183,72,100,102);put(T[1],183,182,100,102);put(T[2],74,128,98,205)}else{put(T[0],183,72,100,102);put(T[1],183,182,100,102);put(T[2],73,72,100,102);put(T[3],73,182,100,102)}return c}
async function seal0(){stopDemo();hideScore();sealing=await yinTex();say('印泥蘸好了。在紙上點一下，印就蓋在那裡；通常蓋在左下角。')}
function doSeal(p){ink.snap().tag=stat();ink.undoS[ink.undoS.length-1].tag=stat();const s=Math.round(Math.min(ink.w,ink.h)*(cells.length>1?.13:.15));ink.seal(sealing,p.x,p.y,s);ink.wet=Math.max(ink.wet,performance.now()+200);sealing=null;demoSheet=false;thud(90,.7,.2);navigator.vibrate?.(30);say('好印！按「裝裱」，把它掛起來。');if(cells.length)guide()}

// ---------- 回放 ----------
let rp=0;function stopReplay(){rp++;ink.recOn=true}
async function replay(){stopDemo();if(!ink.rec.length){toast('紙上還沒有字');return}hideScore();const my=++rp,R=ink.rec;ink.snap().tag=stat();ink.undoS[ink.undoS.length-1].old=R;ink.clear();ink.recOn=false;say('照你剛才的筆順和快慢，重寫一次。');
 const T=[];let t=0,l=R[0][0];for(const r of R){t+=clamp(r[0]-l,0,350);l=r[0];T.push(t)}const s=performance.now(),v=Math.max(1.3,t/15000);let i=0;
 while(i<R.length){await frame();if(my!==rp){break}const n=(performance.now()-s)*v;while(i<R.length&&T[i]<=n)ink.stamp(R[i++][1])}
 while(i<R.length)ink.stamp(R[i++][1]);ink.rec=R;if(my===rp){ink.recOn=true;say('回放完了。看看哪一筆停頓最久，那就是要多練的地方。')}}

// ---------- 視窗 ----------
const D=$('dlg');let onClose=null;function open(t,f){stopDemo();$('dt').textContent=t;const b=$('db');b.textContent='';f(b);D.showModal();D.scrollTop=0}
$('dx').onclick=()=>D.close();D.addEventListener('click',e=>{if(e.target===D)D.close()});D.addEventListener('close',()=>{onClose?.();onClose=null});
const el=(t,p={},...k)=>{const e=Object.assign(document.createElement(t),p);e.append(...k);return e};
const chips=(list,on,f)=>el('div',{className:'chips'},...list.map(([v,n,d])=>{const b=el('button',{type:'button'},n);if(d)b.append(el('small',{},d));b.setAttribute('aria-pressed',v===on);b.onclick=()=>f(v);return b}));
function pickTie(t){S.tie=t;save();D.close();if(S.ink===5)setInk(1,false);br.load=0;fill(1);layout();say(t?`臨「${t.length>7?t.slice(0,5)+'…':t}」。按「示範」看我寫，或直接下筆。`:'自由揮毫。寫字、畫竹子、畫山水都行，我不打分數。')}
function tieDlg(){open('選一幅帖',b=>{const i=el('input',{type:'text',id:'mytie',maxLength:28,placeholder:'輸入想練的字，最多 28 字'}),go=el('button',{className:'btn'},'用這些字');i.setAttribute('aria-label','想練的字');go.onclick=()=>{const t=i.value.replace(/[^\p{Script=Han}]/gu,'');if(!t){toast('請輸入中文字');return}pickTie(t)};
 b.append(el('h3',{},'怎麼練'),chips([['miao','描紅','照紅字寫'],['gou','雙鉤','只看外框'],['bei','背寫','只有格子']],S.mode,v=>{S.mode=v;save();guide();D.close();toast('已換成'+{miao:'描紅',gou:'雙鉤',bei:'背寫'}[v])}),el('h3',{},'自己出字'),i,el('p',{className:'note'},`字庫有 ${Object.keys(ZI).length} 字附筆順、示範與講評；其他字可以描寫，但沒有示範和分數。`),el('div',{className:'row'},go,Object.assign(el('button',{className:'btn q'},'空白紙自由寫'),{onclick:()=>pickTie('')})));
 for(const[n,l]of TIES)b.append(el('h3',{},n),chips(l.map(t=>[t,t.length>12?t.slice(0,5)+'……':t,S.done[t]?`最佳 ${S.done[t]} 分`:'']),S.tie,pickTie))})}
function papDlg(){open('選紙',b=>b.append(chips(Object.entries(PAPERS).map(([k,p])=>[k,p.n,p.d]),S.paper,v=>{S.paper=v;save();D.close();fresh();ink.setPaper(v);guide();say(`換上${PAPERS[v].n}：${PAPERS[v].d}。`)}),el('h3',{},'印章刻什麼字'),(()=>{const i=el('input',{type:'text',id:'yin',maxLength:4,value:S.yin});i.setAttribute('aria-label','印章文字，最多四字');i.onchange=()=>{S.yin=i.value.trim().slice(0,4)||'真南人';save()};return i})(),el('p',{className:'note'},'一到四個字，蓋印時就會用這枚印。')))}
function moDlg(){open('磨墨',b=>{const c=el('canvas',{id:'mcv',width:560,height:560}),n=el('p',{className:'note'}),st=(v)=>{n.textContent=`墨池 ${Math.round(yan.amt*100)}%，濃度 ${Math.round(yan.conc*100)}%。`+(v||'')};let a=null,px=280,py=300,on=0,sp=0;st('按「加清水」，再按住墨條慢慢畫圈。');
 const draw=()=>{const x=c.getContext('2d');x.clearRect(0,0,560,560);x.drawImage(stone(560),0,0);pool(x,560,yan);x.save();x.translate(px,py);x.rotate(-.5);x.shadowColor='#000a';x.shadowBlur=18;x.shadowOffsetX=10;x.shadowOffsetY=12;const g=x.createLinearGradient(-38,0,38,0);g.addColorStop(0,'#17161a');g.addColorStop(.35,'#4b4850');g.addColorStop(1,'#0e0d10');x.fillStyle=g;x.fillRect(-36,-190,72,200);x.shadowColor='transparent';x.strokeStyle='#c19a4a';x.lineWidth=3;x.strokeRect(-27,-178,54,150);x.fillStyle='#d2ab58';x.font='700 38px "LXGW WenKai TC",serif';x.textAlign='center';['真','南','墨'].forEach((t,i)=>x.fillText(t,0,-136+i*44));x.restore()};
 const pos=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)/r.width*560,(e.clientY-r.top)/r.height*560]};
 c.onpointerdown=e=>{e.preventDefault();audio();c.setPointerCapture(e.pointerId);on=1;a=null;c.onpointermove(e)};
 c.onpointermove=e=>{if(!on)return;let[x,y]=pos(e);let dx=x-280,dy=y-272,d=Math.hypot(dx,dy),m=130;if(d>m){dx*=m/d;dy*=m/d}px=280+dx;py=272+dy;const t=Math.atan2(dy,dx);if(a!==null&&d>25){let q=t-a;if(q>Math.PI)q-=6.283;if(q<-Math.PI)q+=6.283;q=Math.abs(q);sp=lerp(sp,q,.3);if(yan.amt>.03)yan.conc=clamp(yan.conc+q*.0068/(yan.amt+.25)*.6);hiss(clamp(.03+q*.35,0,.12),620);if(Math.random()<.12)rip(yan,px/560,py/560);st(yan.conc>.97?'夠濃了，可以寫字。':yan.conc<.4?'還很淡，繼續磨。':'墨色漸濃，不急。')}a=t};
 c.onpointerup=c.onpointercancel=()=>{on=0;a=null;hiss(0,900)};let run=1;const lp=()=>{if(!run)return;draw();requestAnimationFrame(lp)};lp();onClose=()=>{run=0;hiss(0,900);fill(1);tray(1)};
 b.append(c,n,el('div',{className:'row'},Object.assign(el('button',{className:'btn q'},'加清水'),{onclick:()=>{const o=yan.amt;yan.amt=clamp(o+.35);yan.conc*=o/Math.max(yan.amt,.01);rip(yan,.5,.5);st('水加好了，開始磨。')}}),Object.assign(el('button',{className:'btn q'},'請真南人幫我磨好'),{onclick:()=>{yan.amt=1;yan.conc=1;st('磨好了。');thud(140,.2,.1)}}),Object.assign(el('button',{className:'btn'},'去寫字'),{onclick:()=>D.close()})))})}

// 掛軸
function mount(){const pc=document.createElement('canvas');pc.width=ink.w;pc.height=ink.h;ink.flush();ink.show();pc.getContext('2d').drawImage(ink.cv,0,0);
 const w=ink.w,h=ink.h,m=w*.085,T=Math.max(h*.24,w*.26),B=T*.78,W=w+m*2+w*.17,H=h+T+B+w*.16,c=document.createElement('canvas'),k=Math.min(1,1800/Math.max(W,H));c.width=W*k;c.height=H*k;const x=c.getContext('2d');x.scale(k,k);
 let g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#e6dcc8');g.addColorStop(1,'#cfc2a8');x.fillStyle=g;x.fillRect(0,0,W,H);const X=(W-w-m*2)/2,Y=w*.07,sw=w+m*2,sh=T+h+B;
 x.strokeStyle='#6b4a2e';x.lineWidth=w*.005;x.beginPath();x.moveTo(X+sw*.3,Y);x.lineTo(W/2,w*.012);x.lineTo(X+sw*.7,Y);x.stroke();x.save();x.shadowColor='#3a260f88';x.shadowBlur=w*.04;x.shadowOffsetX=w*.012;x.shadowOffsetY=w*.022;x.fillStyle='#46586a';x.fillRect(X,Y,sw,sh);x.restore();
 x.save();x.beginPath();x.rect(X,Y,sw,sh);x.clip();const u=w*.052;x.strokeStyle='#8fa0ad40';x.lineWidth=w*.0022;for(let j=0,y=Y;y<Y+sh+u;y+=u*.86,j++)for(let i=X-u;i<X+sw+u;i+=u){const q=i+(j%2)*u/2;x.beginPath();x.arc(q,y,u*.34,0,7);x.moveTo(q+u*.17,y);x.arc(q,y,u*.17,0,7);x.stroke()}
 x.fillStyle='#d9cba8';for(const q of[.33,.64])x.fillRect(X+sw*q,Y,sw*.03,T*.86);x.restore();
 x.fillStyle='#b99b5e';x.fillRect(X+m-w*.008,Y+T-w*.008,w*1.016,h+w*.016);x.drawImage(pc,X+m,Y+T);
 const rod=(y,r,e)=>{const q=x.createLinearGradient(0,y-r,0,y+r);q.addColorStop(0,'#3a2115');q.addColorStop(.35,'#a06c43');q.addColorStop(1,'#2a160d');x.fillStyle=q;x.fillRect(X-e,y-r,sw+e*2,r*2);x.fillStyle='#1d100a';x.fillRect(X-e-r*.7,y-r*1.25,r*1.4,r*2.5);x.fillRect(X+sw+e-r*.7,y-r*1.25,r*1.4,r*2.5)};rod(Y,w*.012,0);rod(Y+sh,w*.024,w*.03);return c}
let DL=null;(async()=>{try{DL=await window.claude?.use?.('downloads')}catch(e){}})();
function mountDlg(){open('裝裱成掛軸',b=>{const c=mount();c.id='scroll';const row=el('div',{className:'row'}),keep=el('button',{className:'btn'},'掛上作品牆');
 keep.onclick=()=>{const t=document.createElement('canvas'),k=420/Math.max(c.width,c.height);t.width=c.width*k;t.height=c.height*k;t.getContext('2d').drawImage(c,0,0,t.width,t.height);const d=new Date();S.wall.unshift({i:t.toDataURL('image/jpeg',.82),t:`${d.getMonth()+1}月${d.getDate()}日`,n:S.tie.slice(0,7)||'自由揮毫'});S.wall=S.wall.slice(0,24);if(save()){toast('已掛上作品牆');keep.disabled=true}else{S.wall.shift();toast('空間不足，請先取下幾幅')}wall()};row.append(keep);
 const s=el('button',{className:'btn q'},'存成圖片');s.onclick=()=>c.toBlob(async f=>{try{if(DL)await DL.save({filename:'真南人練墨坊.png',data:f});else{const a=el('a',{href:URL.createObjectURL(f),download:'真南人練墨坊.png'});a.click()}}catch(e){toast('沒有存檔')}},'image/png');if(DL||!window.claude)row.append(s);
 const W=el('div',{id:'wall'});const wall=()=>{W.textContent='';S.wall.forEach((p,i)=>{const f=el('figure',{},el('img',{src:p.i,alt:`作品：${p.n}`}),el('figcaption',{className:'note'},`${p.n}　${p.t}`)),x=el('button',{},'取下');x.onclick=()=>{if(x.dataset.a){S.wall.splice(i,1);save();wall()}else{x.dataset.a=1;x.textContent='確定取下？'}};f.append(x);W.append(f)});if(!S.wall.length)W.append(el('p',{className:'note'},'還沒有作品。把滿意的掛上來，只存在這台裝置。'))};wall();b.append(c,row,el('h3',{},'作品牆'),W)})}

// ---------- 按鈕 ----------
const I={bell:'M5 4h14v16H5zM8 8h8M8 12h8M8 16h5',pap:'M6 3h9l4 4v14H6zM15 3v4h4',play:'M7 4l12 8-12 8z',undo:'M9 7L4 12l5 5M4 12h10a5 5 0 010 10h-2',mo:'M12 21a8 8 0 100-16 8 8 0 000 16zM12 13L17 2',seal:'M8 3h8v7l2 3v4H6v-4l2-3zM5 21h14',frame:'M4 4h16M6 4v16M18 4v16M3 20h18M9 8h6v8H9z',new:'M12 5v14M5 12h14',re:'M4 12a8 8 0 1014-5.3M18 3v4h-4',snd:'M4 10v4h4l5 4V6L8 10zM16 9a4 4 0 010 6'};
const ACT=[['選帖','bell',tieDlg],['選紙','pap',papDlg],['磨墨','mo',moDlg],['示範','play',()=>{audio();if(busy){stopDemo();say('好，換你寫。');guide();prog();return}if(!cells.some(C=>C.z)){toast('這張紙沒有可示範的字');return}stopReplay();demo()}],['復原','undo',()=>{stopDemo();stopReplay();const u=ink.undo();if(!u){toast('沒有可以復原的了');return}hideScore();unstat(u.tag);toast('退回一步')}],['回放','re',replay],['蓋印','seal',seal0],['裝裱','frame',mountDlg]];
$('acts').append(...ACT.map(([n,i,f])=>{const b=el('button',{type:'button',onclick:f});b.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${I[i]}"/></svg><span>${n}</span>`;return b}));
$('inks').append(...INKS.map(([n,,,c],i)=>{const b=el('button',{type:'button',onclick:()=>{audio();stopDemo();br.load=Math.min(br.load,.04);setInk(i);rip(yan,.5,.5);toast({焦:'焦墨：最黑、最乾',濃:'濃墨：寫字常用',重:'重墨',淡:'淡墨：適合畫遠山',清:'清墨：像水痕',朱:'朱墨：批改、圈點用'}[n])}});b.innerHTML=`<i style="background:${c}"></i>${n}`;return b}));
$('pens').append(...PENS.map(([n],i)=>el('button',{type:'button',onclick:()=>{stopDemo();setPen(i)}},n)));
// 右上角：換紙與聲音
const ex=el('div',{id:'ex'});ex.append(Object.assign(el('button',{type:'button'},'換新紙'),{onclick:()=>{stopDemo();stopReplay();fresh();say('換了一張新紙。按「復原」可以拿回剛才那張。')}}),Object.assign(el('button',{type:'button',id:'snd'},S.snd?'聲音開':'聲音關'),{onclick:e=>{S.snd=!S.snd;e.target.textContent=S.snd?'聲音開':'聲音關';if(S.snd)audio();hiss(0,900);save()}}));$('desk').append(ex);
document.head.append(el('style',{},'#ex[hidden],#prog[hidden]{display:none!important}#ex{position:absolute;left:8px;right:8px;bottom:6px;display:flex;justify-content:space-between;pointer-events:none}#ex button{pointer-events:auto;color:#f7ecd5;background:#2b211ab8;border-radius:4px;padding:0 10px;font-size:14px;min-height:44px}@media(min-width:900px){#prog{bottom:14px;font-size:16px}}'));
addEventListener('keydown',e=>{if(D.open)return;if((e.ctrlKey||e.metaKey)&&e.key==='z'){e.preventDefault();ACT[4][2]()}});

let slow=0,lastF=performance.now();
function loop(){const n=performance.now(),dt=n-lastF;lastF=n;if(dt>34)slow=Math.min(60,slow+1);else slow=Math.max(0,slow-1);ink.steps=slow>25?1:2;if(act!==null&&n-lastMove>110)br.hold(Math.min(dt,40));ink.frame();drawHand();tray();requestAnimationFrame(loop)}
let rz,lw=innerWidth,lh=innerHeight;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{if(D.open||(innerWidth===lw&&Math.abs(innerHeight-lh)<90))return;lw=innerWidth;lh=innerHeight;stopDemo();layout();say('視窗大小變了，重新鋪了一張紙。')},250)});
ink.cv.addEventListener('webglcontextlost',e=>{e.preventDefault();say('繪圖功能中斷了，請重新整理頁面。')});
window.__mo={ink,br,S,cells:()=>cells,layout,demo,pickTie,PAPERS,yan};
setInk(clamp(S.ink|0,0,5),false);br.load=0;fill(1);layout();loop();document.fonts?.ready.then(()=>guide());
if(cells.some(C=>C.z)){const r=$('yan').getBoundingClientRect(),p=toPx(r.left+50,r.top+50);handAt(p.x,p.y);say('我是真南人。先看我寫一次：起筆、行筆、收筆，不急。');setTimeout(()=>{if(act===null&&!demoSheet&&!D.open)demo(cells.slice(0,4),true)},calm?100:900)}else say('自由揮毫。直接下筆吧。');
}
