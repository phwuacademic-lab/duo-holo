import * as T from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {REG,STRETCH,ANY_EM,ANY_UR,CARE,SRC,RUB,TECH,HORN,HTECH,HGATE,parse} from './care.js';
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

// 十四經：名稱、時辰、走向
const CH=[['LU','手太陰肺經','寅','從胸部外側走向拇指'],['LI','手陽明大腸經','卯','從食指沿手臂外側走到鼻旁'],['ST','足陽明胃經','辰','從眼下經胸腹、腿前外側走到第二趾'],['SP','足太陰脾經','巳','從大拇趾沿腿內側走到胸側'],['HT','手少陰心經','午','從腋窩沿手臂內側走到小指'],['SI','手太陽小腸經','未','從小指沿手臂後側、肩胛走到耳前'],['BL','足太陽膀胱經','申','從內眼角過頭頂、背部、腿後走到小趾'],['KI','足少陰腎經','酉','從足底沿腿內側走到鎖骨下'],['PC','手厥陰心包經','戌','從胸部沿手臂內側中線走到中指'],['TE','手少陽三焦經','亥','從無名指沿手臂外側中線走到眉梢'],['GB','足少陽膽經','子','從外眼角經頭側、身側、腿外側走到第四趾'],['LR','足厥陰肝經','丑','從大拇趾沿腿內側走到胸脅'],['GV','督脈','','沿背部正中線上行過頭頂到面部'],['CV','任脈','','沿腹部正中線上行到下唇']].map(a=>({id:a[0],nm:a[1],h:a[2],way:a[3]}));
const HR=['子','丑','寅','卯','辰','巳','午','未','申','酉','戌','亥'],chOf=h=>CH.find(c=>c.h===h),chBy=Object.fromEntries(CH.map(c=>[c.id,c]));
const COMMON=['LI4','PC6','ST36','SP6','GB20','GB21','LR3','BL57','GV20','LI11'];
const PREG=['LI4','SP6','GB21','BL60','BL67'],NOP=['ST9','ST12','HT1','SP12','BL1'];
const ALIAS={手腕:'腕',膝蓋:'膝',腳踝:'踝',肩膀:'肩',脖子:'頸',手肘:'肘',肚子:'腹',腰部:'腰',眼睛:'眼',背部:'背',小腿:'小腿'};
const FACE=['LI20','ST2','ST4','ST6','ST7','ST8','SI18','SI19','BL1','BL2','BL4','BL7','TE21','TE23','GB1','GB2','GB8','GB14','GV20','GV23','GV24+','GV26','CV24'],BELLY=['ST25','ST29','KI11','KI16','KI21','CV3','CV4','CV6','CV8','CV12'];
const MOVES=[
{id:'elbow',nm:'彎手肘',max:120,on:['bra','bbl','bbs','brd'],off:['tri'],f:(a,s)=>({['fore'+s]:[-a,0,0]}),at:['fore',.62,[.75,.1,.65]],tip:'肱肌是彎手肘的主力，肱三頭肌同時被拉長。'},
{id:'raise',nm:'手臂前舉',max:90,on:['del','cor','pma'],off:['tma'],f:(a,s)=>({['uarm'+s]:[-a,0,0]}),at:['uarm',.95,[.85,.1,.5]],tip:'三角肌前側與喙肱肌帶手臂往前。'},
{id:'abd',nm:'手臂側抬',max:90,on:['del','ssp'],off:['pma','tma'],f:(a,s)=>({['uarm'+s]:[0,0,s=='L'?a:-a]}),at:['uarm',1.1,[.1,.1,1]],tip:'真人側抬時肩胛骨也會上旋，這裡只轉肩關節。'},
{id:'wrist',nm:'彎手腕',max:60,on:['fcr','pal','fcu'],off:['ecr','ecu','edc'],f:(a,s)=>({['hand'+s]:[-a,0,0]}),at:['hand',.5,[.7,0,.7]],tip:'內關就在掌長肌腱旁，彎手腕時最容易找到。'},
{id:'knee',nm:'彎膝蓋',max:110,on:['bfe','ste','sme','gas'],off:['vla','vme','vin','rfe'],f:(a,s)=>({['shank'+s]:[a,0,0]}),at:['shank',1.05,[1,.05,-.1]],tip:'大腿後側縮短，股四頭肌被拉長。'},
{id:'hip',nm:'抬大腿',max:80,on:['ili','rfe','sar','tfl'],off:['gma','bfe','ste','sme'],f:(a,s)=>({['thigh'+s]:[-a,0,0]}),at:['thigh',1.25,[1,.05,.35]],tip:'坐太久時髂腰肌長時間處在縮短位置。'},
{id:'toe',nm:'踮腳尖',max:40,on:['gas','sol','fib','tpo'],off:['tan','edl'],f:(a,s)=>({['foot'+s]:[a,0,0]}),at:['foot',.75,[.9,.1,-.3]],tip:'承山正好在腓腸肌兩個肌腹的交界。'},
{id:'nod',nm:'低頭',max:40,on:['scm'],off:['trap','spl','ssc','sub'],f:a=>({head:[a,0,0]}),at:['head',.8,[1,.05,-.25]],tip:'滑手機的姿勢：後頸肌群一直被拉長，風池、天柱就在這裡。'},
{id:'squat',nm:'深蹲',max:90,on:['vla','vme','vin','gma'],off:['sol'],f:a=>{const r=a*.38,h=-(a*.62+r),k=a;return{root:[r,0,0],thighL:[h,0,0],thighR:[h,0,0],shankL:[k,0,0],shankR:[k,0,0],footL:[-(r+h+k),0,0],footR:[-(r+h+k),0,0],uarmL:[-a*.75,0,0],uarmR:[-a*.75,0,0],feet:1}},at:['shank',2.1,[1,.12,.45]],tip:'下蹲時股四頭肌與臀大肌都被拉長，邊拉長邊用力，才能慢慢蹲下去。'}];

// 讀檔
const bar=(p,t)=>{$('lb').style.width=p+'%';if(t)$('lt').textContent=t};
async function grab(u,total,from,to){const r=await fetch(u);if(!r.ok)throw Error(u+' '+r.status);if(!r.body)return r.json();const rd=r.body.getReader(),bs=[];let n=0;for(;;){const{done,value}=await rd.read();if(done)break;bs.push(value);n+=value.length;bar(from+(to-from)*Math.min(1,n/total),`正在搬人體模型進館，已收到 ${(n/1048576).toFixed(1)} MB`)}return JSON.parse(await new Blob(bs).text())}
const b64=(s,C)=>{const a=atob(s),u=new Uint8Array(a.length);for(let i=0;i<a.length;i++)u[i]=a.charCodeAt(i);return new C(u.buffer)};

let D,PT,byId={},mus={},musName={};
const st={ow:{who:'self',tool:'hand',horn:'',guide:null,text:'',reg:null,side:'B',step:0,flag:{},lv:3,out:null,msg:''},tab:'ow',layer:'skin',ch:'ST',pt:'ST36L',mu:'tan',mv:'elbow',ang:0,reg:'全部',flow:false,play:false,quiz:null,q:'',lines:true};
const stage=$('stage'),R=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});
R.setPixelRatio(Math.min(devicePixelRatio,2));stage.insertBefore(R.domElement,$('labs'));R.domElement.setAttribute('aria-label','立體人體模型');
const scene=new T.Scene(),cam=new T.PerspectiveCamera(32,1,.05,20),ctl=new OrbitControls(cam,R.domElement);
ctl.enableDamping=!calm;ctl.minDistance=.25;ctl.maxDistance=5;ctl.enablePan=true;
scene.add(new T.HemisphereLight(0xffffff,0x8a8aa0,1.7));const sun=new T.DirectionalLight(0xffffff,2.1);cam.add(sun);sun.position.set(-.8,1.1,.6);scene.add(cam);
const grad=new T.DataTexture(new Uint8Array([120,190,255]),3,1,T.RedFormat);grad.needsUpdate=true;
// 卡通上色加黑色墨線邊
function ink(o,edge=.3){const m=new T.MeshToonMaterial({gradientMap:grad,...o});m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`float ed=abs(dot(normalize(normal),normalize(vViewPosition)));outgoingLight*=smoothstep(${(edge-.1).toFixed(2)},${edge.toFixed(2)},ed)*.93+.07;\n#include <opaque_fragment>`)};m.customProgramCacheKey=()=>'ink'+edge;return m}
const grp={skin:new T.Group,face:new T.Group,bone:new T.Group,muscle:new T.Group,organ:new T.Group};for(const k in grp)scene.add(grp[k]);
let bones=[],bi={},skel,skinMesh,ghost,ptsObj,lineMesh={},flowPts;
const V=(a,b,c)=>new T.Vector3(a,b,c),hot={value:Array.from({length:6},()=>new T.Vector4(0,0,0,0))};

