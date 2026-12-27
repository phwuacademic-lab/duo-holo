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
web1:{title:"親手改三處 CSS",run(el){
 el.innerHTML=`<p class="small soft">不靠 AI，直接改程式。改對了，任務會打勾。</p><label for="cs"><b>CSS</b></label><textarea id="cs" class="code" rows="10" spellcheck="false" autocapitalize="off">.list {\n  display: block;\n}\n.card {\n  width: 130px;\n  padding: 12px;\n  background: #b9fbfd;\n}</textarea><label for="wd" style="display:block;margin-top:12px">預覽寬度：<b id="tw"></b></label><input type="range" id="wd" min="30" max="100" value="100"><div id="pv" style="border:2px solid #0a0a0f;border-radius:0;overflow:auto;background:#fff;color:#1d1d2b"></div><div id="ts" class="msg" aria-live="polite"></div><button class="cp ghost" id="hn">給我提示</button><p class="small" id="ht" style="margin-top:8px"></p>`;
 const $=i=>el.querySelector('#'+i),box=(host)=>{const r=host.shadowRoot||host.attachShadow({mode:'open'});r.innerHTML='<style>*{box-sizing:border-box}.list{padding:12px}.card{border-radius:8px;font:15px sans-serif}</style><style id="u"></style><div class="list">'+['桌遊之夜','攝影外拍','程式讀書會','志工說明會'].map(x=>`<div class="card">${x}</div>`).join('')+'</div>';return r};
 const pv=box($('pv')),gh=document.createElement('div');gh.style.cssText='position:absolute;left:-9999px;top:0;width:300px;visibility:hidden';gh.setAttribute('aria-hidden','true');el.append(gh);const gs=box(gh);
 const run=()=>{pv.querySelector('#u').textContent=gs.querySelector('#u').textContent=$('cs').value;const L=gs.querySelector('.list'),c=[...L.children].map(x=>x.getBoundingClientRect()),st=getComputedStyle(L),side=c[1].top<c[0].bottom-1&&c[1].left>c[0].left,gap=parseFloat(st.columnGap)||0,fit=L.scrollWidth<=300&&c.every(r=>r.width>=90)&&new Set(c.map(r=>Math.round(r.top))).size>1&&side;
  $('ts').innerHTML=[[side,'卡片並排顯示'],[side&&gap>=12,'卡片之間至少留 12px 的間距'],[fit,'畫面只有 300px 寬時會自動換行，不被擠扁']].map(x=>`<div>${x[0]?'✓':'○'} ${x[1]}</div>`).join('');$('tw').textContent=$('wd').value+'%';$('pv').style.width=$('wd').value+'%'};
 $('cs').oninput=$('wd').oninput=run;let n=0;const H=['把 .list 的 display 換成 flex 或 grid。','間距用 gap 設定，寫在 .list 裡。','flex 預設不換行，查一查 flex-wrap。'];$('hn').onclick=()=>{$('ht').textContent=H[n++%3]};run()}},
web2:{title:"找出這段程式的五個問題",run(el){
 const C=[['const KEY = "my-secret-key";','金鑰寫在前端，任何人打開網頁原始碼都看得到。需要金鑰的請求要由伺服器端處理。'],['const list = document.querySelector("#list");'],['async function load(q) {'],['  const r = await fetch("/api?q=" + q);','使用者輸入直接接在網址後面，遇到 & 或 # 就會出錯。應使用 encodeURIComponent 或 URLSearchParams。'],['  const data = await r.json();','沒有檢查 r.ok，也沒有處理連線失敗。使用者只會看到空白，不知道發生什麼事。'],['  data.forEach(d => {'],['    list.innerHTML += "<p>" + d.msg + "</p>";','把外部文字當成 HTML 放進頁面，別人的留言可能夾帶程式執行。應使用 textContent。'],['  });'],['}'],['<div onclick="load(\'all\')">搜尋</div>','div 不能用鍵盤操作，螢幕報讀軟體也不知道它是按鈕。應使用 button。']],hit=new Set();
 el.innerHTML='<p class="small soft">這段程式「看起來能用」。點選你覺得有問題的行。</p><div class="code" id="cd"></div><p class="msg" id="fb" aria-live="polite">找到 0／5</p><div id="ls" class="small"></div>';
 const draw=()=>{el.querySelector('#cd').innerHTML=C.map((c,i)=>`<button data-i="${i}" class="${hit.has(i)?'hit':''}">${String(i+1).padStart(2,' ')}  ${h(c[0])}</button>`).join('');el.querySelector('#ls').innerHTML=[...hit].sort((a,b)=>a-b).map(i=>`<p style="margin:10px 0 0"><b>第 ${i+1} 行</b>　${h(C[i][1])}</p>`).join('')};
 el.querySelector('#cd').onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;const i=+b.dataset.i,f=el.querySelector('#fb');if(C[i][1]){hit.add(i);f.textContent=hit.size===5?'五個都找到了！想一想：哪一個最該先修？':`找到 ${hit.size}／5`}else f.textContent=`第 ${i+1} 行沒有明顯問題。找到 ${hit.size}／5`;draw()};draw()}}
};
