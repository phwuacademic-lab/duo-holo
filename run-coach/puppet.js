/* 真南人陪跑人偶：沿用「真南人陪你超慢跑」的原圖部件 */
const INK='#0a0a0f',RED='#d4000a',CY='#12edf4';
/* ---------- 真南人：臉、西裝、袖子取自原圖，腿、鞋、拳頭照同一畫風補畫 ---------- */
/* 座標沿用原圖：頭頂 y=12，髖部約 y=690，腳底 y=1262 */
const FOOT=1262,TALL=1250,CX=590;
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const PT={},POS={head:[402,0],torso:[399,133],arm:[659,172],fore:[699,335]};
function shape(x,p,fill,lw=5){x.beginPath();const n=p.length,m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2],s=m(p[n-1],p[0]);x.moveTo(...s);for(let i=0;i<n;i++)x.quadraticCurveTo(...p[i],...m(p[i],p[(i+1)%n]));x.closePath();x.fillStyle=fill;x.fill();if(lw){x.lineWidth=lw;x.lineJoin='round';x.strokeStyle=INK;x.stroke()}}
/* 補畫部件：原點在關節 */
function part(n,ox,oy,w,h,f){const c=mk(w,h),x=c.getContext('2d');x.translate(ox,oy);f(x);PT[n]={c,ox,oy}}
part('thigh',130,110,260,470,x=>{shape(x,[[-92,-80],[0,-104],[92,-80],[98,40],[82,170],[70,290],[40,318],[-34,318],[-64,290],[-84,150],[-98,30]],'#1d1d22');
 shape(x,[[-84,-50],[-40,-80],[-20,60],[-30,200],[-38,300],[-58,280],[-78,150],[-90,30]],'#303038',0);shape(x,[[30,-60],[84,-60],[90,50],[74,180],[62,300],[34,300],[46,140]],'#0c0c10',0);
 x.strokeStyle=INK;x.lineWidth=3;x.beginPath();x.moveTo(-14,-60);x.quadraticCurveTo(-6,120,-14,250);x.stroke()});
part('shin',110,80,220,400,x=>{shape(x,[[-62,-40],[0,-66],[62,-40],[66,40],[58,150],[56,262],[50,290],[-54,290],[-58,262],[-60,140],[-68,40]],'#1d1d22');
 shape(x,[[-54,-20],[-24,-40],[-14,80],[-20,180],[-16,276],[-48,280],[-50,150],[-60,40]],'#303038',0);shape(x,[[16,-10],[56,-20],[60,50],[52,160],[50,280],[14,284],[30,140]],'#0c0c10',0);
 x.strokeStyle='#484852';x.lineWidth=4;x.beginPath();x.moveTo(-40,214);x.quadraticCurveTo(-10,236,24,226);x.moveTo(-34,16);x.quadraticCurveTo(-6,34,22,22);x.stroke()});
part('shoe',150,40,230,140,x=>{shape(x,[[-34,-26],[44,-30],[58,10],[58,52],[-20,56],[-112,56],[-128,38],[-108,16],[-60,4]],'#15151a');shape(x,[[-118,40],[-40,46],[60,40],[62,66],[-20,70],[-116,68],[-132,54]],'#fff',4);
 x.strokeStyle='#8a8a96';x.lineWidth=5;x.lineCap='round';x.beginPath();x.moveTo(-100,26);x.quadraticCurveTo(-74,14,-56,14);x.stroke();x.strokeStyle='#fff';x.lineWidth=4;for(const i of[0,1,2]){x.beginPath();x.moveTo(-54+i*15,2-i*9);x.lineTo(-38+i*15,14-i*9);x.stroke()}});
part('fist',60,30,120,130,x=>{shape(x,[[-32,-18],[32,-18],[42,24],[36,66],[6,80],[-30,70],[-44,36]],'#edc29a');shape(x,[[10,-14],[32,-14],[38,26],[30,62],[8,72],[18,30]],'#a97758',0);
 x.strokeStyle=INK;x.lineWidth=3.5;x.lineCap='round';x.beginPath();for(const y of[20,36,52]){x.moveTo(-38,y);x.quadraticCurveTo(-22,y+3,-10,y-1)}x.moveTo(-26,4);x.quadraticCurveTo(0,10,6,30);x.quadraticCurveTo(4,42,-10,40);x.stroke()});
