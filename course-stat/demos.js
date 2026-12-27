// 每場的體驗區：DEMOS[id] = {title, run(el)}，run 可回傳清理函式
const h=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
// 統計工具：t 分配（不完全 beta 函數），以及可重現的亂數
const S={
 lg(x){const c=[76.18009172947146,-86.50532032941677,24.01409824083091,-1.231739572450155,.001208650973866179,-.000005395239384953];let y=x,t=x+5.5;t-=(x+.5)*Math.log(t);let s=1.000000000190015;for(const k of c)s+=k/++y;return -t+Math.log(2.5066282746310005*s/x)},
 ib(x,a,b){if(x<=0)return 0;if(x>=1)return 1;const f=Math.exp(S.lg(a+b)-S.lg(a)-S.lg(b)+a*Math.log(x)+b*Math.log(1-x));if(x>(a+1)/(a+b+2))return 1-S.ib(1-x,b,a);let c=1,d=1-(a+b)*x/(a+1);d=1/(Math.abs(d)<1e-30?1e-30:d);let r=d;for(let m=1;m<300;m++){const m2=2*m;for(const q of[m*(b-m)*x/((a+m2-1)*(a+m2)),-(a+m)*(a+b+m)*x/((a+m2)*(a+m2+1))]){d=1+q*d;d=1/(Math.abs(d)<1e-30?1e-30:d);c=1+q/c;if(Math.abs(c)<1e-30)c=1e-30;r*=d*c}if(Math.abs(d*c-1)<1e-12)break}return f*r/a},
 p2(t,v){return S.ib(v/(v+t*t),v/2,.5)},
 crit(v){let a=0,b=700;for(let i=0;i<80;i++){const m=(a+b)/2;S.p2(m,v)>.05?a=m:b=m}return(a+b)/2},
 mean:a=>a.reduce((x,y)=>x+y,0)/a.length,
 sd(a){const m=S.mean(a);return Math.sqrt(a.reduce((x,y)=>x+(y-m)**2,0)/(a.length-1))},
 rng(s){return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}};
