// 手寫辨識：把寫下的筆畫和標準筆畫中線比對
const Recog=(()=>{
  const N=16;
  const len=p=>{let l=0;for(let i=1;i<p.length;i++)l+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return l};
  function resample(p,n){
    const L=len(p);if(p.length<2||L<1e-6)return Array.from({length:n},()=>p[0].slice());
    const out=[p[0].slice()],st=L/(n-1);let acc=0,prev=p[0],i=1;
    while(i<p.length&&out.length<n){
      const d=Math.hypot(p[i][0]-prev[0],p[i][1]-prev[1]);
      if(acc+d>=st&&d>0){const t=(st-acc)/d,q=[prev[0]+t*(p[i][0]-prev[0]),prev[1]+t*(p[i][1]-prev[1])];out.push(q);prev=q;acc=0}
      else{acc+=d;prev=p[i];i++}
    }
    while(out.length<n)out.push(p[p.length-1].slice());
    return out;
  }
  function norm(ss){
    let a=1e9,b=1e9,c=-1e9,d=-1e9;
    ss.forEach(s=>s.forEach(([x,y])=>{a=Math.min(a,x);c=Math.max(c,x);b=Math.min(b,y);d=Math.max(d,y)}));
    const m=Math.max(c-a,d-b,1e-6),w=Math.max(c-a,m*.35),h=Math.max(d-b,m*.35);
    return ss.map(s=>s.map(([x,y])=>[(x-(a+c)/2)/w,(y-(b+d)/2)/h]));
  }
  const prep=ss=>{const n=norm(ss),st=n.map(s=>resample(s,N));
    const cloud=[];n.forEach(s=>{const k=Math.max(3,Math.round(len(s)*14)),r=resample(s,k);
      r.forEach((p,i)=>{const u=r[Math.max(0,i-1)],v=r[Math.min(k-1,i+1)];let t=Math.atan2(v[1]-u[1],v[0]-u[0]);cloud.push([p[0],p[1],t])})});
    return{st,cloud}};
  const sd=(a,b,rev)=>{let s=0;for(let i=0;i<N;i++){const q=b[rev?N-1-i:i];s+=Math.hypot(a[i][0]-q[0],a[i][1]-q[1])}return s/N};
  function half(A,B){let s=0;for(const p of A){let m=9;for(const q of B){const d=Math.hypot(p[0]-q[0],p[1]-q[1])+.12*Math.abs(Math.sin(p[2]-q[2]));if(d<m)m=d}s+=m}return s/A.length}
  let T=null;
  let no=new Set;
  function init(CH,CH0){T={};const f=m=>prep(m.map(s=>s.map(([x,y])=>[x,900-y])));for(const c in CH)T[c]=f(CH[c].m);for(const c in CH0||{}){T[c]=f(CH0[c]);no.add(c)}}
  function assign(U,V){ // 不看順序的最近配對
    const n=U.length,E=[];
    for(let i=0;i<n;i++)for(let j=0;j<n;j++){const f=sd(U[i],V[j]),r=sd(U[i],V[j],1);E.push([Math.min(f,r+.03),i,j,r<f-.03])}
    E.sort((a,b)=>a[0]-b[0]);const map=Array(n),used=new Set,rev=[];let s=0,k=0;
    for(const [d,i,j,r] of E)if(map[i]===undefined&&!used.has(j)){map[i]=j;used.add(j);rev[i]=r;s+=d;if(++k===n)break}
    return{cost:s/n,map,rev};
  }
  function score(u,c){
    const t=T[c],dn=Math.abs(u.st.length-t.st.length),ch=(half(u.cloud,t.cloud)+half(t.cloud,u.cloud))/2;
    if(dn===0){const inord=u.st.reduce((s,a,i)=>s+sd(a,t.st[i]),0)/u.st.length;return ch*.6+Math.min(inord*.9,assign(u.st,t.st).cost)*.4}
    if(dn>Math.max(1,Math.round(t.st.length*.35)))return 9;
    return ch*1.15+.022+.012*dn;
  }
  function read(strokes){
    const u=prep(strokes),r=Object.keys(T).map(c=>({c,d:score(u,c)+(no.has(c)?.012:0)})).sort((a,b)=>a.d-b.d);
    const b=r[0];return{list:r.slice(0,3),unknown:no.has(b.c)&&b.d<.125,ch:b.d<.125?b.c:null,near:b.d<.2&&!no.has(b.c)?b.c:null,d:b.d};
  }
  // 筆順：筆數相同、順序與方向都對才算
  function order(strokes,c){
    const u=prep(strokes),t=T[c];if(u.st.length!==t.st.length)return{ok:false,why:'筆數'};
    const a=assign(u.st,t.st);
    let s=0;u.st.forEach((x,i)=>s+=sd(x,t.st[i]));
    if(s/u.st.length<=a.cost+.035)return{ok:true};
    return{ok:false,why:a.map.some((j,i)=>j!==i)?'順序':'方向'};
  }
  return{init,read,order};
})();
if(typeof module!=="undefined")module.exports=Recog;
