// 3D 陪跑員：沿用「真南人 3D 虛擬主播」與「漫劇 3D 角色」的模型，加上跑步、對嘴與手勢
import * as THREE from 'three';
const V=(x,y,z)=>new THREE.Vector3(x,y,z),{lerp,clamp}=THREE.MathUtils,rad=d=>d*Math.PI/180;
const VH=2.3,CY=1.0,FOOT=.5+CY/VH,ASP=.78; // 畫面涵蓋的高度（公尺）與腳底位置
const MORPHS=['blinkL','blinkR','open','smile','frown','pucker','browUp','browDown','browSad','wide','smirk'];
const VIS=[{open:.62},{open:.22,smile:.45},{open:.2,pucker:.95},{open:.38,smile:.12},{open:.42,pucker:.5}],HUSH=/[，、。！？\s]/;
let R,cam;
function gl(){if(R)return;R=new THREE.WebGLRenderer({alpha:true,antialias:true});R.setPixelRatio(1);R.setClearColor(0,0);cam=new THREE.PerspectiveCamera(20,ASP,.1,30);cam.position.set(0,CY,VH/2/Math.tan(rad(10)));cam.lookAt(0,CY,0)}
const side=(s,p,e,d,m,c,sp=0)=>[V(s*p[0],p[1],p[2]),V(s*e[0],e[1],e[2]),V(s*d[0],d[1],d[2]),V(s*m[0],m[1],m[2]),c,sp];
// 手勢都用畫面左側的手，另一手照常擺動
const ACT={wave:{d:2.6,arm:t=>side(-1,[.36+.05*Math.sin(t*10),1.47,.17],[.6,-1,-.1],[.1+.3*Math.sin(t*10),1,0],[0,0,1],[.1,.05,.03,.05,.1],.6),face:{smile:.7,open:.15}},
 thumb:{d:2.2,arm:t=>side(-1,[.24,1.25+.015*Math.sin(t*9),.3],[.8,-1,-.2],[-.95,.05,.35],[-.3,-.1,-1],[-.55,1,1,1,1]),face:{smile:.7}},
 point:{d:2.2,arm:t=>side(-1,[.15,1.31,lerp(.3,.45,clamp(t/.4,0,1))],[.8,-1,-.2],[-.12,.12,1],[-.9,-.4,.1],[.1,.02,1,1,1]),face:{smirk:.9,blinkL:.9}}};
