// 真南人（漫劇版）3D 角色：建模、骨架與表情
import * as THREE from 'three';
import HD from './head-data.js';
import ATLAS from './face-atlas.js';
const V=(x,y,z)=>new THREE.Vector3(x,y,z),{lerp,clamp,smoothstep:ss}=THREE.MathUtils;
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
export const MORPHS=['blinkL','blinkR','open','smile','frown','pucker','browUp','browDown','browSad','wide','smirk'];

const SKIN=0xe5b28b;
function canvasTex(w,h,draw,rep){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(...rep)}return t}
const weave=canvasTex(128,128,(g,w,h)=>{const d=g.createImageData(w,h);for(let i=0;i<w*h;i++){const x=i%w,y=i/w|0,v=120+((x+y)%4<2?35:0)+rnd()*60;d.data.set([v,v,v,255],i*4)}g.putImageData(d,0,0)},[14,14]);weave.colorSpace=THREE.NoColorSpace;

// 日系清新上色：柔和三階明暗＋細描邊
const ramp=(a,b,c)=>{const n=64,d=new Uint8Array(n*4);for(let i=0;i<n;i++){const x=i/(n-1),v=255*(a+(b-a)*ss(x,.44,.53)+(c-b)*ss(x,.74,.84));d.set([v,v,v,255],i*4)}const t=new THREE.DataTexture(d,n,1);t.minFilter=t.magFilter=THREE.LinearFilter;t.needsUpdate=true;return t};
const two=(a,b,e)=>{const n=128,d=new Uint8Array(n*4);for(let i=0;i<n;i++){const v=255*(a+(b-a)*ss(i/(n-1),e,e+.018));d.set([v,v,v,255],i*4)}const t=new THREE.DataTexture(d,n,1);t.minFilter=t.magFilter=THREE.LinearFilter;t.needsUpdate=true;return t};
const RF=two(.36,1,.56),RC=two(.1,1,.6);
const toon=(o,face)=>new THREE.MeshToonMaterial({gradientMap:face?RF:RC,...o});
const inkMat=(w,c)=>{const m=new THREE.MeshBasicMaterial({color:c,side:THREE.BackSide});m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <project_vertex>','vec4 zz=modelViewMatrix*vec4(transformed,1.);transformed+=normal*'+w.toFixed(5)+'*clamp(-zz.z*.55,.45,1.8);\n#include <project_vertex>')};m.customProgramCacheKey=()=>'ink'+w;return m};
const INK=inkMat(.0019,0x040408),INKF=inkMat(.0014,0x120a0a),INKFf=INKF;
function ink(m,mat=INK){const o=new THREE.Mesh(m.geometry,mat);o.frustumCulled=false;if(m.morphTargetInfluences)o.morphTargetInfluences=m.morphTargetInfluences;m.add(o);return o}
// ---------- 頭：外形量自漫劇的正臉與側臉影格，五官用影格原畫 ----------
// 臉維持乾淨的亮面，只有下顎底部落陰影（漫劇的畫法）
const FLAT=e=>`{vec3 L=directionalLights[0].direction;normal=normalize(mix(L,-L,${e}));}`;
const b64=(s,T)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new T(u.buffer)};
function geoOf(d){const g=new THREE.BufferGeometry(),f=(s,k)=>Float32Array.from(b64(s,Int16Array),v=>v/k);g.setAttribute('position',new THREE.BufferAttribute(f(d.p,2e5),3));g.setAttribute('normal',new THREE.BufferAttribute(f(d.n,32000),3));
  if(d.g)g.setAttribute('gn',new THREE.BufferAttribute(f(d.g,32000),3));if(d.u)g.setAttribute('uv',new THREE.BufferAttribute(f(d.u,30000),2));if(d.c)g.setAttribute('color',new THREE.BufferAttribute(Float32Array.from(b64(d.c,Uint8Array),v=>Math.pow(v/255,2.2)),3));
    g.setIndex(new THREE.BufferAttribute(b64(d.i,Uint16Array),1));return g}
