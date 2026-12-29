import * as T from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {REG,BONES,TOUR,PIECES,EASY} from './data.js';
const $=i=>document.getElementById(i),B=Object.fromEntries(BONES.map(b=>[b.id,b])),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const st={tab:'see',sel:null,mesh:null,only:false,apart:false,reg:'all',tour:0,snd:false,q:'',build:null,quiz:null,lv:1};
const V=(...a)=>new T.Vector3(...a),shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
// 漫畫背景：放射線、網點、紅圓
{let s='<defs><pattern id="dot" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="8" cy="8" r="4.2" fill="#0a0a0f"/></pattern><radialGradient id="f"><stop offset=".62" stop-color="#000"/><stop offset="1" stop-color="#fff"/></radialGradient><mask id="m"><rect width="1000" height="1000" fill="url(#f)"/></mask></defs><rect width="1000" height="1000" fill="url(#dot)" mask="url(#m)" opacity=".35"/>',x=7;const r=()=>(x=x*16807%2147483647)/2147483647;
 for(let i=0;i<64;i++){const a=(i+r()*.8)/64*6.283,w=.008+r()*.02,n=400+r()*170,p=(t,d)=>`${(500+Math.cos(t)*d).toFixed()},${(500+Math.sin(t)*d).toFixed()}`;s+=`<polygon points="${p(a,n)} ${p(a-w,900)} ${p(a+w,900)}" fill="#0a0a0f"/>`}
 $('bg').innerHTML=s+'<circle cx="488" cy="500" r="292" fill="#12edf4"/><circle cx="500" cy="500" r="292" fill="#d4000a"/>'}
const stage=$('stage'),R=new T.WebGLRenderer({antialias:true,alpha:true});R.setPixelRatio(Math.min(devicePixelRatio,2));stage.insertBefore(R.domElement,$('lines'));R.domElement.setAttribute('aria-label','立體骨骼模型');
const scene=new T.Scene,cam=new T.PerspectiveCamera(30,1,.02,30),ctl=new OrbitControls(cam,R.domElement);ctl.enableDamping=!calm;ctl.minDistance=.12;ctl.maxDistance=7;
scene.add(new T.HemisphereLight(0xffffff,0x9a9ab0,1.7));const sun=new T.DirectionalLight(0xffffff,2);sun.position.set(-.8,1.1,.7);cam.add(sun);scene.add(cam);
const grad=new T.DataTexture(new Uint8Array([120,195,255]),3,1,T.RedFormat);grad.needsUpdate=true;
const toon=(c,o={})=>new T.MeshToonMaterial({color:c,gradientMap:grad,...o}),M={bone:toon('#f3ead6'),soft:toon('#a9dfe2'),tooth:toon('#ffffff'),on:toon('#12edf4'),kin:toon('#8fe3e6'),ghost:new T.MeshBasicMaterial({color:'#0a0a0f',transparent:true,opacity:.09,depthWrite:false}),slot:new T.MeshBasicMaterial({color:'#0a0a0f',transparent:true,opacity:.17,depthWrite:false}),bad:toon('#ff5a3c')};
const ink=new T.MeshBasicMaterial({color:'#0a0a0f',side:T.BackSide});ink.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 nrm;').replace('#include <project_vertex>','#include <project_vertex>\nvec3 nn=normalize(normalMatrix*nrm);mvPosition.xyz+=nn*(-mvPosition.z)*.0011;gl_Position=projectionMatrix*mvPosition;')};
const parts=[],by={};let LM={},dirty=1,tw=null,hooks=null;const all=new T.Group;scene.add(all);
const dot=new T.Mesh(new T.SphereGeometry(1,16,12),new T.MeshBasicMaterial({color:'#d4000a',depthTest:false}));dot.renderOrder=9;dot.visible=false;scene.add(dot);
const b64=(s,C)=>{const a=atob(s),u=new Uint8Array(a.length);for(let i=0;i<a.length;i++)u[i]=a.charCodeAt(i);return new C(u.buffer)};
function build(D){LM=D.l;const {lo,hi}=D;
 for(const r of D.m){const q=b64(r.p,Uint16Array),p=new Float32Array(q.length);for(let i=0;i<q.length;i++)p[i]=lo[i%3]+(hi[i%3]-lo[i%3])*q[i]/65535;
  const g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(p,3));g.setIndex(new T.BufferAttribute(b64(r.i,Uint16Array),1));g.computeVertexNormals();g.setAttribute('nrm',g.attributes.normal);g.computeBoundingBox();
  const m=new T.Mesh(g,M.bone),o=new T.Mesh(g,ink);m.add(o);o.raycast=()=>{};const c=g.boundingBox.getCenter(V());
  m.userData={e:r.e,z:r.z,s:r.s,en:r.en,c,off:V(c.x*1.1,(c.y-.95)*.42,(c.z+.03)*1.5),o,k:r.e==='too'?(/lower|mandib/i.test(r.en)||c.y<1.545?'tooD':'tooU'):r.e};
  all.add(m);parts.push(m);(by[r.e]??=[]).push(m)}}
