// 三個場景：晴空直播間、秘密基地夜營、綠幕
import * as THREE from 'three';
const M=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.9,...o}),B=(c)=>new THREE.MeshBasicMaterial({color:c});
const tex=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t};
const toonM=(c,o={})=>{const m=new THREE.MeshToonMaterial({color:c,...o});m.emissive.set(c).multiplyScalar(.3);if(o.map)m.emissiveMap=o.map;return m};
export function buildScenes(){
  const add=(g,geo,mat,x=0,y=0,z=0,sh=true)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.receiveShadow=sh;g.add(m);return m},box=(w,h,d)=>new THREE.BoxGeometry(w,h,d);
  // 晴空直播間：大窗、夏日白雲、海平線、木地板與盆栽
  const s=new THREE.Group();
  const cloud=(g,x,y,k)=>{for(const [c,dy] of[['#c9e3f4',9],['#ffffff',0]]){g.fillStyle=c;for(const [a,b,r] of[[-92,6,34],[-48,-20,48],[4,-44,62],[58,-22,50],[100,6,32],[0,4,50]]){g.beginPath();g.arc(x+a*k,y+(b+dy)*k,r*k,0,7);g.fill()}}};
  const view=tex(2048,1024,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h*.72);q.addColorStop(0,'#4fb3ea');q.addColorStop(.6,'#a5dcf6');q.addColorStop(1,'#eaf8fc');g.fillStyle=q;g.fillRect(0,0,w,h);
    cloud(g,330,470,1.7);cloud(g,1010,300,1);cloud(g,1690,430,1.9);cloud(g,1330,560,.9);cloud(g,700,600,.8);
    const z=g.createLinearGradient(0,h*.7,0,h);z.addColorStop(0,'#7fcbe0');z.addColorStop(1,'#3f9fc4');g.fillStyle=z;g.fillRect(0,h*.7,w,h);g.fillStyle='rgba(255,255,255,.55)';for(let i=0;i<120;i++)g.fillRect((i*173)%w,h*.71+(i*37)%290,20+i%50,2+i%3);
    g.fillStyle='#7dbb9a';g.beginPath();g.moveTo(0,h*.7);g.quadraticCurveTo(260,h*.6,620,h*.7);g.fill()});
  add(s,new THREE.PlaneGeometry(11,5.5),new THREE.MeshBasicMaterial({map:view}),0,1.95,-4.6,false);
  const W=B(0xfdf8ee),fr=B(0xe9d3b4);
  add(s,box(9,1.05,.12),W,0,.42,-2.6);add(s,box(9,.7,.12),W,0,3.3,-2.6);for(const x of[-3.1,3.1])add(s,box(2.2,4,.12),W,x,1.7,-2.6);
  add(s,box(4.1,.07,.3),fr,0,.97,-2.48);for(const x of[-2,-.95,.95,2])add(s,box(.06,2.1,.1),fr,x,1.97,-2.54);add(s,box(4.1,.06,.1),fr,0,2.94,-2.54);
  const wood=tex(1024,1024,(g,w,h)=>{g.fillStyle='#ecd2ae';g.fillRect(0,0,w,h);for(let i=0;i<8;i++){g.fillStyle=['#efd8b8','#e8cba3','#f2deC2','#eacfab'][i%4];g.fillRect(i*128,0,126,h);g.strokeStyle='rgba(190,145,100,.25)';for(let k=0;k<5;k++){g.beginPath();g.moveTo(i*128+15+k*24,0);g.bezierCurveTo(i*128+25+k*22,300,i*128+5+k*25,700,i*128+15+k*24,h);g.stroke()}}});
  const fl0=add(s,new THREE.CircleGeometry(5,60),toonM(0xffffff,{map:wood}),0,0,.6);fl0.rotation.x=-Math.PI/2;
  const sun=tex(512,512,(g)=>{g.fillStyle='rgba(255,250,225,.55)';for(const x of[40,280]){g.beginPath();g.moveTo(x+70,0);g.lineTo(x+240,0);g.lineTo(x+150,512);g.lineTo(x-30,512);g.fill()}});const sl=add(s,new THREE.PlaneGeometry(4,2.6),new THREE.MeshBasicMaterial({map:sun,transparent:true,depthWrite:false}),.2,.006,-.9,false);sl.rotation.x=-Math.PI/2;
  // 招牌
  const sign=tex(1024,320,(g,w,h)=>{g.fillStyle='#fffdf8';g.fillRect(0,0,w,h);g.fillStyle='#ff7f6e';g.fillRect(0,h-26,w,26);g.fillStyle='#2f4a7d';g.font='900 206px "Noto Sans TC","PingFang TC",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('真南人',w/2,h*.47)});
  add(s,box(1.28,.4,.06),[fr,fr,fr,fr,new THREE.MeshBasicMaterial({map:sign}),fr],0,2.26,-2.4);for(const x of[-.6,.6])add(s,box(.012,.5,.012),fr,x,2.77,-2.4);
  // 盆栽與書架
  const pot=(x,z,k,n)=>{const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(k);s.add(g);const p=add(g,new THREE.CylinderGeometry(.2,.15,.34,24),toonM(0xfff6ea),0,.17,0);p.castShadow=true;for(let i=0;i<n;i++){const a=i*2.4,l=new THREE.SphereGeometry(1,12,8);l.scale(.085,.3,.018);l.translate(0,.3,0);const m=add(g,l,toonM([0x6fbf8b,0x8fd1a0,0x57a87c][i%3]),0,.3+(i%4)*.11,0);m.rotation.set(.35+(i%5)*.17,a,0,'YXZ');m.castShadow=true}};
  pot(-1.6,-1.75,1.15,22);pot(1.75,-1.9,.9,18);
  const sf=new THREE.Group();sf.position.set(2.55,0,-2.2);sf.rotation.y=-.25;s.add(sf);for(let k=0;k<4;k++){add(sf,box(1,.04,.32),fr,0,.35+k*.5,0);if(k<3)for(let i=0;i<7;i++)add(sf,box(.07+i%3*.015,.27+i%2*.06,.2),toonM([0xff9d8c,0x9fd6ec,0xfff3d6,0xb7dfc0,0xcfc4ea,0xffd27a][(i+k)%6]),-.36+i*.105,.52+k*.5,.02)}for(const x of[-.5,.5])add(sf,box(.04,1.9,.32),fr,x,.95,0);
  // 韓流舞台：燈牆、光束、亮面地板與應援光點
  const k=new THREE.Group(),glow=(c)=>tex(64,64,g=>{const q=g.createRadialGradient(32,32,1,32,32,31);q.addColorStop(0,'#fff');q.addColorStop(.25,c);q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(0,0,64,64)});
  const back=tex(1024,1024,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#07080f');q.addColorStop(.5,'#141b33');q.addColorStop(.82,'#2f3d66');q.addColorStop(1,'#5b6f9e');g.fillStyle=q;g.fillRect(0,0,w,h)});
  add(k,new THREE.PlaneGeometry(13,7),new THREE.MeshBasicMaterial({map:back}),0,2.6,-5,false);
  for(let i=0;i<15;i++){const x=(i-7)*.62,h=1.5+Math.abs(i-7)*.2;if(Math.abs(i-7)<2)continue;add(k,box(.05,h,.05),B(i%3?0xff4656:0xeaf5ff),x,h/2+.2,-3.6,false);add(k,box(.2,h+.1,.03),new THREE.MeshBasicMaterial({color:i%3?0xe0263c:0x9fd0ff,transparent:true,opacity:.28,depthWrite:false}),x,h/2+.2,-3.64,false)}
  const ring2=add(k,new THREE.TorusGeometry(1.32,.028,10,90),B(0xffffff),0,1.72,-3.3,false);add(k,new THREE.TorusGeometry(1.32,.085,10,90),new THREE.MeshBasicMaterial({color:0x9fc4ff,transparent:true,opacity:.28,depthWrite:false}),0,1.72,-3.32,false);
  const lg=tex(1024,320,(g,w,h)=>{g.clearRect(0,0,w,h);g.font='900 230px "Noto Sans TC","PingFang TC",sans-serif';g.textAlign='center';g.textBaseline='middle';g.shadowColor='#6fa8ff';g.shadowBlur=36;g.fillStyle='#fff';g.fillText('真南人',w/2,h/2);g.fillText('真南人',w/2,h/2)});
  add(k,new THREE.PlaneGeometry(1.5,.47),new THREE.MeshBasicMaterial({map:lg,transparent:true}),0,2.27,-3.2,false);
  const beams=[];for(let i=0;i<6;i++){const g=new THREE.ConeGeometry(.55,5.2,20,1,true);g.translate(0,-2.6,0);const m=add(k,g,new THREE.MeshBasicMaterial({color:i%2?0xff8a8a:0xbfe2ff,transparent:true,opacity:.055,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending}),(i-2.5)*1.1,5,-3.9,false);beams.push(m)}
  const kf=add(k,new THREE.CircleGeometry(6,60),toonM(0x141726),0,0,.4);kf.rotation.x=-Math.PI/2;add(k,new THREE.CylinderGeometry(1.12,1.18,.1,60),toonM(0x20243a),0,-.0515,0);const kr=add(k,new THREE.TorusGeometry(1.15,.016,8,90),B(0xff3b4e),0,-.0,0,false);kr.rotation.x=Math.PI/2;
  const dots=[];[['#ffffff',60],['#9fdcff',70]].forEach(([c,n],j)=>{const p=[];for(let i=0;i<n;i++){const u=(Math.sin((i+j*50)*12.9898)*43758.5)%1;p.push(((i*.618+j*.3)%1-.5)*9,.15+Math.abs(u)*3.6,-4.4+((i*.37)%1)*1.6)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));const m=new THREE.Points(g,new THREE.PointsMaterial({map:glow(c),size:.17,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));k.add(m);dots.push(m)});
  // 夜營：黑色貨櫃屋、碎石地、帳篷、營火
  const c=new THREE.Group();const sky=tex(16,512,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#050b1c');q.addColorStop(.6,'#12284a');q.addColorStop(1,'#33496a');g.fillStyle=q;g.fillRect(0,0,w,h)});
  const dome=add(c,new THREE.SphereGeometry(16,32,16,0,Math.PI*2,0,Math.PI/2+.05),new THREE.MeshBasicMaterial({map:sky,side:THREE.BackSide}),0,-.1,0,false);
  const sp=[];for(let i=0;i<420;i++){const a=i*2.399,y=.12+((Math.sin(i*91.7)*4375.5)%1+1)%1*.85,r=Math.sqrt(1-y*y);sp.push(Math.cos(a)*r*15,y*15,Math.sin(a)*r*15)}const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.Float32BufferAttribute(sp,3));c.add(new THREE.Points(pg,new THREE.PointsMaterial({color:0xfff6e0,size:.05})));
  const gr=tex(512,512,(g,w,h)=>{g.fillStyle='#56534f';g.fillRect(0,0,w,h);for(let i=0;i<5200;i++){const v=60+(i*37%80);g.fillStyle=`rgb(${v+8},${v+4},${v})`;g.beginPath();g.ellipse((i*97.3)%w,(i*53.7+i*i*.013)%h,2+i%4,1.5+i%3,i,0,7);g.fill()}});gr.wrapS=gr.wrapT=THREE.RepeatWrapping;gr.repeat.set(7,7);
  const fl=add(c,new THREE.CircleGeometry(15,48),new THREE.MeshStandardMaterial({map:gr,roughness:1}));fl.rotation.x=-Math.PI/2;
  for(let i=0;i<34;i++){const a=Math.PI*(1.02+i/34*.96),r=10+i%3,h=2.6+(i*7%5)*.5;add(c,new THREE.ConeGeometry(.95,h,7),M(0x0c1a20),Math.cos(a)*r,h/2,Math.sin(a)*r,false)}
  const ct=new THREE.Group();ct.position.set(1.35,0,-3.4);ct.rotation.y=-.16;c.add(ct);add(ct,box(4.6,2.5,2),M(0x17181b,{roughness:.7}),0,1.35,0);for(let i=0;i<30;i++)add(ct,box(.05,2.3,.05),M(0x101113),-2.2+i*.152,1.35,1.01);add(ct,box(1.25,1.0,.06),B(0xffc877),-1.05,1.5,1.03);add(ct,box(.05,1,.08),M(0x101113),-1.05,1.5,1.05);add(ct,box(.85,2,.06),M(0x35302b),1.1,1.12,1.04);
  const tent=add(c,new THREE.ConeGeometry(1.35,1.9,5,1),M(0xd9c7a2,{emissive:0xb5702a,emissiveIntensity:.28,flatShading:true}),-2.5,.95,-2.6);tent.castShadow=true;
  const fire=new THREE.Group();fire.position.set(-1.15,0,-.35);c.add(fire);for(let i=0;i<7;i++){const a=i/7*6.283,r=add(fire,new THREE.DodecahedronGeometry(.09),M(0x4a4745),Math.cos(a)*.27,.05,Math.sin(a)*.27)}for(let i=0;i<3;i++){const l=add(fire,new THREE.CylinderGeometry(.03,.035,.42,8),M(0x4b2f1c),0,.09,0);l.rotation.set(1.35,i*1.05,0,'YXZ')}
  const flames=[0xff7a1f,0xffab2e,0xffe08a].map((k,i)=>{const g=new THREE.ConeGeometry(.15-.04*i,.5-.12*i,9);g.translate(0,.25-.06*i,0);return add(fire,g,B(k),0,.1,.02*i,false)});
  const fl2=new THREE.PointLight(0xffa866,2.4,6,1.8);fl2.position.set(0,.6,.3);fire.add(fl2);
  const G=new THREE.Group();
  return{sets:{idol:k,studio:s,camp:c,green:G},tick(t){beams.forEach((b,i)=>b.rotation.z=.32*Math.sin(t*.55+i*1.1));dots.forEach((d,i)=>{d.position.y=.06*Math.sin(t*.9+i*2);d.material.opacity=.75+.25*Math.sin(t*2.1+i*1.6)});flames.forEach((f,i)=>{f.scale.set(1+.12*Math.sin(t*9+i),1+.22*Math.sin(t*11+i*2)+.1*Math.sin(t*23),1);f.rotation.y=t*2+i});fl2.intensity=2.2+.45*Math.sin(t*13)+.25*Math.sin(t*31)}};
}
