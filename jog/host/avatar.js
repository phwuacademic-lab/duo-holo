// 真南人 3D 角色：建模、骨架與表情
import * as THREE from 'three';
import {P as P0,UV,F,PHOTO,SIDE,EARS} from './face-data.js';
const V=(x,y,z)=>new THREE.Vector3(x,y,z),{lerp,clamp,smoothstep:ss}=THREE.MathUtils;
// 酷帥臉型：下顎收窄、下巴線條俐落、眼尾微揚、鼻樑立體（髮際以上不動）
const EYEO=[P0[33],P0[263]];
export function sculpt([x,y,z]){const a=ss(-y,-.012,.045),j=ss(-y,.035,.1),ax=Math.abs(x);
  let X=x*(1-.03*a-.058*j*ss(ax,.012,.045)),Y=y-.004*ss(-y,.07,.112)*ss(.045-ax,-.01,.03),Z=z+.0025*ss(-y,.085,.11)*ss(.03-ax,0,.03)*ss(z,.03,.06);
  for(const e of EYEO){const d=Math.hypot(x-e[0],y-e[1],(z-e[2])*.6);Y+=.0021*Math.exp(-(d*d)/(.013*.013))}
  Z+=.0022*Math.exp(-((x/.009)**2+((y+.008)/.018)**2))*ss(z,.05,.07);return[X,Y,Z]}
const P=P0.map(sculpt);
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const OVAL=[10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109];
const EYE=[{up:[33,246,161,160,159,158,157,173,133],lo:[33,7,163,144,145,153,154,155,133],iris:468},{up:[263,466,388,387,386,385,384,398,362],lo:[263,249,390,373,374,380,381,382,362],iris:473}];
const LIPU=[78,191,80,81,82,13,312,311,310,415,308],LIPD=[78,95,88,178,87,14,317,402,318,324,308];
const BROW=[[70,63,105,66,107,55,65,52,53,46],[300,293,334,296,336,285,295,282,283,276]];
export const MORPHS=['blinkL','blinkR','open','smile','frown','pucker','browUp','browDown','browSad','wide','smirk'];

const SKIN=0xdab098;
function canvasTex(w,h,draw,rep){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(...rep)}return t}
const weave=canvasTex(128,128,(g,w,h)=>{const d=g.createImageData(w,h);for(let i=0;i<w*h;i++){const x=i%w,y=i/w|0,v=120+((x+y)%4<2?35:0)+rnd()*60;d.data.set([v,v,v,255],i*4)}g.putImageData(d,0,0)},[14,14]);weave.colorSpace=THREE.NoColorSpace;