const base=m=>{const e=m.userData.e;return e==='too'?M.tooth:e==='dis'||e==='cos'?M.soft:M.bone};
const paint=(m,mat,ol=true)=>{m.material=mat;m.userData.o.visible=ol;m.visible=true;m.renderOrder=mat.transparent?2:0};
function look(){dirty=1;dot.visible=false;
 if(st.tab==='build'&&st.build){for(const m of parts){const p=pieceOf(m);st.build.done.has(p)?paint(m,base(m)):paint(m,M.slot,false)}return}
 const q=st.tab==='quiz'&&st.quiz,cur=q&&q.list[q.i],set=st.tab==='tour'?TOUR[st.tour][2]:null;
 for(const m of parts){const u=m.userData;
  if(set){set[0]==='*'?paint(m,base(m)):set.includes(u.e)?paint(m,M.on):paint(m,base(m));continue}
  if(cur){const show=cur.t!=='find'||cur.ans;if(show&&u.e===cur.e)paint(m,M.on);else if(cur.ans?.m===m)paint(m,M.bad);else if(show&&B[cur.e].deep)paint(m,M.ghost,false);else paint(m,base(m));continue}
  if(st.tab==='see'&&st.sel){if(m===st.mesh)paint(m,M.on);else if(u.e===st.sel)paint(m,st.mesh?M.kin:M.on);else if(st.only)paint(m,M.ghost,false);else paint(m,base(m));continue}
  paint(m,base(m))}
 if(cur?.lm){dot.visible=true;dot.position.set(cur.lm[2],cur.lm[3],cur.lm[4])}}
const pieceOf=m=>PIECES.find(p=>p[2].includes(m.userData.k)||p[2].includes(m.userData.e))?.[0];
// 鏡頭
function fit(ms,dir,now){const b=new T.Box3,t=V();for(const m of ms){const bb=m.geometry.boundingBox.clone();if(st.apart)bb.translate(m.userData.off);b.union(bb)}
 const c=b.getCenter(V()),d=V(...dir).normalize(),side=V(0,1,0).cross(d).normalize(),up=d.clone().cross(side);let w=0,h=0,z=0;for(let i=0;i<8;i++){t.set(i&1?b.max.x:b.min.x,i&2?b.max.y:b.min.y,i&4?b.max.z:b.min.z).sub(c);w=Math.max(w,Math.abs(t.dot(side)));h=Math.max(h,Math.abs(t.dot(up)));z=Math.max(z,t.dot(d))}
 const H=stage.clientHeight,W=stage.clientWidth,k=Math.tan(cam.fov*Math.PI/360),tp=58,bt=st.tab==='see'?60:16,free=Math.max(.45,(H-tp-bt)/H),lab=labels().length?Math.max(.42,1-220/W):.9;
 const D=Math.max(h/k/free,w/k/(W/H)/lab,.16)+z*.6;c.addScaledVector(up,(tp-bt)/H*D*k);move(c.clone().addScaledVector(d,D),c,now)}
