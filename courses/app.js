{
const $=i=>document.getElementById(i),E=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
// 公開網站直接下載檔案；claude.ai 版連到雲端硬碟。
const PUB=!/claude/.test(location.hostname)&&location.protocol!=='file:'?1:0;
const ext='target="_blank" rel="noopener"';
const dl=(x,t,c='')=>PUB?`<a class="btn ${c}" href="${x.pack[1]}" download="${E(x.pack[2])}">${t}</a>`:`<a class="btn ${c}" href="${x.pack[0]}" ${ext}>${t}</a>`;
$('courses').innerHTML=COURSES.map(k=>`<section class="course ${k.col}" id="c-${k.id}"><div class="w g"><div class="v"><video controls preload="none" playsinline poster="img/${k.id}.jpg" src="video/${k.id}.mp4" aria-label="${k.name}課程解說影片，${k.min}"></video></div><div><h2>${k.name}</h2><p class="q">${k.ask}</p><p>${k.text}</p><ul class="wk">${k.weeks.map((w,i)=>`<li><b>第 ${i+1} 週</b><span>${w}</span></li>`).join('')}</ul><p style="font-size:15px">線上非同步，兩週。要準備：${k.need}。</p><div class="acts"><a class="btn main" href="${k.site[PUB]}" ${ext}>進入課程網站</a>${dl(k,'下載學生課程包')}<button data-say="c-${k.id}">聽介紹</button></div></div></div></section>`).join('');
// AI 影片：直式短片和橫式影片分開排
const FILM=[['web','網頁程式設計：課程解說','3 分 8 秒','兩週學會讀懂、親手修改 AI 寫的網頁。'],['game','遊戲式學習：課程解說','3 分 2 秒','先設計學習，再用玩家的資料改遊戲。'],['stat','統計學：課程解說','3 分 5 秒','用模擬看懂不確定性，做出能被檢查的分析。'],['isle','七座島工作坊：總覽','2 分 26 秒','十場兩小時工作坊，各解決一個教學問題。'],['pork','料理教室：豬肉餡餅套餐','2 分 7 秒','紙雕風格，從和麵到上桌，最後教四個英文單字。'],['beef','料理教室：牛肉可樂餅套餐','1 分 51 秒','紙雕風格，做一份日式定食，順便學日文。'],['camp','露營：斧頭劈柴與焚火','2 分 11 秒','紙雕風格，安全劈柴、生火到收拾灰燼。'],['clay','黏土市集：定格動畫','20 秒，無聲','黏土質感的市集一角，每秒 12 格。']];
const film=([i,t,m,d])=>`<article id="v-${i}"><video controls preload="none" playsinline poster="img/${i}.jpg" src="video/${i}.mp4" aria-label="${t}，${m}"></video><h4>${t}</h4><p>${d}<small>${m}</small></p></article>`;
$('fw').innerHTML=FILM.slice(0,4).map(film).join('');$('fs').innerHTML=FILM.slice(4).map(film).join('');
document.addEventListener('play',e=>document.querySelectorAll('video').forEach(v=>v!==e.target&&v.pause()),true);
// 工作坊清單
const HT={0:'不限',1:'1 小時',2:'2 小時',3:'3 小時',4:'4 小時'},CT={all:'全部',start:'第一次接觸',sub:'學科專場',adv:'進階創作',data:'資料與 AI 協作'};
let h=0,c='all';
const draw=()=>{
 const bt=(o,v,k)=>Object.entries(o).map(([a,b])=>`<button data-${k}="${a}" aria-pressed="${a==v}">${b}</button>`).join('');
 $('ft').innerHTML='<span>時間</span>'+bt(HT,h,'h');$('fc').innerHTML='<span>主題</span>'+bt(CT,c,'c');
 const L=SHOPS.filter(w=>(!+h||w.h==h)&&(c==='all'||w.cat===c));
 $('n').textContent=L.length?`符合的工作坊：${L.length} 場`:'沒有同時符合的工作坊，請放寬其中一個條件。';
 $('list').innerHTML=L.map(w=>`<a href="#${w.id}"><span class="h">${w.h} 小時</span><span><b>${w.title}</b><small>${w.series}</small></span><span>${w.ask}<br><small>做出：${w.make}</small></span><i aria-hidden="true">→</i></a>`).join('');
};
const pick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.h!==undefined?'h':'c',v=b.dataset[k];k==='h'?h=v:c=v;draw();document.querySelector(`.fil [data-${k}="${v}"]`).focus()};
$('ft').onclick=pick;$('fc').onclick=pick;draw();
// 工作坊內頁
const show=w=>{
 const i=SHOPS.indexOf(w),p=SHOPS[(i+SHOPS.length-1)%SHOPS.length],n=SHOPS[(i+1)%SHOPS.length];
 $('shop').innerHTML=`<section class="top ${w.col}"><div class="w g"><div><p style="font-weight:700">${w.series}</p><h1>${w.title}</h1><p class="q">${w.ask}</p><div class="acts">${dl(w,'下載講義','main')}<a class="btn" href="${w.site[PUB]}" ${ext}>打開課程網站</a><button data-say="${w.id}">聽介紹</button></div></div><div class="pic"><img src="img/${w.img}.webp" alt="" width="1280" height="720"></div></div></section>
<section><div class="w"><dl class="facts"><div><dt>時間</dt><dd>${w.h} 小時</dd></div><div><dt>程度</dt><dd>${w.lv}</dd></div><div><dt>適合誰</dt><dd>${w.who}</dd></div><div><dt>做出什麼</dt><dd>${w.make}</dd></div><div><dt>課前準備</dt><dd>${w.need}</dd></div></dl>${w.note?`<p>${w.note}</p>`:''}<div class="two" style="margin-top:34px"><div><h2>時間怎麼走</h2><div class="time">${w.time.map(t=>`<div class="${t[1]==='休息'?'rest':''}"><time>${t[0]}</time><p style="margin:0"><b>${t[1]}</b>${t[2]?`<span>${t[2]}</span>`:''}</p></div>`).join('')}</div></div><div><h2>上完這場，你能做到</h2><ul>${w.goals.map(g=>`<li>${g}</li>`).join('')}</ul><div class="big" style="margin-top:30px"><h3>先試一句提示詞：${E(w.prompt[0])}</h3><pre id="pt">${E(w.prompt[1])}</pre><button id="cp">複製提示詞</button></div></div></div><div class="acts" style="margin-top:44px;justify-content:space-between"><a class="btn" href="#${p.id}">上一場：${p.title}</a><a class="btn" href="#workshops">回工作坊清單</a><a class="btn" href="#${n.id}">下一場：${n.title}</a></div></div></section>`;
 $('cp').onclick=async e=>{const b=e.target;try{await navigator.clipboard.writeText(w.prompt[1]);b.textContent='已複製'}catch{b.textContent='無法複製，請長按文字選取'}setTimeout(()=>b.textContent='複製提示詞',1800)};
};
const route=()=>{const k=location.hash.slice(1)||'home',w=SHOPS.find(x=>x.id===k);$('home').hidden=!!w;$('shop').hidden=!w;document.querySelectorAll('video').forEach(v=>w&&v.pause());
 if(w){show(w);scrollTo({top:0,behavior:'instant'})}else{const t=k==='home'?null:$(k);t?t.scrollIntoView({behavior:'instant'}):scrollTo({top:0,behavior:'instant'})}
 document.title=w?w.title+'｜真南人課程總館':'真南人課程總館';
 document.querySelectorAll('nav a').forEach(a=>{const on=a.hash.slice(1)===(w?'workshops':/^c-/.test(k)?'courses':/^v-/.test(k)?'films':k);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')})};
addEventListener('hashchange',route);route();
}