const SY=320,FS=.00106,FX=-64,FY=332,FN=1024;
// 表情＝在畫布上疊原畫圖層，再正面投影到臉上
class Face{
  constructor(img){this.img=img;this.c=document.createElement('canvas');this.c.width=this.c.height=FN;this.g=this.c.getContext('2d');this.tex=new THREE.CanvasTexture(this.c);this.tex.colorSpace=THREE.SRGBColorSpace;this.tex.anisotropy=8;this.key='';this.d=document.createElement('canvas');this.d.width=this.d.height=FN;this.f=this.g;this.h=this.d.getContext('2d');this.sid=new THREE.CanvasTexture(this.d);this.sid.colorSpace=THREE.SRGBColorSpace;this.sid.anisotropy=8;this.draw({})}
  at(k,u,p,sx,sy=1,rot=0){const[x,y,w,h]=ATLAS[k],g=this.h;g.save();g.translate((u+14)*8,(p-SY)*8);g.rotate(rot);g.scale(sx,sy);g.drawImage(this.img,x,y,w,h,-w/2,-h/2,w,h);g.restore()}
  side(e,raise,up,dn,sq,op,sm,pk,grit){ // 側臉圖層：眼睛縮短、靠近鼻樑，嘴只到唇前
    const g=this.h;g.clearRect(0,0,FN,FN);
    if(sq)this.at('qR',47,360,.8,1,.12);else{
      if(e=='k')this.put2('sk');else this.at(e=='w'?'wR':'eR',45,370,.86,e=='h'?.64:1.06,.2);
      if(raise)this.at('uR',50,347-up*2,.95,1.1,.1);else this.put2('sb',0,-up*22+dn*6)}
    this.put2('sn');
    if(op>(sq?.55:.13)){const X=(66+14)*8,Y=(428-SY)*8,w=lerp(lerp(205,235,sm),130,pk),h=22+op*120,p=new Path2D();p.moveTo(X+60,Y-14);p.quadraticCurveTo(X-w*.5,Y-6,X-w,Y-sm*22);p.quadraticCurveTo(X-w*.72,Y+h*.75,X-w*.25,Y+h);p.lineTo(X+60,Y+h+10);p.closePath();g.save();g.fillStyle='#4a1518';g.fill(p);g.save();g.clip(p);if(pk<.6){g.fillStyle='#f4f1ee';g.fillRect(X-w*.8,Y-30,w+80,30+Math.min(26,h*.4))}if(op>.25){g.fillStyle='#b8544e';g.beginPath();g.ellipse(X-w*.2,Y+h+6,w*.5,h*.36,0,0,7);g.fill()}g.restore();g.strokeStyle='#120a0a';g.lineWidth=9;g.lineJoin='round';g.stroke(p);g.restore()}
    else if(grit)this.at('mG',55,426,.66,.9,.12);else this.put2('sm',0,sm<.17?4:0,sm<.17?.75:1);this.sid.needsUpdate=true}
  put2(k,dx=0,dy=0,sy=1){const[x,y,w,h,a,b]=ATLAS[k],g=this.h;g.drawImage(this.img,x,y,w,h,a+dx,b+dy+h*(1-sy)/2,w,h*sy)}
  put(k,dx=0,dy=0,rot=0,sx=1,sy=1){const[x,y,w,h,a,b]=ATLAS[k],g=this.g;g.save();g.translate(a+w/2+dx,b+h/2+dy);g.rotate(rot);g.scale(sx,sy);g.drawImage(this.img,x,y,w,h,-w/2,-h/2,w,h);g.restore()}
  mouth(o,wide,pk,smile){ // 說話時的張嘴：照原畫線條畫法
    const g=this.g,X=512,Y=752-smile*4,w=lerp(lerp(120,190,wide),62,pk),h=18+o*150,up=smile*20,L=[X-w,Y-up],R=[X+w,Y-up-6];g.save();g.lineJoin='round';
    const p=new Path2D();p.moveTo(...L);p.quadraticCurveTo(X,Y+lerp(10,-14,pk),...R);p.bezierCurveTo(X+w*.8,Y+h*.95,X+w*.4,Y+h,X,Y+h);p.bezierCurveTo(X-w*.4,Y+h,X-w*.8,Y+h*.95,...L);p.closePath();
    g.fillStyle='#4a1518';g.fill(p);g.save();g.clip(p);if(pk<.6){g.fillStyle='#f4f1ee';g.beginPath();g.ellipse(X,Y-up*.4-6,w*.93,Math.min(34,h*.42)+8,0,0,7);g.fill()}if(o>.25){g.fillStyle='#b8544e';g.beginPath();g.ellipse(X,Y+h+6,w*.62,h*.36,0,0,7);g.fill()}g.restore();
    g.strokeStyle='#120a0a';g.lineWidth=9;g.stroke(p);g.fillStyle='#99704f';g.beginPath();g.ellipse(X,Y+h+36,58,9,0,0,7);g.fill();g.restore()}
  draw(o){const v=k=>o[k]||0,q=(x,n)=>Math.round(x*n)/n,op=q(v('open'),14),sm=q(clamp(v('smile')+v('smirk')*.6,0,1),6),pk=q(v('pucker'),5),up=q(v('browUp'),10),dn=q(v('browDown'),8),sad=q(v('browSad'),6);
    const sq=sad>.45,wide=v('wide')>.45||up>.72,eye=s=>{const b=v('blink'+s);return b>.72?'k':b>.45?'h':wide||v('smile')>.8&&b<.3?'w':'e'},eL=eye('L'),eR=eye('R');
    const key=[op,sm,pk,up,dn,sq,eL,eR,v('frown')>.5].join();if(key==this.key)return;this.key=key;const g=this.g;g.clearRect(0,0,FN,FN);
    if(sq){this.put('qR',0,-dn*3);this.put('qL',0,-dn*3)}else{
      for(const[s,e]of[['R',eR],['L',eL]]){if(e=='h')this.put('e'+s,0,14,0,1,.62);else this.put(e+s);
        const raise=e=='w'||(e=='k'&&(s=='L'?eR:eL)!='k'&&dn<.3);raise?this.put('u'+s,0,14-up*22):this.put('b'+s,0,-up*26+dn*7,(s=='R'?1:-1)*(dn*.05-up*.06),1,1.35)}
      if(dn>.55){this.put('cr');this.put('cl')}}
    this.put('n',0,-22);
    if(op>(sq?.55:.13))this.mouth(op,sm,pk,sm);else this.put(sq||v('frown')>.75?'mG':dn>.55||v('frown')>.2||(sm<.17)?'mN':'mS',0,9);
    this.tex.needsUpdate=true;const e=[eL,eR].includes('w')?'w':eR=='k'||eL=='k'?(eR==eL?'k':'e'):eR;this.side(e,e=='w',up,dn,sq,op,sm,pk,sq||v('frown')>.75)}
}
function buildHead(img,sideT,earT,sideB,hairF,hairS){
  const SD={value:0},HS={value:0},cp=V(0,0,0),g=new THREE.Group(),F=new Face(img),geo=geoOf(HD.head);
  const mat=toon({color:0xffffff,side:THREE.DoubleSide},1);
  mat.onBeforeCompile=S=>{S.uniforms.fT={value:F.tex};S.uniforms.sT={value:sideT};S.uniforms.pT={value:F.sid};S.uniforms.sd=SD;S.uniforms.sB={value:sideB};S.vertexShader='varying vec3 vO;varying vec3 vB;varying vec3 vG;attribute vec3 gn;\n'+S.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvO=position;vB=position;vG=gn;');
    S.fragmentShader='varying vec3 vO;varying vec3 vB;varying vec3 vG;uniform sampler2D sB;uniform sampler2D fT;uniform sampler2D sT;uniform sampler2D pT;uniform float sd;\n'+S.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      {vec3 c=vec3(.7835,.4452,.2582);c=mix(c,texture2D(sB,vec2((vB.z+.115)/.23,1.-(.115-vB.y)/.23)).rgb,1.);
      vec2 u=vec2((vO.x/${FS}+64.)/128.,1.-((466.-(vO.y+.105)/${FS})-332.)/128.);
      vec4 f=texture2D(fT,u,-1.2);f.a*=step(0.,vO.z)*step(0.,u.x)*step(u.x,1.)*step(0.,u.y)*step(u.y,1.)*smoothstep(-.02,.12,vG.z);
      vec2 w=vec2((vB.z/${FS}+14.)/128.,1.-((466.-(vB.y+.105)/${FS})-${SY}.)/128.);vec4 q=texture2D(pT,w,-1.2);q.a*=step(0.,w.x)*step(w.x,1.)*step(0.,w.y)*step(w.y,1.);
      f=mix(f,q,sd);c=mix(c,f.rgb,f.a);
      diffuseColor.rgb=c;}`).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
${FLAT('0.')}`)};
  const face=new THREE.Mesh(geo,mat);face.castShadow=true;face.frustumCulled=false;g.add(face);
  // 外形只有一顆頭；五官圖層在中途交接，外形固定不變
  const view=cam=>{cp.setFromMatrixPosition(cam.matrixWorld);face.worldToLocal(cp);const a=Math.atan2(Math.abs(cp.x),cp.z);HS.value=ss(a,.45,1.2);SD.value=ss(a,.95,.99)};
  const ig=geo.clone();ig.setAttribute('normal',geo.attributes.gn);const io=new THREE.Mesh(ig,INKF);io.frustumCulled=false;g.add(io);
  // 短刺蝟頭：外殼＋短刺，外殼畫上順著髮流的亮絲
  const hg=geoOf(HD.hair),hm=new THREE.MeshBasicMaterial({side:THREE.DoubleSide});
  hm.onBeforeCompile=S=>{S.uniforms.hF={value:hairF};S.uniforms.hS={value:hairS};S.uniforms.sd=HS;S.vertexShader='varying vec3 vO;varying vec3 vB;\n'+S.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvO=position;vB=position;');
    S.fragmentShader='varying vec3 vO;varying vec3 vB;uniform sampler2D hF;uniform sampler2D hS;uniform float sd;\n'+S.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      vec3 h1=texture2D(hF,vec2((vO.x+.1)/.2,1.-(.17-vO.y)/.17)).rgb,h2=texture2D(hS,vec2((vB.z+.13)/.26,1.-(.17-vB.y)/.17)).rgb;diffuseColor.rgb=mix(h1,h2,max(sd,smoothstep(.05,.074,abs(vO.x))));`)};
  const hair=new THREE.Mesh(hg,hm);hair.castShadow=true;hair.frustumCulled=false;g.add(hair);
  const eg=geoOf(HD.ear);{const u=eg.attributes.uv;for(let i=0;i<u.count;i++)u.setY(i,1-u.getY(i))}
  const em=toon({map:earT,side:THREE.DoubleSide},1);
  em.onBeforeCompile=S=>{S.fragmentShader=S.fragmentShader.replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+FLAT('0.'))};
  for(const s of[1,-1]){const m=new THREE.Mesh(eg,em);m.castShadow=true;m.scale.x=s;g.add(m);const o=new THREE.Mesh(eg,s>0?INKF:INKFf);m.add(o)}
  const skin=toon({color:SKIN},1),skinD=toon({color:0x99704f},1);
  return{group:g,face,F,view,SD,skin,skinD};
}

// ---------- 身體 ----------
const SEC=[[.77,.196,.112,.13],[.88,.196,.112,.13],[.98,.183,.104,.108],[1.08,.181,.102,.097],[1.18,.193,.112,.108],[1.27,.206,.121,.122],[1.34,.212,.115,.126],[1.395,.209,.096,.12],[1.43,.193,.074,.108],[1.453,.15,.058,.108],[1.472,.098,.05,.107],[1.495,.076,.048,.104]]; // 高、半寬、前深、後深
function sec(y){let i=0;while(i<SEC.length-2&&y>SEC[i+1][0])i++;const a=SEC[Math.max(0,i-1)],b=SEC[i],c=SEC[i+1],d=SEC[Math.min(SEC.length-1,i+2)],t=clamp((y-b[0])/(c[0]-b[0]),0,1);
  return[1,2,3].map(k=>{const m1=(c[k]-a[k])/2,m2=(d[k]-b[k])/2,t2=t*t,t3=t2*t;return(2*t3-3*t2+1)*b[k]+(t3-2*t2+t)*m1+(-2*t3+3*t2)*c[k]+(t3-t2)*m2})}
function surf(th,y,off=0){const[rx,rf,rb]=sec(y),s=Math.sin(th),c=Math.cos(th),e=2/2.35,rz=c>0?rf:rb;return V(Math.sign(s)*Math.pow(Math.abs(s),e)*(rx+off),y,Math.sign(c)*Math.pow(Math.abs(c),e)*(rz+off))}
function grid(nu,nv,fn,uvs=[1,1]){const p=[],uv=[],ix=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const q=fn(i/nu,j/nv);p.push(q.x,q.y,q.z);uv.push(i/nu*uvs[0],j/nv*uvs[1]);if(i<nu&&j<nv){const a=j*(nu+1)+i;ix.push(a,a+1,a+nu+1,a+1,a+nu+2,a+nu+1)}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();return g}
class Tube{ // 會隨骨架彎曲的袖子與褲管
  constructor(mat,rad,rings=26,seg=22,flat=1,wr=1){this.wr=wr;this.rings=rings;this.seg=seg;this.rad=rad;this.flat=flat;this.geo=grid(seg,rings,()=>V(0,0,0),[1,3]);this.mesh=new THREE.Mesh(this.geo,mat);this.mesh.castShadow=this.mesh.receiveShadow=true;this.mesh.frustumCulled=false;ink(this.mesh,wr?INK:INKF)}
  set(a,b,c,ref){const p=this.geo.attributes.position,n=this.rings,m=this.seg,pts=[],r=this.bend||.16;
    for(let j=0;j<=n;j++){const t=j/n;let q;if(t<.5-r)q=a.clone().lerp(b,t*2);else if(t>.5+r)q=b.clone().lerp(c,t*2-1);else{const s=(t-.5+r)/(2*r),u=a.clone().lerp(b,(.5-r)*2),v=b.clone().lerp(c,(.5+r)*2-1);q=u.multiplyScalar((1-s)*(1-s)).addScaledVector(b,2*s*(1-s)).addScaledVector(v,s*s)}pts.push(q)}
    const T=V(0,0,0),N=ref.clone(),B=V(0,0,0);for(let j=0;j<=n;j++){T.copy(pts[Math.min(n,j+1)]).sub(pts[Math.max(0,j-1)]).normalize();N.addScaledVector(T,-N.dot(T)).normalize();B.crossVectors(T,N);const R=this.rad(j/n);
      for(let i=0;i<=m;i++){const h=i/m*Math.PI*2,w=1+this.wr*.021*Math.sin(j*1.7+h*2+Math.sin(j*.9)*2)*(Math.abs(j/n-.5)<.16||j/n>.88?1.5:.25),x=Math.cos(h)*R*w,z=Math.sin(h)*R*w*this.flat;p.setXYZ(j*(m+1)+i,pts[j].x+N.x*x+B.x*z,pts[j].y+N.y*x+B.y*z,pts[j].z+N.z*x+B.z*z)}}
    p.needsUpdate=true;this.geo.computeVertexNormals();
    const nn=this.geo.attributes.normal;for(let j=0;j<=n;j++){const u=j*(m+1),v=u+m,x=nn.getX(u)+nn.getX(v),y=nn.getY(u)+nn.getY(v),z=nn.getZ(u)+nn.getZ(v),l=Math.hypot(x,y,z)||1;nn.setXYZ(u,x/l,y/l,z/l);nn.setXYZ(v,x/l,y/l,z/l)}}
}
function buildHand(skin,side){ // 本地座標：手指朝 +Y、掌心朝 +Z
  const g=new THREE.Group(),palmG=new THREE.SphereGeometry(1,20,16),q=palmG.attributes.position;
  for(let i=0;i<q.count;i++){const f=v=>Math.sign(v)*Math.pow(Math.abs(v),.62),x=f(q.getX(i)),y=f(q.getY(i)),z=f(q.getZ(i));q.setXYZ(i,x*(.034+.006*y),y*.045+.05,z*.0125)}palmG.computeVertexNormals();
  const add=(p,m)=>{m.castShadow=true;p.add(m);ink(m,INKF);return m};add(g,new THREE.Mesh(palmG,skin));
  const wr=add(g,new THREE.Mesh(new THREE.CapsuleGeometry(.0235,.03,6,16),skin));wr.scale.z=.78;wr.position.y=.004;
  const nail=toon({color:0xf6cfc2},1),fingers=[];
  const mk=(x,y,z,r,l,rz)=>{const root=new THREE.Group();root.position.set(x,y,z);root.rotation.z=rz;g.add(root);const js=[root];let par=root;
    l.forEach((L,i)=>{const R=r*(1-.05*i);const m=add(par,new THREE.Mesh(new THREE.CapsuleGeometry(R,L,5,12),skin));m.position.y=L/2;if(i==l.length-1){const n=new THREE.Mesh(new THREE.SphereGeometry(1,10,8),nail);n.scale.set(R*.72,R*.95,R*.3);n.position.set(0,L*.92,-R*.86);par.add(n)}else{const j=new THREE.Group();j.position.y=L;par.add(j);par=j;js.push(j)}});fingers.push({js,rz})};
  const s=-side; // 拇指在內側
  mk(s*.03,.028,.004,.0098,[.03,.027],-s*.75);
  mk(s*.026,.09,0,.0084,[.034,.021,.017],-s*.06);mk(s*.0085,.094,0,.0088,[.038,.024,.018],-s*.01);mk(-s*.009,.091,0,.0084,[.035,.022,.017],s*.04);mk(-s*.0255,.083,0,.0073,[.027,.017,.015],s*.1);
  return{group:g,set(c,spread=0){fingers.forEach((f,i)=>{const k=c[i],s=-side;if(i==0&&k<0){f.js[0].rotation.set(0,0,f.rz+s*k*.72);f.js[1].rotation.x=0}else if(i==0){f.js[0].rotation.set(k*.55,s*k*.5,f.rz+s*k*.55);f.js[1].rotation.x=k*.9}else{f.js.forEach((j,n)=>j.rotation.x=k*[1.45,1.75,1.1][n]);f.js[0].rotation.z=f.rz*(1+spread*3)}})}};
}
export async function buildAvatar(){
  const TL=new THREE.TextureLoader(),[ft,...ex]=await Promise.all(['features.png','side.png','ear.jpg','sideB.jpg','hairF.jpg','hairS.jpg'].map(u=>TL.loadAsync(new URL(u,import.meta.url).href)));[ft,...ex].forEach(t=>{t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8});
  const st=canvasTex(512,512,(g,w)=>{g.fillStyle='#1d1d22';g.fillRect(0,0,w,w); // 深綠灰碎花布，四邊可無縫接合
    const put=(x,y,r,f)=>{for(const a of[-w,0,w])for(const b of[-w,0,w]){if(x+a<-r||x+a>w+r||y+b<-r||y+b>w+r)continue;g.save();g.translate(x+a,y+b);f();g.restore()}};
    for(let i=0;i<420;i++){const x=rnd()*w,y=rnd()*w,a=rnd()*7,l=10+rnd()*16,c=['#3f3f47','#33333a','#53535c','#2b2b31'][i%4];put(x,y,30,()=>{g.rotate(a);g.fillStyle=c;g.beginPath();g.ellipse(0,0,l,l*.24,0,0,7);g.fill()})}
    for(let i=0;i<78;i++){const x=(i%9+(i/9|0)%2*.5+rnd()*.45)*w/9,y=((i/9|0)+rnd()*.45)*w/8.7,a=rnd()*7,r=9+rnd()*8,c=['#6f6f78','#5e5e67','#84848d','#6a6a73'][rnd()*4|0];put(x,y,30,()=>{g.rotate(a);for(let k=0;k<5;k++){g.rotate(Math.PI*.4);g.fillStyle=c;g.beginPath();g.ellipse(0,-r*.72,r*.36,r*.62,0,0,7);g.fill();g.strokeStyle='rgba(24,24,28,.8)';g.lineWidth=1;g.beginPath();g.moveTo(0,-r*.3);g.lineTo(0,-r);g.stroke()}g.fillStyle='#33333a';g.beginPath();g.arc(0,0,r*.24,0,7);g.fill()})}});
  st.wrapS=st.wrapT=THREE.RepeatWrapping;st.anisotropy=8;
  const fold=canvasTex(512,512,(g,w)=>{g.fillStyle='#fff';g.fillRect(0,0,w,w);g.fillStyle='#1c1c26';for(const [x,y,l,a,t] of[[90,120,170,.5,17],[300,300,210,.95,20],[380,90,120,.25,12],[150,400,150,1.25,15],[440,430,120,-.35,11]]){g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.moveTo(-l/2,0);g.quadraticCurveTo(0,-t,l/2,-2);g.quadraticCurveTo(l*.1,t*.35,-l/2,0);g.fill();g.restore()}},[.55,.5]),cloth=toon({color:0x1a2138,map:fold,side:THREE.DoubleSide}),lap=cloth.clone();lap.color.set(0x1d2540);lap.map=null;
  const shirt=toon({map:st,side:THREE.DoubleSide}),pants=toon({color:0x1b1b20,side:THREE.DoubleSide}),leather=toon({color:0x1d1a1c}),btn=toon({color:0x0c0f22});
  const root=new THREE.Group(),torso=new THREE.Group(),PIV=.95;root.add(torso);torso.position.y=PIV;const body=new THREE.Group();body.position.y=-PIV;torso.add(body);
  const mesh=(geo,mat,par=body)=>{const m=new THREE.Mesh(geo,mat);m.castShadow=m.receiveShadow=true;par.add(m);if(mat!==btn&&mat!==shirt)ink(m);return m};
  // 襯衫
  const Y0=.77,Y1=1.468;
  const topY=th=>1.436+.034*(.5-.5*Math.cos(th));mesh(grid(48,40,(u,v)=>surf(u*Math.PI*2,lerp(.83,topY(u*Math.PI*2),v),-.0045),[6,4]),shirt);
  mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([...Array(40)].map((_,i)=>{const t=lerp(-.62,.62,i/39);return surf(t,topY(t),-.004)})),80,.0058,8),toon({color:0x3a3a40}));
  // 西裝：前襟打開
  const gapX=y=>y>1.3?lerp(.074,.05,ss(y,1.3,1.46)):lerp(lerp(.09,.058,ss(y,.77,1.05)),.074,ss(y,1.05,1.3));
  const gap=y=>{const rx=sec(y)[0];return Math.asin(clamp(Math.pow(gapX(y)/rx,2.35/2),0,.98))};
  mesh(grid(72,48,(u,v)=>{const y=lerp(Y0,Y1,v),g=gap(y);const th=lerp(g,Math.PI*2-g,u),f=.0022*Math.sin(th*5+y*22)*ss(1.2-y,-.1,.2);return surf(th,y,.004+f+.006*ss(.95-y,0,.18))},[5,5]),cloth);
  for(const s of[-1,1]){
    const patch=(y0,y1,a0,a1,off,mat,nu=10,nv=16)=>mesh(grid(nu,nv,(u,v)=>{const y=lerp(y0,y1,v),g=gap(y),A=g+a0(y),B=g+a1(y);return surf(s*(s>0?lerp(A,B,u):lerp(B,A,u)),y,lerp(.0045,off-.0065+.0075*Math.sin(u*Math.PI),ss(v,0,.3)))},[1,2]),mat);
    patch(1.06,1.355,()=>-.02,y=>.02+.36*ss(y,1.05,1.3)*(1+.12*ss(y,1.3,1.355)),.0125,lap);           // 駁領
    patch(1.335,1.464,()=>-.03,y=>lerp(.27,.52,ss(y,1.37,1.46)),.0135,lap);                              // 上領
    patch(.915,.955,()=>.42,()=>1.0,.013,lap,10,4);                                                       // 口袋蓋
    for(const y of s>0?[1.0,.93]:[]){const p=surf(s*(gap(y)+.09),y,.008),b=mesh(new THREE.CylinderGeometry(.0095,.0095,.004,20),btn);b.position.copy(p);b.rotation.x=Math.PI/2}
    if(s>0)patch(1.235,1.252,()=>.38,()=>.8,.0105,lap,8,3);
  }
  mesh(grid(30,8,(u,v)=>{const th=lerp(.8,Math.PI*2-.8,u),b=.5-.5*Math.cos(th),y=lerp(1.436,lerp(1.456,1.502,b),v);const p=surf(th,Math.min(y,1.488),.0015+.0085*ss(v,0,.45)-.004*v);p.y=y;p.y=y;return p}),lap); // 後領
  // 領片與前襟的黑色墨線
  const black=new THREE.MeshBasicMaterial({color:0x040408}),line=(pts,r)=>{const m=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),50,r,6),black);body.add(m)};
  for(const s of[-1,1]){line([...Array(20)].map((_,i)=>{const y=lerp(1.065,1.352,i/19),g=gap(y)+.02+.36*ss(y,1.05,1.3)*(1+.12*ss(y,1.3,1.355));return surf(s*g,y,.0062)}),.0017);
    line([...Array(8)].map((_,i)=>surf(s*lerp(gap(1.352)+.17,gap(1.352)+.4,i/7),1.352-.012*Math.sin(i/7*3.1),.0095)),.0017);
    line([...Array(10)].map((_,i)=>surf(s*lerp(gap(.957)+.42,gap(.957)+1,i/9),.957,.0165)),.0015);
    line([...Array(24)].map((_,i)=>{const y=lerp(.78,1.44,i/23);return surf(s*1.62,y,.0065)}),.0012)}
  // 頸部肌肉線（影片裡的胸鎖乳突肌與鎖骨凹）
  {const mb=new THREE.MeshBasicMaterial({color:0x7a4f36});for(const s of[-1,1]){const c=new THREE.CatmullRomCurve3([V(s*.05,1.492,-.016),V(s*.038,1.47,.008),V(s*.017,1.446,.027)]);body.add(new THREE.Mesh(new THREE.TubeGeometry(c,20,.0011,5),mb))}}
  // 頸
  const headPiv=new THREE.Group();headPiv.position.set(0,1.53,-.012);body.add(headPiv);
  const H=buildHead(ft.image,...ex);H.group.scale.setScalar(1.09);H.group.position.set(0,1.619-1.53-.026,.012);root.scale.setScalar(.992);headPiv.add(H.group);
  const neckT=new Tube(H.skin,t=>lerp(.074,.06,ss(t,.05,.8)),14,28,.86,0);body.add(neckT.mesh);
  {const m=toon({color:SKIN},1);m.onBeforeCompile=S=>{S.uniforms.sd=H.SD;S.vertexShader='varying vec3 vN2;\n'+S.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvN2=position;');S.fragmentShader='varying vec3 vN2;uniform float sd;\n'+S.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nfloat ln=1.522+.0025*sin(vN2.x*420.)+.0015*sin(vN2.x*910.)+smoothstep(-.088,-.05,vN2.z)*.075;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.33,.155,.082),smoothstep(-.0008,.0008,vN2.z+.022+(vN2.y-1.5)*.25)*smoothstep(-.0008,.0008,vN2.y-1.45-.75*max(0.,vN2.z+.012)));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.03,.021,.018),smoothstep(ln,ln+.0012,vN2.y));')};neckT.mesh.material=m}
  // 手臂
  const arms=[-1,1].map(s=>{const sl=new Tube(cloth,t=>t<.5?lerp(.059,.051,ss(t,0,.5)):lerp(.052,.0385,(t-.5)*2),30,22,.94);body.add(sl.mesh);
    const ball=mesh(new THREE.SphereGeometry(.0585,24,18),cloth);const hand=buildHand(H.skin,s);body.add(hand.group);
    const cuff=mesh(new THREE.CylinderGeometry(.0385,.0365,.004,24),cloth);
    return{s,sl,ball,hand,cuff,S:V(s*.176,1.378,-.012)}});
  function pose(A,wr,pole,dir,palm,c,spread){const L1=.285,L2=.262,S=A.S,d=wr.clone().sub(S);let D=d.length();const max=L1+L2-.004;if(D>max){d.multiplyScalar(max/D);D=max}const W=S.clone().add(d),x=(L1*L1-L2*L2+D*D)/(2*D),h=Math.sqrt(Math.max(0,L1*L1-x*x)),n=d.clone().normalize(),pp=pole.clone().addScaledVector(n,-pole.dot(n)).normalize(),E=S.clone().addScaledVector(n,x).addScaledVector(pp,h);
    A.sl.set(S,E,W,V(0,0,1));A.ball.position.copy(S);const y=dir.clone().normalize(),z=palm.clone().addScaledVector(y,-palm.dot(y)).normalize(),X=V(0,0,0).crossVectors(y,z),m=new THREE.Matrix4().makeBasis(X,y,z);
    A.hand.group.quaternion.setFromRotationMatrix(m);A.hand.group.position.copy(W).addScaledVector(y,.012);A.hand.set(c,spread);const fd=W.clone().sub(E).normalize();A.cuff.position.copy(W);A.cuff.quaternion.setFromUnitVectors(V(0,1,0),fd)}
  // 腿與鞋
  const hip=mesh(grid(40,14,(u,v)=>{const y=lerp(.8,.98,v),r=[lerp(.172,.168,v),lerp(.108,.094,v)],th=u*Math.PI*2;return V(Math.sin(th)*r[0],y,Math.cos(th)*r[1])}),pants,root);
  const legs=[-1,1].map(s=>{const t=new Tube(pants,u=>u<.5?lerp(.094,.068,ss(u,0,.5)):lerp(.068,.058,(u-.5)*2),34,24,1.02,.8);root.add(t.mesh);
    const sh=new THREE.SphereGeometry(1,28,18),q=sh.attributes.position;for(let i=0;i<q.count;i++){let x=q.getX(i),y=q.getY(i),z=q.getZ(i);const toe=ss(z,-.2,1);x*=.046*(1+.12*Math.sin((z+.3)*2));y=y<0?Math.max(y*.06,-.042):y*lerp(.062,.03,toe);q.setXYZ(i,x,y+.052,z*.14+.045)}sh.computeVertexNormals();
    const f=mesh(sh,leather,root);f.position.set(s*.105,0,0);f.rotation.y=s*.16;const so=mesh(new THREE.CylinderGeometry(1,1,.014,28),btn,root);so.scale.set(.0455,1,.139);so.position.set(s*.105+s*.045*.16,.007,.045);so.rotation.y=s*.16;return{s,t,f,so}});
  function setLegs(hx,hy){hip.position.set(hx,hy,0);legs.forEach(l=>l.t.set(V(l.s*.084+hx,.86+hy,0),V(l.s*.094+hx*.5,.47+hy*.5,.014),V(l.s*.105,.062,-.012),V(0,0,1)))}
  root.traverse(o=>o.layers.enable(1));
  return{root,torso,body,headPiv,H,arms,pose,setLegs,legs,hip,
    face(o){H.F.draw(o)},
    gaze(){},
    neck(){const q=V(0,.055,-.029).applyQuaternion(headPiv.quaternion).add(headPiv.position);neckT.set(V(0,1.43,-.036),V(0,1.505,-.036),q,V(0,0,1))}};
}