function move(p,t,now){if(calm||now){cam.position.copy(p);ctl.target.copy(t);ctl.update();tw=null;dirty=1;return}tw={a:cam.position.clone(),b:p,c:ctl.target.clone(),d:t,s:performance.now()}}
const inReg=r=>r==='all'?parts:parts.filter(m=>{const u=m.userData,b=B[u.e].reg;if(r==='arm')return ['arm','hand'].includes(b)&&u.s!=='R';if(r==='leg')return ['leg','foot'].includes(b)&&u.s!=='R';if(r==='hand'||r==='foot')return b===r&&u.s!=='R';return b===r&&(r!=='pelvis'||1)});
const pairOne=(e,s='L')=>by[e].filter(m=>['arm','hand','leg','foot'].includes(B[e].reg)?m.userData.s===s:true);
const D3={f:[.12,.04,1],b:[.12,.04,-1],s:[1,.03,.05]};
function focusBone(){const b=B[st.sel],s=st.mesh?.userData.s||'L',v=[...b.view];if(s==='R')v[0]*=-1;const big=['car','mca','pha','tar','mta','pto','tho','lum','cer','rtr','rfa','rfl','dis','cos','too'].includes(st.sel);fit(big||!st.mesh?pairOne(st.sel,s):[st.mesh],v)}
// 標籤與引線
function labels(){if(st.tab!=='see'||!st.sel||st.apart)return[];const s=st.mesh?.userData.s||'L';if(st.sel==='car'||st.sel==='tar')return pairOne(st.sel,s).map(m=>[m.userData.z,'',...m.userData.c.toArray()]);return LM[st.sel+s]||LM[st.sel]||[]}
const pv=V();function draw(){const L=labels(),W=stage.clientWidth,H=stage.clientHeight,box=$('labs');if(box.childElementCount!==L.length||box.dataset.k!==L.map(l=>l[0]+l[2]).join()){box.dataset.k=L.map(l=>l[0]+l[2]).join();box.replaceChildren(...L.map(l=>{const s=document.createElement('span');s.textContent=l[0];if(l[1]){const e=document.createElement('small');e.textContent=l[1];s.append(e)}return s}))}
 const P=L.map((l,i)=>{pv.set(l[2],l[3],l[4]).project(cam);const el=box.children[i];return{el,x:(pv.x+1)/2*W,y:(1-pv.y)/2*H,w:el.offsetWidth,h:el.offsetHeight}}).sort((a,b)=>a.x-b.x),n=Math.ceil(P.length/2);let s='';
 [P.slice(0,n),P.slice(n)].forEach((g,j)=>{g.sort((a,b)=>a.y-b.y);let y=58;const tot=g.reduce((a,p)=>a+p.h+5,0);g.forEach((p,i)=>{const rest=g.slice(i).reduce((a,q)=>a+q.h+5,0),Y=Math.max(y,Math.min(p.y-p.h/2,H-60-rest));y=Y+p.h+5;const X=j?W-p.w-8:8;p.el.style.transform=`translate(${X}px,${Y}px)`;const x1=j?X:X+p.w,y1=Y+p.h/2;s+=`<path d="M${x1} ${y1}L${p.x} ${p.y}" stroke="#fff" stroke-width="4"/><path d="M${x1} ${y1}L${p.x} ${p.y}" stroke="#0a0a0f" stroke-width="1.6"/><circle cx="${p.x}" cy="${p.y}" r="5.5" fill="#d4000a" stroke="#fff" stroke-width="2"/>`})});$('lines').innerHTML=s}
