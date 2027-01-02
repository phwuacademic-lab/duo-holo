// 迷宮產生與繪圖
const RED='#d4000a',CY='#12edf4',INK='#0a0a0f',S=500,FF='"Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif';
const LEVELS=[['輕鬆',38],['普通',28],['挑戰',22],['高手',16.5]],SHAPES=['方格','蜂巢','同心圓'],PLAYS=['走迷宮','沿路撿字','數星星'];
const DECOY=[...'森湖晴貓狗茶書橋糖米豆竹燈歌筆傘鐘鞋糕夢'];
const rng=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const P2=(d,r)=>{const a=new Path2D(d);if(!r)return a;const b=new Path2D();b.addPath(a,new DOMMatrix().translate(250,250).rotate(r).translate(-250,-250));return b};
for(const w of WORLDS){w.z=w.r?.84:.95;w.P=P2(w.p,w.r);w.K=P2(w.k||'',w.r);w.H=P2(w.h||'',w.r);w.T=P2(w.tint||'')}
for(const k in ART)ART[k]=new Path2D(ART[k]);
const fit=(c,w)=>{c.translate(250,250);c.scale(w.z,w.z);c.translate(-250,-250)};
const mk=(a,b)=>{const c=document.createElement('canvas');c.width=a;c.height=b||a;return c};
function mask(w,solid){const key=solid?'m1':'m0';if(w[key])return w[key];const c=mk(S).getContext('2d',{willReadFrequently:true});fit(c,w);c.fill(w.P);
 if(!solid){c.globalCompositeOperation='destination-out';c.fill(w.K);c.fill(w.H)}
 const d=c.getImageData(0,0,S,S).data;return w[key]=(x,y)=>x>=0&&y>=0&&x<S&&y<S&&d[((y|0)*S+(x|0))*4+3]>128}
// 每一格：c 中心、v 邊界點、nb 鄰格與共用的牆
function grid(kind,s){const C=[],id={},add=(k,c,v)=>{id[k]=C.length;C.push({c,v,nb:[]})},join=(a,b,e)=>{const i=id[a],j=id[b];if(i>=0&&j>=0){C[i].nb.push({j,e});C[j].nb.push({j:i,e})}};
 if(kind===0){const n=Math.floor(S/s),o=(S-n*s)/2;for(let y=0;y<n;y++)for(let x=0;x<n;x++){const a=o+x*s,b=o+y*s;add(x+','+y,[a+s/2,b+s/2],[[a,b],[a+s,b],[a+s,b+s],[a,b+s]])}
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const v=C[id[x+','+y]].v;join(x+','+y,x+1+','+y,[v[1],v[2]]);join(x+','+y,x+','+(y+1),[v[3],v[2]])}}
 else if(kind===1){s*=1.06;const R=s/Math.sqrt(3),h=s*.8660254,n=Math.ceil(S/h/2),m=Math.ceil(S/s/2)+1;
  for(let y=-n;y<=n;y++)for(let x=-m;x<=m;x++){const c=[250+(x+(y&1?.5:0))*s,250+y*h];add(x+','+y,c,[0,1,2,3,4,5].map(k=>{const a=(k*60-30)*Math.PI/180;return[c[0]+R*Math.cos(a),c[1]+R*Math.sin(a)]}))}
  for(let y=-n;y<=n;y++)for(let x=-m;x<=m;x++){const v=C[id[x+','+y]].v,q=y&1?1:0;join(x+','+y,x+1+','+y,[v[0],v[1]]);join(x+','+y,x+q+','+(y+1),[v[1],v[2]]);join(x+','+y,x+q-1+','+(y+1),[v[2],v[3]])}}
 else{const p=(r,a)=>[250+r*Math.cos(a),250+r*Math.sin(a)],arc=(r,a,b)=>Array.from({length:7},(_,i)=>p(r,a+(b-a)*i/6)),r0=s*.7,cnt=[1];add('0,0',[250,250],arc(r0,0,6.2832));
  const N=Math.ceil((345-r0)/s);for(let r=1;r<=N;r++){const a=r0+(r-1)*s,b=a+s;let k=r===1?6:cnt[r-1];if(r>1&&6.2832*(a+s/2)/k>s*1.4)k*=2;cnt[r]=k;const u=6.283185/k;
   for(let i=0;i<k;i++)add(r+','+i,p(a+s/2,(i+.5)*u),[...arc(a,i*u,(i+1)*u),...arc(b,(i+1)*u,i*u)]);
   for(let i=0;i<k;i++){join(r+','+i,r+','+(i+1)%k,[p(a,(i+1)*u),p(b,(i+1)*u)]);join(r+','+i,r-1+','+(r===1?0:k===cnt[r-1]?i:i>>1),arc(a,i*u,(i+1)*u))}}}
 return C}
