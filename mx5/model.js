// 3D 模型：全部用基本形狀寫成。座標：x 車頭方向、y 向上、z 車輛右側，單位公尺。
THREE.ColorManagement.legacyMode=false;
const PARTS={},CAR=new THREE.Group(),PIVOT=new THREE.Group(),WORLD=new THREE.Group();
const W=1.13;PIVOT.position.x=-W;CAR.position.x=W;PIVOT.add(CAR);WORLD.add(PIVOT);
const M=(c,r=.6,m=0,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m,...o});
const mat={paint:M(0x8b929b,.3,.35,{side:2}),dark:M(0x24252a,.75),rubber:M(0x1b1b1e,.9),steel:M(0xb9bec4,.35,.8),iron:M(0x74787e,.55,.6),alu:M(0xcfd3d6,.4,.6),black:M(0x303238,.55),red:M(0xc92a16,.45),blue:M(0x35557a,.5),seat:M(0x6a5a4a,.9),
 yellow:M(0xe9a800,.5),white:M(0xf3f3f0,.5,0,{transparent:true,opacity:.85}),glass:M(0x5f7c88,.08,.1,{transparent:true,opacity:.42,side:2}),lamp:M(0xfffbe8,.12,.1),tail:M(0xb4140c,.25),oil:M(0x7a4a08,.2),paper:M(0xf0dfae,.9),copper:M(0x9a5a34,.5,.6),ds:M(0x33353b,.8,0,{side:2})};
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
function mesh(g,m,p=[0,0,0],r=[0,0,0]){const o=new THREE.Mesh(g,m);o.position.set(...p);o.rotation.set(...r);o.castShadow=o.receiveShadow=true;return o}
function rbox(w,h,d,m,p,r,b=.012){b=Math.min(b,w/3,h/3,d/3);const s=new THREE.Shape(),x=w/2-b,y=h/2-b;s.moveTo(-x,-y);s.lineTo(x,-y);s.lineTo(x,y);s.lineTo(-x,y);s.closePath();
 const g=new THREE.ExtrudeGeometry(s,{depth:d-2*b,bevelSize:b,bevelThickness:b,bevelSegments:3});g.translate(0,0,-(d/2-b));return mesh(g,m,p,r)}
const ax={x:[0,0,Math.PI/2],y:[0,0,0],z:[Math.PI/2,0,0]};
const cyl=(r,h,m,p,a='y',n=28,r2=r)=>mesh(new THREE.CylinderGeometry(r2,r,h,n),m,p,ax[a]);
const tube=(pts,r,m,closed=false)=>mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>V(...p)),closed),pts.length*14,r,10,closed),m);
function plate(draw,depth,m,p,b=.012){const s=new THREE.Shape();draw(s);return mesh(new THREE.ExtrudeGeometry(s,{depth,bevelSize:b,bevelThickness:b,bevelSegments:3,curveSegments:28}),m,p)}
function quad(a,b,c,d,m){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([a,b,c,a,c,d].flat(),3));g.computeVertexNormals();return mesh(g,m)}
// 登錄零件：代號、名稱、用途、分類、原點、分解方向、網格、選項
function part(id,name,desc,cat,at,ex,kids,o={}){const g=new THREE.Group();g.position.set(...at);kids.forEach(k=>g.add(k));
 g.traverse(k=>{if(k.isMesh){k.material=k.material.clone();k.userData={id,op:k.material.opacity,tr:k.material.transparent,c:k.material.color.clone()}}});
 (o.in?PARTS[o.in].g:o.world?WORLD:CAR).add(g);PARTS[id]={id,name,desc,cat,g,at,ex,hide:!!o.hide,rot0:o.rot||0,shell:!!o.shell};}


const sides=f=>[1,-1].flatMap(f),N=4,ang=i=>i*Math.PI/2;
/* 車身：用兩條公式產生曲面。這是通用的雙座敞篷車造型，不是原廠外觀。 */
const HX=[[-2,.70],[-1.6,.775],[-1.1,.83],[-.6,.83],[.6,.83],[1.1,.785],[1.6,.665],[2,.54]];
const hc=x=>{let i=0;while(i<HX.length-2&&x>HX[i+1][0])i++;const [a,p]=HX[i],[b,q]=HX[i+1],d=k=>{const l=HX[Math.max(0,k-1)],r=HX[Math.min(HX.length-1,k+1)];return(r[1]-l[1])/(r[0]-l[0])};
 const h=b-a,t=Math.max(0,Math.min(1,(x-a)/h)),t2=t*t,t3=t2*t;return(2*t3-3*t2+1)*p+(t3-2*t2+t)*h*d(i)+(-2*t3+3*t2)*q+(t3-t2)*h*d(i+1)};
