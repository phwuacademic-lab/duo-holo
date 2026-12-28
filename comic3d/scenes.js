// 漫劇背景：取自第一、二集的版面語彙（紅底青圈、白底速度線、黑白棋盤、暗夜營火）
const RED='#d90a0a',CY='#00e2ef',INK='#0a0a0c';
export const SCENES={red:'紅底青圈',white:'有事找真南人',check:'黑白棋盤',night:'暗夜營火',green:'綠幕'};
export function makeStage(cv){
  const g=cv.getContext('2d');let W=0,H=0,key='red',seed=1,last=0;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  const dots=(x0,y0,x1,y1,step,rf,col)=>{g.fillStyle=col;g.beginPath();for(let y=y0,k=0;y<y1;y+=step*.87,k++)for(let x=x0+(k%2)*step/2;x<x1;x+=step){const r=rf(x/W,y/H)*step*.62;if(r>.35){g.moveTo(x+r,y);g.arc(x,y,r,0,7)}}g.fill()};
  const lines=(cx,cy,r0,n,col,wmax)=>{g.fillStyle=col;const R=Math.hypot(W,H);for(let i=0;i<n;i++){const a=(i+rnd()*.9)/n*Math.PI*2,q=r0*(1+rnd()*.75),w=(.002+rnd()*wmax);g.beginPath();g.moveTo(cx+Math.cos(a)*q,cy+Math.sin(a)*q);g.lineTo(cx+Math.cos(a-w)*R,cy+Math.sin(a-w)*R);g.lineTo(cx+Math.cos(a+w)*R,cy+Math.sin(a+w)*R);g.fill()}};
  const circle=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
  const draw=()=>{const m=Math.min(W,H),cx=W/2,cy=H*.44,u=Math.max(6,m/70);
    if(key=='green'){g.fillStyle='#00b140';g.fillRect(0,0,W,H);return}
    if(key=='red'){g.fillStyle=RED;g.fillRect(0,0,W,H);dots(0,0,W,H*.5,u,(x,y)=>Math.max(0,.62-y*1.25),'rgba(90,0,0,.55)');lines(cx,cy,m*.5,70,'rgba(50,0,0,.75)',.012);circle(cx,cy,m*.45,CY);dots(cx-m*.45,cy,cx+m*.45,cy+m*.45,u,(x,y)=>Math.hypot((x*W-cx),(y*H-cy))<m*.43?Math.max(0,(y*H-cy)/m*1.1-.12):0,'rgba(0,90,120,.4)');
      g.fillStyle=INK;g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.93);seed=5;for(let i=0;i<=26;i++)g.lineTo(i/26*W,H*(.925+rnd()*.02));g.lineTo(W,H);g.fill()}
    if(key=='white'){g.fillStyle='#f7f6f4';g.fillRect(0,0,W,H);dots(0,0,W,H,u,(x,y)=>Math.max(0,Math.hypot(x-.5,y-.44)-.42)*1.3,'rgba(20,20,24,.35)');lines(cx,cy,m*.52,120,INK,.013);circle(cx+m*.02,cy,m*.445,CY);circle(cx,cy,m*.42,RED)}
    if(key=='check'){g.fillStyle='#f7f6f4';g.fillRect(0,0,W,H);const c=m/5.2;g.fillStyle=INK;for(let y=-1;y<H/c+1;y++)for(let x=-1;x<W/c+1;x++)if((x+y)&1)g.fillRect(x*c+(W%c)/2,y*c,c+.5,c+.5);dots(0,0,W*.5,H*.36,u*.9,(x,y)=>Math.max(0,.8-x*1.9-y*1.6),'rgba(217,10,10,.9)');dots(W*.5,0,W,H*.36,u*.9,(x,y)=>Math.max(0,(x-.5)*1.7-y*1.6),'rgba(0,190,210,.95)');lines(cx,cy,m*.62,80,'rgba(247,246,244,.95)',.01)}
    if(key=='night'){g.fillStyle='#08080a';g.fillRect(0,0,W,H);lines(cx,H*.3,m*.4,70,'rgba(70,70,76,.75)',.006);circle(cx+m*.16,H*.27,m*.3,RED);dots(cx-m*.2,H*.27,cx+m*.5,H*.27+m*.3,u,(x,y)=>Math.hypot(x*W-cx-m*.16,y*H-H*.27)<m*.285?Math.max(0,(y*H-H*.27)/m*1.7):0,'rgba(60,0,0,.65)');
      const b=H*.72,t=cx-m*.42,w=m*.42;g.fillStyle='#0aa3bd';g.beginPath();g.moveTo(t-w,b);g.quadraticCurveTo(t-w*.75,b-w*1.05,t,b-w*1.1);g.quadraticCurveTo(t+w*.75,b-w*1.05,t+w,b);g.fill();g.fillStyle='#0a5f73';g.beginPath();g.moveTo(t,b-w*1.1);g.quadraticCurveTo(t+w*.75,b-w*1.05,t+w,b);g.lineTo(t+w*.3,b);g.fill();g.strokeStyle=INK;g.lineWidth=m*.007;g.beginPath();g.moveTo(t,b-w*1.1);g.quadraticCurveTo(t-w*.25,b-w*.5,t-w*.3,b);g.moveTo(t,b-w*1.1);g.quadraticCurveTo(t+w*.25,b-w*.5,t+w*.3,b);g.stroke();
      g.fillStyle='#151518';g.fillRect(0,b,W,H-b);dots(0,b,W,H,u*.9,(x,y)=>.28+.2*Math.sin(x*40+y*60),'rgba(95,95,102,.55)');
      const fx=cx+m*.36,fy=H*.86,s=m*.17;for(const [c,k] of[[RED,1],['#ff7a1c',.72],['#fff2d0',.42]]){g.fillStyle=c;g.beginPath();g.moveTo(fx-s*.62*k,fy);for(let i=0;i<=8;i++){const x=(i/8*2-1)*.62*k,h=(1-Math.abs(x)*1.15)*k*(i%2?1.75:.95)*(.85+rnd()*.3);g.lineTo(fx+x*s,fy-h*s)}g.lineTo(fx+s*.62*k,fy);g.fill()}
      g.strokeStyle='#6b452c';g.lineWidth=s*.17;g.lineCap='round';for(const [a,c] of[[-1,1],[1,-1]]){g.beginPath();g.moveTo(fx+a*s*.8,fy+s*.12);g.lineTo(fx+c*s*.45,fy-s*.18);g.stroke()}g.fillStyle='#9aa0a8';g.beginPath();g.moveTo(fx-s*.95,fy+s*.05);g.lineTo(fx+s*.95,fy+s*.05);g.lineTo(fx+s*.6,fy+s*.52);g.lineTo(fx-s*.6,fy+s*.52);g.fill();g.fillStyle=INK;for(let i=-3;i<4;i++)g.fillRect(fx+i*s*.16-s*.025,fy+s*.17,s*.05,s*.2)}};
  return{size(w,h,d){W=cv.width=w*d;H=cv.height=h*d;draw()},set(k){key=k;seed=7;draw()},get key(){return key},tick(t,still){if(still||key=='green'||t-last<.13)return;last=t;seed=1+Math.floor(t*7.7)*9973%99991;draw()}};
}