function build(M){
  bones=D.bones.map((b,i)=>{const o=new T.Bone;o.name=b.n;bi[b.n]=i;return o});
  D.bones.forEach((b,i)=>{const j=b.j,p=b.p<0?[0,0,0]:D.bones[b.p].j;bones[i].position.set(j[0]-p[0],j[1]-p[1],j[2]-p[2]);b.p<0?scene.add(bones[i]):bones[b.p].add(bones[i])});
  scene.updateMatrixWorld(true);skel=new T.Skeleton(bones);const I=new T.Matrix4;
  const lo=D.lo,hi=D.hi;
  for(const r of M){
    const q=b64(r.p,Uint16Array),n=r.n,pos=new Float32Array(n*3);for(let i=0;i<n*3;i++){const k=i%3;pos[i]=lo[k]+(hi[k]-lo[k])*q[i]/65535}
    const g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(pos,3));g.setIndex(new T.BufferAttribute(b64(r.i,Uint16Array),1));g.computeVertexNormals();
    const b=b64(r.b,Uint8Array),w=b64(r.w,Uint8Array),si=new Uint16Array(n*4),sw=new Float32Array(n*4);for(let i=0;i<n;i++){si[i*4]=b[i*2];si[i*4+1]=b[i*2+1];sw[i*4]=w[i]/255;sw[i*4+1]=1-w[i]/255}
    g.setAttribute('skinIndex',new T.BufferAttribute(si,4));g.setAttribute('skinWeight',new T.BufferAttribute(sw,4));
    let mat;
    if(r.layer==='skin'){const h=b64(r.c,Uint8Array),k=b64(r.r,Uint8Array),l=b64(r.l,Uint8Array),t=new Uint8Array(n*4);for(let i=0;i<n;i++){t[i*4]=h[i];t[i*4+1]=k[i];t[i*4+2]=l[i]}g.setAttribute('zone',new T.BufferAttribute(t,4,true));mat=ink({color:'#e3a577'},.26);const f=mat.onBeforeCompile;
      mat.onBeforeCompile=s=>{f(s);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 zone;varying vec4 vZ;varying vec3 vP;').replace('#include <begin_vertex>','#include <begin_vertex>\nvZ=vec4(zone.xyz,position.y);vP=position;');s.uniforms.hot=hot;s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec4 vZ;varying vec3 vP;uniform vec4 hot[6];').replace('#include <color_fragment>',`if(vZ.x>.5)diffuseColor.rgb=vec3(.006,.006,.012);else if(vZ.y>.5&&vZ.w<.975&&vZ.w>.72){diffuseColor.rgb=vec3(.012,.03,.09);if(vZ.w>.955||vZ.w<.728)diffuseColor.rgb=vec3(.007,.84,.9);}else if(vZ.z>.5)diffuseColor.rgb=vec3(.5,.13,.09);float hh=0.;for(int i=0;i<6;i++)if(hot[i].w>0.)hh=max(hh,1.-smoothstep(.35,1.,distance(vP,hot[i].xyz)/hot[i].w));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.66,0.,.01),hh*.88);`)};mat.customProgramCacheKey=()=>'skin'}
    else if(r.layer==='bone')mat=ink({color:'#efe6d2'},.3);
    else if(r.layer==='muscle')mat=ink({color:'#c8322c'},.38);
    else mat=ink({color:r.col},r.layer==='face'?.12:.3);
    const m=new T.SkinnedMesh(g,mat);m.bind(skel,I);m.frustumCulled=false;m.userData=r;delete r.p;delete r.i;delete r.b;delete r.w;grp[r.layer].add(m);
    if(r.layer==='skin'){skinMesh=m;ghost=new T.SkinnedMesh(g,new T.MeshBasicMaterial({color:'#bff8ff',transparent:true,opacity:.1,depthWrite:false}));ghost.bind(skel,I);ghost.frustumCulled=false;scene.add(ghost)}
    if(r.layer==='muscle')(mus[r.m]??=[]).push(m);
  }
  // 經絡線：做成跟著骨架走的細管
  for(const p of D.paths){const c=p.v,N=c.length,S=6,pos=[],si=[],sw=[],ix=[];for(let i=0;i<N;i++){const a=V(...c[Math.max(0,i-1)]),b=V(...c[Math.min(N-1,i+1)]),t=b.sub(a).normalize(),u=V(.3,.5,.81).cross(t).normalize(),v=t.clone().cross(u),e=Object.entries(c[i][3]);for(let k=0;k<S;k++){const h=k/S*6.283;pos.push(c[i][0]+(u.x*Math.cos(h)+v.x*Math.sin(h))*.0017,c[i][1]+(u.y*Math.cos(h)+v.y*Math.sin(h))*.0017,c[i][2]+(u.z*Math.cos(h)+v.z*Math.sin(h))*.0017);si.push(+e[0][0],+(e[1]?.[0]??0),0,0);sw.push(e[0][1],e[1]?.[1]??0,0,0);if(i<N-1){const x=i*S+k,y=i*S+(k+1)%S;ix.push(x,x+S,y,y,x+S,y+S)}}}
    const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('skinIndex',new T.Uint16BufferAttribute(si,4));g.setAttribute('skinWeight',new T.Float32BufferAttribute(sw,4));g.setIndex(ix);
    const m=new T.SkinnedMesh(g,new T.MeshBasicMaterial({color:'#12edf4',transparent:true}));m.bind(skel,I);m.frustumCulled=false;m.renderOrder=2;(lineMesh[p.ch]??=[]).push(m);scene.add(m)}
  const mk=n=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('col',new T.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('sz',new T.BufferAttribute(new Float32Array(n),1));
    const o=new T.Points(g,new T.ShaderMaterial({uniforms:{pr:{value:R.getPixelRatio()}},vertexShader:'attribute vec3 col;attribute float sz;uniform float pr;varying vec3 c;void main(){c=col;vec4 p=modelViewMatrix*vec4(position,1.);float k=clamp(1.5/-p.z,.5,1.);p.xyz*=.985;gl_Position=projectionMatrix*p;gl_PointSize=sz*pr*k;if(sz<.5)gl_Position=vec4(2.,2.,2.,1.);}',fragmentShader:'varying vec3 c;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(d>.34?vec3(.02,.02,.04):c,1.);}'}));o.frustumCulled=false;o.renderOrder=3;scene.add(o);return o};
  ptsObj=mk(PT.length);flowPts=mk(24);flowPts.visible=false;
}
// 與顯示卡相同的骨架變形，用來移動穴位與量肌肉長度
const mats=[],tv=V(),tv2=V();
function refresh(){scene.updateMatrixWorld(true);skel.update();for(let i=0;i<bones.length;i++)mats[i]=new T.Matrix4().fromArray(skel.boneMatrices,i*16);for(const k in grp)for(const m of grp[k].children)m.boundingSphere=null;
  const a=ptsObj.geometry.attributes.position;PT.forEach((p,i)=>{def(p.p,p.w,p.v3);nor(p.n,p.w,p.n3);a.setXYZ(i,p.v3.x,p.v3.y,p.v3.z)});a.needsUpdate=true;dirty=1}
function def(p,w,o){o.set(0,0,0);for(const k in w){tv.set(p[0],p[1],p[2]).applyMatrix4(mats[k]);o.addScaledVector(tv,w[k])}return o}
function nor(p,w,o){o.set(0,0,0);for(const k in w){tv.set(p[0],p[1],p[2]).transformDirection(mats[k]);o.addScaledVector(tv,w[k])}return o.normalize()}
// 長度變化＝各關節轉角×該肌肉的力臂（由模型量得）
function delta(id){const f=MOVES.find(x=>x.id===st.mv).f(st.ang*Math.PI/180,'L'),r=D.rates[id];let s=0;for(const j in r){const a=f[j==='head'?j:j+'L'];if(a)s+=a[0]*r[j][0]+a[2]*r[j][1]}return s}
let axisQ=new T.Quaternion,eul=new T.Euler;
function pose(){applyPose(st.tab==='mv'?MOVES.find(x=>x.id===st.mv).f(st.ang*Math.PI/180,'L'):{})}
function applyPose(f){
  bones.forEach((b,i)=>{b.quaternion.identity();const d=D.bones[i],p=d.p<0?[0,0,0]:D.bones[d.p].j;b.position.set(d.j[0]-p[0],d.j[1]-p[1],d.j[2]-p[2])});
  const turn=(b,ax,v)=>{if(v)b.quaternion.multiply(axisQ.setFromAxisAngle(ax,v))};
  for(const k in f){if(k==='feet')continue;const b=bones[bi[k]],[x,y,z]=f[k];turn(b,V(...D.bones[bi[k]].a),x);turn(b,V(0,1,0),y);turn(b,V(0,0,1),z)}
  if(f.feet){scene.updateMatrixWorld(true);const g=bones[bi.footL].getWorldPosition(V()),h=D.bones[bi.footL].j;bones[0].position.y+=h[1]-g.y;bones[0].position.z+=h[2]-g.z}
  refresh()}

// 外觀狀態
let dirty=1;const cT=new T.Color;
function paint(){
  const L=st.layer,q=st.quiz&&st.tab==='qz';stage.classList.toggle('cy',L==='muscle'||L==='organ');
  grp.skin.visible=L==='skin';grp.face.visible=L==='skin';grp.bone.visible=L!=='skin';grp.muscle.visible=L==='muscle';grp.organ.visible=L==='organ';ghost.visible=L==='organ'||L==='bone';
  const act=st.tab==='mv'?MOVES.find(m=>m.id===st.mv):null,pm=st.tab==='pt'?byId[st.pt]?.u||[]:[];
  for(const id in mus)for(const m of mus[id]){let c='#c8322c',o=1;
    const S=m.userData.id.endsWith('L')||act&&['nod','squat'].includes(act.id);
    if(act){if(!S){c='#8d5a55';o=.16}else if(act.on.includes(id))c='#ff4a1c';else if(act.off.includes(id))c='#12edf4';else{c='#8d5a55';o=.16}}
    else if(st.tab==='mu'&&st.mu){if(id===st.mu)c='#12edf4';else{c='#b0504a';o=.2}}
    else if(pm.includes(id))c='#ff8a5c';
    m.material.color.set(c);if((o<1)!==m.material.transparent){m.material.transparent=o<1;m.material.depthWrite=o===1;m.material.needsUpdate=true}m.material.opacity=o;m.renderOrder=o<1?1:0}
  for(const m of grp.bone.children){m.material.transparent=false;}
  const show=st.lines&&!q;for(const c in lineMesh)for(const m of lineMesh[c]){const on=c===st.ch&&(st.tab==='pt'||st.tab==='ch');m.visible=show&&(on||st.tab==='ch');m.material.opacity=on?1:.28;m.material.color.set(on?'#12edf4':'#ffffff')}
  const g=ptsObj.geometry,ca=g.attributes.col,sa=g.attributes.sz;PT.forEach((p,i)=>{let s=0,c='#12edf4';if(show&&st.tab!=='mv'){const on=p.id===st.pt&&st.tab==='pt';if(st.tab==='mu'){s=p.u.includes(st.mu)?13:0}else{s=on?24:p.ch===st.ch?14:7;c=on?'#ff2a34':p.ch===st.ch?'#12edf4':'#ffffff'}}
    if(show&&act){const near=(p.side!=='R'||act.id==='nod'||act.id==='squat')&&!FACE.includes(p.code)&&p.u.some(u=>act.on.includes(u)||act.off.includes(u));s=near?11:0}
    if(st.tab==='ow'){const o=st.ow.out;s=o&&o.pts&&o.pts.includes(p.id)?18:0;c='#12edf4'}
    if(q&&st.quiz.hit&&p.code===st.quiz.set[st.quiz.i]){s=22;c='#12edf4'}p.sz=s;cT.set(c);ca.setXYZ(i,cT.r,cT.g,cT.b);sa.setX(i,s)});ca.needsUpdate=sa.needsUpdate=true;
  document.querySelectorAll('#lay button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l==='line'?st.lines:b.dataset.l===L));dirty=1}
// 鏡頭
let fly=null;
function go(t,dir,d,quick){const n=V(...dir).normalize(),asp=cam.aspect;if(asp<.8)d*=Math.min(1.7,.8/asp);const e={t:V(...t),p:V(...t).addScaledVector(n,d)};if(calm||quick){ctl.target.copy(e.t);cam.position.copy(e.p);ctl.update();fly=null;dirty=1;return}
  const s0=cam.position.clone().sub(ctl.target),S0=new T.Spherical().setFromVector3(s0),S1=new T.Spherical().setFromVector3(e.p.clone().sub(e.t));let dt=S1.theta-S0.theta;dt-=Math.round(dt/6.2832)*6.2832;fly={k:0,t0:ctl.target.clone(),t1:e.t,S0,S1,dt}}
const VIEW={f:['正面',[0,.02,1]],b:['背面',[0,.02,-1]],l:['側面',[1,.02,.05]],a:['全身',null]};
function whole(q){const d=stage.clientHeight/stage.clientWidth>1.25?3.5:3.4;go([0,.83,0],[0,.02,1],d*1.05,q)}
// 看穴位的方向：手臂內側的點會被身體擋住，改從前方或後方看
function lookAtPt(p){if(p.dir)return V(...p.dir);const n=p.n3.clone();if(Math.abs(p.p[0])>.17&&p.p[1]<1.2&&p.p[1]>.7&&n.x*Math.sign(p.p[0])<-.3)n.set(Math.sign(p.p[0])*-.25,.05,n.z<-.35?-1:1).normalize();n.y=T.MathUtils.clamp(n.y,-.75,.8);if(p.v3.y>1.53&&p.v3.y<1.66)n.y=Math.max(n.y,-.02);return n}
function toPoint(p,d=.62){const n=lookAtPt(p);const a=n.clone();a.y+=.08;go([p.v3.x,p.v3.y,p.v3.z],[a.x||.001,a.y,a.z||.001],d)}
function toMuscle(id){const m=mus[id]?.find(x=>x.userData.id.endsWith('L'))||mus[id][0],b=new T.Box3().setFromBufferAttribute(m.geometry.attributes.position),c=b.getCenter(V()),s=b.getSize(V()).length();const back=['trap','spl','ssc','sub','lev','rho','ere','isp','tmi','tma','ssp','tri','gma','gme','gmi','pir','bfe','ste','sme','gas','sol','ach','tpo','fdl','pop','ecr','edc','ecu'].includes(id);const med=['vme','add','gra','sar'].includes(id);go(c.toArray(),[med?-.15:.6,id==='sol2'?-1:.08,back?-1:1],Math.max(.55,s*2.1))}
function toMove(){const m=MOVES.find(x=>x.id===st.mv),[b,d,dir]=m.at,j=D.bones[bi[b]??bi[b+'L']].j;go([m.id==='squat'?0:j[0],m.id==='squat'?.75:j[1],j[2]+(m.id==='elbow'?.06:0)],dir,d*1.15)}

// 面板
const say=t=>{$('say').innerHTML=t?`<span>${esc(t)}</span>`:''};
const chip=(t,a,on)=>`<button class="chip" data-a="${a}" ${on===undefined?'':`aria-pressed="${!!on}"`}>${esc(t)}</button>`;
const ptChip=c=>{const p=byId[c+'L']||byId[c];return chip(p.nm,'pt:'+p.id,byId[st.pt]?.code===c)};
const uniq=PTs=>[...new Set(PTs.map(p=>p.code))];
let fav=[];try{fav=JSON.parse(localStorage.getItem('zn-acu-fav')||'[]')}catch{}
const best=()=>{try{return+localStorage.getItem('zn-acu-best')||0}catch{return 0}};
const under=p=>{const n=p.u.map(u=>chip(musName[u].nm,'mu:'+u)).join('');const x=FACE.includes(p.code)?'這一帶主要是咀嚼肌、表情肌或頭皮，公開模型未收錄。':BELLY.includes(p.code)?'這一帶深處主要是腹直肌與白線，公開模型未收錄。':p.code==='CV17'?'正下方主要是胸骨。':'';return(n&&!FACE.includes(p.code)?`<div class="row">${n}</div>`:'')+(x?`<p class="sub">${x}</p>`:'')};
// ---- 不適部位：輸入 → 安全確認 → 圖文建議 ----
const regOf=id=>REG.find(r=>r.id===id),ptOf=(c,s)=>byId[c+s]||byId[c],SD={L:'左側',R:'右側',B:''};
function heat(id,side='B'){const ps=id?regOf(id).a.flatMap(c=>byId[c]?[byId[c]]:(side==='B'?['L','R']:[side]).map(s=>byId[c+s])).filter(Boolean).slice(0,6):[];hot.value.forEach((v,i)=>{const p=ps[i];p?v.set(...p.p,regOf(id).r*1.5):v.set(0,0,0,0)});dirty=1}
function regView(r,side){const ps=r.a.map(c=>ptOf(c,side==='R'?'R':'L')),c=V(),n=V();ps.forEach(p=>{c.add(V(...p.p));n.add(V(...p.n))});c.divideScalar(ps.length);if(side==='B'&&Math.abs(c.x)<.12){c.x=0;n.x*=.3}n.normalize();n.y=T.MathUtils.clamp(n.y,r.id==='foot'?-.7:-.1,.35);return[c.toArray(),n.toArray()]}
function viewReg(){const r=regOf(st.ow.reg),[c,n]=regView(r,st.ow.side);go(c,n,r.d*1.25)}
function setReg(id,side){stopGuide();st.ow.horn='';const o=st.ow;o.reg=id;if(side)o.side=side;o.step=1;o.out=null;o.msg='';st.layer='skin';heat(id,o.side);paint();draw();viewReg();say(regOf(id).nm+'，先做安全確認')}
function hitReg(pt){let b=null,bd=9;for(const r of REG)for(const c of r.a)for(const s of byId[c]?['']:['L','R']){const d=byId[c+s].v3.distanceTo(pt)/(r.r+.03);if(d<bd){bd=d;b=r.id}}if(b){st.ow.flag={};st.ow.more=[];setReg(b,pt.x>.03?'L':pt.x<-.03?'R':'B')}}
const box=(k,t)=>`<label class="ck"><input type="checkbox" id="f-${k}" data-f="${k}" ${st.ow.flag[k]?'checked':''}><span>${t}</span></label>`;
const OW={
 'ow-go'(){const o=st.ow,r=parse(o.text);if(!o.text.trim()){o.msg='先寫一句哪裡不舒服，或直接點人體。';return draw(1)}o.flag={};
  if(r.harm){o.step=2;o.out={harm:1};return draw()}if(r.preg)o.flag.preg=true;if(r.inj)o.flag.inj=true;
  if(r.em.length){o.reg=r.hits[0]||null;o.side=r.side||'B';o.step=2;o.out={em:r.em};heat(o.reg,o.side);paint();draw();o.reg?viewReg():whole();return say('')}
  if(!r.hits.length){o.msg='看不出是哪個部位。可以寫「右肩膀痠」，或從下面挑、直接點人體。';return draw(1)}o.more=r.hits.slice(1);setReg(r.hits[0],r.side||'B')},
 'ow-r'(id){const f=st.ow.flag;st.ow.flag={preg:f.preg,inj:f.inj,blood:f.blood};st.ow.more=[];setReg(id)},
 'ow-s'(s){st.ow.side=s;heat(st.ow.reg,s);draw(1);viewReg()},
 'ow-0'(){stopGuide();st.ow.tool='hand';st.ow.horn='';Object.assign(st.ow,{step:0,reg:null,out:null,flag:{},msg:'',more:[]});heat(null);paint();draw();whole();say('直接點身體不舒服的地方')},
 'ow-1'(){stopGuide();st.ow.step=st.ow.reg?1:0;st.ow.out=null;heat(st.ow.reg,st.ow.side);paint();draw();st.ow.reg?viewReg():whole();say('')},
 'ow-2'(){const o=st.ow,r=regOf(o.reg),lab=(k,L)=>L.filter((t,i)=>o.flag[k+i]);say('');const em=lab('em',[...r.em,...ANY_EM]),ur=lab('ur',[...r.ur,...ANY_UR]);o.step=2;
  if(em.length)o.out={em};else if(r.stop)o.out={chest:1};else if(ur.length||o.lv>=7)o.out={ur:ur.length?ur:['不舒服程度 '+o.lv+' 分']};
  else{const w=o.out={busy:1};draw();setTimeout(()=>{if(o.out!==w)return;if(st.tab!=='ow'){o.step=1;o.out=null;return}o.out=advise(r);paint();draw();viewReg();say('往下滑看圖文步驟')},60);return}paint();draw()},
 'ow-copy'(){const w=st.ow,t=w.out.text+(hornOn()?'\n'+w.out.horn.map((q,i)=>`牛角 ${i+1}．${q.t}${q.nm}：${q[w.who]}`).join('\n')+'\n牛角每處 5 到 8 下，微痠就好，不追求出痧或瘀青。':''),b=$('panel').querySelector('[data-a=ow-copy]'),no=()=>b.textContent='無法複製，請截圖';try{navigator.clipboard.writeText(t).then(()=>b.textContent='已複製',no)}catch{no()}}};
// 用同一個人體模型即時拍出步驟圖
const prop=(w,h,d)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),ink({color:'#12edf4'},.1));m.visible=false;scene.add(m);return m},chair=prop(.46,.4,.42),matt=prop(.8,.03,2.1);chair.position.set(0,.592,.02);
function shoot(L){const kp=cam.position.clone(),kq=cam.quaternion.clone(),W=480,H=360,out=[],h0=hot.value.map(v=>v.clone()),at=ptsObj.geometry.attributes;
 R.setPixelRatio(1);R.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();for(const c in lineMesh)for(const m of lineMesh[c])m.visible=false;flowPts.visible=mark.visible=false;
 for(const s of L){applyPose(s.pose||{});ptsObj.visible=!s.line;const mu=!!s.mu,p=s.pt&&byId[s.pt];grp.skin.visible=grp.face.visible=!mu;grp.bone.visible=grp.muscle.visible=mu;grp.organ.visible=ghost.visible=false;chair.visible=!!s.chair;matt.visible=!!s.floor;if(s.floor)matt.position.set(0,s.floor,-.05);
  if(mu)for(const id in mus)for(const m of mus[id]){const on=s.mu.includes(id)&&(s.side==='B'||m.userData.id.endsWith(s.side)),t=m.material;t.color.set(on?'#ff4a1c':'#8d5a55');t.transparent=!on;t.opacity=on?1:.14;t.depthWrite=on;t.needsUpdate=true;m.renderOrder=on?0:1}
  hot.value.forEach((v,i)=>s.hot?v.copy(h0[i]):v.set(0,0,0,0));PT.forEach((q,i)=>{at.sz.setX(i,q===p?26:0);if(q===p)at.col.setXYZ(i,1,.02,.04)});at.sz.needsUpdate=at.col.needsUpdate=true;
  let t=s.t,d=s.dir;if(p){t=p.v3.toArray();const n=lookAtPt(p);d=[n.x||.001,n.y+.06,n.z||.001]}
  cam.position.set(...t).addScaledVector(V(...d).normalize(),s.d);cam.lookAt(...t);cam.updateMatrixWorld(true);R.render(scene,cam);
  const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.fillStyle='#0a0a0f';x.fillRect(0,0,W,H);x.fillStyle=mu?'#0b7f86':'#d4000a';x.beginPath();x.arc(W/2,H/2,166,0,7);x.fill();x.drawImage(R.domElement,0,0,W,H);
  if(p){x.font='900 30px "Noto Sans TC",sans-serif';const w=x.measureText(p.nm).width+24;x.fillStyle='#12edf4';x.fillRect(W/2+22,H/2-26,w,46);x.fillStyle='#fff';x.fillRect(W/2+26,H/2-22,w,46);x.fillStyle='#0a0a0f';x.textBaseline='middle';x.fillText(p.nm,W/2+38,H/2+2)}
  if(s.line)s.xy=s.line.map(q=>{const v=V(...q).project(cam);return[(v.x+1)/2*W,(1-v.y)/2*H]});
  out.push(c.toDataURL('image/jpeg',.86))}
 ptsObj.visible=true;
 hot.value.forEach((v,i)=>v.copy(h0[i]));chair.visible=matt.visible=false;R.setPixelRatio(Math.min(devicePixelRatio,2));cam.position.copy(kp);cam.quaternion.copy(kq);size();pose();paint();return out}
