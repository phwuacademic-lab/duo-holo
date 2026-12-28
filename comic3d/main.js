import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {buildAvatar,MORPHS} from './avatar.js';
import {makeStage,SCENES} from './scenes.js';
const $=s=>document.querySelector(s),sub=document.querySelector('#sub'),V=(x,y,z)=>new THREE.Vector3(x,y,z),{lerp,clamp}=THREE.MathUtils,wait=ms=>new Promise(r=>setTimeout(r,ms));
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
// ---------- 舞台 ----------
const stage=$('#stage'),R=new THREE.WebGLRenderer({antialias:true,alpha:true});R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;stage.prepend(R.domElement);const bg=document.createElement('canvas');bg.style.cssText='position:absolute;inset:0;width:100%;height:100%';stage.prepend(bg);const BG=makeStage(bg);R.autoClear=false;R.setClearColor(0,0);R.domElement.setAttribute('aria-label','真南人 3D 角色，拖曳可以旋轉視角');
const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(20,1,.05,60),O=new OrbitControls(C,R.domElement);O.enableDamping=true;O.enablePan=false;O.minDistance=.6;O.maxDistance=11;O.maxPolarAngle=1.62;
const hemi=new THREE.HemisphereLight(0xffffff,0xcfc6cc,1.3),key=new THREE.DirectionalLight(0xffffff,1.95);
key.position.set(-2.2,2.6,3);key.castShadow=true;Object.assign(key.shadow.camera,{left:-1.6,right:1.6,top:2.4,bottom:-1.2,near:.5,far:9});key.shadow.mapSize.set(2048,2048);key.shadow.normalBias=.012;S.add(hemi,key);
const VIEW={face:[1.6,.5],half:[1.475,.98],full:[.96,2.2],wide:[1.02,2.1]};let view='half',goal=null;
function setView(v,instant){view=v;document.querySelectorAll('#views button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==(v=='wide'?'full':v)));const[y,h]=VIEW[v],a=C.aspect,need=Math.max(h,(v=='face'?.36:v=='half'?.66:v=='wide'?1.8:.95)/a),d=need/2/Math.tan(C.fov*Math.PI/360)+.12;goal={t:V(0,y,0),p:V(0,y+(v=='full'?.12:.03),d)};if(instant){O.target.copy(goal.t);C.position.copy(goal.p);goal=null}}
function size(){const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;R.setPixelRatio(Math.min(devicePixelRatio,2));R.setSize(w,h);C.aspect=w/h;C.updateProjectionMatrix();BG.size(w,h,Math.min(devicePixelRatio,2));setView(view,true)}
const ro=new ResizeObserver(size);ro.observe(stage);size();O.addEventListener('start',()=>goal=null);
document.querySelectorAll('#views button').forEach(b=>b.onclick=()=>setView(b.dataset.v));
const ss=THREE.MathUtils.smoothstep;
// ---------- 表情 ----------
const FACES={招牌笑:{smirk:.72,smile:.22,blinkL:.12,blinkR:.12},單眼眨:{blinkL:1,smirk:.9,browDown:.15},大笑:{smile:1,open:.62,blinkL:1,blinkR:1,browUp:.5},認真:{browDown:.95,frown:.25,blinkL:.16,blinkR:.16},驚訝:{open:.6,browUp:1,wide:1,pucker:.2},苦惱:{browSad:.8,browDown:.35,frown:.9,blinkL:.62,blinkR:.62,open:.12},閉眼:{blinkL:1,blinkR:1,smile:.3}};
let mood=null;const setMood=n=>{mood=n;document.querySelectorAll('#faces button').forEach(b=>b.setAttribute('aria-pressed',b.textContent==n))};
// ---------- 手勢：[手腕, 手肘方向, 手指方向, 掌心方向, 五指彎曲, 張開] ----------
const rest=s=>s<0?[V(-.243,.862,.035),V(-.35,0,-1),V(-.02,-1,.1),V(1,0,-.25),[.25,.2,.24,.29,.34],0]:[V(.166,.985,.05),V(1,.05,-.6),V(-.35,-1,-.3),V(-1,.1,-.2),[.3,.25,.3,.35,.4],0]; // 左手插口袋，是漫劇裡的招牌站姿
const side=(s,x,y,z,p,d,m,c,sp)=>[V(s*x,y,z),V(s*p[0],p[1],p[2]),V(s*d[0],d[1],d[2]),V(s*m[0],m[1],m[2]),c,sp];
const talkA=(s,t,k)=>side(s,.2+.03*Math.sin(t*1.7),1.09+.035*Math.sin(t*2.3+k),.27,[.7,-1,-.2],[-.15,.45,1],[-.45,1,-.25],[.15,.15,.18,.22,.26],.5);
const ACTS={
 有事找真南人:{d:3.2,big:2.1,sub:'有事找真南人。',L:t=>side(-1,.15,1.33,lerp(.3,.5,clamp(t/.35,0,1)),[.9,-1,-.2],[.1,.5,.86],[.27,-.84,.45],[.95,.0,1,1,1],0),head:()=>[.02,.06,.13],face:{smirk:1,blinkR:1}},
 '別怕，有我在':{d:3.2,sub:'別怕，有我在。',view:'wide',both:s=>side(s,.6,1.37,.1,[.1,-.4,-1],[1,.12,.25],[0,-.25,1],[.15,.06,.05,.08,.12],.9),face:{smirk:.9,blinkL:.35,blinkR:.35}},
 彈指:{d:2.4,big:1.35,sfx:['啪！',.75],L:t=>side(-1,.215,1.4,.25,[.35,-1,.1],[.06,1,.22],[.2,-.1,1],t<.75?[.8,.34,.5,1,1]:[.5,.1,1,1,1],0),head:()=>[0,0,.06],face:{smirk:.9}},
 抱頭苦惱:{d:3,sfx:['嗚啊啊',.3],both:s=>side(s,.118,1.555,.035,[1,.1,.25],[-.38,1,.02],[-1,-.15,-.15],[.35,.3,.28,.3,.35],.4),head:t=>[.3,.05*Math.sin(t*16),0],face:{browSad:.9,browDown:.3,frown:.9,blinkL:.75,blinkR:.75,open:.14}},
 鎮營之寶:{d:3.4,sub:'這片，是鎮營之寶。',chip:1,bigB:1.4,both:s=>side(s,.085,1.19,.27,[.9,-1,-.1],[-.12,.3,.95],[-.45,1,-.2],[-.2,.22,.24,.27,.3],0),head:()=>[.3,0,0],face:{browDown:.7,blinkL:.3,blinkR:.3}},
 '朋友，一起吃吧':{d:4.2,sub:'朋友，一起吃吧。',chip:2,spin:q=>1.5708*Math.min(ss(q,0,.7),1-ss(q,3.5,4.2)),both:s=>side(s,s<0?.05:.03,1.2,.27,[.9,-1,-.2],[s<0?-.3:-.2,.1,1],[-.1,1,0],[.2,.12,.14,.18,.22],0),head:()=>[.17,0,0],bow:q=>.16*Math.min(ss(q,0,.6),1-ss(q,3.6,4.2)),face:{blinkL:1,blinkR:1,smirk:.8,smile:.3}},
 揮手:{d:3,L:t=>side(-1,.235+.03*Math.sin(t*9),1.42,.2,[.5,-1,-.1],[.12+.32*Math.sin(t*9),1,0],[0,0,1],[.1,.05,.03,.05,.1],.6),face:{smirk:.6}},
 '比 YA':{d:3,L:()=>side(-1,.235,1.41,.22,[.5,-1,-.1],[.05,1,0],[0,0,1],[1,.02,.02,1,1],1.8),head:t=>[0,0,.09],face:{smirk:.9}},
 按讚:{d:2.8,big:1.7,sfx:['讚！',.4],L:t=>side(-1,.17,1.27+.012*Math.sin(t*6),.32,[.8,-1,-.2],[-.5,.08,.86],[-.86,.05,-.5],[-.9,1,1,1,1],0),head:()=>[0,0,.08],face:{smirk:1}},
 點頭:{d:1.8,head:t=>[.2*Math.max(0,Math.sin(t*7)),0,0]},
 左右轉頭:{d:3.4,head:t=>[0,.72*Math.sin(t*1.85),0]},
 轉一圈:{d:5,view:'full',spin:t=>{const u=clamp(t/4.7,0,1);return u*u*(3-2*u)*Math.PI*2}}};
let act=null;function play(n){const a=ACTS[n],bk=act?.back||(a.view?view:null);act={a,n,t:0,back:a.view?bk:null};if(a.view)setView(a.view);else if(bk)setView(bk);if(!a.sub&&!speech&&!demoing)setSub('');if(a.sub&&!speech&&!demoing){const t=a.sub;setSub(t);setTimeout(()=>{if(raw==t)setSub('')},a.d*1000)}}
let raw='';const KEY=['真南人','有我在','鎮營之寶','三分鐘','秘密基地','記得','追蹤'];function setSub(t){raw=t;sub.replaceChildren();if(!t)return;let r=t;while(r){let k=-1,w='';for(const x of KEY){const i=r.indexOf(x);if(i>=0&&(k<0||i<k)){k=i;w=x}}if(k<0){sub.append(r);break}sub.append(r.slice(0,k));const b=document.createElement('b');b.textContent=w;sub.append(b);r=r.slice(k+w.length)}}
const fx=$('#fx');function pop(t){fx.textContent=t;fx.classList.remove('go');void fx.offsetWidth;fx.classList.add('go')}
// ---------- 對嘴 ----------
const VIS=[{open:.62},{open:.22,smile:.45},{open:.2,pucker:.95},{open:.38,smile:.12},{open:.42,pucker:.5}];
const hush=/[，,、；;：:。．.！!？?…\s「」『』（）()—\-]/;
let speech=null;
function schedule(s){let t=0;const q=[];const cs=[...s];for(let i=0;i<cs.length;i++){const c=cs[i];if(hush.test(c)){t+=/\s/.test(c)?.05:.2;continue}const lat=/[A-Za-z]/.test(c),d=lat?.085:.205;q.push({t,d,i,v:VIS[(c.codePointAt(0)*7+(c.codePointAt(0)>>3))%5]});t+=d}return{q,len:t}}
const synth=window.speechSynthesis;let voices=[],picked=false; // picked：使用者自己選過才保留選擇
function loadVoices(){let all=[];try{all=synth?.getVoices()||[]}catch{}voices=all.filter(v=>/^(zh|cmn)/i.test(v.lang)&&!/HK|yue/i.test(v.lang));voices.sort((a,b)=>(/TW/i.test(b.lang)-/TW/i.test(a.lang)));const sel=$('#voice'),old=sel.value;
  sel.replaceChildren(...voices.map(v=>new Option(v.name.replace(/Microsoft |Google |\(.*?\)|Online|- Chinese.*/g,'').trim()||v.name,v.name)),...(synth&&!voices.length?[new Option('手機內建語音','auto')]:[]),new Option('只動嘴、出字幕','none'));
  const male=voices.find(v=>isMale(v.name)&&!/female/i.test(v.name)),def=(male||voices[0])?.name||(synth?'auto':'none');sel.value=picked&&[...sel.options].some(o=>o.value==old)?old:def}
$('#voice').addEventListener('change',()=>picked=true);
const isMale=n=>/男|yunjhe|yunxi|yunjian|yunyang|yunfeng|li-?mu|zhiwei|kangkang|eddy|reed|rocko|grandpa/i.test(n);
loadVoices();synth?.addEventListener?.('voiceschanged',loadVoices);{let n=0;const t=setInterval(()=>{if(voices.length||++n>20)return clearInterval(t);loadVoices()},500)}
const hint=t=>{$('#vmsg').textContent=t;$('#vmsg').hidden=!t};
let run=0;
function stopTalk(){run++;if(synth&&(synth.speaking||synth.pending))synth.cancel();speech=null;setSub('');$('#say').textContent='開始說'}
async function talk(text){stopTalk();hint('');if(!voices.length)loadVoices();const me=run;$('#say').textContent='停止';const parts=text.match(/[^。！？!?\n]+[。！？!?]*/g)?.map(s=>s.trim()).filter(Boolean)||[];
  for(const p of parts){if(me!=run)return;setSub(p);const pick=$('#voice').value,v=voices.find(v=>v.name==pick),sc=schedule(p);
    if(synth&&pick!='none')await new Promise(done=>{const u=new SpeechSynthesisUtterance(p);if(v)u.voice=v;u.lang=v?.lang||'zh-TW';u.pitch=v&&isMale(v.name)?.95:.55;u.rate=1;u.volume=1;let began=false;const end=()=>{clearTimeout(to);done()},begin=()=>{if(!began){began=true;speech={...sc,t:0}}};u.onstart=begin;u.onboundary=e=>{const n=sc.q.find(k=>k.i>=e.charIndex);if(speech&&n&&Math.abs(n.t-speech.t)>.12)speech.t=n.t};u.onend=u.onerror=end;const to=setTimeout(()=>{synth.cancel();end()},(sc.len*2+5)*1000);window._u=u;try{synth.resume();synth.speak(u)}catch{}
      setTimeout(()=>{if(!began&&me==run){hint('這裡沒有播出語音。請先關閉手機靜音、調高音量；還是沒聲音，就用手機的 Safari 或 Chrome 開啟本頁。');if(!synth.speaking){begin();setTimeout(end,sc.len*1000)}}},1800)});
    else{speech={...sc,t:0};await wait(sc.len*1000+250)}
    if(me!=run)return;speech=null;await wait(140)}
  stopTalk()}
$('#say').onclick=()=>{if($('#say').textContent=='停止')return stopTalk();demoing=0;const t=$('#text').value.trim();if(t)talk(t)};
const store={get(k){try{return localStorage.getItem(k)}catch{}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};
if(store.get('zn-manga-script'))$('#text').value=store.get('zn-manga-script');$('#text').addEventListener('input',e=>store.set('zn-manga-script',e.target.value));
// ---------- 自動展示 ----------
let demoing=0;async function demo(){stopTalk();const me=++demoing||1;demoing=me;const step=async(cap,ms,f)=>{if(demoing!=me)return;f?.();setSub(cap);await wait(ms)};
  await step('待機：呼吸、眨眼',2600,()=>{setMood(null);setView('half')});await step('左右轉頭',3500,()=>play('左右轉頭'));
  for(const m of['招牌笑','驚訝','苦惱','認真','單眼眨'])await step('表情：'+m,1700,()=>{setView('face');setMood(m)});
  await step('有事找真南人。',3300,()=>{setMood(null);setScene('white');setView('half');play('有事找真南人')});await step('彈指',2600,()=>{setScene('check');play('彈指')});await step('這片，是鎮營之寶。',3500,()=>play('鎮營之寶'));await step('別怕，有我在。',3300,()=>{setScene('red');play('別怕，有我在')});await step('全身旋轉',5200,()=>play('轉一圈'));
  if(demoing==me){setSub('');setView('half')}}
$('#demo').onclick=demo;
// ---------- 控制台 ----------
const TABS={talk:'說話',face:'表情',act:'動作',scene:'場景',live:'追蹤'};const openTab=k=>{for(const n in TABS){$('#p-'+n).classList.toggle('on',n==k);$('#t-'+n).setAttribute('aria-selected',n==k)}};
for(const k in TABS){const b=document.createElement('button');b.id='t-'+k;b.role='tab';b.textContent=TABS[k];b.onclick=()=>openTab(k);$('#tabs').append(b)}openTab('talk');
const mk=(box,list,f)=>list.forEach(n=>{const b=document.createElement('button');b.textContent=n;b.onclick=()=>f(n,b);$(box).append(b)});
const quit=()=>{if(demoing){demoing=0;setSub('')}};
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
let A;const cur={},head=[0,0,0],arm={},st={bow:0,blink:2,bt:-1,gx:0,gy:0,ng:1};
function setScene(k){BG.set(k);const n=k=='night';key.color.set(n?0xffc9a0:0xffffff);hemi.intensity=n?1.0:1.3;document.querySelectorAll('#scenes button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.k==k));store.set('zn-manga-scene',k)}
// 紅青錯位：先畫出角色剪影，往左右各錯開一點，再把角色疊上去
const RT=new THREE.WebGLRenderTarget(4,4),white=new THREE.MeshBasicMaterial({color:0xffffff,side:THREE.DoubleSide}),QS=new THREE.Scene(),QC=new THREE.OrthographicCamera(-1,1,1,-1,0,1),QM=new THREE.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,uniforms:{t:{value:RT.texture},p:{value:new THREE.Vector2()}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'uniform sampler2D t;uniform vec2 p;varying vec2 u;void main(){float r=texture2D(t,u-p).a,c=texture2D(t,u+p).a;vec3 col=mix(vec3(0.,.86,.93),vec3(.88,.04,.05),step(c,r)*step(.4,r));float a=max(r,c);if(r>.5&&c<=.5)col=vec3(.88,.04,.05);else if(c>.5&&r<=.5)col=vec3(0.,.89,.94);gl_FragColor=vec4(col,a);\n#include <colorspace_fragment>\n}'});QS.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),QM));
const chip=new THREE.Group();{const g=new THREE.SphereGeometry(.034,26,14),q=g.attributes.position;for(let i=0;i<q.count;i++){const x=q.getX(i)*1.2,z=q.getZ(i);q.setXYZ(i,x,q.getY(i)*.07+x*x*9-z*z*9,z)}g.computeVertexNormals();chip.add(new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:0xf3c65a})));const h=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:0x2a1605,side:THREE.BackSide}));h.scale.setScalar(1.07);h.scale.y=1.5;chip.add(h);{const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');x.translate(256,256);const r=x.createRadialGradient(0,0,20,0,0,150);r.addColorStop(0,'#fff');r.addColorStop(.55,'rgba(255,255,255,.95)');r.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=r;x.fillRect(-256,-256,512,512);x.fillStyle='#fff';for(let i=0;i<46;i++){x.save();x.rotate(i/46*6.283+Math.sin(i*9)*.05);const l=150+100*Math.abs(Math.sin(i*5.3));x.beginPath();x.moveTo(60,-7);x.lineTo(l,0);x.lineTo(60,7);x.fill();x.restore()}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const b=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthWrite:false}));b.scale.setScalar(.3);b.renderOrder=1;b.name='glow';chip.add(b);chip.scale.setScalar(1.35)}chip.position.set(0,1.3,.38);chip.rotation.set(.35,.3,0);chip.visible=false}
function paint(){A.H.view(C);const w=R.domElement.width,h=R.domElement.height;if(RT.width!=w>>1||RT.height!=h>>1)RT.setSize(w>>1,h>>1);const sm=R.shadowMap.autoUpdate;S.overrideMaterial=white;const gl=chip.getObjectByName('glow');if(chip.visible){chip.updateWorldMatrix(true,false);const w=new THREE.Vector3().setFromMatrixPosition(chip.matrixWorld);w.add(w.clone().sub(C.position).setLength(.075));gl.position.copy(chip.worldToLocal(w))}gl.visible=false;R.shadowMap.autoUpdate=false;R.setRenderTarget(RT);R.clear();R.render(S,C);S.overrideMaterial=null;gl.visible=true;R.setRenderTarget(null);R.shadowMap.autoUpdate=sm;R.clear();QM.uniforms.p.value.set(BG.key=='green'?0:.0042*Math.min(1,h/w*.9),BG.key=='green'?0:-.0018);if(BG.key!='green')R.render(QS,QC);R.render(S,C)}
function mix(a,b,k){for(let i=0;i<4;i++)a[i].lerp(b[i],k);for(let i=0;i<5;i++)a[4][i]=lerp(a[4][i],b[4][i],k);a[5]=lerp(a[5],b[5],k)}
let T=0;function step(dt){T+=dt;const t=T,k=v=>1-Math.exp(-dt*v),f={blinkL:.2,blinkR:.2,browDown:.22,smirk:.36,smile:.08};
  Object.assign(f,mood?FACES[mood]:{});let h=[.015*Math.sin(t*.9),.05*Math.sin(t*.43)+.02*Math.sin(t*1.1),.018*Math.sin(t*.61)],tgt={'-1':rest(-1),1:rest(1)},bow=0,spin=0;
  if(speech){speech.t+=dt;const c=speech.q.find(q=>speech.t>=q.t&&speech.t<q.t+q.d);const g=speech.t;h[0]+=.045*Math.sin(g*4.1);h[1]+=.09*Math.sin(g*1.3);h[2]+=.035*Math.sin(g*1.9);f.browUp=Math.max(f.browUp||0,.35*Math.max(0,Math.sin(g*2.2)));
    if(c){const e=Math.sin(clamp((speech.t-c.t)/c.d,0,1)*Math.PI)*.75+.25;for(const m in c.v)f[m]=Math.max((m=='open'?0:f[m]||0),c.v[m]*e)}else f.open=0;
    if(!act){tgt[1]=talkA(1,g,0);if(Math.sin(g*.7)>-.2)tgt[-1]=talkA(-1,g,1.4)}}
  if(mic)Object.assign(f,((m)=>({open:Math.max(m.open,live?.open||0),smile:Math.max(f.smile||0,m.smile),pucker:m.pucker}))(micMouth()));
  if(act){act.t+=dt;const a=act.a,q=act.t;if(q>a.d){if(act.back&&!demoing&&(view=='wide'||view=='full'))setView(act.back);act=null}else{if(a.sfx&&!act.p&&q>a.sfx[1]){act.p=1;pop(a.sfx[0])}if(a.L)tgt[-1]=a.L(q);if(a.both){tgt[-1]=a.both(-1);tgt[1]=a.both(1)}if(a.head)a.head(q).forEach((v,i)=>h[i]=i==1&&a.spin?h[i]:h[i]*.3+v);if(a.bow)bow=a.bow(q);if(a.spin)spin=a.spin(q);if(a.face&&!mood)for(const m in a.face)f[m]=Math.max(f[m]||0,a.face[m]*(m=='open'&&speech?0:1))}}
  // 眨眼與眼神
  st.blink-=dt;if(st.blink<0){st.blink=1.8+Math.random()*3.6;st.bt=0;st.gx=(Math.random()-.5)*.14;st.gy=(Math.random()-.5)*.06}
  let fast=0;if(st.bt>=0){st.bt+=dt;const u=st.bt/.17;if(u>1)st.bt=-1;else fast=Math.sin(u*Math.PI)}
  let gx=st.gx-head[1]*.25,tr=live&&performance.now()-live.at<900;
  if(tr){fast=0;h=[clamp(live.pitch,-.5,.5),clamp(live.yaw,-.95,.95),clamp(live.roll,-.5,.5)];for(const m of['blinkL','blinkR'])f[m]=live[m];if(!mic)f.open=live.open*.95;f.smile=Math.max(f.smile||0,live.smile);f.pucker=Math.max(f.pucker||0,live.pucker);f.browUp=live.browUp;f.browDown=live.browDown*.8;gx=clamp(live.gx,-.4,.4)}
  for(const m of MORPHS)cur[m]=lerp(cur[m]||0,f[m]||0,k(speech||mic||tr?(m=='open'||m=='pucker'?26:18):11));
  const out={...cur};for(const m of['blinkL','blinkR'])out[m]=clamp(Math.max(cur[m],fast),0,1);A.face(out);A.gaze(gx,st.gy-head[0]*.2);
  for(let i=0;i<3;i++)head[i]=lerp(head[i],h[i],k(tr?14:7));st.bow=lerp(st.bow,bow,k(9));
  A.headPiv.rotation.set(head[0],head[1],head[2]*.9);const br=Math.sin(t*1.75);A.torso.rotation.set(st.bow+.004*br,head[1]*.13,head[2]*.12+.006*Math.sin(t*.5));const hx=.012*Math.sin(t*.5);A.torso.position.set(hx,.95+.0012*br,-st.bow*.06);A.body.scale.set(1+.0025*br,1,1+.011*br);
  A.setLegs(hx,0);A.root.rotation.y=spin;A.root.position.x=act?.a.chip==2?-.2*Math.sin(spin):0;
  for(const a of A.arms){const s=a.s,q=arm[s]||=rest(s);mix(q,tgt[s],k(8.5));const bs=act&&act.t<act.a.d-.45?(act.a.bigB||(s<0&&act.a.big)||1):1;a.k=lerp(a.k||1,bs,k(8));a.hand.group.scale.setScalar(a.k);a.pose(a,V(q[0].x,q[0].y+.003*br,q[0].z),q[1],q[2],q[3],q[4],q[5])}A.neck()}
const CLK=new THREE.Clock();
function frame(){requestAnimationFrame(frame);if(document.hidden)return;const dt=Math.min(CLK.getDelta(),.05);step(dt);BG.tick(T,still);chip.visible=!!act?.a.chip&&act.t>.35;if(act?.a.chip)chip.position.set(0,act.a.chip==2?1.275:1.325,act.a.chip==2?.37:.4);if(act?.a.chip==2)chip.rotation.set(.2,0,1+.12*Math.sin(T*2));else chip.rotation.set(1.05+.1*Math.sin(T*2),0,.25);if(goal){const q=1-Math.exp(-dt*5);O.target.lerp(goal.t,q);C.position.lerp(goal.p,q);if(C.position.distanceTo(goal.p)<.004)goal=null}O.update();paint()}
try{await Promise.race([document.fonts.load('900 40px "Noto Sans TC"','真南人有事找'),wait(3500)]).catch(()=>{});
  A=await buildAvatar();A.arms.forEach(a=>a.pose=A.pose);A.root.add(chip);S.add(A.root);
  for(const k in SCENES){const b=document.createElement('button');b.textContent=SCENES[k];b.dataset.k=k;b.onclick=()=>setScene(k);$('#scenes').append(b)}
  const sv=store.get('zn-manga-scene');setScene(SCENES[sv]?sv:'red');$('#load').remove();frame();if(!still)setTimeout(()=>play('有事找真南人'),700);
  window.zhen={onFace,loadMesh,setView,setMood,play,setScene,talk,step,get live(){return live},setCal(b){base=b}};
}catch(e){console.error(e);$('#load').textContent='3D 畫面無法啟動，請換用較新的瀏覽器再試。'}
