import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {buildAvatar,MORPHS} from './avatar.js';
import {buildScenes} from './scenes.js';
const $=s=>document.querySelector(s),V=(x,y,z)=>new THREE.Vector3(x,y,z),{lerp,clamp}=THREE.MathUtils,wait=ms=>new Promise(r=>setTimeout(r,ms));
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
// ---------- 舞台 ----------
const stage=$('#stage'),R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:false});R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;stage.prepend(R.domElement);R.domElement.setAttribute('aria-label','真南人 3D 角色，拖曳可以旋轉視角');
const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(20,1,.05,60),O=new OrbitControls(C,R.domElement);O.enableDamping=true;O.enablePan=false;O.minDistance=.6;O.maxDistance=11;O.maxPolarAngle=1.62;
const hemi=new THREE.HemisphereLight(0xffffff,0x8a7a78,1.5),key=new THREE.DirectionalLight(0xfff4ea,2),rimA=new THREE.DirectionalLight(0x4fe0e8,1.6),rimB=new THREE.DirectionalLight(0xff5a48,1.3);
key.position.set(1.3,3,3.2);key.castShadow=true;Object.assign(key.shadow.camera,{left:-1.6,right:1.6,top:2.4,bottom:-1.2,near:.5,far:9});key.shadow.mapSize.set(2048,2048);key.shadow.normalBias=.012;rimA.position.set(-3,2.2,-2);rimB.position.set(3,2,-2);S.add(hemi,key,rimA,rimB);
const VIEW={face:[1.585,.46],half:[1.4,1.32],full:[.96,2.2]};let view='half',goal=null;
function setView(v,instant){view=v;document.querySelectorAll('#views button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==v));const[y,h]=VIEW[v],a=C.aspect,need=Math.max(h,(v=='face'?.36:v=='half'?.78:.95)/a),d=need/2/Math.tan(C.fov*Math.PI/360)+.12;goal={t:V(0,y,0),p:V(0,y+(v=='full'?.12:.03),d)};if(instant){O.target.copy(goal.t);C.position.copy(goal.p);goal=null}}
function size(){const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;R.setPixelRatio(Math.min(devicePixelRatio,2));R.setSize(w,h);C.aspect=w/h;C.updateProjectionMatrix();setView(view,true)}
const ro=new ResizeObserver(size);ro.observe(stage);size();O.addEventListener('start',()=>goal=null);
document.querySelectorAll('#views button').forEach(b=>b.onclick=()=>setView(b.dataset.v));
// ---------- 表情 ----------
const FACES={酷笑:{smirk:.95,blinkL:.18,blinkR:.18,browDown:.2},微笑:{smile:.5,open:.3,blinkL:.14,blinkR:.14},大笑:{smile:.8,open:.55,blinkL:.38,blinkR:.38,browUp:.25},驚訝:{open:.72,browUp:1,wide:1,pucker:.25},生氣:{browDown:1,frown:.75,blinkL:.12,blinkR:.12},委屈:{browSad:1,frown:.8,pucker:.2},單眼眨:{blinkL:1,smile:.8},電眼:{browDown:.22,blinkL:.2,blinkR:.2,smile:.22},認真:{browDown:.4,blinkL:.12,blinkR:.12}};
let mood=null;const setMood=n=>{mood=n;document.querySelectorAll('#faces button').forEach(b=>b.setAttribute('aria-pressed',b.textContent==n))};
// ---------- 手勢：[手腕, 手肘方向, 手指方向, 掌心方向, 五指彎曲, 張開] ----------
const rest=s=>[V(s*.243,.862,.035),V(s*.35,0,-1),V(s*.02,-1,.1),V(-s,0,-.25),[.25,.2,.24,.29,.34],0];
const side=(s,x,y,z,p,d,m,c,sp)=>[V(s*x,y,z),V(s*p[0],p[1],p[2]),V(s*d[0],d[1],d[2]),V(s*m[0],m[1],m[2]),c,sp];
const talkA=(s,t,k)=>side(s,.2+.03*Math.sin(t*1.7),1.09+.035*Math.sin(t*2.3+k),.27,[.7,-1,-.2],[-.15,.45,1],[-.45,1,-.25],[.15,.15,.18,.22,.26],.5);
const ACTS={
 帥氣敬禮:{d:2.8,L:t=>{const u=clamp((t-1.25)/.28,0,1);return side(-1,lerp(.15,.3,u),lerp(1.475,1.46,u),lerp(.13,.26,u),[.9,-.6,-.1],[lerp(-.32,.35,u),1,lerp(0,.25,u)],[lerp(-.55,-.1,u),0,1],[1,.02,.04,1,1],0)},head:t=>[.03,-.1,.07],face:{smirk:.9}},
 指向你:{d:2.8,L:t=>side(-1,.13,1.3,lerp(.3,.44,clamp(t/.7,0,1)),[.7,-1,-.2],[-.12,.12,1],[-.9,-.4,.1],[.1,.02,1,1,1],0),head:()=>[.05,-.06,.08],face:{smirk:.8,blinkL:.9}},
 整理衣領:{d:3,both:s=>side(s,.115,1.27,.225,[.9,-.8,-.1],[-.25,1,-.12],[-.35,-.1,-1],[.5,.55,.6,.65,.7],0),head:t=>[-.05,.12*Math.sin(t*1.6),0],face:{smirk:.6}},
 揮手:{d:3,L:t=>side(-1,.33+.045*Math.sin(t*9),1.42,.17,[.5,-1,-.1],[.12+.32*Math.sin(t*9),1,0],[0,0,1],[.1,.05,.03,.05,.1],.6),face:{smile:.7}},
 '比 YA':{d:3,L:()=>side(-1,.235,1.41,.22,[.5,-1,-.1],[.05,1,0],[0,0,1],[1,.02,.02,1,1],1.8),head:t=>[0,0,.09],face:{smile:.8}},
 手指愛心:{d:3,L:t=>side(-1,.215,1.43+.006*Math.sin(t*7),.24,[.6,-1,-.1],[.12,1,.12],[.25,-.1,1],[.62,.42,1,1,1],0),head:()=>[0,.05,.1],face:{smile:.6,open:.25,blinkL:.95}},
 大愛心:{d:3.2,both:s=>side(s,.165,1.80,.05,[1,.15,0],[-.86,.52,.05],[-.3,-.95,.1],[.35,.3,.32,.35,.4],0),head:t=>[0,0,.07*Math.sin(t*4)],face:{smile:.6,open:.3}},
 飛吻:{d:3,L:t=>{const u=clamp((t-1.1)/.6,0,1);return side(-1,lerp(.075,.2,u),lerp(1.375,1.36,u),lerp(.215,.4,u),[.8,-1,0],[lerp(-.35,.1,u),lerp(1,.45,u),lerp(-.05,.9,u)],[0,lerp(0,.9,u),lerp(-1,-.45,u)],[.3,.1,.1,.14,.2],.2)},face:{pucker:.75,blinkL:.25,blinkR:.25}},
 按讚:{d:2.8,L:t=>side(-1,.2,1.2+.015*Math.sin(t*6),.31,[.7,-1,-.2],[-.95,.05,.35],[-.3,-.1,-1],[-.55,1,1,1,1],0),face:{smile:.7}},
 攤手:{d:2.8,both:s=>side(s,.36,1.13,.2,[.4,-1,-.2],[.75,.25,.7],[-.1,1,.25],[.1,.12,.14,.18,.2],.6),head:()=>[0,0,-.1],face:{browUp:.6,frown:.25}},
 加油:{d:2.8,L:t=>side(-1,.27,1.38+.05*Math.sin(t*8),.2,[.8,-1,0],[0,1,.1],[-.6,0,-1],[.9,1,1,1,1],0),face:{smile:.6,open:.3,browUp:.3}},
 歡迎:{d:3,both:s=>side(s,.42,1.2,.2,[.4,-1,-.3],[.7,.6,.5],[-.35,.35,1],[.1,.08,.08,.1,.12],.7),face:{smile:.8}},
 點頭:{d:1.8,head:t=>[.2*Math.max(0,Math.sin(t*7)),0,0],face:{smile:.4}},
 左右轉頭:{d:3.4,head:t=>[0,.72*Math.sin(t*1.85),0]},
 鞠躬:{d:2.4,bow:t=>.62*Math.sin(Math.min(1,t/2.2)*Math.PI),head:t=>[.18*Math.sin(Math.min(1,t/2.2)*Math.PI),0,0]},
 轉一圈:{d:5,view:'full',spin:t=>{const u=clamp(t/4.7,0,1);return u*u*(3-2*u)*Math.PI*2}}};
let act=null;function play(n){const a=ACTS[n];act={a,n,t:0};if(a.view)setView(a.view)}
// ---------- 對嘴 ----------
const VIS=[{open:.62},{open:.22,smile:.45},{open:.2,pucker:.95},{open:.38,smile:.12},{open:.42,pucker:.5}];
const hush=/[，,、；;：:。．.！!？?…\s「」『』（）()—\-]/;
let speech=null;
function schedule(s){let t=0;const q=[];const cs=[...s];for(let i=0;i<cs.length;i++){const c=cs[i];if(hush.test(c)){t+=/\s/.test(c)?.05:.2;continue}const lat=/[A-Za-z]/.test(c),d=lat?.085:.205;q.push({t,d,i,v:VIS[(c.codePointAt(0)*7+(c.codePointAt(0)>>3))%5]});t+=d}return{q,len:t}}
const synth=window.speechSynthesis;let voices=[];
function loadVoices(){voices=(synth?.getVoices()||[]).filter(v=>/^(zh|cmn|yue)/i.test(v.lang)&&!/HK|yue/i.test(v.lang));voices.sort((a,b)=>(/TW/i.test(b.lang)-/TW/i.test(a.lang)));const sel=$('#voice'),old=sel.value;sel.replaceChildren(...voices.map(v=>new Option(v.name.replace(/Microsoft |Google |\(.*?\)|Online|- Chinese.*/g,'').trim()||v.name,v.name)),new Option('只動嘴、出字幕','none'));
  const male=voices.find(v=>/男|yunjhe|yunxi|yunjian|yunyang|yunfeng|male(?!.*fe)|li-?mu|zhiwei|kangkang|eddy|reed|rocko|grandpa/i.test(v.name)&&!/female/i.test(v.name));sel.value=[...sel.options].some(o=>o.value==old)&&old?old:(male||voices[0])?.name||'none'}
loadVoices();synth?.addEventListener?.('voiceschanged',loadVoices);
const isMale=n=>/男|yunjhe|yunxi|yunjian|yunyang|yunfeng|li-?mu|zhiwei|kangkang|eddy|reed|rocko|grandpa/i.test(n);
let run=0;const sub=$('#sub');
function stopTalk(){run++;synth?.cancel();speech=null;sub.textContent='';$('#say').textContent='開始說'}
async function talk(text){stopTalk();const me=run;$('#say').textContent='停止';const parts=text.match(/[^。！？!?\n]+[。！？!?]*/g)?.map(s=>s.trim()).filter(Boolean)||[];
  for(const p of parts){if(me!=run)return;sub.textContent=p;const v=voices.find(v=>v.name==$('#voice').value),sc=schedule(p);
    if(v)await new Promise(done=>{const u=new SpeechSynthesisUtterance(p);u.voice=v;u.lang=v.lang;u.pitch=isMale(v.name)?.95:.55;u.rate=1;let began=false;const end=()=>{clearTimeout(to);done()},begin=()=>{if(!began){began=true;speech={...sc,t:0}}};u.onstart=begin;u.onboundary=e=>{const n=sc.q.find(k=>k.i>=e.charIndex);if(speech&&n&&Math.abs(n.t-speech.t)>.12)speech.t=n.t};u.onend=u.onerror=end;const to=setTimeout(()=>{synth.cancel();end()},(sc.len*2+5)*1000);window._u=u;synth.speak(u);
      setTimeout(()=>{if(!began&&!synth.speaking){begin();setTimeout(end,sc.len*1000)}},1200)});
    else{speech={...sc,t:0};await wait(sc.len*1000+250)}
    if(me!=run)return;speech=null;await wait(140)}
  stopTalk()}
$('#say').onclick=()=>{if($('#say').textContent=='停止')return stopTalk();demoing=0;const t=$('#text').value.trim();if(t)talk(t)};
const store={get(k){try{return localStorage.getItem(k)}catch{}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};
if(store.get('zn-script'))$('#text').value=store.get('zn-script');$('#text').addEventListener('input',e=>store.set('zn-script',e.target.value));
// ---------- 自動展示 ----------
let demoing=0;async function demo(){stopTalk();const me=++demoing||1;demoing=me;const step=async(cap,ms,f)=>{if(demoing!=me)return;f?.();sub.textContent=cap;await wait(ms)};
  await step('待機：呼吸、眨眼',2600,()=>{setMood(null);setView('half')});await step('左右轉頭',3500,()=>play('左右轉頭'));
  for(const m of['驚訝','委屈','生氣','單眼眨','大笑'])await step('表情：'+m,1700,()=>{setView('face');setMood(m)});
  await step('手勢：揮手',3100,()=>{setMood('微笑');setView('half');play('揮手')});await step('手勢：比 YA',3100,()=>play('比 YA'));await step('手勢：帥氣敬禮',2900,()=>play('帥氣敬禮'));await step('手勢：指向你',2900,()=>play('指向你'));await step('手勢：手指愛心',3100,()=>play('手指愛心'));await step('手勢：大愛心',3300,()=>play('大愛心'));await step('全身旋轉',5200,()=>{setMood(null);play('轉一圈')});
  if(demoing==me){sub.textContent='';setView('half')}}
$('#demo').onclick=demo;
// ---------- 控制台 ----------
const TABS={talk:'說話',face:'表情',act:'動作',scene:'場景',live:'追蹤'};const openTab=k=>{for(const n in TABS){$('#p-'+n).classList.toggle('on',n==k);$('#t-'+n).setAttribute('aria-selected',n==k)}};
for(const k in TABS){const b=document.createElement('button');b.id='t-'+k;b.role='tab';b.textContent=TABS[k];b.onclick=()=>openTab(k);$('#tabs').append(b)}openTab('talk');
const mk=(box,list,f)=>list.forEach(n=>{const b=document.createElement('button');b.textContent=n;b.onclick=()=>f(n,b);$(box).append(b)});
const quit=()=>{if(demoing){demoing=0;sub.textContent=''}};
mk('#faces',Object.keys(FACES),n=>{quit();setMood(mood==n?null:n)});mk('#acts',Object.keys(ACTS),n=>{quit();play(n)});
$('#hide').onclick=()=>document.body.classList.add('clean');$('#show').onclick=()=>document.body.classList.remove('clean');
// ---------- 鏡頭追蹤 ----------
let live=null,base=null,cal=[],mesh=null,stream=null;
export function onFace(l,asp){const d=(a,b)=>Math.hypot((l[a].x-l[b].x)*asp,l[a].y-l[b].y),dz=(a,b)=>(l[a].z-l[b].z)*asp,dx=(a,b)=>(l[a].x-l[b].x)*asp;
  const H=Math.hypot(d(10,152),dz(10,152)),W=Math.hypot(d(234,454),dz(234,454));
  const raw={yaw:Math.atan2(dz(454,234),dx(454,234)),pitch:Math.atan2(dz(152,10),l[152].y-l[10].y),roll:Math.atan2(l[263].y-l[33].y,dx(263,33)),eR:d(159,145)/d(33,133),eL:d(386,374)/d(263,362),open:d(13,14)/H,wide:d(61,291)/W,brow:(d(105,159)+d(334,386))/2/H,gx:l[468]?((l[468].x-l[33].x)/(l[133].x-l[33].x)+(l[473].x-l[362].x)/(l[263].x-l[362].x))/2:.5};
  if(!base){cal.push(raw);if(cal.length<12)return raw;base={};for(const k in raw)base[k]=cal.map(c=>c[k]).sort((a,b)=>a-b)[cal.length>>1]}
  const b=base,eye=(v,o)=>clamp((.82-v/o)/.5,0,1),n={yaw:-(raw.yaw-b.yaw),pitch:raw.pitch-b.pitch,roll:raw.roll-b.roll,blinkL:eye(raw.eR,b.eR),blinkR:eye(raw.eL,b.eL),open:clamp((raw.open-b.open)/.16,0,1),smile:clamp((raw.wide/b.wide-1.03)/.16,0,1),pucker:clamp((.93-raw.wide/b.wide)/.16,0,1),browUp:clamp((raw.brow/b.brow-1.05)/.16,0,1),browDown:clamp((.94-raw.brow/b.brow)/.12,0,1),gx:-(raw.gx-b.gx)*2.2};
  if(!live)live={...n};for(const k in n)live[k]=lerp(live[k],n[k],/blink/.test(k)?.75:.45);live.at=performance.now();return n}
const msg=t=>$('#lmsg').textContent=t;
async function loadMesh(){if(mesh)return mesh;await new Promise((ok,no)=>{const s=document.createElement('script');s.src=new URL('track/face_mesh.js',import.meta.url);s.onload=ok;s.onerror=()=>no(Error('load'));document.head.append(s)});
  const m=new FaceMesh({locateFile:f=>new URL('track/'+f,import.meta.url).href});m.setOptions({maxNumFaces:1,refineLandmarks:true,minDetectionConfidence:.5,minTrackingConfidence:.5});let asp=1;m.onResults(r=>{const l=r.multiFaceLandmarks?.[0];if(l)m.last=onFace(l,asp)});m.feed=async el=>{asp=(el.videoWidth||el.naturalWidth)/(el.videoHeight||el.naturalHeight);await m.send({image:el})};return mesh=m}
const refuse=(e,what)=>msg(e?.name=='NotFoundError'?`找不到${what}，請確認已接上。`:e?.name=='NotAllowedError'||!navigator.mediaDevices?`這裡沒有${what}權限。請用電腦瀏覽器開啟本頁並按允許；允許後頁面會重新載入，再按一次即可。`:'追蹤程式沒有載入成功，請重新整理再試。');
async function trackOff(){stream?.getTracks().forEach(t=>t.stop());stream=null;live=null;base=null;cal=[];$('#cam').style.display='none';$('#track').textContent='開啟鏡頭追蹤';msg('鏡頭已關閉。')}
$('#track').onclick=async()=>{if(stream)return trackOff();quit();try{msg('請允許使用鏡頭…');stream=await navigator.mediaDevices.getUserMedia({video:{width:640,height:480,facingMode:'user'}});const v=$('#cam');v.srcObject=stream;await v.play();v.style.display='block';$('#track').textContent='關閉鏡頭追蹤';msg('正在載入追蹤程式（約 10 MB）…');const m=await loadMesh();msg('請正對鏡頭、表情放鬆一秒，完成校正後就會跟著你動。');
    (async()=>{while(stream){if(v.readyState>=2)await m.feed(v);await new Promise(requestAnimationFrame)}})()}catch(e){stream?.getTracks().forEach(t=>t.stop());stream=null;$('#cam').style.display='none';$('#track').textContent='開啟鏡頭追蹤';refuse(e,'鏡頭')}};
let mic=null;$('#mic').onclick=async()=>{if(mic){mic.s.getTracks().forEach(t=>t.stop());mic.ctx.close();mic=null;$('#mic').textContent='開啟麥克風對嘴';return msg('麥克風已關閉。')}
  try{const s=await navigator.mediaDevices.getUserMedia({audio:true}),ctx=new AudioContext(),an=ctx.createAnalyser();an.fftSize=1024;ctx.createMediaStreamSource(s).connect(an);mic={s,ctx,an,b:new Float32Array(1024),f:new Uint8Array(512),v:0,w:0};$('#mic').textContent='關閉麥克風對嘴';msg('麥克風已開啟，直接說話就會對嘴。聲音不會錄下或上傳。')}catch(e){refuse(e,'麥克風')}};
function micMouth(){const m=mic;m.an.getFloatTimeDomainData(m.b);let e=0;for(const x of m.b)e+=x*x;e=Math.sqrt(e/1024);m.an.getByteFrequencyData(m.f);let a=0,b=0;for(let i=4;i<20;i++)a+=m.f[i];for(let i=40;i<90;i++)b+=m.f[i];const o=clamp((e-.012)*9,0,1);m.v=lerp(m.v,o,o>m.v?.6:.3);m.w=lerp(m.w,clamp(b/50/(a/16+20),0,1),.2);return{open:m.v*.8,smile:m.v*m.w*.6,pucker:m.v*(1-m.w)*.35}}
// ---------- 組裝與動畫 ----------
let A,SC;const cur={},head=[0,0,0],arm={},st={bow:0,blink:2,bt:-1,gx:0,gy:0,ng:1};
function setScene(k,b){for(const n in SC.sets)SC.sets[n].visible=n==k;S.background=new THREE.Color({idol:0x0e1120,studio:0xbfe6f6,camp:0x12284a,green:0x00b140}[k]);const c=k=='camp',g=k=='green';hemi.intensity=c?1.1:1.55;hemi.color.set(c?0xb4c6f0:0xf6faff);hemi.groundColor.set(c?0x6a6c90:0xe8dfe6);key.intensity=c?1.7:1.75;key.color.set(c?0xffdcb4:0xfff6ea);rimA.intensity=0;rimB.intensity=c?.9:0;if(k=='idol'){hemi.color.set(0xeef3ff);hemi.groundColor.set(0xb9b4c6);hemi.intensity=1.45;key.intensity=1.95;key.color.set(0xfff6f4);rimA.intensity=.35;rimA.color.set(0x9fd4ff);rimB.intensity=.3;rimB.color.set(0xff4a4a)}else{rimA.color.set(0x4fe0e8);rimB.color.set(0xff5a48)}rimB.position.x=c?-3:3;rimA.position.x=c?3:-3;document.querySelectorAll('#scenes button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.k==k));store.set('zn-scene-k',k)}
function mix(a,b,k){for(let i=0;i<4;i++)a[i].lerp(b[i],k);for(let i=0;i<5;i++)a[4][i]=lerp(a[4][i],b[4][i],k);a[5]=lerp(a[5],b[5],k)}
let T=0;function step(dt){T+=dt;const t=T,k=v=>1-Math.exp(-dt*v),f={blinkL:.13,blinkR:.13,browDown:.16};
  Object.assign(f,mood?FACES[mood]:{});let h=[.015*Math.sin(t*.9),.05*Math.sin(t*.43)+.02*Math.sin(t*1.1),.018*Math.sin(t*.61)],tgt={'-1':rest(-1),1:rest(1)},bow=0,spin=0;
  if(speech){speech.t+=dt;const c=speech.q.find(q=>speech.t>=q.t&&speech.t<q.t+q.d);const g=speech.t;h[0]+=.045*Math.sin(g*4.1);h[1]+=.09*Math.sin(g*1.3);h[2]+=.035*Math.sin(g*1.9);f.browUp=Math.max(f.browUp||0,.35*Math.max(0,Math.sin(g*2.2)));
    if(c){const e=Math.sin(clamp((speech.t-c.t)/c.d,0,1)*Math.PI)*.75+.25;for(const m in c.v)f[m]=Math.max((m=='open'?0:f[m]||0),c.v[m]*e)}else f.open=0;
    if(!act){tgt[1]=talkA(1,g,0);if(Math.sin(g*.7)>-.2)tgt[-1]=talkA(-1,g,1.4)}}
  if(mic)Object.assign(f,((m)=>({open:Math.max(m.open,live?.open||0),smile:Math.max(f.smile||0,m.smile),pucker:m.pucker}))(micMouth()));
  if(act){act.t+=dt;const a=act.a,q=act.t;if(q>a.d)act=null;else{if(a.L)tgt[-1]=a.L(q);if(a.both){tgt[-1]=a.both(-1);tgt[1]=a.both(1)}if(a.head)a.head(q).forEach((v,i)=>h[i]=i==1&&a.spin?h[i]:h[i]*.3+v);if(a.bow)bow=a.bow(q);if(a.spin)spin=a.spin(q);if(a.face&&!mood)for(const m in a.face)f[m]=Math.max(f[m]||0,a.face[m]*(m=='open'&&speech?0:1))}}
  // 眨眼與眼神
  st.blink-=dt;if(st.blink<0){st.blink=1.8+Math.random()*3.6;st.bt=0;st.gx=(Math.random()-.5)*.14;st.gy=(Math.random()-.5)*.06}
  let fast=0;if(st.bt>=0){st.bt+=dt;const u=st.bt/.17;if(u>1)st.bt=-1;else fast=Math.sin(u*Math.PI)}
  let gx=st.gx-head[1]*.25,tr=live&&performance.now()-live.at<900;
  if(tr){fast=0;h=[clamp(live.pitch,-.5,.5),clamp(live.yaw,-.95,.95),clamp(live.roll,-.5,.5)];for(const m of['blinkL','blinkR'])f[m]=live[m];if(!mic)f.open=live.open*.95;f.smile=Math.max(f.smile||0,live.smile);f.pucker=Math.max(f.pucker||0,live.pucker);f.browUp=live.browUp;f.browDown=live.browDown*.8;gx=clamp(live.gx,-.4,.4)}
  for(const m of MORPHS)cur[m]=lerp(cur[m]||0,f[m]||0,k(speech||mic||tr?(m=='open'||m=='pucker'?26:18):11));
  const out={...cur};for(const m of['blinkL','blinkR'])out[m]=clamp(Math.max(cur[m],fast),0,1);A.face(out);A.gaze(gx,st.gy-head[0]*.2);
  for(let i=0;i<3;i++)head[i]=lerp(head[i],h[i],k(tr?14:7));st.bow=lerp(st.bow,bow,k(9));
  A.headPiv.rotation.set(head[0],head[1],head[2]*.9);const br=Math.sin(t*1.75);A.torso.rotation.set(st.bow+.004*br,head[1]*.13,head[2]*.12+.006*Math.sin(t*.5));const hx=.012*Math.sin(t*.5);A.torso.position.set(hx,.95+.0012*br,-st.bow*.06);A.body.scale.set(1+.0025*br,1,1+.011*br);
  A.setLegs(hx,0);A.root.rotation.y=spin;
  for(const a of A.arms){const s=a.s,q=arm[s]||=rest(s);mix(q,tgt[s],k(8.5));a.pose(a,V(q[0].x,q[0].y+.003*br,q[0].z),q[1],q[2],q[3],q[4],q[5])}A.neck()}
const CLK=new THREE.Clock();
function frame(){requestAnimationFrame(frame);if(document.hidden)return;const dt=Math.min(CLK.getDelta(),.05);step(dt);SC.tick(T);if(goal){const q=1-Math.exp(-dt*5);O.target.lerp(goal.t,q);C.position.lerp(goal.p,q);if(C.position.distanceTo(goal.p)<.004)goal=null}O.update();R.render(S,C)}
try{await Promise.race([document.fonts.load('900 40px "Noto Sans TC"','真南人有事找'),wait(3500)]).catch(()=>{});
  A=await buildAvatar();A.arms.forEach(a=>a.pose=A.pose);SC=buildScenes();S.add(A.root,...Object.values(SC.sets));
  [['idol','韓流舞台'],['studio','晴空直播間'],['camp','秘密基地夜營'],['green','綠幕']].forEach(([k,n])=>{const b=document.createElement('button');b.textContent=n;b.dataset.k=k;b.onclick=()=>setScene(k);$('#scenes').append(b)});
  const sv=store.get('zn-scene-k');setScene(SC.sets[sv]?sv:'idol');$('#load').remove();frame();if(!still)setTimeout(()=>play('帥氣敬禮'),700);
  window.zhen={onFace,loadMesh,setView,setMood,play,setScene,talk,step,get live(){return live},setCal(b){base=b}};
}catch(e){console.error(e);$('#load').textContent='3D 畫面無法啟動，請換用較新的瀏覽器再試。'}