const topY=(x,z)=>{const a=Math.abs(z);return hc(x)-.1*(a/.76)**4+.035*Math.exp(-(((Math.abs(x)-W)/.32)**2))*Math.exp(-(((a-.62)/.13)**2))};
const LO=.17,bulge=t=>.76+.065*Math.sin(Math.PI*Math.min(1,Math.max(0,t))**.85)**.7;
const grid=(nu,nv,f,m=mat.paint)=>{const p=[],ix=[];for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++)p.push(...f(i/nu,j/nv));for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=i*(nv+1)+j,b=a+nv+1;ix.push(a,b,a+1,b,b+1,a+1)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();return mesh(g,m)};
const mix=(a,b,t)=>a+(b-a)*t,arch=x=>{const d=Math.min(Math.abs(x-W),Math.abs(x+W));return d<.36?Math.max(LO,.31+Math.sqrt(.36*.36-d*d)):LO};
const side=(a,b,s,n=48)=>grid(n,16,(u,v)=>{const x=mix(a,b,u),ys=topY(x,.76),y=mix(arch(x),ys,v);return[x,y,s*bulge((y-LO)/(ys-LO))]});
const EX=.72,cap=(d,len)=>grid(64,16,(u,v)=>{const th=(u-.5)*Math.PI,sn=Math.sin(th),cs=Math.max(0,Math.cos(th)),z=bulge(v)*Math.sign(sn)*Math.abs(sn)**EX,X=len-.07*((v-.55)/.5)**2,x=d*(1.6+X*cs**EX);return[x,mix(LO,topY(x,z),v),z]});
const edge=(z,d,len)=>{const q=Math.min(1,(Math.abs(z)/.76))**(1/EX);return d*(1.6+(len-.057)*Math.sqrt(Math.max(0,1-q*q))**EX)};
const deck=(x0,z0,z1,d,len,n=20,lift=0)=>grid(24,n,(u,v)=>{const z=mix(z0,z1,v),x=mix(x0,edge(z,d,len),u);return[x,topY(x,z)+lift,z]});
const flat=(x0,x1,z0,z1,n=20)=>grid(n,10,(u,v)=>{const x=mix(x0,x1,u),z=mix(z0,z1,v);return[x,topY(x,z),z]});
const FL=.36,RL=.33;
part('body','車身與底板','雙座敞篷車身。底板兩側的車側門檻，是放頂車架的位置。','車身',[0,0,0],[0,.6,0],[
 ...sides(s=>[side(.585,1.6,s),side(-1.6,-.565,s),deck(.6,s*.56,s*.76,1,FL,6),deck(-.75,s*.56,s*.76,-1,RL,6),flat(.6,.42,s*.68,s*.76,4),rbox(1.2,.09,.09,mat.dark,[0,.2,s*.72])]),
 flat(-.7,-1.2,-.56,.56),rbox(.03,.5,1.36,mat.dark,[.62,.5,0]),rbox(1.3,.03,1.36,mat.dark,[-.03,.22,0]),rbox(1.25,.16,.2,mat.dark,[-.05,.31,0],[0,0,0],.04),rbox(.03,.45,1.3,mat.dark,[-.78,.45,0]),
 mesh(new THREE.BoxGeometry(.58,.02,1.1),mat.dark,[-1.52,.3,0]),mesh(new THREE.BoxGeometry(.02,.17,1.1),mat.dark,[-1.235,.38,0]),mesh(new THREE.BoxGeometry(.26,.02,1.1),mat.dark,[-1.11,.465,0])],{shell:1});