// 推揉用的非穴位標記：腳跟、跟腱上方、小腿肚上緣
function spot(c,s){if(byId[c+s]||byId[c])return byId[c+s]||byId[c];const g=k=>byId[k+s],mix=(A,B,k)=>A.p.map((v,i)=>v+(B.p[i]-v)*k),M={HEEL:()=>[(g('KI3').p[0]+g('BL62').p[0])/2,.004,-.03],NEK:()=>mix(g('GB20'),g('GB21'),.35),GLU:()=>mix(g('BL32'),g('GB30'),.35),UTH:()=>mix(g('ST32'),g('ST31'),.55),FIB:()=>mix(g('GB39'),g('GB34'),.78),PCU:()=>mix(g('PC6'),g('PC3'),.8),ACH:()=>mix(g('BL57'),g('BL60'),.62),UPC:()=>mix(g('BL57'),g('BL40'),.68)}[c](),n=c==='HEEL'?[0,-1,0]:g({NEK:'GB20',GLU:'GB30',UTH:'ST32',FIB:'GB39',PCU:'PC6'}[c]||'BL57').n;return{p:M,n,v3:V(...M),n3:V(...n)}}
function rubShot(q,s,side){const P=q.p.map(c=>spot(c,s)),t=V(),n=V();P.forEach(p=>{t.add(V(...p.p));n.add(lookAtPt(p))});t.divideScalar(P.length);n.normalize();let L=0;P.forEach((p,i)=>{if(i)L+=V(...p.p).distanceTo(V(...P[i-1].p))});return{t:t.toArray(),dir:[n.x||.001,n.y+.04,n.z||.001],d:Math.max(.72,L*2.7+.35),mu:q.m?[q.m]:null,side,line:P.map(p=>p.p)}}
function advise(r){const o=st.ow,f=o.flag,s=o.side==='R'?'R':'L',[c,n]=regView(r,o.side),skipP=f.inj||f.blood||f.skin||f.bone,skipM=f.inj||f.bone;
 const pts=skipP?[]:r.pt.filter(x=>!(f.preg&&(PREG.includes(x)||['BL23','BL25','BL32','GB30','BL36'].includes(x)))).map(x=>ptOf(x,s)),mv=skipM?[]:r.mv.filter(m=>!(f.preg&&['kneechest','slr'].includes(m))).map(m=>({id:m,...STRETCH[m]}));
 const L=[{t:c,dir:n,d:r.d*1.15,hot:1}];if(r.mu.length)L.push({t:c,dir:n,d:r.d*1.15,mu:r.mu,side:o.side});for(const p of pts)L.push({pt:p.id,d:.6});
 for(const m of mv)for(const u of[0,1]){const t=[...m.at],d=[...m.dir];if(m.mir&&s==='R')d[0]*=-1;if(m.sd&&s==='R')t[0]*=-1;L.push({pose:m.f(u,s),t,dir:d,d:m.d,chair:m.chair,floor:m.floor})}
 const rub=skipP||f.preg&&['lowback','hip','belly'].includes(r.id)?[]:(RUB[r.id]||[]).filter(q=>!(f.preg&&q.p.some(c=>PREG.includes(c)))),rs=rub.map(q=>rubShot(q,s,s));L.push(...rs);
 const hn=rub.length&&!f.preg?HORN[r.id]||[]:[],hs=hn.map(q=>rubShot(q,s,s)),nR=L.length-rub.length;L.push(...hs);
 const im=shoot(L);let k=0;const a={horn:hn.map((q,i)=>({...q,img:im[nR+rub.length+i],xy:hs[i].xy,nm:q.m?musName[q.m].nm:q.n})),rub:rub.map((q,i)=>({...q,img:im[nR+i],xy:rs[i].xy,nm:q.m?musName[q.m].nm:q.n})),where:im[k++],mus:r.mu.length?im[k++]:null,pts:pts.map(p=>p.id),pimg:pts.map(()=>im[k++]),mv:mv.map(m=>({...m,img:[im[k++],im[k++]]})),skipP,f:{...f}};
 a.text=['【警語】本網站僅供程式開發與展示使用，不提供醫療建議，也不負醫療責任。以下為程式示範內容，身體不適請就醫。',`${SD[o.side]}${r.nm}不適的自我照顧（不是診斷）`,r.why,...(f.inj?['剛受傷的頭兩三天：休息、包毛巾冰敷一次最多 20 分鐘、抬高，不要按摩或熱敷。']:[]),...a.rub.map((q,i)=>`推揉 ${i+1}．${q.t}${q.nm}：${q[o.who]}（約 1 分鐘）`),...pts.map(p=>`按壓 ${p.nm}：${p.loc}`),...(pts.length?['每點慢慢按 30 秒，做 2 到 3 次，力道是舒服的痠。'+r.press]:[]),...mv.map(m=>`動作 ${m.nm}：${m.cap[1]}。${m.how}`),...r.day,'兩週沒改善、變嚴重或影響生活，請看醫師。出現'+r.em.join('、')+'，請立刻撥打 119。'].join('\n');return a}