let ap=0,fly=[];function loop(t){requestAnimationFrame(loop);
 if(tw){const k=Math.min(1,(t-tw.s)/750),e=k<.5?4*k*k*k:1-(-2*k+2)**3/2;cam.position.lerpVectors(tw.a,tw.b,Math.max(0,e));ctl.target.lerpVectors(tw.c,tw.d,Math.max(0,e));dirty=1;if(k>=1)tw=null}
 const go=st.apart?1:0;if(ap!==go){ap=calm||Math.abs(go-ap)<.01?go:ap+(go-ap)*.14;for(const m of parts)m.position.copy(m.userData.off).multiplyScalar(ap);dirty=1}
 if(fly.length){fly=fly.filter(f=>{const k=calm?1:Math.min(1,(t-f.s)/600);f.m.position.copy(f.o).multiplyScalar((1-Math.max(0,k))**3);return k<1});dirty=1}
 if(ctl.update())dirty=1;if(dirty){dirty=0;if(dot.visible)dot.scale.setScalar(cam.position.distanceTo(dot.position)*.011);R.render(scene,cam);draw()}}
// 點選
let dn=null;R.domElement.addEventListener('pointerdown',e=>{dn=dn||[e.clientX,e.clientY,e.pointerId];if(e.pointerId!==dn[2])dn[0]=1e5;tw=null});addEventListener('pointercancel',()=>dn=null);
R.domElement.addEventListener('pointerup',e=>{const d=dn;dn=null;if(!d||Math.hypot(e.clientX-d[0],e.clientY-d[1])>8)return;const b=R.domElement.getBoundingClientRect(),ry=new T.Raycaster;let hit;cam.updateMatrixWorld();
 for(const[dx,dy]of[[0,0],[7,0],[-7,0],[0,7],[0,-7]]){ry.setFromCamera(new T.Vector2((e.clientX+dx-b.left)/b.width*2-1,1-(e.clientY+dy-b.top)/b.height*2),cam);hit=ry.intersectObjects(parts.filter(m=>m.material!==M.ghost),false)[0];if(hit)break}
 tap(hit?.object)});
function tap(m){if(st.tab==='see'){if(!m)return;pick(m.userData.e,m,true)}else if(st.tab==='tour'){if(m)tag(m.userData.z)}else if(st.tab==='build'){if(m)place(m)}else if(m)answer(null,m)}
let tt;function tag(s,keep){$('tag').textContent=s||'';$('tag').hidden=!s;clearTimeout(tt);if(s&&!keep)tt=setTimeout(()=>$('tag').hidden=true,2400)}
// 語音
let voice;function getV(){const v=speechSynthesis.getVoices().filter(x=>/zh[-_]?(TW|Hant)/i.test(x.lang));voice=v.find(x=>/yunjhe|limu|li-mu|male(?<!female)|男/i.test(x.name))||v[0]||speechSynthesis.getVoices().find(x=>/^zh/i.test(x.lang));return voice}
function say(s){try{speechSynthesis.cancel();if(!st.snd)return;const u=new SpeechSynthesisUtterance(s);u.lang='zh-TW';const v=getV();if(v)u.voice=v;u.pitch=v&&/yunjhe|limu|li-mu/i.test(v.name)?1:.7;u.rate=1.02;speechSynthesis.speak(u)}catch{}}
$('snd').onclick=()=>{if(!('speechSynthesis'in window)){tag('這個瀏覽器沒有語音功能');return}st.snd=!st.snd;$('snd').setAttribute('aria-pressed',st.snd);if(st.snd)say(st.tab==='tour'?TOUR[st.tour][4]:st.sel?B[st.sel].say:'點一塊骨頭，我講給你聽。');else say('')};
$('about').onclick=()=>$('dlg').showModal();$('dx').onclick=()=>$('dlg').close();
const talk=(t,i='face')=>`<div class="say"><img src="${i}.webp" alt="真南人" ${i==='face'?'':'style="object-position:32% 0"'}><p>${t}</p></div>`;
// 認識
function pick(e,m,stay){st.sel=e;const b=B[e];st.mesh=m||(['arm','hand','leg','foot'].includes(b.reg)?null:by[e].length===1?by[e][0]:null);st.only=!!b.deep||(stay&&st.only);bars();look();focusBone();panel();tag('');say(b.say)}
function pSee(){const b=st.sel&&B[st.sel];
 if(b){const m=st.mesh,z=m?.userData.z,own=m&&z!==b.zh&&!b.zh.includes(z);return `<h2>${own?z:b.zh}</h2><p class="en">${own?m.userData.en.replace(/^(Left|Right) (.)/,(a,q,c)=>c.toUpperCase()):b.en}</p>${talk(b.say)}
 <dl><dt>位置</dt><dd>${b.where}</dd><dt>數目</dt><dd>${b.n?`全身 ${b.n} 塊${own?`，屬於${b.zh}`:''}`:'不算在 206 塊裡'}</dd><dt>記法</dt><dd>${b.tip}</dd></dl>
 <div class="row"><button class="go" data-a="only">${st.only?'顯示其他骨頭':'只看這種骨頭'}</button><button class="chip" data-a="clr">回到全身</button></div>
 <h3>同一區的骨頭</h3>${chips(BONES.filter(x=>x.reg===b.reg))}`}
 return `<h2>全身 206 塊骨頭</h2><div class="sum" role="img" aria-label="中軸骨 80 塊，附肢骨 126 塊"><span style="flex:80;background:#fff;color:#0a0a0f">中軸骨 80</span><span style="flex:126;background:var(--r)">附肢骨 126</span></div>${talk('點模型上任何一塊骨頭，我講給你聽。想看清楚，就按「拆開」。')}
 <input type="search" id="q" placeholder="搜尋骨頭，中文或英文都可以" aria-label="搜尋骨頭" value="${st.q.replace(/[&"<>]/g,'')}"><div id="res">${res()}</div>`}