part('knee',80,80,160,160,x=>{x.beginPath();x.ellipse(0,0,59,52,0,0,7);x.fillStyle='#1d1d22';x.fill();x.beginPath();x.ellipse(-37,0,18,46,.05,0,7);x.fillStyle='#303038';x.fill();x.beginPath();x.ellipse(42,0,15,44,0,0,7);x.fillStyle='#0c0c10';x.fill();x.strokeStyle='#484852';x.lineWidth=4;x.lineCap='round';x.beginPath();x.moveTo(-30,18);x.quadraticCurveTo(0,34,26,16);x.stroke()});
part('hips',200,40,400,220,x=>{shape(x,[[-170,-20],[0,-30],[140,-20],[130,60],[100,120],[10,158],[-60,150],[-160,96],[-176,40]],'#1d1d22',0)});
/* 分身：保留墨線，亮面換成單色，和原圖的紅青殘影同一種做法 */
const TINT={};function tint(c,col){const o=mk(c.width,c.height),x=o.getContext('2d',{willReadFrequently:true});x.drawImage(c,0,0);const d=x.getImageData(0,0,o.width,o.height),a=d.data;for(let i=0;i<a.length;i+=4){const l=(a[i]*.35+a[i+1]*.5+a[i+2]*.15),k=.05+Math.min(1,Math.max(0,(l-10)/14))*Math.min(.95,.36+l/150);a[i]=col[0]*k;a[i+1]=col[1]*k;a[i+2]=col[2]*k}x.putImageData(d,0,0);return o}
let ready=false;
const partsReady=Promise.all(Object.keys(POS).map(async n=>{const i=new Image();i.src=`img/p-${n}.webp`;await i.decode();const c=mk(i.width,i.height);c.getContext('2d').drawImage(i,0,0);PT[n]={c}})).then(()=>{for(const[k,col]of[[CY,[18,237,244]],[RED,[225,0,12]]]){TINT[k]={};for(const n in PT)TINT[k][n]={...PT[n],c:tint(PT[n].c,col)}}ready=true});
const rad=d=>d*Math.PI/180;
function puppet(x,ph,set){const a=ph*Math.PI,s=Math.sin(a),hop=Math.abs(s),I=(n)=>x.drawImage(set[n].c,-set[n].ox,-set[n].oy),A=(n)=>x.drawImage(set[n].c,...POS[n]);
 const leg=(hx,hy,u)=>{const t=u>0?u*40:u*7,k=u>0?u*78:-u*5;x.save();x.translate(hx,hy);x.scale(.9,1);x.rotate(rad(t));x.save();x.translate(0,276);x.rotate(rad(-k));x.save();x.translate(0,262);x.rotate(rad((k-t)*.55));I('shoe');x.restore();I('shin');x.restore();I('thigh');x.translate(0,276);x.rotate(rad(-k/2));I('knee');x.restore()};
 /* q>0 往前擺 */
 const arm=(px,py,q,far)=>{const up=far?20-q*26:12-q*30,fo=far?-104-q*16:-64-q*20;x.save();x.translate(px,py);x.rotate(rad(35-up));x.translate(-718,-222);
  x.save();x.translate(832,398);x.rotate(rad(up-fo-60.5));x.save();x.translate(-80,176);x.rotate(rad(26));x.scale(.92,.92);I('fist');x.restore();x.translate(-832,-398);A('fore');x.restore();A('arm');x.restore()};
 x.save();x.translate(0,-hop*20);
 x.save();x.translate(CX,700);x.rotate(rad(s*1.1));x.translate(-CX,-700);arm(500,345,s,1);x.restore();
 leg(508,716,-s);
 x.save();x.translate(580,690);I('hips');x.restore();
 leg(648,712,s);
 x.save();x.translate(CX,700);x.rotate(rad(s*1.1));x.translate(-CX,-700);A('torso');
 x.save();x.translate(556,226);x.rotate(rad(-s*1.8+Math.cos(a*2)*.8));x.translate(-556,-226+hop*3);A('head');x.restore();
 arm(712,226,-s);x.restore();x.restore()}