const src=()=>`<h3>參考依據</h3><p class="sub">${SRC.map(([t,u])=>`<a href="${u}">${t}</a>`).join('、')}</p>`,back='<div class="row"><button class="chip" data-a="ow-1">修改答案</button><button class="chip" data-a="ow-0">換一個部位</button></div>';
// 圖上的手法箭頭
function hand(q){const P=q.xy,f=v=>v.toFixed(1),[a]=P,z=P[P.length-1];let g='';
 if(q.t==='推'){const d=P.length<3?`M${f(a[0])} ${f(a[1])}L${f(z[0])} ${f(z[1])}`:`M${f(a[0])} ${f(a[1])}`+P.slice(1).map((p,i)=>{const u=P[i-1]||P[i],b=P[i],n=P[i+2]||p;return`C${f(b[0]+(p[0]-u[0])/6)} ${f(b[1]+(p[1]-u[1])/6)} ${f(p[0]-(n[0]-b[0])/6)} ${f(p[1]-(n[1]-b[1])/6)} ${f(p[0])} ${f(p[1])}`}).join(''),y=P[P.length-2],h=Math.atan2(z[1]-y[1],z[0]-y[0])*180/Math.PI;
  g=`<path d="${d}" class="o"/><path d="${d}" class="w"/><path d="${d}" class="fl"/><circle cx="${f(a[0])}" cy="${f(a[1])}" r="11"/><path class="hd" d="M20 0L-12-19L-5 0L-12 19Z" transform="translate(${f(z[0])} ${f(z[1])}) rotate(${f(h)})"/>`}
 else if(q.t==='撥'||q.t==='劃'){const pl=q.t==='撥',S=[],T=pl?9:2;for(let k=0;k<=T;k++){const u=k/T*(P.length-1),i=Math.min(P.length-2,Math.floor(u)),w=u-i,A=P[i],B=P[i+1],dx=B[0]-A[0],dy=B[1]-A[1],l=Math.hypot(dx,dy)||1,o=pl?(k%2?17:-17):0;S.push([A[0]+dx*w-dy/l*o,A[1]+dy*w+dx/l*o])}
  const d=S.map((p,i)=>(i?'L':'M')+f(p[0])+' '+f(p[1])).join(''),y=S[S.length-2],e=S[S.length-1],h=Math.atan2(e[1]-y[1],e[0]-y[0])*180/Math.PI;
  g=`<path d="${d}" class="o" style="stroke-width:12"/><path d="${d}" class="w" style="stroke-width:6"/><path class="hd" d="M14 0L-9-14L-4 0L-9 14Z" transform="translate(${f(e[0])} ${f(e[1])}) rotate(${f(h)})"/><g ${calm?`transform="translate(${f(S[0][0])} ${f(S[0][1])})"`:''}><path class="horn" d="M0 0C-7-7-6-16 3-25C20-50 48-68 82-67C90-66 90-52 82-47C60-36 46-14 15 3C8 7 4 5 0 0Z"/>${calm?'':`<animateMotion dur="${pl?5:2.6}s" repeatCount="indefinite" path="${d}"/>`}</g>`}
 else if(q.t==='揉')g=`<g transform="translate(${f(a[0])} ${f(a[1])})"><g class="sp"><path d="M34 0A34 34 0 1 1 10-32.5" class="o"/><path d="M34 0A34 34 0 1 1 10-32.5" class="w"/><path class="hd" d="M18 0L-10-16L-4 0L-10 16Z" transform="translate(12 -32) rotate(18)"/></g><circle r="7"/></g>`;
 else g=`<g transform="translate(${f(a[0])} ${f(a[1])})"><path class="hd p1" d="M-14 0L-46-20L-38 0L-46 20Z"/><path class="hd p2" d="M14 0L46-20L38 0L46 20Z"/><circle r="6"/></g>`;
 return`<div class="shot"><img src="${q.img}" alt="${esc(q.nm+q.t+'法示意圖')}" width="480" height="360"><svg viewBox="0 0 480 360" aria-hidden="true">${g}</svg><b>${q.t}</b></div>`}