class Runner{
 constructor(kind,A){this.kind=kind;this.A=A;this.VH=VH;this.FOOT=FOOT;this.S=new THREE.Scene();this.S.add(A.root);
  const c=kind==='comic',key=new THREE.DirectionalLight(c?0xffffff:0xfff6f4,1.95);key.position.set(c?-2.2:1.3,c?2.6:3,3.1);this.S.add(key,new THREE.HemisphereLight(c?0xffffff:0xeef3ff,c?0xcfc6cc:0xb9b4c6,c?1.3:1.5));
  A.root.traverse(o=>{if(o.isInstancedMesh&&o.count>9000){o.count=Math.round(o.count*.6);this.hair=o}o.castShadow=o.receiveShadow=false});
  // 鞋面與鞋底綁在腳踝，才能跟著抬腳
  for(const l of A.legs){l.t.bend=.085;const g=new THREE.Group();g.position.set(l.s*.105,.062,-.012);A.root.add(g);A.root.updateMatrixWorld(true);for(const m of[l.f,l.so])g.attach(m);l.g=g}
  this.q=1;this.slow=0;this.cur={};this.t=0;this.blink=2;this.bt=-1;this.sp=null;this.a=null;this.arm={};this.faceT=0}
 talk(s){let t=0;const q=[];for(const c of s){if(HUSH.test(c)){t+=.2;continue}q.push([t,.19,VIS[(c.codePointAt(0)*7+(c.codePointAt(0)>>3))%5]]);t+=.19}this.sp={q,t:0,len:t}}
 hush(){this.sp=null}
 act(n){this.a={...ACT[n],t:0}}
 step(ph,dt){const A=this.A,a=ph*Math.PI,s=Math.sin(a),hop=Math.abs(s),yaw=-.42;this.t+=dt;const k=v=>1-Math.exp(-dt*v);
  A.root.rotation.y=yaw;A.root.position.y=hop*.032;
  A.hip.rotation.y=-s*.07;
  for(const l of A.legs){const u=l.s*s,th=rad(u>0?u*46:u*9),kn=rad(u>0?u*82:-u*7),H=V(l.s*.084,.86,0),K=H.clone().add(V(l.s*.008,-Math.cos(th)*.39,Math.sin(th)*.39)),sh=th-kn,N=K.clone().add(V(l.s*.013,-Math.cos(sh)*.408,Math.sin(sh)*.408));
   l.t.set(H,K,N,V(0,0,1));l.g.position.copy(N);l.g.rotation.x=-sh*.75}
  // 說話與手勢時的臉
  const f={smirk:.35,blinkL:.1,blinkR:.1,browDown:.1};
  if(this.a){this.a.t+=dt;if(this.a.t>this.a.d)this.a=null;else Object.assign(f,this.a.face)}
  if(this.sp){const q=this.sp;q.t+=dt;if(q.t>q.len+.2)this.sp=null;else{const c=q.q.find(c=>q.t>=c[0]&&q.t<c[0]+c[1]);f.smirk=0;f.open=0;f.browUp=.3*Math.max(0,Math.sin(q.t*2.4));if(c){const e=.3+.7*Math.sin(clamp((q.t-c[0])/c[1],0,1)*Math.PI);for(const m in c[2])f[m]=Math.max(m==='open'?0:f[m]||0,c[2][m]*e)}}}
  this.blink-=dt;if(this.blink<0){this.blink=2+Math.random()*3.4;this.bt=0}let b=0;if(this.bt>=0){this.bt+=dt;const u=this.bt/.18;if(u>1)this.bt=-1;else b=Math.sin(u*Math.PI)}
  for(const m of MORPHS)this.cur[m]=lerp(this.cur[m]||0,f[m]||0,k(m==='open'||m==='pucker'?26:11));
  this.faceT+=dt;if(this.kind!=='comic'||this.faceT>.045){this.faceT=0;const o={...this.cur};for(const m of['blinkL','blinkR'])o[m]=clamp(Math.max(o[m],b),0,1);A.face(o)}
  A.gaze(0,0);
  // 身體微前傾、肩膀反向轉；頭轉回來看著你
  const tw=s*.1;A.torso.rotation.set(.07,tw,s*.012);A.torso.position.set(0,.95,0);
  A.headPiv.rotation.set(-.05+.02*Math.cos(a*2)+(this.sp?.03*Math.sin(this.t*4):0),-yaw*.86-tw,-.03+s*.012);
  for(const r of A.arms){const w=-r.s*s,p=(w+1)/2; // 與同側腿相反
   let q=side(r.s,[lerp(.235,.155,p),lerp(1.05,1.2,p),lerp(.1,.31,p)],[.3,-.35,-1],[-.28,lerp(.05,.62,p),1],[-1,.1,.15],[.75,.82,.85,.88,.92]);
   if(this.a&&r.s<0)q=this.a.arm(this.a.t);const m=this.arm[r.s]||=q,e=k(this.a||this.mixT>0?14:60);
   for(let i=0;i<4;i++)m[i].lerp(q[i],e);for(let i=0;i<5;i++)m[4][i]=lerp(m[4][i],q[4][i],e);m[5]=lerp(m[5],q[5],e);A.pose(r,...m)}
  this.mixT=this.a?.5:(this.mixT||0)-dt;A.neck()}
 render(ph,dt,h){
  // 畫面跟不上時逐步降低解析度與髮絲數
  this.slow=lerp(this.slow,dt>.034?1:0,.03);if(this.slow>.7&&this.q>.5){this.q-=.17;this.slow=0;if(this.hair)this.hair.count=Math.round(this.hair.count*.65)}
  h=Math.max(200,Math.round(h*this.q));const w=Math.round(h*ASP),c=R.domElement;if(c.width!==w||c.height!==h)R.setSize(w,h,false);this.step(ph,dt);R.render(this.S,cam);return c}
}
const pool={},NAME={host:'3D 主播',comic:'漫劇 3D'},msg=t=>document.getElementById('wmsg').textContent=t;
window.loadHost=async kind=>{if(kind==='art'){host3=null;msg('網站原圖做成的漫畫版。');return}
 if(pool[kind]?.A){host3=pool[kind];msg(NAME[kind]+'準備好了。');return}
 msg(NAME[kind]+'準備中，先開跑也可以。');
 try{gl();pool[kind]??=import(`./${kind}/avatar.js`).then(m=>m.buildAvatar()).then(A=>pool[kind]=new Runner(kind,A));const r=await pool[kind];if(P.who===kind){host3=r;msg(NAME[kind]+'準備好了。')}}
 catch(e){console.error(e);delete pool[kind];if(P.who===kind)msg('3D 角色沒有載入成功，會先由漫畫版陪你跑。')}};
loadHost(P.who);