const chips=L=>`<div class="row">${L.map(b=>`<button class="chip" data-b="${b.id}" aria-pressed="${b.id===st.sel}">${b.zh}</button>`).join('')}</div>`;
function res(){const q=st.q.trim().toLowerCase();if(q){const L=BONES.filter(b=>(b.zh+b.en+b.where+b.tip+[...new Set(by[b.id].map(m=>m.userData.z+m.userData.en))].join()+(LM[b.id+'L']||LM[b.id]||[]).map(l=>l[0]+l[1]).join()).toLowerCase().includes(q));return L.length?chips(L):'<p class="sub" style="margin-top:12px">找不到，換個名稱試試。</p>'}
 return REG.slice(1).map(([r,n])=>`<h3>${n}</h3>${chips(BONES.filter(b=>b.reg===r))}`).join('')}
// 導覽
function pTour(){const t=TOUR[st.tour];return `<div class="meter"><i style="width:${(st.tour+1)/TOUR.length*100}%"></i></div><h2>${t[0]}</h2>${talk(t[4])}<div class="row"><button class="chip" data-a="prev" ${st.tour?'':'hidden'}>上一站</button><button class="go" data-a="next">${st.tour<TOUR.length-1?'下一站':'去拼骨架'}</button></div><p class="sub" style="margin-top:10px">第 ${st.tour+1} 站，共 ${TOUR.length} 站</p>`}
function goTour(i){st.tour=i;const t=TOUR[i];look();const ms=t[2][0]==='*'?parts:parts.filter(m=>t[2].includes(m.userData.e)&&(!['hand','foot'].includes(t[1])||m.userData.s==='L')&&(t[0]!=='手臂'||m.userData.s==='L'));fit(ms,t[3]);panel();tag(t[0]);say(t[4])}
// 拼裝
let thumb={};function thumbs(){if(thumb.skull)return;const W=180,r=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});r.setSize(W,W,false);const c=new T.PerspectiveCamera(24,1,.01,20);const s2=sun.clone();c.add(s2);scene.add(c);
 for(const m of parts)m.position.set(0,0,0);
 for(const p of PIECES){const b=new T.Box3,sided=!['skull','jaw','spine','cage'].includes(p[0]);for(const m of parts){const on=pieceOf(m)===p[0]&&(!sided||m.userData.s==='L');m.visible=on;if(on){m.material=base(m);m.userData.o.visible=true;b.union(m.geometry.boundingBox)}}const q=b.getBoundingSphere(new T.Sphere);c.position.copy(q.center).addScaledVector(V(...p[3]).normalize(),q.radius/Math.sin(12*Math.PI/180)*.97);c.lookAt(q.center);dot.visible=false;r.render(scene,c);thumb[p[0]]=r.domElement.toDataURL('image/png')}
 scene.remove(c);r.dispose();r.forceContextLoss()}
