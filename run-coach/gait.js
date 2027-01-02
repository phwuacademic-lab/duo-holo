/* 步態計算：輸入每格 33 個身體點（像素座標），輸出步頻、落腳、前傾等。純函式，不碰畫面。 */
(function(root){
const R2D=180/Math.PI,med=a=>{const b=[...a].sort((x,y)=>x-y),n=b.length;return n?(n%2?b[n>>1]:(b[n/2-1]+b[n/2])/2):NaN},avg=a=>a.reduce((x,y)=>x+y,0)/(a.length||1);
const q=(a,p)=>{const b=[...a].sort((x,y)=>x-y);return b[Math.round(p*(b.length-1))]};
const mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2],dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const ang=(a,b,c)=>{const u=[a[0]-b[0],a[1]-b[1]],v=[c[0]-b[0],c[1]-b[1]];return Math.acos(Math.max(-1,Math.min(1,(u[0]*v[0]+u[1]*v[1])/((Math.hypot(...u)*Math.hypot(...v))||1))))*R2D};
const SD={L:{sh:11,el:13,wr:15,hip:23,kn:25,an:27,he:29,to:31},R:{sh:12,el:14,wr:16,hip:24,kn:26,an:28,he:30,to:32}};
function smooth(a,w){if(w<1)return a.slice();return a.map((_,i)=>{let s=0,n=0;for(let j=Math.max(0,i-w);j<=Math.min(a.length-1,i+w);j++){const k=w+1-Math.abs(i-j);s+=a[j]*k;n+=k}return s/n})}
/* 取最長、全身都在畫面裡的一段，短缺口用內插補上 */
function longest(fr,W,H){
 const ok=f=>f.img&&[11,12,23,24,25,26,27,28].every(i=>{const p=f.img[i];return p[0]>W*.005&&p[0]<W*.995&&p[1]<H*1.01});
 let best=[0,-1],s=-1,last=-9;fr.forEach((f,i)=>{if(ok(f)){if(i-last>4)s=i;last=i;if(i-s>best[1]-best[0])best=[s,i]}});
 const out=fr.slice(best[0],best[1]+1).map(f=>ok(f)?f:{t:f.t,i:f.i,img:null});
 out.forEach((f,i)=>{if(f.img)return;let a=i-1,b=i+1;while(!out[a].img)a--;while(!out[b].img)b++;const k=(i-a)/(b-a);f.img=out[a].img.map((p,j)=>p.map((v,d)=>v+(out[b].img[j][d]-v)*k));f.fill=true});
 return out}
function analyze(frames,o){
 const Hcm=o.height||170,W=o.W,HH=o.H,f=longest(frames,W,HH);
 if(f.length<12)throw Error('找不到全身入鏡的連續畫面。請從側面拍，頭到腳都在畫面裡。');
 const n=f.length,dt=(f[n-1].t-f[0].t)/(n-1),w=Math.round(.028/dt);
 const P=Array.from({length:33},(_,j)=>{const x=smooth(f.map(k=>k.img[j][0]),w),y=smooth(f.map(k=>k.img[j][1]),w);return x.map((v,i)=>[v,y[i]])});
 /* 朝向：腳尖在腳跟的哪一邊 */
 const dir=med(f.map((_,i)=>P[31][i][0]-P[29][i][0]+P[32][i][0]-P[30][i][0]))>=0?1:-1;
 const hip=f.map((_,i)=>mid(P[23][i],P[24][i])),sh=f.map((_,i)=>mid(P[11][i],P[12][i]));
 /* 身高換算：肩到腳踝約是身高的 78% */
 const seg=(a,b)=>q(f.map((_,i)=>dist(P[a][i],P[b][i])),.75),Hpx=(q(sh.map((s,i)=>dist(s,hip[i])),.6)+(seg(23,25)+seg(24,26))/2+(seg(25,27)+seg(26,28))/2)/.779,cm=Hcm/Hpx;
 const shW=med(f.map((_,i)=>Math.abs(P[11][i][0]-P[12][i][0])))/Hpx;
 /* 步頻：兩腳前後距離的自相關，左右認反也不影響 */
 const s=f.map((_,i)=>(P[27][i][0]-P[28][i][0])*dir),a=s.map(Math.abs),m=avg(a),d=a.map(v=>v-m);
 if(q(a,.9)/Hpx<.1)throw Error('看不出跨步。請從正側面拍，不要從正面或背面。');
 const ac=l=>{let x=0,y=0,z=0;for(let i=0;i+l<n;i++){x+=d[i]*d[i+l];y+=d[i]**2;z+=d[i+l]**2}return x/Math.sqrt(y*z||1)};
 const lo=Math.max(2,Math.floor(.25/dt)),hi=Math.min(Math.ceil(.62/dt),Math.floor(n*.6)),C=[];for(let l=lo-1;l<=hi+1;l++)C[l]=ac(l);
 let bestL=-1,mx=-1;for(let l=lo;l<=hi;l++)if(C[l]>=C[l-1]&&C[l]>=C[l+1])mx=Math.max(mx,C[l]);
 for(let l=lo;l<=hi;l++)if(C[l]>=C[l-1]&&C[l]>=C[l+1]&&C[l]>=mx*.85){bestL=l;break}
 if(bestL<0||mx<.25)throw Error('步伐節奏不清楚。請留至少 2 秒、連續跑 4 步以上的側面畫面。');
 const per=(bestL+(C[bestL-1]-C[bestL+1])/(2*(C[bestL-1]-2*C[bestL]+C[bestL+1])||1))*dt,pf=per/dt;
 /* 每一步：兩腳最開的瞬間，前腳往後找第一個踩到地的畫面 */
 const pk=[];for(let i=1;i<n-1;i++)if(a[i]>=a[i-1]&&a[i]>a[i+1]&&a[i]>m*.9){const L=pk[pk.length-1];if(L!=null&&i-L<pf*.6){if(a[i]>a[L])pk[pk.length-1]=i}else pk.push(i)}
 const low=(k,i)=>Math.max(P[SD[k].he][i][1],P[SD[k].to][i][1]),steps=[];
 for(const p of pk){const k=s[p]>0?'L':'R',e=Math.min(n-1,Math.round(p+pf*.75));if(e-p<pf*.35)continue;
  let fl=-1e9;for(let i=p;i<=e;i++)fl=Math.max(fl,low(k,i));
  let st=p;const b=Math.max(0,Math.round(p-pf*.3));for(let i=b;i<=e;i++)if(low(k,i)>=fl-.014*Hpx){st=i;break}
  let ms=st;for(let i=st;i<=Math.min(n-1,st+Math.round(pf*.7));i++)if(Math.abs(P[SD[k].an][i][0]-hip[i][0])<Math.abs(P[SD[k].an][ms][0]-hip[ms][0]))ms=i;
  let to=Math.min(n-1,ms+1);while(to<n-1&&to-st<pf*1.1&&low(k,to)>=fl-.02*Hpx)to++;
  steps.push({k,st,ms,to,fl})}
 if(steps.length<2)throw Error('完整的步伐太少。請拍久一點，至少連續跑 4 步。');
 for(const x of steps){const K=SD[x.k],i=x.st,an=P[K.an][i],kn=P[K.kn][i];
  x.over=(an[0]-hip[i][0])*dir*cm;x.shin=Math.atan2((an[0]-kn[0])*dir,an[1]-kn[1])*R2D;x.knee=180-ang(P[K.hip][i],kn,an);
  x.foot=Math.atan2(P[K.he][i][1]-P[K.to][i][1],Math.abs(P[K.to][i][0]-P[K.he][i][0]))*R2D}
 const trunk=avg(f.map((_,i)=>Math.atan2((sh[i][0]-hip[i][0])*dir,hip[i][1]-sh[i][1])*R2D));
 const hw=Math.round(pf),hy=hip.map(p=>p[1]),osc=[];for(let i=0;i+hw<n;i+=Math.max(1,hw>>1)){const g=hy.slice(i,i+hw+1),t=(g[hw]-g[0])/hw,z=g.map((v,j)=>v-t*j);osc.push(Math.max(...z)-Math.min(...z))}
 const near=avg(f.map(k=>k.img[13][2]+k.img[15][2]))>=avg(f.map(k=>k.img[14][2]+k.img[16][2]))?'L':'R';
 const elbow=med(f.map((_,i)=>ang(P[SD[near].sh][i],P[SD[near].el][i],P[SD[near].wr][i])));
 const T=f.map(k=>k.t),mt=avg(T),mxh=avg(hip.map(p=>p[0]));let sxy=0,sxx=0;T.forEach((t,i)=>{sxy+=(t-mt)*(hip[i][0]-mxh);sxx+=(t-mt)**2});
 const v=Math.abs(sxy/sxx),moving=v*(T[n-1]-T[0])>Hpx*.8&&v>Hpx*.5,mps=moving?v*cm/100:null,cad=60/per;
 const M={cad,over:med(steps.map(x=>x.over)),shin:med(steps.map(x=>x.shin)),knee:med(steps.map(x=>x.knee)),foot:med(steps.map(x=>x.foot)),trunk,osc:med(osc)*cm,elbow,mps,pace:mps?1000/mps:null,step:mps?mps/cad*6000:null,steps:steps.length,secs:T[n-1]-T[0]};
 /* 一個完整步態循環（兩步），給疊圖用；座標以身高為 1，髖在 x=0、地面在 y=0 */
 const N=32,acc=Array.from({length:N},()=>Array.from({length:33},()=>[0,0,0])),first=steps[0].k;let cyc=0;
 const add=(i0,len,swap)=>{for(let b=0;b<N;b++){const u=i0+len*b/N,i=Math.min(n-2,Math.floor(u)),r=u-i;if(i<0)return;const fl=med(steps.map(x=>x.fl));const hx=hip[i][0]+(hip[i+1][0]-hip[i][0])*r;
   for(let j=0;j<33;j++){const J=swap&&j>10?(j%2?j+1:j-1):j,A=P[J][i],B=P[J][i+1],c=acc[b][j];c[0]+=(A[0]+(B[0]-A[0])*r-hx)*dir/Hpx;c[1]+=(fl-A[1]-(B[1]-A[1])*r)/Hpx;c[2]++}}cyc++};
 steps.forEach(x=>{const L=pf*2;if(x.st+L<n-.5)add(x.st,L,x.k!=='L')});
 if(!cyc){const x=steps[0],L=Math.min(pf*2,n-1);add(Math.max(0,Math.min(x.st,n-1-L)),L,x.k!=='L')}
 const loop=acc.map(r=>r.map(c=>[c[0]/c[2],c[1]/c[2]]));
 const warn=[];if(shW>.13)warn.push('拍攝角度偏斜，角度會有誤差');if(steps.length<5)warn.push('步數較少，數字會跳動');if(cad<125)warn.push('步頻低得不尋常，這支可能是慢動作影片，請回上一步改倍速');
 return{M,loop,warn,dir,Hpx,keys:steps.map(x=>({k:x.k,st:f[x.st].i,ms:f[x.ms].i,to:f[x.to].i,over:x.over,shin:x.shin})),range:[f[0].i,f[n-1].i],stepsT:steps.map(x=>T[x.st])}}
root.Gait={analyze,SD,med,avg};
})(typeof window!=='undefined'?window:globalThis);
