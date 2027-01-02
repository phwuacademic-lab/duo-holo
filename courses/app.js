{
const $=i=>document.getElementById(i),E=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
// 兩個版本都連到公開網站；claude.ai 版的下載改用完整網址。
const BASE=/claude/.test(location.hostname)?'https://phwuacademic-lab.github.io/duo-holo/courses/':'';
const at=u=>BASE?new URL(u,BASE).href:u;
const ext='target="_blank" rel="noopener"';
const dl=(x,t,c='')=>`<a class="btn ${c}" href="${at(x.pack[1])}" ${BASE?ext:`download="${E(x.pack[2])}"`}>${t}</a>`;
$('courses').innerHTML=COURSES.map(k=>`<section class="course ${k.col}" id="c-${k.id}"><div class="w g"><div class="v"><video controls preload="none" playsinline poster="img/${k.id}.jpg" src="video/${k.id}.mp4" aria-label="${k.name}課程解說影片，${k.min}"></video></div><div><h2>${k.name}</h2><p class="q">${k.ask}</p><p>${k.text}</p><ul class="wk">${k.weeks.map((w,i)=>`<li><b>第 ${i+1} 週</b><span>${w}</span></li>`).join('')}</ul><p style="font-size:15px">線上非同步，兩週。要準備：${k.need}。</p><div class="acts"><a class="btn main" href="${at(k.site[1])}" ${ext}>進入課程網站</a>${dl(k,'下載學生課程包')}<button data-say="c-${k.id}">聽介紹</button></div></div></div></section>`).join('');
// AI 影片：依用途分組，直式和橫式分開排
const FILM={fv:[['voice','即時口譯：30 秒看懂','30 秒','從開教室、掃碼到看見譯文。']],
fw:[['web','網頁程式設計：課程解說','3 分 8 秒','兩週學會讀懂、親手修改 AI 寫的網頁。'],['game','遊戲式學習：課程解說','3 分 2 秒','先設計學習，再用玩家的資料改遊戲。'],['stat','統計學：課程解說','3 分 5 秒','用模擬看懂不確定性，做出能被檢查的分析。'],['isle','七座島工作坊：總覽','2 分 26 秒','十場兩小時工作坊，各解決一個教學問題。']],
fk:[['cteach','課堂互動：老師端解說','3 分 1 秒','從開教室、截圖出題到抽籤下課，八個步驟看老師怎麼操作。'],['cstu','課堂互動：學生端解說','2 分 11 秒','從掃碼進教室到下課，看學生用手機怎麼作答。']],
fr:[['stick','火柴人互評解說','1 分 1 秒','只打分數，還是要寫評語？看互評研究怎麼說。配樂：“Carefree” Kevin MacLeod（incompetech.com），CC BY 4.0。'],['sleep','現在做，還是等 AI？','48 秒','AI 一直變強，專案該不該先等等？看案子多大、成果帶不帶得走。取材：Liu 與 Zheng（2026）arXiv 預印本。'],['useai','上課到底能不能用 AI？','48 秒','重點是你先想，還是它先想？兩種用法差很多。'],['peer','同學互評，怎麼評才有用？','48 秒','六頂思考帽讓評語不再只有「很棒」。取材：Liu 等人（2025），Journal of Computer Assisted Learning。'],['board','跟 AI 吵架，口說會變強？手繪白板版','1 分鐘','用手繪白板講一篇 ChatGPT 協作論證的研究。'],['origami','跟 AI 吵架，口說會變強？摺紙版','1 分鐘','同一篇研究，換成立體紙偶來說。']],
ff:[['five','畫面生成五步驟','1 分 40 秒','遊戲裡的紅色跑車怎麼一層一層做出來：場景、材質、特效、光源、紋理。'],['poster','海報設計三步驟','42 秒','先排骨架、再上色、最後抓住重點，三步做出一張海報。']],
fs:[['skewer','料理廚房：巨無霸肉串','40 秒','漫畫風，馬鈴薯夾牛絞肉，中心烤到 71°C 才算熟。'],['eggplant','料理廚房：手撕茄子','39 秒','漫畫風，不靠刀工，放涼後用手撕，拌上醬汁就完成。'],['sesame','第一人稱料理：麻油雞麵線','26 秒','漫畫風，從你的視角下廚，片尾有兩人份材料卡。'],['noodle','料理廚房：濃蒜雞湯煨麵','58 秒','漫畫風，差點被倒掉的香菇水救了整鍋湯。'],['pork','料理教室：豬肉餡餅套餐','2 分 7 秒','紙雕風格，從和麵到上桌，最後教四個英文單字。'],['beef','料理教室：牛肉可樂餅套餐','1 分 51 秒','紙雕風格，做一份日式定食，順便學日文。'],['tendon','料理教室：日式炸蝦天丼定食','1 分 27 秒','紙雕風格，炸出酥脆天婦羅，順便學日文。'],['thai','料理教室：泰式椒麻雞套餐','1 分 27 秒','紙雕風格，兩次油炸更酥脆，最後學一句泰文。'],['camp','露營：斧頭劈柴與焚火','2 分 11 秒','紙雕風格，安全劈柴、生火到收拾灰燼。']],
fa:[['magpie','喜鵲穿越斯洛維尼亞','1 分 20 秒','跟著喜鵲飛過各地，每一站換一種畫風。鋼琴音色：Salamander Grand Piano，Alexander Holm，CC BY 3.0。'],['fucheng','府城百年','1 分鐘，試作版','用立體街區看臺南運河邊一百年的變化。'],['clay','黏土市集：定格動畫','20 秒，無聲','黏土質感的市集一角，每秒 12 格。'],['styles','真南人的四種畫風','1 分鐘，無聲','同一段 15 秒動畫，依序換成構成主義、日系、韓系和國畫。']],
fm:[['mv','真南人秘密基地 MV','2 分 20 秒','朋友回到山上小屋，圍著營火過一晚。作曲與演唱：Suno；作詞：AI 協作。'],['qingming','清明上河圖：水墨長卷','1 分鐘，無旁白','一鏡到底，從清晨郊外走到入夜的城門。'],['tainan','臺南今昔對照','1 分 12 秒','從臺南車站出發，上下對照老地方的過去和現在。畫面由 AI 依文字資料重建，不是真實影像。'],['asmr','真南人 ASMR：金絲鑲嵌','46 秒，無旁白','敲鎚、滑絲、刷炭火，戴耳機聽更清楚。聲音是合成的。'],['count','真南人跨年倒數 2027','36 秒','和火柴人一起倒數，迎接新的一年。'],['tmap','旅行地圖：東京、桃園、臺中','30 秒，無聲','飛機和高鐵沿著衛星地圖跑，邊走邊累計里程。衛星影像：NASA Earth Observatory。']]};
const film=([i,t,m,d])=>`<article id="v-${i}"><video controls preload="none" playsinline poster="img/${i}.jpg" src="video/${i}.mp4" aria-label="${t}，${m}"></video><h4>${t}</h4><p>${d}<small>${m}</small></p></article>`;
for(const k in FILM)$(k).innerHTML=FILM[k].map(film).join('');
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
 $('shop').innerHTML=`<section class="top ${w.col}"><div class="w g"><div><p style="font-weight:700">${w.series}</p><h1>${w.title}</h1><p class="q">${w.ask}</p><div class="acts">${dl(w,'下載講義','main')}<a class="btn" href="${at(w.site[1])}" ${ext}>打開課程網站</a>${w.mute?'':`<button data-say="${w.id}">聽介紹</button>`}</div></div><div class="pic"><img src="img/${w.img}.webp" alt="" width="1280" height="720"></div></div></section>
<section><div class="w"><dl class="facts"><div><dt>時間</dt><dd>${w.h} 小時</dd></div><div><dt>程度</dt><dd>${w.lv}</dd></div><div><dt>適合誰</dt><dd>${w.who}</dd></div><div><dt>做出什麼</dt><dd>${w.make}</dd></div><div><dt>課前準備</dt><dd>${w.need}</dd></div></dl>${w.note?`<p>${w.note}</p>`:''}<div class="two" style="margin-top:34px"><div><h2>時間怎麼走</h2><div class="time">${w.time.map(t=>`<div class="${t[1]==='休息'?'rest':''}"><time>${t[0]}</time><p style="margin:0"><b>${t[1]}</b>${t[2]?`<span>${t[2]}</span>`:''}</p></div>`).join('')}</div></div><div><h2>上完這場，你能做到</h2><ul>${w.goals.map(g=>`<li>${g}</li>`).join('')}</ul><div class="big" style="margin-top:30px"><h3>先試一句提示詞：${E(w.prompt[0])}</h3><pre id="pt">${E(w.prompt[1])}</pre><button id="cp">複製提示詞</button></div></div></div><div class="acts" style="margin-top:44px;justify-content:space-between"><a class="btn" href="#${p.id}">上一場：${p.title}</a><a class="btn" href="#workshops">回工作坊清單</a><a class="btn" href="#${n.id}">下一場：${n.title}</a></div></div></section>`;
 $('cp').onclick=async e=>{const b=e.target;try{await navigator.clipboard.writeText(w.prompt[1]);b.textContent='已複製'}catch{b.textContent='無法複製，請長按文字選取'}setTimeout(()=>b.textContent='複製提示詞',1800)};
};
const route=()=>{const k=location.hash.slice(1)||'home',w=SHOPS.find(x=>x.id===k);$('home').hidden=!!w;$('shop').hidden=!w;document.querySelectorAll('video').forEach(v=>w&&v.pause());
 if(w){show(w);scrollTo({top:0,behavior:'instant'})}else{const t=k==='home'?null:$(k);t?t.scrollIntoView({behavior:'instant'}):scrollTo({top:0,behavior:'instant'})}
 document.title=w?w.title+'｜真南人課程總館':'真南人課程總館';
 document.querySelectorAll('nav a').forEach(a=>{const on=a.hash.slice(1)===(w?'workshops':/^c-/.test(k)?'courses':/^v-/.test(k)?'films':k);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')})};
addEventListener('hashchange',route);route();
}