const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
// 找出輪廓裡能互相走通的格子；窄處走不通時，把走道稍微縮小再試
function carve(w,li,kind){const key='g'+li+kind;if(w[key])return w[key];const m=mask(w),at=p=>m(p[0],p[1]);let best;
 for(let t=0,s=LEVELS[li][1];t<7;t++,s*=.95){const C=grid(kind,s);let all=0,big=[];const seen={};
  C.forEach(a=>{let q=0,n=0;a.v.forEach((v,i)=>{const e=mix(v,a.v[(i+1)%a.v.length],.5);for(const k of[.3,.6,.9]){q+=at(mix(a.c,v,k))+at(mix(a.c,e,k));n+=2}});a.k=q/n;a.in=a.k>=.42&&at(a.c);a.to=[];all+=a.in});
  C.forEach(a=>{if(a.in)for(const n of a.nb)if(C[n.j].in){let q=0;for(let k=0;k<11;k++){const f=(.06+k*.088)*(n.e.length-1),g=Math.min(f|0,n.e.length-2);q+=at(mix(n.e[g],n.e[g+1],f-g))}if(q>=6)a.to.push(n.j)}});
  C.forEach((a,i)=>{if(a.in&&!seen[i]){const g=[i];seen[i]=1;for(let x=0;x<g.length;x++)for(const j of C[g[x]].to)if(!seen[j]){seen[j]=1;g.push(j)}if(g.length>big.length)big=g}});
  const r=big.length/all;if(!best||r>best.r+.02)best={r,s,C,big};if(r>.95)break}
 return w[key]=best}
function make(wi,li,kind,seed){const w=WORLDS[wi],R=rng(seed),u=carve(w,li,kind),s=u.s,big=u.big,C=u.C.map(a=>({...a,open:[]}));
 const cell={};big.forEach(i=>cell[i]=1);const st=[big[R()*big.length|0]],vis={[st[0]]:1};
 while(st.length){const x=R()<.87?st.length-1:R()*st.length|0,i=st[x],c=C[i].to.filter(j=>!vis[j]);if(!c.length){st.splice(x,1);continue}const j=c[R()*c.length|0];C[i].open.push(j);C[j].open.push(i);vis[j]=1;st.push(j)}
 const g={wi,li,kind,seed,w,s,C,cell,big,open:i=>C[i].open,xy:i=>C[i].c};
 const far=a=>{const q=[a],d={[a]:1};for(let x=0;x<q.length;x++)for(const j of C[q[x]].open)if(!d[j]){d[j]=1;q.push(j)}return q[q.length-1]};
 g.path=(a,b)=>{const f={[a]:a},q=[a];for(let x=0;x<q.length&&!(b in f);x++)for(const j of C[q[x]].open)if(!(j in f)){f[j]=q[x];q.push(j)}const r=[b];while(r[0]!==a)r.unshift(f[r[0]]);return r};
 let a=far(big[0]),b=far(a);if(C[a].c[1]>C[b].c[1])[a,b]=[b,a];g.a=a;g.b=b;g.sol=g.path(a,b);
 // 字和星星放在完整的格子裡，才不會被輪廓切到
 const L=[...w.w],on={},mid=g.sol.slice(1,-1);g.sol.forEach(i=>on[i]=1);g.ch={};let from=0;
 L.forEach((c,i)=>{const lo=from,hi=mid.length-(L.length-1-i),want=Math.min(hi-1,Math.max(lo,Math.round((i+.5)*mid.length/L.length)));let p=want;for(let k=0;k<4;k++){const z=[want+k,want-k].find(q=>q>=lo&&q<hi&&C[mid[q]].k>.93);if(z!==undefined){p=z;break}}g.ch[mid[p]]={c,i};from=p+1});
 const pick=(a,n)=>{const r=[];a=a.slice();while(a.length&&r.length<n)r.push(a.splice(R()*a.length|0,1)[0]);return r},good=i=>C[i].k>.93;
 const off=big.filter(i=>!on[i]&&good(i)),de=pick(DECOY.filter(c=>!L.includes(c)),L.length);pick(off,de.length).forEach((i,k)=>g.ch[i]={c:de[k],i:-1});
 g.st={};g.stars=0;pick(mid.filter(good),4+R()*5|0).forEach(i=>{g.st[i]=1;g.stars++});pick(off,4+R()*5|0).forEach(i=>g.st[i]=1);
 return g}