// 日系清新上色：柔和三階明暗＋細描邊
const ramp=(a,b,c)=>{const n=64,d=new Uint8Array(n*4);for(let i=0;i<n;i++){const x=i/(n-1),v=255*(a+(b-a)*ss(x,.44,.53)+(c-b)*ss(x,.74,.84));d.set([v,v,v,255],i*4)}const t=new THREE.DataTexture(d,n,1);t.minFilter=t.magFilter=THREE.LinearFilter;t.needsUpdate=true;return t};
const RF=ramp(.5,.92,1),RC=ramp(.16,.74,1);
const toon=(o,face)=>new THREE.MeshToonMaterial({gradientMap:face?RF:RC,...o});
const inkMat=(w,c)=>{const m=new THREE.MeshBasicMaterial({color:c,side:THREE.BackSide});m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <project_vertex>','vec4 zz=modelViewMatrix*vec4(transformed,1.);transformed+=normal*'+w.toFixed(5)+'*clamp(-zz.z*.55,.45,1.8);\n#include <project_vertex>')};m.customProgramCacheKey=()=>'ink'+w;return m};
const INK=inkMat(.0011,0x05050a),INKF=inkMat(.0006,0x6d4032);
function ink(m,mat=INK){const o=new THREE.Mesh(m.geometry,mat);o.frustumCulled=false;if(m.morphTargetInfluences)o.morphTargetInfluences=m.morphTargetInfluences;m.add(o);return o}
// ---------- 頭 ----------
// 長髮與推剪的交界（z,y 公尺），量自兩張側臉照
const FADE=[[-.09,-.04],[-.0665,-.036],[-.0635,0],[-.0605,.03],[-.058,.058],[-.051,.079],[-.039,.09],[-.02,.0945],[0,.0945],[.02,.0905],[.04,.087],[.06,.0825],[.075,.0795],[.1,.079]];
const poly1=(T,v)=>{let i=1;while(i<T.length-1&&v>T[i][0])i++;const a=T[i-1],b=T[i];return lerp(a[1],b[1],clamp((v-a[0])/(b[0]-a[0]),0,1))};
// 推剪短髮的下緣（鬢角到耳上）
const sideLow=z=>poly1([[-.07,-.03],[-.04,.012],[-.028,.004],[-.008,.004],[.008,.012],[.02,.032],[.032,.062],[.042,.082],[.1,.079]],z);
const hairLine=p=>poly1(FADE,p.z)+.0012*Math.sin(p.x*190);
const FADEGL='float fade(float z){float r='+FADE[0][1].toFixed(4)+';'+FADE.slice(1).map((b,i)=>`r=mix(r,${b[1].toFixed(4)},clamp((z-(${FADE[i][0].toFixed(4)}))/${(b[0]-FADE[i][0]).toFixed(4)},0.,1.));`).join('')+'return r;}\n';
// 側面頭骨剪影（扣掉頭髮厚度）與頭髮頂緣
const SK=[[.086,.062],[.079,.08],[.066,.097],[.045,.111],[.018,.118],[-.013,.119],[-.038,.1125],[-.0535,.099],[-.0625,.082],[-.067,.05],[-.068,.015],[-.0655,-.03],[-.06,-.058],[-.035,-.08],[0,-.096],[.03,-.108],[.05,-.112]].map(([z,y])=>[Math.atan2(y-.03,z),Math.hypot(z,y-.03)]);
for(let i=1;i<SK.length;i++)while(SK[i][0]<SK[i-1][0])SK[i][0]+=Math.PI*2;
const rho=a=>{while(a<SK[0][0])a+=Math.PI*2;if(a>SK.at(-1)[0])return a-SK.at(-1)[0]<SK[0][0]+Math.PI*2-a?SK.at(-1)[1]:SK[0][1];return poly1(SK,a)};
const HT=[[-.075,.05],[-.07,.082],[-.062,.104],[-.045,.12],[-.015,.1295],[.02,.1285],[.055,.1185],[.078,.105],[.092,.09],[.101,.074]];
function buildHead(tex,sideR,sideL,earR,earL,teeth){
  const g=new THREE.Group(),pos=[],uv=[],col=[],idx=[],N=468;
  const c=V(0,.03,0),R=V(.0755,.09,.075);
  for(let i=0;i<N;i++){pos.push(...P0[i]);uv.push(...UV[i]);col.push(1,1,1)}
  // 嘴唇之間不能有面，否則張嘴會被黏住
  const lipA=new Set(LIPU.slice(1,-1)),lipB=new Set(LIPD.slice(1,-1));
  for(let i=0;i<F.length;i+=3){const t=F.slice(i,i+3);if(t.some(v=>lipA.has(v))&&t.some(v=>lipB.has(v)))continue;idx.push(...t)}
  const FN=idx.length;
  const RINGS=22,back=V(0,-.12,-1).normalize(),n=OVAL.length;let prev=OVAL.slice();
  for(let k=1;k<=RINGS;k++){const t=k/RINGS,cur=[];
    OVAL.forEach((o,j)=>{const p=V(...P0[o]).sub(c),r0=p.length(),d=p.clone().normalize();
      const ang=d.angleTo(back),ax=d.clone().cross(back).normalize();d.applyAxisAngle(ax,ang*t);
      const sg2=Math.hypot(d.y,d.z),up2=d.y/(sg2||1),ex=d.z>0?lerp(1.62,2.7,ss(up2,.62,.97)):lerp(3.3,2.2,ss(up2,.35,.8)),re=Math.pow(Math.abs(d.x/R.x)**ex+(sg2/rho(Math.atan2(d.y,d.z)))**ex,-1/ex),q=d.multiplyScalar(lerp(r0,re,ss(t,0,.3))).add(c);
      cur.push(pos.length/3);pos.push(q.x,q.y,q.z);
      // 平面投影貼圖，往外逐漸收進乾淨膚色
      // 正面用照片實際投影（額頭是真的），轉到側後方就固定在輪廓外的乾淨膚色
      const w=ss(q.z,-.012,.022),e=V((q.x>=0?1:-1)*.105,q.y,0),pj=v=>PHOTO.map(r=>r[0]*v.x+r[1]*v.y+r[2]*v.z+r[3]),A=pj(q),B=pj(e);uv.push(clamp(lerp(B[0],A[0],w),.004,.996),1-clamp(lerp(B[1],A[1],w),.004,.996));
      col.push(1,1,1)});
    for(let j=0;j<n;j++){const a=prev[j],b=prev[(j+1)%n],e=cur[j],f=cur[(j+1)%n];idx.push(a,b,e,b,f,e)}prev=cur}
  const geo=new THREE.BufferGeometry();geo.setAttribute('orig',new THREE.Float32BufferAttribute(pos.slice(),3));for(let i=0;i<pos.length;i+=3){const q=sculpt([pos[i],pos[i+1],pos[i+2]]);pos[i]=q[0];pos[i+1]=q[1];pos[i+2]=q[2]}geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.setAttribute('color',new THREE.Float32BufferAttribute(col,3));geo.setIndex(idx);geo.computeVertexNormals();
  // ---- 表情變形 ----
  const cnt=pos.length/3,at=i=>V(pos[i*3],pos[i*3+1],pos[i*3+2]),M={};for(const m of MORPHS)M[m]=new Float32Array(cnt*3);
  const add=(m,i,x,y,z)=>{M[m][i*3]+=x;M[m][i*3+1]+=y;M[m][i*3+2]+=z};
  const gs=(d,r)=>Math.exp(-(d*d)/(r*r)),eyes=[];
  const poly=(ids,x)=>{const a=ids.map(i=>P[i]).sort((q,w)=>q[0]-w[0]);if(x<=a[0][0])return a[0];for(let i=1;i<a.length;i++)if(x<=a[i][0]){const t=(x-a[i-1][0])/(a[i][0]-a[i-1][0]);return a[i-1].map((v,k)=>lerp(v,a[i][k],t))}return a.at(-1)};
  EYE.forEach((e,s)=>{const ring=[...e.up,...e.lo],ctr=ring.reduce((a,i)=>a.add(V(...P[i])),V(0,0,0)).divideScalar(ring.length);
    const ic=V(...P[e.iris]);ctr.x=ic.x;eyes.push(ctr);const x0=P[e.up[0]][0],x8=P[e.up[8]][0],lo=Math.min(x0,x8),hi=Math.max(x0,x8),name=s?'blinkL':'blinkR';
    for(let i=0;i<N;i++){const p=P[i];if(p[0]<lo-.006||p[0]>hi+.006)continue;const u=poly(e.up,p[0]),l=poly(e.lo,p[0]),dy=l[1]-u[1];
      if(e.lo.includes(i)&&!e.up.includes(i)){add(name,i,0,-dy*.16,.0004);add('wide',i,0,-.0005,0);continue}
      const d=p[1]-u[1];if(d>-.0006&&d<.02){const w=e.up.includes(i)?1:Math.pow(1-clamp(d/.02,0,1),1.6)*.9;add(name,i,0,dy*.86*w,.0014*w);add('wide',i,0,.0028*w,0)}}});
  const cL=V(...P[291]),cR=V(...P[61]),mY=(P[13][1]+P[14][1])/2,cx=Math.abs(cL.x-cR.x)/2;
  for(let i=0;i<cnt;i++){const p=at(i),face=i<N,ax=Math.abs(p.x),sg=Math.sign(p.x)||1;
    // 張嘴
    let w=ss(mY-p.y,-.0005,.009)*(1-.85*ss(ax,.03,.066))*(face?1:ss(p.z,-.03,.05));
    const xr=clamp(1-Math.pow(ax/cx,2.2),0,1);
    if(LIPU.includes(i))w=0;if(LIPD.includes(i)&&!LIPU.includes(i))w=Math.pow(xr,.7);else if(face&&!LIPU.includes(i)&&Math.abs(p.y-mY)<.012&&ax<cx*1.1&&p.y<mY)w=Math.max(w*.6,Math.pow(xr,.7)*.98);
    add('open',i,0,-.021*w,-.005*w);
    if(face&&p.y>=mY-.0004&&p.y<mY+.012&&!(LIPD.includes(i)&&!LIPU.includes(i))&&(LIPU.includes(i)||p.y>mY+.0008))add('open',i,0,.0022*xr*gs(p.y-mY,.01),0);
    const dc=Math.min(p.distanceTo(cL),p.distanceTo(cR)),gc=gs(dc,.02);
    if(face||p.z>.02){add('smile',i,sg*.0062*gc,.0062*gc,-.0032*gc);if(p.x<0)add('smirk',i,sg*.0052*gc,.0066*gc,-.003*gc);add('frown',i,sg*.001*gc,-.0052*gc,-.001*gc);
      const ck=gs(p.distanceTo(V(sg*.04,-.022,.07)),.022);add('smile',i,0,.0028*ck,.0025*ck);
      const pk=gs(Math.hypot(p.x,(p.y-mY)*1.4),.026)*(p.z>.06?1:0);add('pucker',i,-p.x*.36*pk,0,.006*pk)}
    if(face)BROW.forEach(b=>{let best=9,near=0;for(const q of b){const d=p.distanceTo(V(...P[q]));if(d<best){best=d;near=q}}
      const w2=gs(best,.012)*(p.y>.006?1:.0),inner=1-ss(ax,.012,.042);if((P[b[0]][0]>0)!==(p.x>0))return;
      add('browUp',i,0,.0068*w2,0);add('browDown',i,-sg*.0022*w2*inner,(-.0062*inner-.0008)*w2,.0012*w2*inner);add('browSad',i,-sg*.0012*w2*inner,(.0062*inner-.0022*(1-inner))*w2,0)})}
  geo.morphTargetsRelative=true;geo.morphAttributes.position=MORPHS.map(m=>{const a=new THREE.Float32BufferAttribute(M[m],3);a.name=m;return a});
  const mat=toon({map:tex,vertexColors:true,side:THREE.DoubleSide},1);
  mat.onBeforeCompile=S=>{ // 頭皮髮色逐像素計算，邊界才會乾淨
    S.vertexShader='attribute vec3 orig;varying vec3 vO;\n'+S.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvO=orig;');
    S.uniforms.sR={value:sideR};S.uniforms.sL={value:sideL};
    S.fragmentShader='varying vec3 vO;uniform sampler2D sR,sL;\n'+FADEGL+S.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      {vec2 q=vec2((vO.z-(${SIDE[0]}))/${(SIDE[1]-SIDE[0]).toFixed(4)},(vO.y-(${SIDE[2]}))/${(SIDE[3]-SIDE[2]).toFixed(4)});
      vec3 sc=vO.x<0.?texture2D(sR,q).rgb:texture2D(sL,q).rgb;float ax=abs(vO.x);
      float th=mix(.054,.018,smoothstep(.01,.065,-vO.z));float w=smoothstep(th-.004,th+.016,ax)*smoothstep(.062,.04,vO.z);
      diffuseColor.rgb=mix(diffuseColor.rgb,sc,w);
      float hl=vO.y-fade(vO.z);float bk=smoothstep(.054,.064,-vO.z)*smoothstep(-.05,-.034,vO.y);float h=max(smoothstep(-.003,.009,hl),bk*(1.-w*.55));float lo=mix(mix(.0,.03,smoothstep(-.01,.02,vO.z)),.08,smoothstep(.02,.042,vO.z));float gz=pow(1.-abs(dot(normalize(vNormal),normalize(vViewPosition))),1.05);float sd2=smoothstep(lo-.002,lo+.03,vO.y);h=max(h,sd2*max(gz*.95,.62+.3*smoothstep(-.04,0.,hl)));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.045,.038,.035),h*.96);}`)};
  const face=new THREE.Mesh(geo,mat);face.castShadow=true;face.frustumCulled=false;g.add(face);ink(face,INKF);
  // ---- 眼球 ----
  const et=canvasTex(256,256,(x,w)=>{const q=x.createLinearGradient(0,60,0,170);q.addColorStop(0,'#5f5250');q.addColorStop(.45,'#a89890');q.addColorStop(1,'#bfaea5');x.fillStyle=q;x.fillRect(0,0,w,w);
    const r=70,h=x.createLinearGradient(0,52,0,204);h.addColorStop(0,'#150d0d');h.addColorStop(.45,'#2c1913');h.addColorStop(.8,'#50301f');h.addColorStop(1,'#6e4630');x.fillStyle=h;x.beginPath();x.arc(128,128,r,0,7);x.fill();x.lineWidth=7;x.strokeStyle='#1c1219';x.stroke();
    x.fillStyle='#140c12';x.beginPath();x.arc(128,126,31,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.ellipse(107,106,11,9,-.4,0,7);x.fill();x.fillStyle='rgba(255,240,225,.35)';x.beginPath();x.ellipse(155,156,10,7,-.5,0,7);x.fill()});
  const eg=new THREE.SphereGeometry(.0132,28,20),ep=eg.attributes.position;for(let i=0;i<ep.count;i++)eg.attributes.uv.setXY(i,.5+ep.getX(i)/.0236,.5+ep.getY(i)/.0236);
  const balls=eyes.map(c=>{const m=new THREE.Mesh(eg,new THREE.MeshBasicMaterial({map:et}));m.position.copy(c);m.position.z-=.0129;g.add(m);return m});
  const wall=new THREE.Mesh(new THREE.PlaneGeometry(.075,.05),new THREE.MeshBasicMaterial({color:0x3a2018,side:THREE.DoubleSide}));wall.rotation.y=Math.PI/2;wall.position.set(0,0,.036);g.add(wall); // 擋住兩眼之間的透光
  // ---- 口腔、牙齒 ----
  const mouth=new THREE.Group();g.add(mouth);const mz=P[13][2];
  const cav=new THREE.Mesh(new THREE.SphereGeometry(1,20,14),new THREE.MeshBasicMaterial({color:0x5a2028,side:THREE.BackSide}));cav.scale.set(.027,.026,.024);cav.position.set(P[13][0],mY-.008,mz-.03);mouth.add(cav);
  const tooth=(y,h)=>{const G=new THREE.CylinderGeometry(.0225,.0215,h,24,1,true,-1.05,2.1);const m=new THREE.Mesh(G,new THREE.MeshBasicMaterial({map:teeth,color:0xf4ece4,side:THREE.DoubleSide}));m.scale.z=.8;m.position.set(P[13][0],y,mz-.0245);mouth.add(m);return m};
  tooth(mY+.0012,.0075);const lower=tooth(mY-.0065,.006),tongue=new THREE.Mesh(new THREE.SphereGeometry(1,16,10),new THREE.MeshBasicMaterial({color:0xd9807c}));tongue.scale.set(.015,.005,.016);tongue.position.set(P[13][0],mY-.011,mz-.022);mouth.add(tongue);
  // ---- 耳朵 ----
  const skin=toon({color:SKIN},1),skinD=toon({color:0xb27a62},1);
  for(const s of[-1,1]){const E=EARS[s<0?'R':'L'],n=48,p=[],uv=[],ix=[];E.v.forEach((v,i)=>{p.push(v[0]*s,v[1],v[2]);uv.push(...E.u[i])});
    const cv=[0,0,0],cu=[0,0];for(let i=0;i<n;i++){for(let k=0;k<3;k++)cv[k]+=p[i*3+k]/n;for(let k=0;k<2;k++)cu[k]+=uv[i*2+k]/n}const C0=p.length/3;p.push(...cv);uv.push(...cu);
    const tri=(a,b,c)=>s<0?ix.push(a,b,c):ix.push(a,b,c);for(let i=0;i<n;i++)tri(C0,i,(i+1)%n);for(let r=0;r<11;r++)for(let i=0;i<n;i++){const a=r*n+i,b=r*n+(i+1)%n;tri(a,a+n,b);tri(b,a+n,b+n)}
    const o0=11*n,k0=p.length/3;for(let i=0;i<n;i++){const v=E.v[o0+i];p.push((v[0]-.014)*s,v[1]*.9-.001,v[2]*.8-.004);uv.push(...E.u[o0+i])}const ix2=[];for(let i=0;i<n;i++){const a=o0+i,b=o0+(i+1)%n,c2=k0+i,d2=k0+(i+1)%n;ix2.push(a,c2,b,b,c2,d2)}
    const g2=new THREE.BufferGeometry();g2.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g2.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g2.setIndex(ix);g2.computeVertexNormals();
    if(g2.attributes.normal.getX(C0)*s<0){const q=g2.index.array;for(let i=0;i<q.length;i+=3){const t=q[i];q[i]=q[i+1];q[i+1]=t}g2.computeVertexNormals()}
    const m=new THREE.Mesh(g2,toon({map:s<0?earR:earL,side:THREE.DoubleSide},1));m.castShadow=true;g.add(m);
    const gb=new THREE.BufferGeometry();gb.setAttribute('position',g2.attributes.position);gb.setIndex(ix2);gb.computeVertexNormals();g.add(new THREE.Mesh(gb,toon({color:SKIN,side:THREE.DoubleSide},1)));
    const sv=toon({color:0xdfe3ec}),lo=E.v.slice(11*n).reduce((a,b)=>b[1]<a[1]?b:a),h=new THREE.Mesh(new THREE.TorusGeometry(.0062,.0011,8,26),sv);h.position.set(s*(lo[0]+.002),lo[1]+.001,lo[2]+.004);h.rotation.y=.5*s;g.add(h);
    if(s>0){const bk=toon({color:0x24232b}),c=new THREE.CatmullRomCurve3([V(.0775,.012,-.034),V(.0785,-.012,-.022),V(.0735,-.042,.012),V(.06,-.06,.046),V(.045,-.066,.066)]);g.add(new THREE.Mesh(new THREE.TubeGeometry(c,30,.0013,7),bk));const t=new THREE.Mesh(new THREE.SphereGeometry(.0052,14,10),bk);t.scale.set(1.35,.9,.9);t.position.set(.043,-.0665,.0675);g.add(t)}}
  // ---- 頭髮 ----
  const tri=[],a=V(0,0,0),b=V(0,0,0),d=V(0,0,0);let area=0;
  for(let i=FN;i<idx.length;i+=3){a.fromArray(pos,idx[i]*3);b.fromArray(pos,idx[i+1]*3);d.fromArray(pos,idx[i+2]*3);const m=a.clone().add(b).add(d).divideScalar(3);if(m.y<sideLow(m.z)-.006)continue;area+=b.clone().sub(a).cross(d.clone().sub(a)).length()/2;tri.push([idx[i],idx[i+1],idx[i+2],area])}
  const HN=32000,LOCK=2600,cone=new THREE.ConeGeometry(1,1,4,1,true);cone.translate(0,.5,0);const hair=new THREE.InstancedMesh(cone,toon({color:0xffffff}),HN),mtx=new THREE.Matrix4(),qu=new THREE.Quaternion(),up=V(0,1,0),hc=new THREE.Color();
  for(let i=0;i<HN;i++){const r=rnd()*area;let lo=0,hi=tri.length-1;while(lo<hi){const m=lo+hi>>1;tri[m][3]<r?lo=m+1:hi=m}const t=tri[lo];a.fromArray(pos,t[0]*3);b.fromArray(pos,t[1]*3);d.fromArray(pos,t[2]*3);let u=rnd(),v=rnd();if(u+v>1){u=1-u;v=1-v}
    const p=a.clone().addScaledVector(b.sub(a),u).addScaledVector(d.sub(a),v),nrm=p.clone().sub(c).divide(R).divide(R).normalize(),hl=p.y-hairLine(p),side=p.z<.056&&p.z>-.05,lim=lerp(-.001,-.014,ss(-p.z,-.056,-.03)),stub=hl<(side?lim:-.001),top=Math.max(ss(p.y,.06,.1)*(.45+.55*ss(hl,0,.02)),side&&!stub?.85:0);
    const dir=nrm.clone().multiplyScalar(lerp(1,.95,top)).add(V((rnd()-.5)*lerp(.5,.75,top),lerp(-.5,.36,top)+(rnd()-.5)*.3,(rnd()-.5)*lerp(.5,.75,top)+(.1+.75*ss(p.z,.02,.07))*top)).normalize();
    const big=i<LOCK&&top>.25;let len=lerp(.0068,big?.0205:.0175,top)*(.62+rnd()*.6)*ss(hl,-.007,.006)*lerp(1,lerp(1.0,.95,ss(Math.abs(p.x),.004,.045))*lerp(.62,1,ss(p.y,.066,.092)),top);if(top>.18&&hl>(side?lim:.004)){ // 依照片的頭髮輪廓修剪髮長，得到同樣的圓頂
      const env=x=>{x=Math.abs(x);const X=[0,.02,.0375,.053,.063,.069,.0735,.082],Y=[.131,.1295,.1235,.111,.1005,.0895,.077,.04];let k=1;while(k<7&&x>X[k])k++;return lerp(Y[k-1],Y[k],clamp((x-X[k-1])/(X[k]-X[k-1]),0,1))};
      let a=.004;const top3=(x,z)=>.03+(env(x)-.03)*(poly1(HT,z)-.03)*1.115/.0995;const cap=lerp(.032,.01,ss(-p.z,.035,.07));while(a<cap&&p.y+dir.y*a<top3(p.x+dir.x*a,p.z+dir.z*a))a+=.001;len=Math.max(a,.007)*(.76+rnd()*.34)*(side?lerp(.45,1,ss(hl,-.014,.002)):ss(hl,-.002,p.z>.05?.01:.003))+.002}
    qu.setFromUnitVectors(up,dir);if(stub){len=p.y<sideLow(p.z)+rnd()*.012||rnd()<lerp(.25,.0,ss(hl,-.05,-.01))?0.00001:.0035+rnd()*.0025+.0055*ss(hl,-.05,0)}
    const th=stub?.00034:big?.0011+rnd()*.0009:lerp(.00045,.0007,top);
    mtx.compose(p.addScaledVector(nrm,-.0006),qu,V(th,Math.max(len,.0004),th));hair.setMatrixAt(i,mtx);const gr=rnd()<lerp(.05,.035,top),l=gr?.16+rnd()*.16:.018+rnd()*.035;hair.setColorAt(i,hc.setRGB(l*1.12,l,l*.95))}
  hair.castShadow=true;hair.frustumCulled=false;g.add(hair);
  return{group:g,face,balls,lower,tongue,lowerY:lower.position.y,tongueY:tongue.position.y,skin,skinD};
}

// ---------- 身體 ----------
const SEC=[[.77,.198,.128,0],[.88,.198,.13,0],[1.0,.185,.125,.002],[1.12,.187,.122,.004],[1.25,.2,.124,.004],[1.34,.207,.116,0],[1.4,.199,.1,-.006],[1.436,.165,.082,-.012],[1.47,.085,.066,-.012],[1.49,.066,.06,-.008]];
function sec(y){let i=0;while(i<SEC.length-2&&y>SEC[i+1][0])i++;const a=SEC[Math.max(0,i-1)],b=SEC[i],c=SEC[i+1],d=SEC[Math.min(SEC.length-1,i+2)],t=clamp((y-b[0])/(c[0]-b[0]),0,1);
  return[1,2,3].map(k=>{const m1=(c[k]-a[k])/2,m2=(d[k]-b[k])/2,t2=t*t,t3=t2*t;return(2*t3-3*t2+1)*b[k]+(t3-2*t2+t)*m1+(-2*t3+3*t2)*c[k]+(t3-t2)*m2})}
function surf(th,y,off=0){const[rx,rz,cz]=sec(y),s=Math.sin(th),c=Math.cos(th),e=2/2.35;return V(Math.sign(s)*Math.pow(Math.abs(s),e)*(rx+off),y,Math.sign(c)*Math.pow(Math.abs(c),e)*(rz+off)+cz)}
function grid(nu,nv,fn,uvs=[1,1]){const p=[],uv=[],ix=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const q=fn(i/nu,j/nv);p.push(q.x,q.y,q.z);uv.push(i/nu*uvs[0],j/nv*uvs[1]);if(i<nu&&j<nv){const a=j*(nu+1)+i;ix.push(a,a+1,a+nu+1,a+1,a+nu+2,a+nu+1)}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();return g}
class Tube{ // 會隨骨架彎曲的袖子與褲管
  constructor(mat,rad,rings=26,seg=22,flat=1,wr=1){this.wr=wr;this.rings=rings;this.seg=seg;this.rad=rad;this.flat=flat;this.geo=grid(seg,rings,()=>V(0,0,0),[1,3]);this.mesh=new THREE.Mesh(this.geo,mat);this.mesh.castShadow=this.mesh.receiveShadow=true;this.mesh.frustumCulled=false;ink(this.mesh,wr?INK:INKF)}
  set(a,b,c,ref){const p=this.geo.attributes.position,n=this.rings,m=this.seg,pts=[],r=this.bend||.16;
    for(let j=0;j<=n;j++){const t=j/n;let q;if(t<.5-r)q=a.clone().lerp(b,t*2);else if(t>.5+r)q=b.clone().lerp(c,t*2-1);else{const s=(t-.5+r)/(2*r),u=a.clone().lerp(b,(.5-r)*2),v=b.clone().lerp(c,(.5+r)*2-1);q=u.multiplyScalar((1-s)*(1-s)).addScaledVector(b,2*s*(1-s)).addScaledVector(v,s*s)}pts.push(q)}
    const T=V(0,0,0),N=ref.clone(),B=V(0,0,0);for(let j=0;j<=n;j++){T.copy(pts[Math.min(n,j+1)]).sub(pts[Math.max(0,j-1)]).normalize();N.addScaledVector(T,-N.dot(T)).normalize();B.crossVectors(T,N);const R=this.rad(j/n);
      for(let i=0;i<=m;i++){const h=i/m*Math.PI*2,w=1+this.wr*.016*Math.sin(j*1.7+h*2+Math.sin(j*.9)*2)*(Math.abs(j/n-.5)<.16||j/n>.88?1.5:.25),x=Math.cos(h)*R*w,z=Math.sin(h)*R*w*this.flat;p.setXYZ(j*(m+1)+i,pts[j].x+N.x*x+B.x*z,pts[j].y+N.y*x+B.y*z,pts[j].z+N.z*x+B.z*z)}}
    p.needsUpdate=true;this.geo.computeVertexNormals();
    const nn=this.geo.attributes.normal;for(let j=0;j<=n;j++){const u=j*(m+1),v=u+m,x=nn.getX(u)+nn.getX(v),y=nn.getY(u)+nn.getY(v),z=nn.getZ(u)+nn.getZ(v),l=Math.hypot(x,y,z)||1;nn.setXYZ(u,x/l,y/l,z/l);nn.setXYZ(v,x/l,y/l,z/l)}}
}
function buildHand(skin,side){ // 本地座標：手指朝 +Y、掌心朝 +Z
  const g=new THREE.Group(),palmG=new THREE.SphereGeometry(1,20,16),q=palmG.attributes.position;
  for(let i=0;i<q.count;i++){const f=v=>Math.sign(v)*Math.pow(Math.abs(v),.62),x=f(q.getX(i)),y=f(q.getY(i)),z=f(q.getZ(i));q.setXYZ(i,x*(.034+.006*y),y*.045+.05,z*.0125)}palmG.computeVertexNormals();
  const add=(p,m)=>{m.castShadow=true;p.add(m);ink(m,INKF);return m};add(g,new THREE.Mesh(palmG,skin));
  const wr=add(g,new THREE.Mesh(new THREE.CapsuleGeometry(.0235,.05,6,16),skin));wr.scale.z=.78;wr.position.y=-.008;
  const nail=toon({color:0xf6cfc2},1),fingers=[];
  const mk=(x,y,z,r,l,rz)=>{const root=new THREE.Group();root.position.set(x,y,z);root.rotation.z=rz;g.add(root);const js=[root];let par=root;
    l.forEach((L,i)=>{const R=r*(1-.05*i);const m=add(par,new THREE.Mesh(new THREE.CapsuleGeometry(R,L,5,12),skin));m.position.y=L/2;if(i==l.length-1){const n=new THREE.Mesh(new THREE.SphereGeometry(1,10,8),nail);n.scale.set(R*.72,R*.95,R*.3);n.position.set(0,L*.92,-R*.86);par.add(n)}else{const j=new THREE.Group();j.position.y=L;par.add(j);par=j;js.push(j)}});fingers.push({js,rz})};
  const s=-side; // 拇指在內側
  mk(s*.03,.028,.004,.0098,[.03,.027],-s*.75);
  mk(s*.026,.09,0,.0084,[.034,.021,.017],-s*.06);mk(s*.0085,.094,0,.0088,[.038,.024,.018],-s*.01);mk(-s*.009,.091,0,.0084,[.035,.022,.017],s*.04);mk(-s*.0255,.083,0,.0073,[.027,.017,.015],s*.1);
  return{group:g,set(c,spread=0){fingers.forEach((f,i)=>{const k=c[i],s=-side;if(i==0){f.js[0].rotation.set(k*.55,s*k*.5,f.rz+s*k*.55);f.js[1].rotation.x=k*.9}else{f.js.forEach((j,n)=>j.rotation.x=k*[1.45,1.75,1.1][n]);f.js[0].rotation.z=f.rz*(1+spread*3)}})}};
}
export async function buildAvatar(){
  const TL=new THREE.TextureLoader(),[ft,...ex]=await Promise.all(['face.jpg','sideR.jpg','sideL.jpg','earR.jpg','earL.jpg','teeth.jpg'].map(u=>TL.loadAsync(new URL(u,import.meta.url).href)));[ft,...ex].forEach(t=>{t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8});
  const st=canvasTex(512,512,(g,w)=>{g.fillStyle='#34382f';g.fillRect(0,0,w,w); // 深綠灰碎花布，四邊可無縫接合
    const put=(x,y,r,f)=>{for(const a of[-w,0,w])for(const b of[-w,0,w]){if(x+a<-r||x+a>w+r||y+b<-r||y+b>w+r)continue;g.save();g.translate(x+a,y+b);f();g.restore()}};
    for(let i=0;i<420;i++){const x=rnd()*w,y=rnd()*w,a=rnd()*7,l=10+rnd()*16,c=['#5f6a55','#4c5747','#7a856b','#424b3c'][i%4];put(x,y,30,()=>{g.rotate(a);g.fillStyle=c;g.beginPath();g.ellipse(0,0,l,l*.24,0,0,7);g.fill()})}
    for(let i=0;i<78;i++){const x=(i%9+(i/9|0)%2*.5+rnd()*.45)*w/9,y=((i/9|0)+rnd()*.45)*w/8.7,a=rnd()*7,r=9+rnd()*8,c=['#e2dfd6','#c9c6c0','#aaa3ba','#eeebe2'][rnd()*4|0];put(x,y,30,()=>{g.rotate(a);for(let k=0;k<5;k++){g.rotate(Math.PI*.4);g.fillStyle=c;g.beginPath();g.ellipse(0,-r*.72,r*.36,r*.62,0,0,7);g.fill();g.strokeStyle='rgba(50,50,45,.55)';g.lineWidth=1;g.beginPath();g.moveTo(0,-r*.3);g.lineTo(0,-r);g.stroke()}g.fillStyle='#4a4634';g.beginPath();g.arc(0,0,r*.24,0,7);g.fill()})}});
  st.wrapS=st.wrapT=THREE.RepeatWrapping;st.anisotropy=8;
  const cloth=toon({color:0x23232b,side:THREE.DoubleSide}),lap=cloth.clone();lap.color.set(0x3a3b47);
  const shirt=toon({color:0x0f0f14,side:THREE.DoubleSide}),pants=toon({color:0x17171d,side:THREE.DoubleSide}),leather=toon({color:0x1d1a1c}),btn=toon({color:0xc9ced8});
  const root=new THREE.Group(),torso=new THREE.Group(),PIV=.95;root.add(torso);torso.position.y=PIV;const body=new THREE.Group();body.position.y=-PIV;torso.add(body);
  const mesh=(geo,mat,par=body)=>{const m=new THREE.Mesh(geo,mat);m.castShadow=m.receiveShadow=true;par.add(m);if(mat!==btn&&mat!==shirt)ink(m);return m};
  // 襯衫
  const Y0=.77,Y1=1.475;
  mesh(grid(48,40,(u,v)=>surf(u*Math.PI*2,lerp(.83,1.474,v),-.011),[6,4]),shirt);
  const colr=mesh(new THREE.TorusGeometry(.0625,.0052,10,40),toon({color:0x24232c}));colr.rotation.x=Math.PI/2+.2;colr.position.set(0,1.482,-.012);colr.scale.set(1,.96,1);
  // 西裝：前襟打開
  const gapX=y=>y>1.3?lerp(.074,.05,ss(y,1.3,1.46)):lerp(lerp(.09,.058,ss(y,.77,1.05)),.074,ss(y,1.05,1.3));
  const gap=y=>{const rx=sec(y)[0];return Math.asin(clamp(Math.pow(gapX(y)/rx,2.35/2),0,.98))};
  mesh(grid(72,48,(u,v)=>{const y=lerp(Y0,Y1,v),g=gap(y);const th=lerp(g,Math.PI*2-g,u),f=.0022*Math.sin(th*5+y*22)*ss(1.2-y,-.1,.2);return surf(th,y,.004+f+.006*ss(.95-y,0,.18))},[5,5]),cloth);
  for(const s of[-1,1]){
    const patch=(y0,y1,a0,a1,off,mat,nu=10,nv=16)=>mesh(grid(nu,nv,(u,v)=>{const y=lerp(y0,y1,v),g=gap(y),A=g+a0(y),B=g+a1(y);return surf(s*(s>0?lerp(A,B,u):lerp(B,A,u)),y,off+.004*Math.sin(u*Math.PI))},[1,2]),mat);
    patch(1.06,1.355,()=>-.02,y=>.02+.36*ss(y,1.05,1.3)*(1+.12*ss(y,1.3,1.355)),.0105,lap);           // 駁領
    patch(1.335,1.474,()=>-.03,y=>lerp(.27,.52,ss(y,1.37,1.46)),.0135,lap);                              // 上領
    patch(.915,.955,()=>.42,()=>1.0,.013,lap,10,4);                                                       // 口袋蓋
    for(const y of s>0?[1.0,.93]:[]){const p=surf(s*(gap(y)+.09),y,.012),b=mesh(new THREE.CylinderGeometry(.0095,.0095,.004,20),btn);b.position.copy(p);b.rotation.x=Math.PI/2}
    if(s>0)patch(1.235,1.252,()=>.38,()=>.8,.0125,lap,8,3);
  }
  mesh(grid(30,8,(u,v)=>{const th=lerp(.8,Math.PI*2-.8,u),y=lerp(1.445,1.497,v);const p=surf(th,Math.min(y,1.488),.011-.011*v);p.y=y;return p}),lap); // 後領
  // 銀色滾邊、項鍊、腰鍊與胸針
  const silver=toon({color:0xd3d8e2}),pearl=toon({color:0xf7f2f4}),line=(pts,r,mat=silver)=>mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),60,r,7),mat);
  for(const s of[-1,1]){line([...Array(22)].map((_,i)=>{const y=lerp(.775,1.465,i/21);return surf(s*(gap(y)+.004),y,.0085+.008*ss(y,1.05,1.12))}),.0022);
    line([...Array(12)].map((_,i)=>{const y=lerp(1.07,1.35,i/11),g=gap(y)+.02+.36*ss(y,1.05,1.3)*(1+.12*ss(y,1.3,1.355));return surf(s*g,y,.0125)}),.0018);
    line([...Array(10)].map((_,i)=>surf(s*lerp(gap(.957)+.42,gap(.957)+1,i/9),.957,.0165)),.0018)}
  for(const [w,d,r,m] of[[.052,.055,.0021,silver],[.062,.115,.0017,silver]]){const N=30;for(let i=0;i<=N;i++){const u=i/N*2-1,y=1.462-d*(1-u*u),q=surf(Math.asin(clamp(u*w/sec(Math.min(y,1.47))[0],-.95,.95)),Math.min(y,1.47),-.007),b=mesh(new THREE.SphereGeometry(r*1.35,8,6),m);b.position.set(q.x,y,q.z)}}
  {const q=surf(0,1.345,-.004),p=mesh(new THREE.OctahedronGeometry(.009),silver);p.scale.set(.75,1.35,.4);p.position.copy(q)}
  for(let i=0;i<5;i++){const q=surf(gap(1.262)+.5+i*.055,1.262-.016*Math.sin(i/4*Math.PI),.016),b=mesh(new THREE.OctahedronGeometry(i==2?.0085:.005),i%2?pearl:silver);b.position.copy(q)}
  for(let i=0;i<=22;i++){const a=lerp(.35,1.35,i/22),b=mesh(new THREE.SphereGeometry(.0036,8,6),silver,root);b.position.set(Math.sin(a)*.178,.79-.055*Math.sin(i/22*Math.PI),Math.cos(a)*.128)}
  // 頸
  const headPiv=new THREE.Group();headPiv.position.set(0,1.53,-.012);body.add(headPiv);
  const H=buildHead(ft,...ex);H.group.scale.setScalar(.935);H.group.position.set(0,1.619-1.53-.0065,.012);root.scale.setScalar(1.009);headPiv.add(H.group);
  const neckT=new Tube(H.skin,t=>lerp(.0615,.0475,ss(t,.15,.95)),14,28,.9,0);body.add(neckT.mesh);
  // 手臂
  const arms=[-1,1].map(s=>{const sl=new Tube(cloth,t=>t<.5?lerp(.059,.051,ss(t,0,.5)):lerp(.052,.0385,(t-.5)*2),30,22,.94);body.add(sl.mesh);
    const ball=mesh(new THREE.SphereGeometry(.0585,24,18),cloth);const hand=buildHand(H.skin,s);body.add(hand.group);
    const cuff=mesh(new THREE.CylinderGeometry(.0385,.0365,.004,24),cloth);
    return{s,sl,ball,hand,cuff,S:V(s*.168,1.372,-.008)}});
  function pose(A,wr,pole,dir,palm,c,spread){const L1=.285,L2=.262,S=A.S,d=wr.clone().sub(S);let D=d.length();const max=L1+L2-.004;if(D>max){d.multiplyScalar(max/D);D=max}const W=S.clone().add(d),x=(L1*L1-L2*L2+D*D)/(2*D),h=Math.sqrt(Math.max(0,L1*L1-x*x)),n=d.clone().normalize(),pp=pole.clone().addScaledVector(n,-pole.dot(n)).normalize(),E=S.clone().addScaledVector(n,x).addScaledVector(pp,h);
    A.sl.set(S,E,W,V(0,0,1));A.ball.position.copy(S);const y=dir.clone().normalize(),z=palm.clone().addScaledVector(y,-palm.dot(y)).normalize(),X=V(0,0,0).crossVectors(y,z),m=new THREE.Matrix4().makeBasis(X,y,z);
    A.hand.group.quaternion.setFromRotationMatrix(m);A.hand.group.position.copy(W).addScaledVector(y,.012);A.hand.set(c,spread);const fd=W.clone().sub(E).normalize();A.cuff.position.copy(W);A.cuff.quaternion.setFromUnitVectors(V(0,1,0),fd)}
  // 腿與鞋
  const hip=mesh(grid(40,14,(u,v)=>{const y=lerp(.8,.98,v),r=[lerp(.172,.168,v),lerp(.115,.112,v)],th=u*Math.PI*2;return V(Math.sin(th)*r[0],y,Math.cos(th)*r[1])}),pants,root);
  const legs=[-1,1].map(s=>{const t=new Tube(pants,u=>u<.5?lerp(.094,.068,ss(u,0,.5)):lerp(.068,.058,(u-.5)*2),34,24,1.02,.8);root.add(t.mesh);
    const sh=new THREE.SphereGeometry(1,28,18),q=sh.attributes.position;for(let i=0;i<q.count;i++){let x=q.getX(i),y=q.getY(i),z=q.getZ(i);const toe=ss(z,-.2,1);x*=.046*(1+.12*Math.sin((z+.3)*2));y=y<0?Math.max(y*.06,-.042):y*lerp(.062,.03,toe);q.setXYZ(i,x,y+.052,z*.14+.045)}sh.computeVertexNormals();
    const f=mesh(sh,leather,root);f.position.set(s*.105,0,0);f.rotation.y=s*.16;const so=mesh(new THREE.CylinderGeometry(1,1,.014,28),btn,root);so.scale.set(.0455,1,.139);so.position.set(s*.105+s*.045*.16,.007,.045);so.rotation.y=s*.16;return{s,t,f,so}});
  function setLegs(hx,hy){hip.position.set(hx,hy,0);legs.forEach(l=>l.t.set(V(l.s*.084+hx,.86+hy,0),V(l.s*.094+hx*.5,.47+hy*.5,.014),V(l.s*.105,.062,-.012),V(0,0,1)))}
  const mi=H.face.morphTargetInfluences;
  return{root,torso,body,headPiv,H,arms,pose,setLegs,legs,hip,
    face(o){MORPHS.forEach((k,i)=>mi[i]=o[k]||0);const j=o.open||0;H.lower.position.y=H.lowerY-.0195*j;H.tongue.position.y=H.tongueY-.013*j},
    gaze(x,y){H.balls.forEach(b=>b.rotation.set(y,x,0))},
    neck(){const q=V(0,.055,-.007).applyQuaternion(headPiv.quaternion).add(headPiv.position);neckT.set(V(0,1.44,-.022),V(0,1.51,-.024),q,V(0,0,1))}};
}