const DEMOS={
stat1:{title:"抽樣 100 次，看信賴區間",run(el){
 let n=20,I=[],one=null,sk=false;
 el.innerHTML=`<p class="small soft">母群平均數是 100、標準差是 15。真實研究裡，我們看不到這條線。</p><label for="n">每次抽：<b id="tn">20</b> 人</label><input type="range" id="n" min="5" max="200" step="5" value="20"><label class="ck"><input type="checkbox" id="sk">改用右偏的母群</label><div class="acts" style="margin-top:0"><button class="main" id="o">抽 1 次</button><button class="main" id="h">再抽 100 次</button><button class="main" id="k">再抽 1000 次</button><button class="ghost" id="c">清除</button></div><svg viewBox="0 0 400 250" id="g" role="img" aria-label="信賴區間圖" style="margin-top:14px;background:light-dark(#ffffff,#17302b)"></svg><p class="msg" id="fb" aria-live="polite"></p>`;
 const $=i=>el.querySelector('#'+i),N=()=>Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(2*Math.PI*Math.random()),pick=()=>sk?100+15*(-Math.log(1-Math.random())-1):100+15*N();
 const samp=t=>{const a=Array.from({length:n},pick),m=S.mean(a),w=t*S.sd(a)/Math.sqrt(n);return[m-w,m+w,m]};
 const add=k=>{const t=S.crit(n-1);for(let i=0;i<k;i++)I.push(samp(t));draw()};
 const draw=()=>{const X=v=>200+(Math.max(72,Math.min(128,v))-100)*6.8,V=I.slice(-100),t='fill:light-dark(#1d1d2b,#fff)';$('g').innerHTML=`<path d="M200 0V228" stroke="#0a0a0f" stroke-width="2" style="stroke:light-dark(#0a0a0f,#7fe0c3)"/>`+[80,90,100,110,120].map(v=>`<text x="${X(v)}" y="244" text-anchor="middle" font-size="13" style="${t}">${v}</text>`).join('')+V.map((q,i)=>{const y=V.length<12?18+i*18:5+i*2.2,ok=q[0]<=100&&q[1]>=100;return`<path d="M${X(q[0])} ${y}H${X(q[1])}" stroke-width="${V.length<12?5:ok?1.3:2.2}" style="stroke:${ok?'light-dark(#0a0a0f,#8fb5ad)':'#d4000a'}"/>`}).join('');
  const ok=I.filter(q=>q[0]<=100&&q[1]>=100).length;$('fb').textContent=I.length?`共 ${I.length} 個區間，${ok} 個涵蓋真值（${(ok/I.length*100).toFixed(1)}%），紅色是沒涵蓋的。平均寬度 ${S.mean(I.map(q=>q[1]-q[0])).toFixed(1)}。${I.length>100?'圖上只畫最近 100 個。':''}`:'按「抽 1 次」開始。先猜：100 個區間裡，會有幾個沒涵蓋真值？'};
 $('n').oninput=e=>{n=+e.target.value;$('tn').textContent=n;I=[];draw()};$('sk').onchange=e=>{sk=e.target.checked;I=[];draw()};$('o').onclick=()=>add(1);$('h').onclick=()=>add(100);$('k').onclick=()=>add(1000);$('c').onclick=()=>{I=[];draw()};draw()}},
stat2:{title:"同一份資料，兩種方法核對",run(el){
 el.innerHTML=`<p class="small soft">範例是虛構的測驗分數，可以換成自己的（請先去除個資）。數字用空格或逗號分開。</p><label for="a"><b>甲組</b></label><textarea id="a" rows="2">72 75 68 80 77 74 71 79 70 76</textarea><label for="b"><b>乙組</b></label><textarea id="b" rows="2">78 74 75 88 84 73 81 86 77 80</textarea><div id="o" aria-live="polite"></div>`;
 const $=i=>el.querySelector('#'+i),rd=i=>{const t=$(i).value.split(/[\s,，、]+/).filter(Boolean),n=t.map(Number);return{v:n.filter(isFinite),bad:t.filter((x,j)=>!isFinite(n[j]))}};
 const calc=(a,b)=>{const ma=S.mean(a),mb=S.mean(b),sa=S.sd(a),sb=S.sd(b),va=sa*sa/a.length,vb=sb*sb/b.length,se=Math.sqrt(va+vb),df=(va+vb)**2/(va*va/(a.length-1)+vb*vb/(b.length-1)),d=mb-ma,t=d/se,w=S.crit(df)*se,sp=Math.sqrt(((a.length-1)*sa*sa+(b.length-1)*sb*sb)/(a.length+b.length-2));
  const r=S.rng(2026),all=[...a,...b],sum=all.reduce((x,y)=>x+y,0);let k=0;const R=5000;for(let i=0;i<R;i++){let s=0;for(let j=0;j<a.length;j++){const q=j+Math.floor(r()*(all.length-j));[all[j],all[q]]=[all[q],all[j]];s+=all[j]}if(Math.abs((sum-s)/b.length-s/a.length)>=Math.abs(d)-1e-9)k++}
  return{ma,mb,sa,sb,d,lo:d-w,hi:d+w,p:S.p2(t,df),df,t,g:d/sp,pp:(k+1)/(R+1)}};
 const pf=p=>p<.001?'小於 0.001':p.toFixed(3),f=x=>x.toFixed(2);
 const draw=()=>{const A=rd('a'),B=rd('b'),a=A.v,b=B.v,bad=[...A.bad,...B.bad];const er=bad.length?`看不懂：${bad.map(h).join('、')}，請先修正。`:a.length<3||b.length<3?'每組至少要三筆資料。':S.sd(a)+S.sd(b)===0?'兩組的資料都沒有變化，無法計算。':a.length+b.length>400?'兩組合計請在 400 筆以內。':'';if(er){$('o').innerHTML=`<p class="msg">${er}</p>`;return}
  const r=calc(a,b),lo=Math.min(...a,...b),hi=Math.max(...a,...b),X=v=>40+(v-lo)/(hi-lo||1)*330,row=(v,y,m,c)=>v.map((x,i)=>`<circle cx="${X(x)}" cy="${y+(i%3-1)*7}" r="5" fill="${c}" opacity=".6"/>`).join('')+`<path d="M${X(m)} ${y-20}v40" stroke="${c}" stroke-width="4"/>`,t='fill:light-dark(#1d1d2b,#fff)';
  $('o').innerHTML=`<svg viewBox="0 0 400 130" role="img" aria-label="兩組的資料點與平均數" style="margin-top:12px;background:light-dark(#ffffff,#ffffff)"><text x="8" y="41" font-size="14" fill="#1d1d2b">甲</text><text x="8" y="97" font-size="14" fill="#1d1d2b">乙</text>${row(a,36,r.ma,'#d4000a')}${row(b,92,r.mb,'#0a0a0f')}</svg><div class="kv" style="margin-top:12px"><div>甲組平均（標準差）<br><b>${f(r.ma)}（${f(r.sa)}）</b></div><div>乙組平均（標準差）<br><b>${f(r.mb)}（${f(r.sb)}）</b></div><div>差異（乙減甲）<br><b>${f(r.d)}</b></div><div>差異的 95% 信賴區間<br><b>${f(r.lo)} 到 ${f(r.hi)}</b></div><div>Welch t 檢定 p 值<br><b>${pf(r.p)}</b></div><div>排列檢定 p 值<br><b>${pf(r.pp)}</b></div><div>效果量 Cohen's d<br><b>${f(r.g)}</b></div><div>自由度與 t 值<br><b>${f(r.df)}，${f(r.t)}</b></div></div><p class="msg">${(r.p<.05)===(r.pp<.05)?'兩種方法以 0.05 判斷的結論一致。':'兩種方法以 0.05 判斷的結論不同，兩個結果都要報告。'}${r.lo<=0&&r.hi>=0?'信賴區間包含 0，資料和「沒有差異」相容，但這不等於證明沒有差異。':'信賴區間不包含 0，但是否重要，要看差異的大小和研究情境。'}</p><p class="small soft" style="margin:8px 0 0">排列檢定：隨機打亂 5000 次，亂數種子 2026，所以每次結果相同。</p>`};
 $('a').oninput=$('b').oninput=draw;draw()}}
};