const chipless=m=>'這塊肌肉負責'+musName[m].act;
const hornOn=()=>st.ow.tool==='horn'&&st.ow.horn==='ok'&&st.ow.out?.horn?.length>0;
const steps=()=>{const x=st.ow.out,H=hornOn();return[...(H?x.horn:x.rub).map(q=>({q,s:H?45:60,h:`${q.t}　${q.nm}`,d:q[st.ow.who]})),...x.pts.map((id,i)=>({i,s:30,h:'按　'+byId[id].nm,d:byId[id].loc+'。慢慢壓 5 秒，放 2 秒。'}))]};
let gt=0;function stopGuide(){$('app').classList.remove('gd');clearInterval(gt);gt=0;st.ow.guide=null}
function runGuide(){clearInterval(gt);gt=setInterval(()=>{const g=st.ow.guide;if(!g||st.tab!=='ow'){stopGuide();return}if(!g.run||document.hidden)return;if(--g.left<=0){if(g.i<steps().length-1){g.i++;g.left=steps()[g.i].s;draw()}else{g.run=false;g.end=true;draw()}return}const e=$('g-n');if(e){e.textContent=g.left;$('g-b').style.width=(1-g.left/steps()[g.i].s)*100+'%'}},1000)}
const redraw=()=>{const y=$('panel').scrollTop;draw();$('panel').scrollTop=y};
Object.assign(OW,{'ow-tool'(t){st.ow.tool=t;redraw()},'ow-horn'(v){st.ow.horn=v;redraw()},'ow-hornjump'(){st.ow.tool='horn';draw();$('rub').scrollIntoView()},'ow-who'(w){st.ow.who=w;const x=st.ow.out,y=$('panel').scrollTop;draw();$('panel').scrollTop=y},
 'ow-play'(){if(st.ow.tool==='horn'&&!hornOn())st.ow.tool='hand';st.ow.guide={i:0,left:steps()[0].s,run:true};draw();runGuide();say('跟著畫面做，不舒服就停')},
 'g-run'(){const g=st.ow.guide;g.run=!g.run;draw(1)},'g-go'(d){const g=st.ow.guide,S=steps(),n=g.i+ +d;if(n<0)return;if(n>=S.length){g.end=true;g.run=false}else{g.i=n;g.left=S[n].s}draw(1)},'g-x'(){stopGuide();draw();say('')}});