function scene(w){if(w.sc)return w.sc;const m=mask(w,1),R=rng(WORLDS.indexOf(w)*97+5),keys=w.b.split(' '),o=[];
 for(let t=0;t<900&&o.length<10;t++){const z=(t<450?104:72)*(.85+R()*.3),x=R()*(S-z),y=R()*(S-z);if(o.some(a=>x<a.x+a.z+4&&a.x<x+z+4&&y<a.y+a.z+4&&a.y<y+z+4))continue;
  let hit=0;for(let a=0;a<=8&&!hit;a++)for(let b=0;b<=8;b++)if(m(x+z*a/8,y+z*b/8)){hit=1;break}if(!hit)o.push({x,y,z,k:keys[o.length%keys.length]})}
 return w.sc=o}
const line=(c,g,p,col,wd,dash)=>{c.strokeStyle=col;c.lineWidth=wd;c.lineCap=c.lineJoin='round';c.setLineDash(dash||[]);c.beginPath();p.forEach(i=>c.lineTo(...g.xy(i)));c.stroke();c.setLineDash([])};
const text=(c,t,x,y,z,col,al='center',w=900,bl='middle')=>{c.fillStyle=col;c.font=`${w} ${z}px ${FF}`;c.textAlign=al;c.textBaseline=bl;c.fillText(t,x,y)};
const badge=(c,g,i,t,col)=>{const[x,y]=g.xy(i),r=Math.max(11.5,g.s*.4);c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill();text(c,t,x,y+r*.06,r*1.25,'#fff')};
const glyph=(c,g,i,t)=>{const[x,y]=g.xy(i);text(c,t,x,y+g.s*.04,g.s*(g.kind===1?.66:.72),INK)};
const starAt=(c,g,i,col)=>{const[x,y]=g.xy(i),r=g.s*.34;c.fillStyle=col;c.beginPath();for(let k=0;k<10;k++){const a=k*Math.PI/5,q=k%2?r*.45:r;c.lineTo(x+Math.sin(a)*q,y-Math.cos(a)*q)}c.fill()};
function base(c,g,o,print){const w=g.w,al=g.wi%2?CY:RED;c.fillStyle='#fff';c.fillRect(0,0,S,S);
 if(!print){c.fillStyle=al;c.beginPath();c.arc(250,250,222,0,7);c.fill()}
 if(o.bg<2)for(const a of scene(w)){c.save();c.translate(a.x,a.y);c.scale(a.z/100,a.z/100);c.lineJoin=c.lineCap='round';c.lineWidth=o.bg?3.4:2.6;c.strokeStyle=o.bg?'#33333b':print?'#b4b4bb':INK;
  if(!print&&!o.bg)c.globalAlpha=.42;if(!'wave bird firework'.includes(a.k)){c.fillStyle='#fff';c.fill(ART[a.k])}c.stroke(ART[a.k]);c.restore()}
 c.save();fit(c,w);c.lineJoin='round';
 if(!print)for(const[x,k]of[[-9,CY],[9,RED]]){c.save();c.translate(x,0);c.strokeStyle='#fff';c.lineWidth=20;c.stroke(w.P);c.strokeStyle=k;c.lineWidth=12;c.stroke(w.P);c.restore()}
 c.strokeStyle=c.fillStyle=INK;c.lineWidth=9;c.stroke(w.P);c.fill(w.P);c.clip(w.P);c.translate(250,250);c.scale(1/w.z,1/w.z);c.translate(-250,-250);
 c.fillStyle=c.strokeStyle='#fff';c.lineWidth=.8;c.beginPath();for(const i of g.big){g.C[i].v.forEach((v,k)=>k?c.lineTo(...v):c.moveTo(...v));c.closePath()}c.fill();c.stroke();
 c.save();fit(c,w);c.globalCompositeOperation='multiply';c.fillStyle=print?'#e6e6ea':'#c4f8fa';c.fill(w.T);
 if(w.h)[['真',250,106],['南',250,398],['懂',398,252],['你',102,252]].forEach(a=>text(c,...a,118,print?'#e6e6ea':'#c4f8fa'));
 c.globalCompositeOperation='source-over';c.fillStyle=INK;c.fill(w.K);c.restore();
 c.strokeStyle=INK;c.lineWidth=Math.max(1.6,g.s*[.17,.115,.07][o.ln]);c.lineCap=c.lineJoin='round';c.beginPath();
 for(const i of g.big)for(const n of g.C[i].nb)if(n.j>i&&g.cell[n.j]&&!g.C[i].open.includes(n.j))n.e.forEach((v,k)=>k?c.lineTo(...v):c.moveTo(...v));
 c.stroke();c.restore();
 if(w.h){c.save();fit(c,w);c.fillStyle=print?'#fff':al;c.strokeStyle=INK;c.lineWidth=12;c.fill(w.H);c.stroke(w.H);c.restore()}}