part('hood','引擎蓋','蓋住引擎室。打開後要用撐桿撐好。','車身',[.62,.8,0],[.35,.75,0],[(()=>{const m=deck(.625,-.555,.555,1,FL,28,.004);m.geometry.translate(-.62,-.8,0);return m})()],{shell:1});
part('trunk','後車廂蓋','電瓶和備胎都在裡面。','車身',[-1.22,.82,0],[-.35,.75,0],[(()=>{const m=deck(-1.215,-.555,.555,-1,RL,28,.004);m.geometry.translate(1.22,-.82,0);return m})()],{shell:1});
for(const s of [1,-1])part('door'+(s>0?'R':'L'),(s>0?'右':'左')+'車門','裡面有電動窗馬達與中控鎖。','車身',[0,0,0],[0,0,s*.6],[side(-.553,.573,s,24),flat(.573,-.553,s*.69,s*.76,8),rbox(.13,.024,.02,mat.dark,[-.4,.64,s*.822]),rbox(.12,.09,.16,mat.paint,[.47,.9,s*.8],[0,0,0],.035)],{shell:1});
part('bumperF','前保險桿','低速碰撞時吸收撞擊。','車身',[0,0,0],[.6,0,0],[cap(1,FL),rbox(.05,.1,.62,mat.dark,[1.935,.31,0],[0,0,0],.022),...sides(s=>[rbox(.05,.07,.15,mat.dark,[1.86,.3,s*.47],[0,s*.35,0],.02)])],{shell:1});
part('bumperR','後保險桿','低速碰撞時吸收撞擊。','車身',[0,0,0],[-.6,0,0],[cap(-1,RL),rbox(.02,.09,.34,mat.white,[-1.925,.46,0])],{shell:1});
part('glass','前擋風玻璃','膠合玻璃，破裂時不容易碎落。','車身',[0,0,0],[.1,.9,0],[quad([.56,.83,-.66],[.56,.83,.66],[.17,1.16,.56],[.17,1.16,-.56],mat.glass),tube([[.57,.8,-.67],[.4,.98,-.62],[.18,1.16,-.57]],.018,mat.dark),tube([[.57,.8,.67],[.4,.98,.62],[.18,1.16,.57]],.018,mat.dark),rbox(.03,.03,1.14,mat.dark,[.175,1.165,0])],{shell:1});
part('softtop','收折的軟頂','收在座椅後方。畫面用收起來的樣子，方便看車內。','車身',[0,0,0],[-.2,.95,0],[rbox(.26,.09,1.12,mat.dark,[-.78,.86,0],[0,0,.08],.04),rbox(.14,.05,1.0,mat.rubber,[-.75,.92,0],[0,0,.08],.02)],{shell:1});
part('headlights','頭燈','照亮前方，也讓別人看見你。','電系',[0,0,0],[.7,.15,0],sides(s=>[(()=>{const m=mesh(new THREE.SphereGeometry(1,32,20),mat.black,[1.70,.56,s*.6]);m.scale.set(.115,.058,.095);return m})(),(()=>{const m=mesh(new THREE.SphereGeometry(1,32,20),mat.lamp,[1.72,.567,s*.6]);m.scale.set(.108,.053,.08);return m})()]));
part('taillights','尾燈與煞車燈','踩煞車時亮起，提醒後車。','電系',[0,0,0],[-.7,.15,0],sides(s=>[(()=>{const m=mesh(new THREE.SphereGeometry(1,32,20),mat.tail,[-1.79,.62,s*.57]);m.scale.set(.08,.055,.13);return m})()]));
/* 車室 */
const seat=z=>[rbox(.46,.13,.44,mat.seat,[-.12,.36,z],[0,0,.08],.05),rbox(.12,.58,.44,mat.seat,[-.42,.65,z],[0,0,.22],.05),rbox(.09,.15,.24,mat.seat,[-.52,.98,z],[0,0,.22],.04)];
part('seats','座椅','兩個座位，支撐身體並固定安全帶。','車室',[0,0,0],[0,1.2,0],[...seat(.36),...seat(-.36)]);
part('steer','方向盤與儀表台','控制方向，並顯示車速與警示燈。這台是左駕。','車室',[0,0,0],[.15,1.3,0],[rbox(.24,.18,1.3,mat.dark,[.48,.74,0],[0,0,0],.05),mesh(new THREE.TorusGeometry(.165,.015,10,36),mat.black,[.24,.79,-.36],[0,Math.PI/2-.35,0]),cyl(.028,.18,mat.black,[.32,.77,-.36],'x')]);
part('pedal','煞車踏板','踩下後推動煞車總泵，讓四輪減速。','車室',[0,0,0],[.1,1.05,-.15],[rbox(.025,.24,.03,mat.steel,[.56,.45,-.34],[0,0,-.3]),rbox(.03,.06,.1,mat.rubber,[.52,.33,-.34],[0,0,-.4])]);
part('shifter','排檔桿','六速手排，直接連到後方的變速箱。','車室',[0,0,0],[0,1.0,.1],[cyl(.008,.16,mat.steel,[.12,.46,0]),mesh(new THREE.SphereGeometry(.026,20,14),mat.black,[.12,.55,0])]);
/* 引擎：縱向放置，x 朝前 */
part('engine','1.8 升渦輪引擎','直列四缸，前後縱向放置，靠前方皮帶帶動凸輪軸。','動力',[0,0,0],[0,.8,0],[rbox(.44,.28,.22,mat.iron,[.95,.47,0],[0,0,0],.02),rbox(.44,.08,.28,mat.alu,[.95,.64,0],[0,0,0],.015),...[0,1,2,3].map(i=>tube([[.79+i*.105,.645,.13],[.79+i*.105,.665,.2],[.79+i*.105,.62,.27]],.019,mat.alu)),rbox(.42,.08,.1,mat.alu,[.95,.6,.3],[0,0,0],.035),cyl(.034,.08,mat.alu,[1.2,.61,.3],'x')]);
part('vcover','汽門室蓋','蓋住凸輪軸。換正時皮帶時要拆下。','動力',[.95,.705,0],[0,1.02,0],[rbox(.44,.05,.26,mat.black,[0,0,0],[0,0,0],.02),...sides(s=>[rbox(.38,.012,.07,mat.dark,[0,.027,s*.075],[0,0,0],.005)])]);
part('coils','點火線圈與火星塞','點燃油氣。先拆下火星塞，轉動曲軸會省力很多。','動力',[.95,.74,0],[0,1.25,0],[-.155,-.05,.055,.16].map(x=>cyl(.014,.04,mat.red,[x,0,0])));
part('cap','機油加注口蓋','從這裡加入新機油。','動力',[1.1,.742,-.075],[.05,1.2,-.1],[cyl(.03,.022,mat.yellow,[0,0,0],'y',10),rbox(.044,.014,.01,mat.yellow,[0,.015,0])]);
part('dip','機油尺','檢查機油量與顏色。','動力',[.86,.62,-.17],[0,1.05,-.2],[cyl(.004,.24,mat.steel,[0,-.02,0]),mesh(new THREE.TorusGeometry(.02,.006,8,20),mat.yellow,[0,.12,0])]);
part('oilpan','油底殼','存放機油。材質是鋁，放油螺絲鎖過頭會滑牙。','動力',[0,0,0],[0,-.3,0],[rbox(.42,.11,.21,mat.alu,[.95,.275,0],[0,0,0],.03)]);
part('plug','放油螺絲','在油底殼右側。每次都換新墊片。','動力',[.86,.262,.108],[0,-.32,.25],[cyl(.017,.03,mat.steel,[0,0,.01],'z',6),cyl(.022,.006,mat.copper,[0,0,-.006],'z')]);
part('filter','機油濾芯','在引擎右側、進氣歧管下方，空間很窄。','動力',[.95,.4,.16],[0,-.1,.5],[cyl(.042,.09,mat.blue,[0,0,0],'z'),cyl(.028,.012,mat.blue,[0,0,.048],'z',12)]);
part('turbo','渦輪增壓器','在引擎左側，用廢氣帶動，把更多空氣壓進引擎。熄火後非常燙。','動力',[0,0,0],[0,.45,-.6],[mesh(new THREE.TorusGeometry(.05,.03,14,32),mat.iron,[.86,.5,-.24],[0,Math.PI/2,0]),mesh(new THREE.TorusGeometry(.046,.026,14,32),mat.alu,[.95,.5,-.24],[0,Math.PI/2,0]),cyl(.035,.12,mat.iron,[.905,.5,-.24],'x'),...[0,1,2,3].map(i=>tube([[.79+i*.105,.63,-.13],[.79+i*.105,.62,-.19],[.88,.56,-.23]],.017,mat.iron))]);
part('intercooler','中央冷卻器','幫渦輪壓縮過的熱空氣降溫。','動力',[0,0,0],[.75,-.1,0],[rbox(.05,.13,.44,mat.alu,[1.7,.3,0]),...Array.from({length:5},(_,i)=>rbox(.054,.004,.42,mat.iron,[1.7,.25+i*.025,0],[0,0,0],.001))]);
/* 正時系統：皮帶平面在 x=1.215 */
const BX=1.215;
const ribbon=(pts,w,x,m)=>{const c=new THREE.CatmullRomCurve3(pts.map(([z,y])=>V(x,y,z)),true,'catmullrom',.5),n=160,o=m.clone();o.side=2;const f=(k)=>grid(n,1,(u,v)=>{const p=c.getPointAt(u%1),t=c.getTangentAt(u%1);return[x+(v-.5)*w,p.y-t.z*k,p.z+t.y*k]},o);return[f(0),f(.005)]};
const gear=(r,m,mk)=>{const g=[cyl(r,.022,m,[0,0,0],'x',40),cyl(r*.35,.028,mat.steel,[0,0,0],'x',6)];for(let i=0;i<24;i++){const a=i/24*Math.PI*2;g.push(rbox(.022,.005,.005,m,[0,Math.cos(a)*r,Math.sin(a)*r],[a,0,0],.001))}if(mk)g.push(rbox(.004,r*.4,.006,mat.red,[.013,r*.72,0],[0,0,0],.001));return g};
part('tbelt','正時皮帶','讓曲軸和凸輪軸保持同步。斷掉或跳齒時，汽門可能撞到活塞。','正時',[0,0,0],[.35,.15,0],ribbon([[0,.338],[-.045,.365],[-.052,.42],[-.054,.5],[-.09,.575],[-.142,.625],[-.138,.69],[-.077,.724],[-.03,.7],[0,.692],[.03,.7],[.077,.724],[.138,.69],[.142,.625],[.09,.575],[.054,.5],[.052,.42],[.045,.365]],.022,BX,mat.rubber));
part('camE','排氣凸輪軸齒盤','在車輛左側，標記字母是 E。','正時',[BX,.66,-.077],[.22,.25,-.12],gear(.062,mat.iron,1));
part('camI','進氣凸輪軸齒盤','在車輛右側，標記字母是 I，裝有可變汽門正時機構。','正時',[BX,.66,.077],[.22,.25,.12],gear(.062,mat.alu,1));
part('crankS','曲軸正時齒盤','記號要對準引擎上方 12 點鐘方向的記號。','正時',[BX,.385,0],[.22,0,0],gear(.042,mat.iron,1));
part('tens','正時皮帶張緊輪','在車輛右側，用彈簧把皮帶壓緊。','正時',[BX,.5,.083],[.4,.02,.2],[cyl(.027,.026,mat.steel,[0,0,0],'x'),cyl(.01,.04,mat.iron,[.006,0,0],'x',6)]);
part('idler','正時皮帶惰輪','在車輛左側，引導皮帶轉彎。','正時',[BX,.5,-.083],[.4,.02,-.2],[cyl(.027,.026,mat.steel,[0,0,0],'x'),cyl(.01,.04,mat.iron,[.006,0,0],'x',6)]);
part('tcover','正時皮帶外蓋','分成上、中、下三片，擋住灰塵和水。','正時',[1.243,0,0],[.6,.1,0],[rbox(.02,.15,.33,mat.black,[0,.655,0],[0,0,0],.008),rbox(.02,.1,.25,mat.dark,[0,.525,0],[0,0,0],.008),rbox(.02,.14,.2,mat.black,[0,.4,0],[0,0,0],.008)]);
part('boss','曲軸皮帶盤座與中心螺絲','中心螺絲鎖得非常緊，需要固定曲軸的專用工具。','正時',[1.262,.385,0],[.75,-.05,0],[cyl(.034,.03,mat.steel,[0,0,0],'x'),cyl(.014,.03,mat.iron,[.02,0,0],'x',6),cyl(.004,.02,mat.red,[.018,.026,0],'x')]);
part('cpulley','曲軸皮帶盤','帶動發電機、水泵和冷氣。','正時',[1.29,.385,0],[.95,-.1,0],[cyl(.066,.026,mat.black,[0,0,0],'x',40),cyl(.045,.03,mat.iron,[0,0,0],'x'),...[0,1,2,3].map(i=>cyl(.006,.036,mat.steel,[0,Math.cos(ang(i))*.03,Math.sin(ang(i))*.03],'x',6))]);
part('wpump','水泵與皮帶盤','推動冷卻液循環。換正時皮帶時常一起更換。','冷卻',[1.28,.54,0],[.8,.12,0],[cyl(.046,.022,mat.iron,[0,0,0],'x',36),cyl(.018,.05,mat.steel,[-.012,0,0],'x')]);
part('belt','附件皮帶','由曲軸帶動發電機與水泵等附件。','動力',[1.29,0,0],[1.1,0,.1],ribbon([[0,.317],[-.06,.35],[-.066,.4],[-.05,.52],[-.03,.58],[.02,.585],[.12,.54],[.215,.485],[.235,.445],[.2,.41],[.1,.36],[.05,.33]],.018,0,mat.rubber));
part('alternator','發電機','引擎運轉時發電並替電瓶充電。','電系',[0,0,0],[.45,.1,.5],[cyl(.058,.12,mat.alu,[1.2,.45,.195],'x'),cyl(.034,.024,mat.iron,[1.29,.45,.195],'x')]);
part('hose','上水管與進氣管','橫跨引擎前方，拆下後才看得到正時皮帶外蓋。','冷卻',[0,0,0],[.55,.75,0],[tube([[1.52,.585,.18],[1.42,.63,.15],[1.3,.66,.06],[1.24,.63,-.02]],.02,mat.rubber),tube([[1.2,.61,.3],[1.36,.63,.28],[1.43,.6,.05],[1.4,.5,-.2],[1.62,.33,-.2]],.026,mat.alu)]);
part('radiator','水箱與風扇','讓冷卻液散熱，避免引擎過熱。','冷卻',[0,0,0],[.55,.2,0],[rbox(.04,.32,.62,mat.iron,[1.55,.42,0]),rbox(.05,.03,.66,mat.black,[1.55,.59,0]),rbox(.05,.03,.66,mat.black,[1.55,.25,0]),...sides(s=>[mesh(new THREE.TorusGeometry(.12,.01,8,32),mat.black,[1.5,.42,s*.15],[0,Math.PI/2,0]),...[0,1,2,3,4].map(i=>rbox(.008,.04,.1,mat.black,[1.5,.42+Math.sin(i*1.257)*.06,s*.15+Math.cos(i*1.257)*.06],[-i*1.257,0,0]))])]);
part('coolant','冷卻液副水箱','觀察與補充冷卻液。引擎熱時不要打開水箱蓋。','冷卻',[0,0,0],[.2,.85,.4],[rbox(.13,.14,.12,mat.white,[1.4,.5,.44],[0,0,0],.03),cyl(.024,.03,mat.black,[1.4,.585,.44]),rbox(.11,.06,.1,M(0x4da86a,.4),[1.4,.47,.44],[0,0,0],.02)]);
part('airbox','空氣濾清器盒','在引擎室左前方，連接渦輪的進氣管。','動力',[0,0,0],[.2,.6,-.45],[rbox(.22,.1,.2,mat.black,[1.32,.5,-.38],[0,0,0],.02),tube([[1.21,.53,-.36],[1.1,.55,-.33],[1.0,.51,-.26]],.03,mat.rubber)]);
part('airfilter','空氣濾芯','擋住灰塵，讓乾淨空氣進入渦輪與引擎。','動力',[1.32,.565,-.38],[.2,.82,-.45],[rbox(.2,.028,.18,mat.dark,[0,0,0]),...Array.from({length:8},(_,i)=>rbox(.17,.034,.011,mat.paper,[0,.004,-.07+i*.02],[0,0,0],.003))]);
part('aircover','空氣濾清器上蓋','壓緊濾芯，防止未過濾的空氣進入。','動力',[1.32,.612,-.38],[.2,1.05,-.45],[rbox(.23,.06,.21,mat.black,[0,0,0],[0,0,0],.022),...[-.05,0,.05].map(z=>rbox(.15,.01,.016,mat.dark,[0,.033,z])),...sides(s=>[rbox(.03,.045,.012,mat.steel,[0,-.027,s*.108])])]);
/* 傳動：後輪驅動 */
part('gearbox','六速手排變速箱','接在引擎後方，改變轉速與扭力。','動力',[0,0,0],[0,-.35,0],[mesh(new THREE.CylinderGeometry(.135,.09,.2,28),mat.alu,[.63,.42,0],[0,0,-Math.PI/2]),rbox(.5,.17,.17,mat.alu,[.3,.4,0],[0,0,0],.05)]);
part('shaft','傳動軸','把動力從變速箱送到後方的差速器。','動力',[0,0,0],[0,-.45,0],[cyl(.03,.9,mat.steel,[-.45,.36,0],'x'),cyl(.042,.05,mat.iron,[-.01,.375,0],'x'),cyl(.042,.05,mat.iron,[-.9,.345,0],'x')]);
part('diff','差速器與後驅動軸','讓左右後輪可以用不同速度轉彎。這裡也是頂起車尾的位置。','動力',[0,0,0],[0,-.35,0],[mesh(new THREE.SphereGeometry(.11,28,20),mat.iron,[-W+.03,.33,0]),cyl(.05,.12,mat.iron,[-.97,.34,0],'x'),...sides(s=>[cyl(.015,.46,mat.steel,[-W,.32,s*.35],'z'),cyl(.035,.07,mat.rubber,[-W,.32,s*.5],'z')])]);
part('exhaust','排氣管與觸媒','淨化廢氣並降低噪音。','動力',[0,0,0],[0,-.5,-.1],[tube([[.84,.48,-.26],[.76,.3,-.24],[.55,.19,-.2],[0,.18,-.17],[-.8,.19,-.2],[-1.2,.21,-.25],[-1.5,.24,-.1]],.026,mat.steel),cyl(.055,.26,mat.steel,[.3,.185,-.18],'x'),rbox(.2,.13,.5,mat.steel,[-1.62,.235,.05],[0,0,0],.055),cyl(.026,.24,mat.steel,[-1.8,.22,.27],'x')]);
part('tank','油箱','在座椅後方，遠離前後碰撞區。','動力',[0,0,0],[-.05,.55,0],[rbox(.2,.3,.9,mat.black,[-.93,.55,0],[0,0,0],.05)]);
/* 後車廂與電系 */
const B=[-1.42,.42,.4];
part('tray','電瓶托盤','托住電瓶。這裡潮濕時容易生鏽。','電系',[0,0,0],[-.1,.5,.4],[rbox(.25,.02,.17,mat.dark,[B[0],.32,B[2]])]);
part('battery','電瓶','放在後車廂右側，必須用有排氣口的款式。','電系',B,[-.1,.72,.4],[rbox(.22,.17,.14,mat.black,[0,-.005,0],[0,0,0],.012),rbox(.222,.03,.142,mat.blue,[0,.075,0],[0,0,0],.008),cyl(.011,.025,mat.steel,[.075,.1,0]),cyl(.011,.025,mat.steel,[-.075,.1,0])]);
part('clamp','電瓶固定桿','防止電瓶在行駛中移動。','電系',[B[0],.518,B[2]],[-.1,.95,.4],[rbox(.03,.012,.18,mat.steel,[0,0,0]),...sides(s=>[cyl(.005,.18,mat.steel,[0,-.09,s*.082]),cyl(.01,.012,mat.steel,[0,.01,s*.082],'y',6)])]);
part('vent','電瓶排氣管','把電瓶產生的氣體排到車外。忘了接會讓氣體積在後車廂。','電系',[B[0],.49,B[2]],[-.1,.85,.6],[tube([[-.1,0,.05],[-.14,0,.09],[-.13,-.08,.13],[-.05,-.17,.15]],.007,mat.white),cyl(.01,.02,mat.white,[-.1,0,.055],'z')]);
part('pos','正極夾頭（紅）','朝車頭那一側。安裝時先接，拆卸時後拆。','電系',[B[0]+.075,.53,B[2]],[0,1.1,.4],[rbox(.045,.032,.045,mat.red,[0,0,0]),tube([[.02,0,0],[.06,.02,.05],[.12,-.03,.12]],.009,mat.red)]);
part('neg','負極夾頭（黑）','朝車尾那一側。拆卸時先拆，安裝時後接。','電系',[B[0]-.075,.53,B[2]],[-.2,1.1,.4],[rbox(.045,.032,.045,mat.iron,[0,0,0]),tube([[-.02,0,0],[-.05,.01,-.05],[-.04,-.1,-.12]],.009,mat.rubber)]);
part('starter','起動馬達','在引擎右後方，發動時帶動引擎開始轉。','電系',[0,0,0],[-.1,0,.5],[cyl(.038,.15,mat.iron,[.78,.37,.16],'x'),cyl(.022,.1,mat.steel,[.78,.425,.17],'x')]);
part('fuse','引擎室保險絲盒','電流過大時燒斷保險絲，保護線路。','電系',[0,0,0],[0,.75,.4],[rbox(.15,.07,.12,mat.black,[.84,.62,.47],[0,0,0],.015),rbox(.1,.004,.07,mat.yellow,[.84,.657,.47])]);
/* 煞車與懸吊 */
part('fluid','煞車油壺與總泵','存放煞車油。顏色變深或油位下降都要檢查。','煞車',[0,0,0],[0,.8,-.35],[rbox(.11,.06,.07,mat.white,[.76,.67,-.36],[0,0,0],.018),cyl(.024,.018,mat.black,[.76,.71,-.36]),cyl(.022,.14,mat.alu,[.76,.62,-.36],'x'),cyl(.09,.06,mat.black,[.66,.61,-.36],'x')]);
const strut=(x,s)=>{const p=[];for(let i=0;i<=60;i++){const a=i/60*Math.PI*2*5;p.push(V(x+Math.cos(a)*.05,.42+i/60*.2,s*.53+Math.sin(a)*.05))}return[mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p),180,.008,6),mat.red),cyl(.017,.36,mat.steel,[x,.46,s*.53]),cyl(.062,.02,mat.iron,[x,.64,s*.53])]};
part('strut','避震器與彈簧','吸收路面震動，讓輪胎貼住地面。','懸吊',[0,0,0],[0,.35,0],sides(s=>[...strut(W,s),...strut(-W,s)]));
part('arm','雙 A 臂懸吊','四輪都有上下控制臂，維持輪胎角度。','懸吊',[0,0,0],[0,-.2,0],sides(s=>[W,-W].flatMap(x=>[tube([[x-.14,.23,s*.3],[x,.235,s*.6],[x+.14,.23,s*.3]],.016,mat.iron),tube([[x-.09,.45,s*.42],[x,.44,s*.6],[x+.09,.45,s*.42]],.012,mat.iron)])));
part('cross','前副車架橫梁','支撐引擎與懸吊。頂起車頭時，千斤頂放在正中央。','懸吊',[0,0,0],[.1,-.4,0],[rbox(.12,.06,.66,mat.black,[1.2,.2,0],[0,0,0],.02)]);
const discM=s=>[cyl(.145,.018,mat.steel,[0,0,0],'z',48),cyl(.075,.05,mat.iron,[0,0,s*.022],'z'),...[0,1,2,3].map(i=>cyl(.007,.07,mat.steel,[Math.sin(ang(i))*.05,Math.cos(ang(i))*.05,s*.07],'z',10))];
part('disc','煞車碟盤','與車輪一起轉，被來令片夾住時減速。','煞車',[W,.31,.65],[0,0,.25],discM(1));
part('bracket','卡鉗支架','固定來令片與卡鉗。','煞車',[W-1.25,0,0],[-.2,0,.12],[rbox(.03,.21,.03,mat.iron,[1.085,.31,.615]),...sides(s=>[rbox(.07,.02,.07,mat.iron,[1.115,.31+s*.09,.635])])]);
part('pads','煞車來令片','夾住碟盤產生摩擦力，屬於消耗品。','煞車',[W-.11,.31,.65],[-.2,.02,.4],sides(s=>[rbox(.055,.115,.012,mat.copper,[0,0,s*.017]),rbox(.06,.13,.006,mat.red,[0,0,s*.027],[0,0,0],.002)]));
part('caliper','煞車卡鉗','用油壓推動活塞，把來令片壓向碟盤。','煞車',[W-.16,.39,.65],[-.45,.08,.3],[rbox(.075,.15,.022,mat.alu,[.035,-.08,.047],[0,0,0],.01),rbox(.085,.15,.04,mat.alu,[.035,-.08,-.055],[0,0,0],.012),rbox(.025,.13,.12,mat.alu,[-.012,-.08,0]),cyl(.027,.02,mat.steel,[.045,-.08,-.032],'z'),cyl(.01,.05,mat.steel,[-.012,0,-.03],'z',6)]);
part('calbolt','卡鉗下方導銷螺絲','拆下後，卡鉗可以往上掀開。這顆很容易鎖斷。','煞車',[W-.172,.235,.63],[-.6,-.08,.3],[cyl(.012,.055,mat.steel,[0,0,0],'z',6),cyl(.017,.01,mat.steel,[0,0,.028],'z',6)]);
part('brakeL','其他三輪煞車','這台車四輪都是碟煞。','煞車',[0,0,0],[0,0,0],[[W,-1],[-W,1],[-W,-1]].map(([x,s])=>{const g=new THREE.Group();discM(s).forEach(m=>g.add(m));g.add(rbox(.08,.15,.11,mat.alu,[x>0?-.14:.14,0,0]));g.position.set(x,.31,s*.65);return g}));
/* 車輪：外側朝 +z */
function wheel(steel){const k=[],pr=[[.2,-.085],[.285,-.095],[.305,-.075],[.31,-.03],[.31,.03],[.305,.075],[.285,.095],[.2,.085]].map(p=>new THREE.Vector2(p[0],p[1]));
 const t=mesh(new THREE.LatheGeometry(pr,56),mat.rubber,[0,0,0],[Math.PI/2,0,0]);t.material=mat.rubber.clone();t.material.side=2;k.push(t);
 const b=mesh(new THREE.CylinderGeometry(.2,.2,.17,48,1,true),steel?mat.ds:mat.alu.clone(),[0,0,0],[Math.PI/2,0,0]);b.material.side=2;k.push(b,mesh(new THREE.TorusGeometry(.198,.009,8,48),steel?mat.dark:mat.alu,[0,0,.085]));
 k.push(cyl(.078,.022,steel?mat.yellow:mat.alu,[0,0,.05],'z'),cyl(.026,.03,steel?mat.dark:mat.black,[0,0,.055],'z'));
 if(steel)k.push(mesh(new THREE.RingGeometry(.07,.2,48),M(0xe9a800,.5,0,{side:2}),[0,0,.045]));
 else for(let i=0;i<5;i++){const a=i*1.2566+.628;k.push(rbox(.055,.15,.024,mat.alu,[Math.sin(a)*.13,Math.cos(a)*.13,.052],[0,0,-a],.01))}
 return k}