const fig=(i,alt,cap)=>`<figure><img src="${i}" alt="${esc(alt)}" width="480" height="360"><figcaption>${cap}</figcaption></figure>`;
const T_={
ow(){const o=st.ow,r=o.reg&&regOf(o.reg),x=o.out;
 if(o.step===0||(!r&&!x))return`<h2>哪裡不舒服？</h2><p class="sub">寫一句話，或直接點人體。</p><textarea id="ow-t" rows="2" maxlength="200" aria-label="描述不舒服的部位" placeholder="例如 右肩膀痠，打電腦時更明顯">${esc(o.text)}</textarea>${o.msg?`<p class="warn">${o.msg}</p>`:''}<div class="row"><button class="go" data-a="ow-go">下一步</button></div><h3>或挑一個部位</h3><div class="row">${REG.map(r=>chip(r.nm,'ow-r:'+r.id)).join('')}</div><p class="sub" style="margin-top:12px">內容只留在這個頁面，不會傳出去。這裡不做診斷，建議內容尚未經醫師、中醫師或物理治療師審閱，僅供程式開發與展示。</p>`;
 if(o.step===1)return`<div class="top"><div><h2>${SD[o.side]}${r.nm}</h2><p class="sub">先確認安全，再看建議</p></div><button class="chip" data-a="ow-0">重選</button></div>${o.more?.length?`<h3>你也提到</h3><div class="row">${o.more.map(i=>chip(regOf(i).nm,'ow-r:'+i)).join('')}</div>`:''}<div class="row">${[['L','左側'],['R','右側'],['B','兩側或中間']].map(([k,t])=>chip(t,'ow-s:'+k,o.side===k)).join('')}</div>
 <h3>現在有這些情況嗎？有就勾選</h3><div class="em">${[...r.em,...ANY_EM].map((t,i)=>box('em'+i,t)).join('')}</div>${r.stop?'':`<h3>或是這些？</h3>${[...r.ur,...ANY_UR].map((t,i)=>box('ur'+i,t)).join('')}<h3>這些會影響建議內容</h3>${CARE.map(([k,t])=>box(k,t)).join('')}<h3>現在有多不舒服？<span id="ow-n">${o.lv}</span> 分</h3><input type="range" id="ow-lv" min="0" max="10" value="${o.lv}" aria-label="不舒服程度，0 到 10 分">`}<div class="row"><button class="go" data-a="ow-2">評估好了，看推揉建議</button></div>`;
 if(x.busy)return`<h2>正在拍步驟圖</h2><p class="sub">用人體模型拍每一步，請稍等。</p>`;
 if(x.harm)return`<h2>先照顧你自己</h2><p style="margin-top:10px">謝謝你寫出來。如果你有傷害自己的念頭，請打 <b>1925</b> 安心專線，24 小時都有人接。有立即危險，請打 <b>119</b>，也請找一位信任的人陪在身邊。</p><div class="row"><a class="go" href="tel:1925">撥打 1925</a><button class="chip" data-a="ow-0">回到輸入</button></div>`;
 if(x.em)return`<div class="alarm"><h2>請立刻撥打 119</h2><p>你提到：${x.em.map(esc).join('、')}。</p><p>這可能需要緊急處理，不要按穴位，也不要自己開車去醫院。</p><div class="row"><a class="go" href="tel:119">撥打 119</a></div></div><p class="sub" style="margin-top:12px">等待時請人陪你，準備好平常吃的藥。</p>${back}`;
 if(x.chest)return`<h2>胸口不適請先看醫師</h2><p style="margin-top:10px">胸口的不舒服，自己很難分辨是肌肉還是心肺問題，所以這裡不提供按壓或伸展建議。請今天就去檢查。</p><p class="warn">一旦出現悶痛、喘、冒冷汗，或痛到手臂、下巴、背部，立刻撥打 119。</p>${back}`;
 if(x.ur)return`<h2>這次先看醫師</h2><p style="margin-top:10px">你的情況：${x.ur.map(esc).join('、')}。</p><p style="margin-top:8px">這需要當面檢查，請盡快就醫，先不要按壓或伸展這個部位。</p><h3>看診時可以這樣說</h3><p>什麼時候開始、哪個動作會更痛、有沒有麻或無力、吃過什麼藥。</p>${back}`;
 if(o.guide){const S=steps(),g=o.guide,q=S[g.i];if(g.end)return`<h2>做完了</h2><p style="margin-top:10px">慢慢動一動剛剛的部位，感覺有沒有比較鬆。</p><p style="margin-top:8px">隔天痠痛明顯，下次力道和時間都減半。出現大片瘀青、麻或無力，請停止並看醫師。</p><div class="row"><button class="go" data-a="g-x">回到建議</button></div>`;
  return`<div class="top"><p class="sub">第 ${g.i+1} 步，共 ${S.length} 步</p><button class="chip" data-a="g-x">結束</button></div><h2>${q.h}</h2>${q.q?hand(q.q):`<div class="shot"><img src="${x.pimg[q.i]}" alt="${esc(q.h)}位置圖" width="480" height="360"><b>按</b></div>`}<div class="gb"><i id="g-b" style="width:${(1-g.left/q.s)*100}%"></i></div><div class="top" style="align-items:center"><p class="big"><span id="g-n">${g.left}</span> 秒</p><button class="go" data-a="g-run">${g.run?'暫停':'繼續'}</button></div><p style="margin-top:8px">${q.d}</p><p class="sub">力道 ${hornOn()&&q.q?'2 到 3':'3 到 4'} 分就好，滿分 10 分。</p><div class="row"><button class="chip" data-a="g-go:-1" ${g.i?'':'disabled'}>上一步</button><button class="chip" data-a="g-go:1">${g.i<S.length-1?'下一步':'完成'}</button></div>`}
 const N=[`<h3 class="st">先看位置</h3>${fig(x.where,r.nm+'位置圖','紅色是你選的部位')}`];
 if(x.mus)N.push(`<h3 class="st">可能相關的肌肉 <span class="tag">解剖</span></h3>${fig(x.mus,'相關肌肉圖','橘色：'+r.mu.map(m=>musName[m].nm).join('、'))}`);
 N.push(`<p>${r.why}</p><p class="sub">這是常見的可能，不代表你一定是這個原因。</p>`);
 if(x.f.inj)N.push('<p class="warn">剛受傷的頭兩三天：先休息，毛巾包冰塊敷，一次最多 20 分鐘，並把患部抬高。先不要按摩、熱敷或伸展，所以這次不列按壓和動作。不能動或不能踩地，請就醫。</p>');
 else if(x.skipP)N.push('<p class="warn">因為你勾選的狀況，這次不列按壓步驟。按壓前請先問醫師。</p>');
 if(x.f.preg)N.push('<p class="warn">懷孕時已拿掉傳統上避免的穴位和部分動作。任何按壓、伸展前，請先問婦產科醫師。</p>');
 if(x.rub.length){const horn=o.tool==='horn',on=hornOn(),Q=on?x.horn:x.rub,sec=steps().reduce((s,q)=>s+q.s,0),T=[...new Set(Q.map(q=>q.t))],TT=on?HTECH:TECH;
  let h=`<h3 class="st" id="rub">推揉肌肉，照順序做</h3><div class="row"><button class="chip" data-a="ow-tool:hand" aria-pressed="${!horn}">徒手推揉</button><button class="chip" data-a="ow-tool:horn" aria-pressed="${horn}">牛角撥筋</button></div>`;
  if(horn&&!on)h+=x.f.preg?'<p class="warn">懷孕時不建議用牛角撥筋，請改用徒手的輕柔版本，並先問婦產科醫師。</p>':!x.horn.length?`<p class="warn">${r.id==='eye'?'眼睛周圍皮膚薄、又靠近眼球，不適合用牛角。':'這個部位不適合用牛角。'}請用徒手推揉。</p>`:o.horn==='no'?'<p class="warn">你有不適合撥筋的情況，工具壓力比手大，容易瘀青或受傷。請用徒手輕揉，或先問醫師。</p><div class="row"><button class="chip" data-a="ow-horn:">重新確認</button></div>':`<p style="margin-top:10px">牛角的壓力比手集中，多確認一次。你或被撥的人有這些情況嗎？</p><ul>${HGATE.map(t=>`<li>${t}</li>`).join('')}</ul><div class="row"><button class="go" data-a="ow-horn:ok">都沒有</button><button class="go r" data-a="ow-horn:no">有其中一項</button></div>`;
  else{h+=`<div class="row"><button class="chip" data-a="ow-who:self" aria-pressed="${o.who==='self'}">自己做</button><button class="chip" data-a="ow-who:help" aria-pressed="${o.who==='help'}">幫家人做</button></div>${on?'<h4>先準備</h4><ul><li>檢查牛角邊緣，有裂痕或毛邊就不要用</li><li>皮膚抹上按摩油或乳液，不要乾撥</li><li>只用鈍圓的一端，先在自己手臂試力道</li></ul><p>力道 2 到 3 分，滿分 10 分，微痠就好。</p>':'<p style="margin-top:10px">手先搓暖，可以抹一點乳液。力道 3 到 4 分，滿分 10 分，做的時候能正常說話和呼吸。</p>'}<div class="row"><button class="go" data-a="ow-play">跟著做，約 ${Math.round(sec/60*2)/2} 分鐘</button></div>${Q.map((q,i)=>`<h4>${i+1}．${q.t}　${q.nm}</h4>${hand(q)}<p>${q[o.who]}</p><p class="sub">${on?'每處 5 到 8 下':'約 1 分鐘'}${q.m?`。${chipless(q.m)}`:''}</p>`).join('')}<h4>手法怎麼做</h4><ul>${T.map(t=>`<li><b>${t}</b>：${TT[t]}</li>`).join('')}</ul><p class="warn">${on?'不撥脖子前側與兩旁、脊椎骨、關節骨頭、腋下、膝窩和鼠蹊。不要追求出痧或瘀青，刺痛、麻或電到的感覺就停。':'不推脊椎骨、脖子前側、膝窩和鼠蹊。出現刺痛、麻或電到的感覺就停。'}</p>${on?'<h4>做完之後</h4><ul><li>擦掉油，牛角洗淨擦乾，一人一支不共用</li><li>同一部位隔 2 到 3 天再做，皮膚還紅或痛就先不做</li><li>大片瘀青、腫脹、麻或破皮，停止並看醫師</li></ul><p class="sub">牛角撥筋屬於傳統手法，止痛效果的研究規模小、品質有限，不能當成治療。</p>':'<p class="sub">推揉主要是幫助放鬆。研究整體證據品質偏低，對頸痛的幫助還不確定，對下背痛可能有短期緩解。</p>'}`}
  N.push(h)}
 if(x.pts.length)N.push(`<h3 class="st">最後用手指輕按這幾個穴位 <span class="tag t">傳統</span></h3><p>用指腹慢慢加壓，每點 30 秒，做 2 到 3 次。力道是舒服的痠，不是忍痛。</p><p class="warn">${r.press}</p>${x.pts.map((id,i)=>fig(x.pimg[i],byId[id].nm+'位置圖',`<b>${byId[id].nm}</b>　${byId[id].loc}<br><button class="chip" data-a="pt:${id}">在人體上看</button>`)).join('')}<p class="sub">指壓有研究顯示可能減輕下背痛，但證據品質偏低。當作放鬆即可，不能取代就醫。</p>`);
 if(x.mv.length)N.push(`<h3 class="st">輕輕動一動</h3>${x.mv.map(m=>`<h4>${m.nm}</h4><div class="two">${fig(m.img[0],m.nm+'起始姿勢','開始：'+m.cap[0])}${fig(m.img[1],m.nm+'結束姿勢','接著：'+m.cap[1])}</div><p>${m.how}</p>`).join('')}<p class="sub">越做越痛、發麻或頭暈就停。</p>`);
 N.push(`<h3 class="st">平常這樣照顧</h3><ul>${r.day.map(t=>`<li>${t}</li>`).join('')}</ul><h3 class="st">什麼時候要看醫師</h3><p>兩週沒改善、越來越痛、影響睡覺或工作，就去看醫師。</p><p class="warn">出現這些情況，立刻撥打 119：${r.em.join('；')}。</p>`);
 return`<div class="top"><div><h2>${SD[o.side]}${r.nm}推揉建議</h2><p class="sub">依你的回答評估，不是醫療診斷，內容尚未經專業審閱</p></div><button class="chip" data-a="ow-copy">複製文字</button></div><p class="warn"><b>警語：僅供程式開發與展示使用，不負醫療責任。</b>以下是程式依規則產生的示範內容，請勿當作治療依據。</p>${x.rub.length?'<div class="row"><button class="go" data-a="ow-play">直接跟著推揉</button><button class="chip" data-a="ow-hornjump">牛角撥筋</button></div>':''}${N.join('')}${back}${src()}`},
pt(){const p=byId[st.pt],q=ALIAS[st.q.trim()]||st.q.trim();const res=q?uniq(PT.filter(x=>x.side!=='R'&&(x.nm+x.code+x.use+x.loc+chBy[x.ch].nm).toLowerCase().includes(q.toLowerCase()))):null;
 return`<input type="search" id="q" placeholder="搜尋穴名、代號或部位，例如 合谷、手腕" aria-label="搜尋穴位" value="${esc(st.q)}"><div id="res">${res?`<div class="row">${res.length?res.map(ptChip).join(''):'找不到，換個穴名或部位試試。'}</div><h3></h3>`:''}</div>
 <div class="top"><div><h2>${p.nm}</h2><p class="sub">${p.code}　${chBy[p.ch].nm}</p></div><div class="row" style="margin:0">${p.side==='M'?'':`<button class="chip" data-a="flip">看${p.side==='L'?'右':'左'}側</button>`}<button class="chip" data-a="fav" aria-pressed="${fav.includes(p.code)}">${fav.includes(p.code)?'已收藏':'收藏'}</button></div></div>
 ${NOP.includes(p.code)?'<p class="warn">這個位置靠近血管、神經、肺尖或眼球，只認識就好，不要自己按壓。</p>':PREG.includes(p.code)?'<p class="warn">傳統上孕期避免刺激這個穴位。</p>':''}
 <dl><div><dt>怎麼找</dt><dd>${p.loc}</dd></div><div><dt>底下與附近的肌肉 <span class="tag">解剖</span></dt><dd>${under(p)}</dd></div><div><dt>傳統用途 <span class="tag t">傳統</span></dt><dd>${p.use}</dd></div></dl>
 <h3>${chBy[p.ch].nm}的穴位</h3><div class="row">${uniq(PT.filter(x=>x.ch===p.ch)).map(ptChip).join('')}</div>
 <h3>常用穴位</h3><div class="row">${COMMON.map(ptChip).join('')}</div>${fav.length?`<h3>我的收藏</h3><div class="row">${fav.filter(c=>byId[c+'L']||byId[c]).map(ptChip).join('')}</div>`:''}`},
ch(){const c=chBy[st.ch],now=HR[Math.floor(((new Date).getHours()+1)%24/2)];
 return`<div class="top"><div><h2>${c.nm}</h2><p class="sub">${c.way}</p></div></div><div class="row"><button class="go" data-a="flow">${st.flow?'停止':'播放走向'}</button>${chip('看這條經的穴位','chpt')}</div>
 <div class="row">${CH.map(x=>chip(x.nm.replace(/^[手足]..?(?=.+經)/,'').replace(/^[陰陽明]/,''),'ch:'+x.id,x.id===st.ch)).join('')}</div>
 <h3>十二時辰配經絡 <span class="tag t">傳統</span></h3><p class="sub">現在是${now}時，古人配的是${chOf(now).nm}。點時辰可以切換。</p>
 <svg id="clock" viewBox="-160 -160 320 320" role="img" aria-label="十二時辰與經絡對照圓盤">${HR.map((h,i)=>{const a0=(i*30-105)*Math.PI/180,a1=a0+Math.PI/6,am=a0+Math.PI/12,x=chOf(h),on=x.id===st.ch,P=(r,a)=>`${(r*Math.cos(a)).toFixed(1)} ${(r*Math.sin(a)).toFixed(1)}`,hs=(i*2+23)%24;return`<g data-a="ch:${x.id}"><path d="M${P(155,a0)}A155 155 0 0 1 ${P(155,a1)}L${P(66,a1)}A66 66 0 0 0 ${P(66,a0)}Z" fill="${on?'#12edf4':h===now?'#d4000a':'#26262f'}" stroke="#17171f" stroke-width="3"/><text x="${132*Math.cos(am)}" y="${132*Math.sin(am)}" text-anchor="middle" dominant-baseline="central" font-size="22" font-weight="900" fill="${on?'#0a0a0f':'#fff'}">${h}</text><text x="${96*Math.cos(am)}" y="${96*Math.sin(am)}" text-anchor="middle" dominant-baseline="central" font-size="15" fill="${on?'#0a0a0f':'#fff'}">${x.nm.slice(-3,-1).replace(/^[陰陽明]/,'')}</text></g>`}).join('')}<text text-anchor="middle" y="-6" font-size="26" font-weight="900" fill="#fff">${now}時</text><text text-anchor="middle" y="20" font-size="15" fill="#b9bac4">${(i=>`${(i*2+23)%24}–${(i*2+1)%24} 點`)(HR.indexOf(now))}</text></svg>`},
mu(){const m=musName[st.mu],rs=['全部',...new Set(D.muscles.map(x=>x.reg))],ps=uniq(PT.filter(p=>p.u.includes(m.id)&&!FACE.includes(p.code))),mv=MOVES.filter(x=>x.on.includes(m.id)||x.off.includes(m.id));
 return`<div class="top"><div><h2>${m.nm}</h2><p class="sub">${m.reg}　<span class="tag">解剖</span></p></div></div><dl><div><dt>做什麼動作</dt><dd>${m.act}</dd></div><div><dt>從哪裡開始</dt><dd>${m.o}</dd></div><div><dt>接到哪裡</dt><dd>${m.i}</dd></div></dl>
 <h3>位在上方或附近的穴位</h3>${ps.length?`<div class="row">${ps.map(ptChip).join('')}</div>`:'<p class="sub">這塊肌肉較深，收錄的穴位沒有直接落在上方。</p>'}
 ${mv.length?`<h3>動起來看</h3><div class="row">${mv.map(x=>chip(x.nm,'mv:'+x.id)).join('')}</div>`:''}
 <h3>所有肌肉</h3><div class="roll">${rs.map(r=>chip(r,'reg:'+r,r===st.reg)).join('')}</div><div class="row">${D.muscles.filter(x=>st.reg==='全部'||x.reg===st.reg).map(x=>chip(x.nm,'mu:'+x.id,x.id===m.id)).join('')}</div>`},
mv(){const m=MOVES.find(x=>x.id===st.mv);return`<div class="roll">${MOVES.map(x=>chip(x.nm,'mv:'+x.id,x.id===m.id)).join('')}</div><div class="top"><h2>${m.nm} <span id="deg"></span></h2><button class="go" data-a="play">${st.play?'暫停':'自動播放'}</button></div><input type="range" id="ang" min="0" max="${m.max}" step="1" value="${st.ang}" aria-label="關節角度"><p class="sub">${m.tip}</p><h3>肌肉長度變化 <span class="tag e">估算</span></h3><div id="bars"></div><p class="sub">橘色是帶動這個動作的肌肉，青色是對側或配合拉長的肌肉。和起始姿勢相比，用模型量到的力臂乘以關節角度估算。</p>`},
qz(){const z=st.quiz;if(!z)return`<h2>找穴位挑戰</h2><p style="margin-top:8px">真南人出五題穴名，你直接在人體上點位置。離標準點越近，分數越高，左右兩側都算。</p><div class="row"><button class="go" data-a="qz:e">常用穴位</button><button class="go r" data-a="qz:h">全部穴位</button></div><p class="sub" style="margin-top:12px">${best()?`目前最高分 ${best()} 分`:'滿分 100 分'}</p>`;
 if(z.done)return`<p class="sub">挑戰結束</p><p class="big">${z.score} 分</p><p style="margin-top:8px">${z.score>=85?'手感很準，可以當真南人的助教了。':z.score>=60?'方向都對，再練一輪會更準。':'先回穴位頁逛一圈，記住骨頭旁的線索。'}</p><div class="row">${z.set.map((c,i)=>chip(`${(byId[c+'L']||byId[c]).nm} ${z.log[i]} 分`,'pt:'+(byId[c+'L']||byId[c]).id)).join('')}</div><div class="row"><button class="go" data-a="qz:${z.mode}">再來一輪</button>${chip('換難度','qz:x')}</div>`;
 const p=byId[z.set[z.i]+'L']||byId[z.set[z.i]];return`<div class="top"><div><p class="sub">第 ${z.i+1} 題，共 5 題　目前 ${z.score} 分</p><h2>${p.nm}在哪裡？</h2></div></div>${z.hit?`<p class="big" style="margin-top:12px">${z.hit.pt} 分</p><p style="margin-top:6px">離標準點約 ${z.hit.cm.toFixed(1)} 公分。${p.loc}。</p><div class="row"><button class="go" data-a="next">${z.i<4?'下一題':'看成績'}</button></div>`:z.hint?`<p style="margin-top:10px">${p.loc}</p>`:`<p style="margin-top:10px">轉動人體，在皮膚上點一下作答。</p><div class="row">${chip('給我提示（這題最高 14 分）','hint')}</div>`}`}};