function newBuild(){thumbs();st.build={done:new Set,order:shuf(PIECES.map(p=>p[0])),cur:null,miss:0,msg:'骨架散掉了！先選一塊，再點它在人形上的位置。',img:'face'}}
function place(m){const b=st.build,p=pieceOf(m),nm=PIECES.find(x=>x[0]===b.cur)?.[1];if(b.done.size===PIECES.length)return tag(m.userData.z);if(!b.cur){b.msg='先在下面選一塊骨頭。';return panel()}if(b.done.has(p))return;
 if(p===b.cur){b.done.add(p);b.cur=null;const now=performance.now();parts.filter(x=>pieceOf(x)===p).forEach(x=>fly.push({m:x,s:now,o:V((x.userData.s==='R'?-1:1)*.5,.12,.9)}));b.msg=`對了，這是${nm}。`;b.img='wink';if(b.done.size===PIECES.length)b.msg=b.miss?`拼好了，中間放錯 ${b.miss} 次。再來一次，挑戰全對。`:'一次都沒放錯，這副骨架交給你，我放心。'}
 else{b.miss++;b.img='grin';b.msg=`差一點，那裡是${PIECES.find(x=>x[0]===p)[1]}的位置，再找找看。`}
 look();panel();tag(b.img==='wink'?nm:'差一點');say(b.msg)}
function pBuild(){const b=st.build,n=b.done.size;return `<div class="meter"><i style="width:${n/12*100}%"></i></div><h2>${n===12?'骨架完成':'把骨架拼回去'}</h2>${talk(b.msg,b.img)}${n===12?'<div class="row"><button class="go" data-a="again">再拼一次</button><button class="go r" data-t="quiz">去挑戰</button></div>':`<div class="tray">${b.order.filter(p=>!b.done.has(p)).map((p,i)=>`<button data-p="${p}" aria-pressed="${p===b.cur}" aria-label="待拼骨頭 ${i+1}"><img src="${thumb[p]}" alt=""></button>`).join('')}</div>`}`}
// 挑戰
function newQuiz(){const hard=st.lv===2,pool=hard?BONES.filter(b=>b.n).map(b=>b.id):EASY,Q=[],near=(e,n)=>{const a=shuf(pool.filter(x=>x!==e&&B[x].reg===B[e].reg)),o=shuf(pool.filter(x=>x!==e&&B[x].reg!==B[e].reg));return [...a.slice(0,2),...o,...a.slice(2)].slice(0,n)};
 const es=shuf(pool);for(let i=0;i<10;i++){const e=es[i];if(hard&&i%3===2){const ks=shuf(Object.keys(LM).filter(k=>!k.endsWith('R')));const used=Q.map(q=>q.k),k=ks.find(k=>!used.includes(k)),lm=shuf(LM[k])[0],id=k.slice(0,3),names=[...new Set(Object.values(LM).flat().map(l=>l[0]))].filter(n=>n!==lm[0]);const same=LM[k].map(l=>l[0]).filter(n=>n!==lm[0]);Q.push({t:'lm',k,e:id,lm,opts:shuf([lm[0],...[...new Set([...shuf(same).slice(0,2),...shuf(names)])].slice(0,3)])})}
  else if(i%2===0&&!B[e].deep)Q.push({t:'find',e});else Q.push({t:'name',e,opts:shuf([e,...near(e,3)])})}
 st.quiz={list:Q,i:0,ok:0,bad:[]};showQ()}
function showQ(){const q=st.quiz,c=q.list[q.i];st.apart=false;bars();look();tag('');if(!c){fit(parts,D3.f);panel();const s=endMsg();say(s);return}
 if(c.t==='find')fit(parts,D3.f);else{const b=B[c.e];fit(c.t==='lm'?pairOne(c.e):['head','hand','foot'].includes(b.reg)?inReg(b.reg):pairOne(c.e),b.view)}panel();if(c.t==='find')say(`請點出${B[c.e].zh}`)}