const wd='前後輪都是 205/40R17。胎紋太淺、鼓包或裂痕都要更換。';
part('wheelFR','右前輪',wd,'車輪',[W,.31,.73],[0,0,.75],wheel());
for(const [id,n,x,s] of [['wheelFL','左前輪',W,-1],['wheelRR','右後輪',-W,1],['wheelRL','左後輪',-W,-1]]){const g=new THREE.Group();wheel().forEach(m=>g.add(m));for(let i=0;i<N;i++)g.add(cyl(.0125,.025,mat.steel,[Math.sin(ang(i))*.05,Math.cos(ang(i))*.05,.072],'z',6));if(s<0)g.rotation.y=Math.PI;part(id,n,wd,'車輪',[x,.31,s*.73],[0,0,s*.75],[g])}
part('spareT','後車廂備胎','窄版備胎，只能短程低速使用。','車輪',[-1.47,.375,-.1],[-.2,.7,-.2],[(()=>{const g=new THREE.Group();wheel(1).forEach(m=>g.add(m));g.rotation.x=-Math.PI/2;g.scale.set(.88,.88,.6);return g})()]);
part('spare','備胎（裝在前輪）','暫時代替破胎，有速度與距離限制。','車輪',[W,.31,.73],[0,0,0],wheel(1),{hide:1});
part('nuts','輪胎螺帽','每輪四顆，要照對角順序鎖緊。','車輪',[W,.31,.802],[0,0,1.05],[0,1,2,3].map(i=>cyl(.0125,.026,mat.steel,[Math.sin(ang(i))*.05,Math.cos(ang(i))*.05,0],'z',6)));
/* 工具：放在地面，不隨車身移動 */
const T={hide:1,world:1};
part('chocks','輪擋','防止車輪滾動。','工具',[0,0,0],[0,0,0],sides(s=>[1,-1].map(d=>{const m=plate(q=>{q.moveTo(0,0);q.lineTo(.17,0);q.lineTo(0,.13);q.closePath()},.14,mat.red,[-W+d*.2,0,s*.73-.07],.006);if(d<0){m.rotation.y=Math.PI;m.position.z=s*.73+.07}return m})),T);
const jackM=()=>[rbox(.2,.03,.13,mat.red,[0,.015,0]),...sides(s=>[rbox(.2,.025,.04,mat.red,[s*.075,.115,0],[0,0,-s*.9]),rbox(.2,.025,.04,mat.red,[s*.075,.275,0],[0,0,s*.9])]),cyl(.01,.36,mat.steel,[0,.195,0],'x'),rbox(.09,.02,.07,mat.steel,[0,.38,0])];
part('jack','千斤頂（車頭橫梁）','把車頭頂高。只負責頂，不能長時間支撐。','工具',[1.18,0,0],[0,0,0],jackM(),T);
part('sjack','隨車千斤頂（車側）','換備胎用，只能頂起一側。','工具',[.5,0,.72],[0,0,0],jackM(),T);
part('stands','頂車架','頂起後支撐車重，只能放在兩側門檻下。','工具',[0,0,0],[0,0,0],sides(s=>[...[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>mesh(new THREE.CylinderGeometry(.011,.011,.25,8),mat.red,[.5+a*.05,.12,s*.68+b*.05],[-b*.27,0,a*.27])),cyl(.02,.16,mat.steel,[.5,.24,s*.68]),rbox(.1,.02,.06,mat.steel,[.5,.32,s*.68])]),T);
part('pan','接油盆','接住流出的舊機油或冷卻液。','工具',[.86,0,.16],[0,0,0],[mesh(new THREE.CylinderGeometry(.2,.17,.09,36,1,true),mat.ds,[0,.05,0]),cyl(.17,.01,mat.dark,[0,.008,0]),cyl(.18,.01,mat.oil,[0,.04,0])],T);
part('oil','舊機油','使用過的機油，要交給回收單位。','工具',[.84,0,.12],[0,0,0],[cyl(.007,.42,mat.oil,[0,.25,0])],T);