function bars(){const m=MOVES.find(x=>x.id===st.mv);if(!$('bars'))return;$('deg').textContent=st.ang+'°';$('bars').innerHTML=[...m.on.map(i=>[i,'#ff4a1c']),...m.off.map(i=>[i,'#12edf4'])].map(([i,c])=>{const d=delta(i)*100,p=d/D.rest[i],w=Math.min(50,Math.abs(p)*1.6);return`<button class="bar" data-a="mu:${i}"><span>${musName[i].nm}</span><i><b style="background:${c};width:${w}%;${p<0?'right':'left'}:50%"></b></i><em>${Math.abs(d)<.05?'不變':(d<0?'短 ':'長 ')+Math.abs(d).toFixed(1)+' 公分'}</em></button>`}).join('')}
function draw(keep){$('app').classList.toggle('gd',st.tab==='ow'&&!!st.ow.guide&&!st.ow.guide.end);const s=$('panel').scrollTop;$('panel').innerHTML=T_[st.tab]();$('panel').scrollTop=keep?s:0;if(st.tab==='mv')bars();if(!keep){const c=$('panel').querySelector('.roll [aria-pressed=true]');if(c)c.parentElement.scrollLeft=c.offsetLeft-c.parentElement.offsetLeft-60}document.querySelectorAll('#tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.t===st.tab))}
function tab(t,o={}){mark.visible=false;stopGuide();if(t!=='ow')heat(null);const was=st.tab;st.tab=t;st.play=false;if(t!=='ch')st.flow=false;Object.assign(st,o);if(t==='mu'||t==='mv')st.layer='muscle';if(t==='qz')st.layer='skin';if((t==='pt'||t==='ch'||t==='ow')&&(was==='mu'||was==='mv'))st.layer='skin';if(t==='mv')st.ang=Math.round(MOVES.find(x=>x.id===st.mv).max*.5);pose();paint();draw();
 if(t==='ow'){st.layer='skin';if(st.ow.reg)heat(st.ow.reg,st.ow.side);paint();st.ow.reg?viewReg():whole()}if(t==='pt')toPoint(byId[st.pt]);if(t==='ch')viewCh();if(t==='mu')toMuscle(st.mu);if(t==='mv')toMove();if(t==='qz')whole();
 say({ow:st.ow.reg?'紅色是你選的部位':'直接點身體不舒服的地方',pt:'點人體上的圓點，或從下方挑穴位',ch:'青色是目前這條經絡',mu:'點任何一塊肌肉看說明',mv:'拖動滑桿，看肌肉怎麼變長變短',qz:st.quiz&&!st.quiz.done?'在皮膚上點出你的答案':''}[t])}
function viewCh(){const back=['BL','GV','SI'].includes(st.ch),side=['GB','TE'].includes(st.ch);go([0,.87,0],[side?1:.25,.03,back?-1:side?.25:1],3.4)}
function pick(id){st.pt=id;st.ch=byId[id].ch;if(st.tab!=='pt')tab('pt');else{pose();paint();draw();toPoint(byId[id])}say(byId[id].nm+'，'+chBy[st.ch].nm)}
const A={...OW,pt:pick,flip(){const p=byId[st.pt];pick(p.code+(p.side==='L'?'R':'L'))},fav(){const c=byId[st.pt].code;fav=fav.includes(c)?fav.filter(x=>x!==c):[...fav,c];try{localStorage.setItem('zn-acu-fav',JSON.stringify(fav))}catch{}draw(1)},
ch(id){st.ch=id;const f=PT.find(p=>p.ch===id&&p.side!=='R');st.pt=f.id;paint();draw(1);viewCh();say(chBy[id].nm)},flow(){st.flow=!st.flow;draw(1);dirty=1},chpt(){pick(PT.find(p=>p.ch===st.ch&&p.side!=='R').id)},
mu(id){if(st.tab==='mu'){st.mu=id;paint();draw();toMuscle(id)}else tab('mu',{mu:id});say(musName[id].nm)},reg(r){st.reg=r;draw(1)},mv(id){tab('mv',{mv:id})},play(){st.play=!st.play;draw(1)},
qz(m){if(m==='x')st.quiz=null;else{const pool=(m==='e'?['LI4','PC6','ST36','SP6','GB20','GB21','LR3','BL57','GV20','LI11','BL40','KI1','CV17','ST25','BL23','HT7','TE5','GV14','GB34','SP10']:uniq(PT)).filter(c=>!NOP.includes(c)).sort(()=>Math.random()-.5);st.quiz={mode:m,set:pool.slice(0,5),i:0,score:0,log:[]}}tab('qz')},
hint(){st.quiz.hint=true;draw()},next(){const z=st.quiz;z.hit=null;z.hint=false;mark.visible=false;if(++z.i>4){z.done=true;if(z.score>best())try{localStorage.setItem('zn-acu-best',z.score)}catch{}}paint();draw();whole();say(z.done?'':'在皮膚上點出你的答案')}};
document.body.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const[k,...v]=b.dataset.a.split(':');A[k](v.join(':'))});
$('panel').addEventListener('input',e=>{const I=e.target;if(I.id==='ow-t'){st.ow.text=I.value;return}if(I.id==='ow-lv'){st.ow.lv=+I.value;$('ow-n').textContent=I.value;return}if(I.dataset.f){st.ow.flag[I.dataset.f]=I.checked;return}if(e.target.id==='ang'){st.ang=+e.target.value;if(st.play){st.play=false;$('panel').querySelector('[data-a=play]').textContent='自動播放'}pose();bars()}if(e.target.id==='q'){st.q=e.target.value;const d=document.createElement('div');d.innerHTML=T_.pt();$('res').replaceWith(d.querySelector('#res'))}});
$('tabs').innerHTML=[['ow','不適'],['pt','穴位'],['ch','經絡'],['mu','肌肉'],['mv','動作'],['qz','挑戰']].map(([k,t])=>`<button role="tab" data-t="${k}">${t}</button>`).join('');
$('tabs').onclick=e=>{const t=e.target.dataset.t;if(t&&D)tab(t)};
$('lay').innerHTML=[['skin','外觀'],['muscle','肌肉'],['bone','骨骼'],['organ','臟腑'],['line','穴點']].map(([k,t])=>`<button data-l="${k}">${t}</button>`).join('');
$('lay').onclick=e=>{const l=e.target.dataset.l;if(!l||!D)return;if(l==='line')st.lines=!st.lines;else{if(st.tab==='qz'&&st.quiz&&!st.quiz.done&&l!=='skin')return say('挑戰時只能看外觀');st.layer=l}paint();if(l==='organ'){say('點臟腑看名稱')}};
$('cam').innerHTML=Object.entries(VIEW).map(([k,v])=>`<button data-v="${k}">${v[0]}</button>`).join('')+'<button data-v="+" aria-label="放大">＋</button><button data-v="-" aria-label="縮小">－</button>';
$('cam').onclick=e=>{const v=e.target.dataset.v;if(!v||!D)return;if(v==='a')return whole();const d=cam.position.distanceTo(ctl.target);if('+-'.includes(v)){fly=null;cam.position.sub(ctl.target).multiplyScalar(v==='+'?.75:1.33).clampLength(.25,5).add(ctl.target);dirty=1;return}const k=cam.aspect<.8?Math.min(1.7,.8/cam.aspect):1;go(ctl.target.toArray(),VIEW[v][1],d/k)};
$('about').onclick=()=>{const d=$('dlg'),t=d.querySelector('h2');d.showModal();t.tabIndex=-1;t.focus();d.scrollTop=0};$('dx').onclick=()=>$('dlg').close();