const marks=(c,g,mode,col)=>{if(mode===1)for(const i in g.ch)glyph(c,g,+i,g.ch[i].c);if(mode===2)for(const i in g.st)starAt(c,g,+i,col||INK)};
const ends=(c,g)=>{badge(c,g,g.a,'起',INK);badge(c,g,g.b,'終',RED)};
const rule=m=>['從「起」走到「終」，把正確的路畫出來。','從「起」走到「終」，把路上撿到的字依序寫下來。','從「起」走到「終」，數一數路上經過幾顆星星。'][m];
// A4 學習單，k 是縮放倍率
function page(g,o,k=1){const c=mk(1240*k,1754*k),x=c.getContext('2d');x.scale(k,k);x.fillStyle='#fff';x.fillRect(0,0,1240,1754);
 if(o.on[0]){text(x,g.w.n,90,140,58,INK,'left',900,'alphabetic')}text(x,'難度 '+LEVELS[g.li][0],1150,136,28,INK,'right',700,'alphabetic');x.fillRect(90,166,1060,6);
 text(x,rule(o.m),90,222,32,INK,'left',500,'alphabetic');
 x.save();x.translate(90,250);x.scale(2.12,2.12);x.beginPath();x.rect(0,0,S,S);x.clip();base(x,g,o,1);marks(x,g,o.m);ends(x,g);x.restore();
 let y=1392;const T=(t,a,b,w=500)=>text(x,t,a,b,31,INK,'left',w,'alphabetic');
 if(o.m===1){T('我撿到的字',90,y+4,700);x.strokeStyle=INK;x.lineWidth=3;[...g.w.w].forEach((_,i)=>x.strokeRect(290+i*82,y-42,70,70));y+=92}
 if(o.m===2){T('路上一共有 ________ 顆星星',90,y,700);y+=66}
 if(o.on[1]){T('小知識',90,y,900);T(g.w.f,210,y);y+=58}
 if(o.on[2]){T('聊一聊',90,y,900);T(g.w.q,210,y);y+=58}
 if(o.on[3])T('姓名 ______________　　日期 ______________　　用時 ________ 分',90,1682);return c}
function keyPage(gs,o,k=1){const c=mk(1240*k,1754*k),x=c.getContext('2d');x.scale(k,k);x.fillStyle='#fff';x.fillRect(0,0,1240,1754);text(x,'解答',90,130,50,INK,'left',900,'alphabetic');
 gs.forEach((g,n)=>{x.save();x.translate(90+n%2*550,190+(n>>1)*750);text(x,g.w.n+(g.no?`（${g.no}）`:''),0,20,30,INK,'left',900,'alphabetic');text(x,['',g.w.w,`${g.stars} 顆星星`][o.m],0,610,28,RED,'left',700,'alphabetic');
  x.translate(0,45);x.scale(1.02,1.02);x.beginPath();x.rect(0,0,S,S);x.clip();base(x,g,{...o,bg:2},1);line(x,g,g.sol,RED,g.s*.28);marks(x,g,o.m);ends(x,g);x.restore()});return c}