const endMsg=()=>{const n=st.quiz.ok;return n===10?'十題全對，換你來當老師。':n>=7?'很穩，把錯的那幾塊再看一次就好。':'沒關係，骨頭不會跑。點下面錯的，我再講一次。'};
function answer(o,m){const q=st.quiz,c=q?.list[q.i];if(!c||c.ans)return;if(c.t==='find'?!m:o==null)return;const ok=c.t==='find'?m.userData.e===c.e:c.t==='lm'?o===c.lm[0]:o===c.e;c.ans={ok,o,m:ok?null:m};ok?q.ok++:q.bad.push(c.e);look();if(c.t==='find'&&!ok)fit(pairOne(c.e),B[c.e].view);panel();say(ok?'答對了':`這是${c.t==='lm'?c.lm[0]:B[c.e].zh}`)}
function pQuiz(){const q=st.quiz;if(!q)return `<img class="shot" src="wink.webp" alt="真南人眨眼指向你"><h2>十題挑戰</h2><p class="sub" style="margin-top:6px">在模型上找骨頭，或說出亮起來的骨頭叫什麼。</p><div class="row"><button class="chip" data-l="1" aria-pressed="${st.lv===1}">入門：20 種常見骨頭</button><button class="chip" data-l="2" aria-pressed="${st.lv===2}">進階：全部骨頭加標誌</button></div><div class="row"><button class="go" data-a="start">開始</button></div>`;
 const c=q.list[q.i];if(!c)return `<img class="shot" src="${q.ok>=7?'end':'grin'}.webp" alt="真南人"><p><span class="big">${q.ok}</span> 題答對，共 10 題</p>${talk(endMsg())}${q.bad.length?`<h3>再看一次</h3>${chips([...new Set(q.bad)].map(e=>B[e]))}`:''}<div class="row"><button class="go" data-a="start">再考一次</button><button class="chip" data-a="quit">換難度</button></div>`;
 const a=c.ans,b=B[c.e],T1=c.t==='find'?`點出${b.zh}`:c.t==='lm'?`${b.zh}上的紅點是什麼？`:'亮起來的是哪一塊？',nm=o=>c.t==='lm'?o:B[o].zh;
 return `<div class="meter"><i style="width:${q.i*10}%"></i></div><p class="sub">第 ${q.i+1} 題，答對 ${q.ok} 題</p><h2>${T1}</h2>${c.t==='find'?`<p class="en">${b.en}</p>`:`<div class="opt">${c.opts.map(o=>`<button data-o="${o}" class="${a?(o===(c.t==='lm'?c.lm[0]:c.e)?'ok':o===a.o?'no':''):''}" ${a?'disabled':''}>${nm(o)}</button>`).join('')}</div>`}${a?talk((a.ok?'答對了。':c.t==='name'?`差一點，這是${b.zh}。`:c.t==='find'?`你點到的是${a.m.userData.z}，亮起來的才是${b.zh}。`:'差一點。')+(c.t==='lm'?`這是${c.lm[0]}，英文是 ${c.lm[1]}。`:b.tip+'。'),a.ok?'wink':'grin')+`<div class="row"><button class="go" data-a="nq">${q.i<9?'下一題':'看成績'}</button></div>`:c.t==='find'?'<p class="sub" style="margin-top:10px">可以旋轉、放大，再點你的答案。</p>':''}`}