// 點選
const ray=new T.Raycaster,mark=new T.Mesh(new T.SphereGeometry(.008,16,12),new T.MeshBasicMaterial({color:'#ffffff'}));mark.visible=false;scene.add(mark);
let dn=null,multi=false;R.domElement.addEventListener('pointerdown',e=>{if(dn&&dn.id!==e.pointerId)multi=true;else{dn={x:e.clientX,y:e.clientY,id:e.pointerId,t:e.timeStamp};multi=false}fly=null});
R.domElement.addEventListener('pointercancel',()=>dn=null);
R.domElement.addEventListener('pointerup',e=>{if(!dn||e.pointerId!==dn.id)return;const d=Math.hypot(e.clientX-dn.x,e.clientY-dn.y);dn=null;if(multi||d>8)return;tap(e)});
function tap(e){const r=R.domElement.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;ray.setFromCamera(new T.Vector2(x/r.width*2-1,1-y/r.height*2),cam);
 if(st.tab==='ow'&&st.layer==='skin'){const h=ray.intersectObject(skinMesh)[0];if(h)hitReg(h.point);return}
 if(st.tab==='qz'){const z=st.quiz;if(!z||z.done||z.hit)return;const h=ray.intersectObject(skinMesh)[0];if(!h)return;const cm=Math.min(...PT.filter(p=>p.code===z.set[z.i]).map(p=>p.v3.distanceTo(h.point)))*100;let pt=Math.round(20*Math.max(0,1-Math.max(0,cm-1)/9));if(z.hint)pt=Math.min(14,pt);z.hit={cm,pt};z.score+=pt;z.log.push(pt);mark.position.copy(h.point);mark.visible=true;paint();draw();const p=PT.filter(p=>p.code===z.set[z.i]).sort((a,b)=>a.v3.distanceTo(h.point)-b.v3.distanceTo(h.point))[0];toPoint(p,1);say('白色是你點的，青色是標準位置');return}
 let b=null,bd=22;if(st.lines)PT.forEach(p=>{if(!p.sz)return;const s=scr(p.v3);if(!s||p.n3.dot(tv2.copy(cam.position).sub(p.v3).normalize())<.05)return;const d=Math.hypot(s[0]-x,s[1]-y)-p.sz*.3;if(d<bd){bd=d;b=p}});
 if(b)return pick(b.id);
 if(st.layer==='muscle'){const h=ray.intersectObjects(grp.muscle.children.filter(m=>st.tab!=='mv'||m.material.opacity===1))[0];if(h)A.mu(h.object.userData.m)}
 if(st.layer==='organ'){const h=ray.intersectObjects(grp.organ.children)[0];if(h)say(h.object.userData.nm)}}
const pv=V();function scr(v){pv.copy(v).project(cam);if(pv.z>1)return null;return[(pv.x+1)/2*stage.clientWidth,(1-pv.y)/2*stage.clientHeight]}
function labels(){const H=[],used=[];if(st.lines&&(st.tab==='pt'||st.tab==='ch'||st.tab==='mu'||st.tab==='ow')){const L=PT.filter(p=>p.sz>10&&(p.sz>20||cam.position.distanceTo(ctl.target)<2.6||st.tab!=='pt')).sort((a,b)=>b.sz-a.sz);for(const p of L){if(p.n3.dot(tv2.copy(cam.position).sub(p.v3).normalize())<.25)continue;const s=scr(p.v3);if(!s||s[0]<0||s[1]<0||s[0]>stage.clientWidth||s[1]>stage.clientHeight-10)continue;const on=p.id===st.pt&&st.tab==='pt',w=p.nm.length*(on?16:14)+16,h=26;let X=s[0]+12,Y=s[1]-13;if(X+w>stage.clientWidth-66)X=s[0]-w-12;if(used.some(u=>X<u[0]+u[2]&&X+w>u[0]&&Y<u[1]+h&&Y+h>u[1]))continue;used.push([X,Y,w]);H.push(`<span class="${on?'on':''}" style="transform:translate(${X.toFixed(1)}px,${Y.toFixed(1)}px)">${p.nm}</span>`)}}
 $('labs').innerHTML=H.join('')}
function size(){const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;R.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix();dirty=1}
const sizeObs=new ResizeObserver(size);sizeObs.observe(stage);ctl.addEventListener('change',()=>dirty=1);
let last=0,ph=0;
function tick(t){requestAnimationFrame(tick);const dt=Math.min(.05,(t-last)/1000);last=t;if(!D||document.hidden)return;
 if(fly){fly.k=Math.min(1,fly.k+dt*1.7);const k=1-(1-fly.k)**3,S=new T.Spherical(T.MathUtils.lerp(fly.S0.radius,fly.S1.radius,k),T.MathUtils.lerp(fly.S0.phi,fly.S1.phi,k),fly.S0.theta+fly.dt*k);ctl.target.lerpVectors(fly.t0,fly.t1,k);cam.position.setFromSpherical(S).add(ctl.target);if(fly.k===1)fly=null;dirty=1}
 ctl.update();
 if(st.play){const m=MOVES.find(x=>x.id===st.mv);ph+=dt*1.5;const a=Math.round((1-Math.cos(ph))/2*m.max);if(a!==st.ang){st.ang=a;const s=$('ang');if(s)s.value=a;pose();bars()}}
 flowPts.visible=st.flow&&st.tab==='ch';if(flowPts.visible){const g=flowPts.geometry.attributes,ps=D.paths.filter(p=>p.ch===st.ch);for(let i=0;i<24;i++){const p=ps[i%ps.length],n=p.v.length,f=((t/6500+Math.floor(i/ps.length)*ps.length/24)%1)*(n-1),j=Math.floor(f),a=p.v[j],b=p.v[Math.min(n-1,j+1)];def(a,a[3],pv);const x=def(b,b[3],V());pv.lerp(x,f-j);g.position.setXYZ(i,pv.x,pv.y,pv.z);g.col.setXYZ(i,1,1,1);g.sz.setX(i,20)}for(const k in g)g[k].needsUpdate=true;dirty=1}
 if(dirty){dirty=0;R.render(scene,cam);labels()}}
async function start(s){
 try{D=null;const[d,M]=await Promise.all([fetch('data.json').then(r=>{if(!r.ok)throw Error('data '+r.status);return r.json()}),grab('model.json',4700000,4,88)]);bar(92,'正在組裝肌肉與骨架');await new Promise(r=>setTimeout(r,30));
  D=d;PT=D.pts;const info={};PT.forEach(p=>{if(p.nm)info[p.code]=p});PT.forEach(p=>{const i=info[p.code];p.nm=i.nm;p.loc=i.loc;p.use=i.use;p.v3=V();p.n3=V();byId[p.id]=p});D.muscles.forEach(m=>musName[m.id]=m);
  build(M);if(s&&typeof s==='object'){const w=s.ow;if(w&&typeof w==='object'){const g=REG.some(r=>r.id===w.reg)?w.reg:null;Object.assign(st.ow,{text:String(w.text||''),reg:g,side:['L','R','B'].includes(w.side)?w.side:'B',step:g?1:0,flag:w.flag&&typeof w.flag==='object'?w.flag:{},lv:Number.isFinite(+w.lv)?+w.lv:3})}
   for(const k of['tab','ch','pt','mu','mv','q','reg'])if(typeof s[k]==='string')st[k]=s[k]}if(!T_[st.tab])st.tab='ow';if(!byId[st.pt])st.pt='ST36L';
  const t0=st.tab;st.tab='pt';pose();size();whole(true);tab(t0);bar(100);$('load').classList.add('off');setTimeout(()=>$('load').hidden=true,500);window.__acu={st,A,tab,T,cam,ctl,go,OW,shoot,hitReg,parse,REG,STRETCH,D,delta,MOVES,PT,byId,pose,R,scene,paint,whole};
 }catch(e){console.error(e);$('lt').textContent='模型沒有載入成功，請重新整理頁面再試一次。'}}
requestAnimationFrame(tick);
const hmr=window.claude?.hot;hmr?.snapshot?.(()=>({ow:{text:st.ow.text,reg:st.ow.reg,side:st.ow.side,flag:st.ow.flag,lv:st.ow.lv},tab:st.tab,ch:st.ch,pt:st.pt,mu:st.mu,mv:st.mv,q:st.q,reg:st.reg}));hmr?.ready?hmr.ready(start):start(hmr?.data??{});