// 介面
const TABS=[['see','認識'],['tour','導覽'],['build','拼裝'],['quiz','挑戰']];
function panel(){const p=$('panel');p.innerHTML={see:pSee,tour:pTour,build:pBuild,quiz:pQuiz}[st.tab]();p.scrollTop=0;$('q')?.addEventListener('input',e=>{st.q=e.target.value;$('res').innerHTML=res()})}
function bars(){$('tabs').innerHTML=TABS.map(([k,n])=>`<button role="tab" data-t="${k}" aria-selected="${k===st.tab}">${n}</button>`).join('');$('top').innerHTML=[['f','正面'],['b','背面'],['s','側面']].map(([k,n])=>`<button data-d="${k}">${n}</button>`).join('')+(st.tab==='see'||st.tab==='tour'?`<button data-a="apart" aria-pressed="${st.apart}">拆開</button>`:'');const s=st.tab==='see';$('reg').hidden=!s;$('reg').innerHTML=REG.map(([k,n])=>`<button data-r="${k}" aria-pressed="${k===st.reg&&!st.sel}">${n}</button>`).join('')}
function tab(t){st.tab=t;st.apart=false;tag('');say('');if(t!=='see'){st.sel=st.mesh=null}bars();if(t==='tour')return goTour(st.tour);if(t==='build'&&!st.build)newBuild();if(t==='quiz'&&st.quiz)return showQ();look();fit(parts,D3.f);panel()}
document.addEventListener('click',e=>{const x=e.target.closest('button');if(!x)return;const d=x.dataset;
 if(d.t)tab(d.t);else if(d.b){if(st.tab!=='see'){st.tab='see';bars()}pick(d.b)}else if(d.d){const k=D3[d.d];if(st.sel){fit(st.mesh&&!['car','tar'].includes(st.sel)?[st.mesh]:pairOne(st.sel),k)}else if(st.tab==='tour'){const t=TOUR[st.tour];fit(t[2][0]==='*'?parts:parts.filter(m=>t[2].includes(m.userData.e)),k)}else fit(st.tab==='see'?inReg(st.reg):parts,k)}
 else if(d.r){st.reg=d.r;st.sel=st.mesh=null;st.only=false;tag('');bars();look();fit(inReg(d.r),{foot:[.7,.8,.8],spine:[1,.02,-.15],head:[.5,.1,1]}[d.r]||D3.f);panel()}
 else if(d.p){st.build.cur=d.p;st.build.msg='選好了，點人形上的位置。';st.build.img='face';panel()}else if(d.l){st.lv=+d.l;panel()}else if(d.o)answer(d.o)
 else if(d.a){({only(){st.only=!st.only;look();panel()},clr(){st.sel=st.mesh=null;st.only=false;st.reg='all';tag('');say('');bars();look();fit(parts,D3.f);panel()},prev(){goTour(st.tour-1)},next(){st.tour<TOUR.length-1?goTour(st.tour+1):(st.tour=0,tab('build'))},apart(){st.apart=!st.apart;bars();const t=TOUR[st.tour];fit(st.tab==='tour'&&t[2][0]!=='*'&&!st.apart?parts.filter(m=>t[2].includes(m.userData.e)):st.sel?by[st.sel]:inReg(st.reg),st.sel?B[st.sel].view:D3.f)},again(){newBuild();look();panel()},start(){newQuiz()},quit(){st.quiz=null;look();panel()},nq(){st.quiz.i++;showQ()}})[d.a]?.()}});
new ResizeObserver(()=>{const w=stage.clientWidth,h=stage.clientHeight;R.setSize(w,h,false);R.domElement.style.width=w+'px';R.domElement.style.height=h+'px';cam.aspect=w/h;cam.updateProjectionMatrix();dirty=1}).observe(stage);
async function boot(s={}){try{const r=await fetch('bones.json');if(!r.ok)throw Error(r.status);const rd=r.body.getReader(),ch=[];let n=0;for(;;){const{done,value}=await rd.read();if(done)break;ch.push(value);n+=value.length;$('lb').style.width=Math.min(96,n/42000)+'%'}
 build(JSON.parse(await new Blob(ch).text()));bars();panel();look();fit(parts,D3.f,true);requestAnimationFrame(loop);if(s.tab)tab(s.tab);if(s.sel)pick(s.sel);$('load').classList.add('off');setTimeout(()=>$('load').hidden=true,450);window.__st=st}catch(e){console.error(e);$('lt').textContent='模型沒有載入成功，請檢查網路後重新整理。'}}
const hot=window.claude?.hot;hot?.snapshot?.(()=>({tab:st.tab==='see'?null:st.tab,sel:st.sel}));hot?.ready?hot.ready(boot):boot(hot?.data??{});
