/* 塔羅牌：78 張，牌面與解說皆為本站原創 */
window.TAROT=function({$,esc,S,save,mat,wait,rnd,say,clink,render,log,ADV,TOP}){
/* 牌名|傾向|正位|逆位 */
const RAW=`愚者|進|你準備好出發了，行李不用太多。新鮮的開始就在腳邊。|想跳之前先看看地面，衝動和勇敢只差一步。
魔術師|進|工具都在桌上，你比自己以為的更有本事。|能力有了，心還分散著。先選一樣做完。
女祭司|等|答案在你心裡，安靜下來就聽得見。|你忽略了自己的直覺，別急著問遍所有人。
皇后|合|被好好滋養的時候，好事會自己長出來。|照顧別人太多了，今天輪到照顧你自己。
皇帝|守|有規矩、有結構，事情就站得穩。|握得太緊會累，留一點彈性給別人。
教皇|守|向有經驗的人請教，傳統裡有好方法。|老方法不一定適合你，可以問一句為什麼。
戀人|合|心意相通，做選擇時忠於自己真正看重的。|心裡和嘴上說的不一致，先跟自己對齊。
戰車|進|握好韁繩，方向一致就能衝過去。|兩匹馬各跑各的，先停下來定方向。
力量|守|溫柔也是一種力量，慢慢來，獅子會聽你的。|你有點懷疑自己。別急，力氣還在。
隱者|等|提著燈走一段自己的路，會看清楚很多事。|獨處太久了，出來跟人說說話吧。
命運之輪|轉|輪子轉動了，新的局面正在來。|有點卡，像輪子陷在泥裡。先做能控制的。
正義|守|公平地看，也公平地對待自己。|有些事還沒看完整，先別急著下判斷。
倒吊人|等|換個角度看世界，暫停也有收穫。|等太久了，問問自己是在等什麼。
死神|轉|這張牌講的是結束與更新：舊葉落下，新芽才有位置。|捨不得放手很正常，一次鬆開一點就好。
節制|合|把兩邊調和一下，剛剛好就是最好。|某一邊用得太多了，把生活調回平衡。
惡魔|轉|有件事綁著你，但鏈子其實是鬆的。|你正在鬆開舊習慣，做得很好，繼續。
高塔|轉|不穩的東西垮了，才有空間重新蓋。先顧好自己。|你感覺到搖晃了，早點修補就不會倒。
星星|守|夜最深的時候星星最亮，可以重新相信一次。|希望變淡了，先休息，再抬頭看看。
月亮|等|看不清楚時別嚇自己，等天亮再決定。|霧在散了，真相會一點一點清楚。
太陽|進|暖洋洋的好牌，大方享受你的成果。|太陽被雲遮一下而已，快樂還在。
審判|轉|像聽到起床號，是時候回應心裡的呼喚。|別一直審問過去的自己，原諒他吧。
世界|合|一個階段圓滿了，好好慶祝再出發。|只差最後一塊拼圖，把它補上。`.split('\n').map(l=>l.split('|'));
const SUIT=[['權杖',`進|有股火苗點起來了，趁熱動手。|熱度忽冷忽熱，先找回最初的理由。
等|站在高處看遠方，計畫正在成形。|猶豫太久了，先選一個方向試試。
進|船出海了，成果正在回來的路上。|進度比想像慢，多留一點時間。
合|可以慶祝一下，跟大家分享喜悅。|熱鬧背後有點不安，先把基礎顧好。
轉|大家意見很多，吵一吵也許有新點子。|不必每場都贏，退一步比較省力。
進|有人看見你的努力，抬頭挺胸收下。|掌聲晚一點到，先肯定自己。
守|站穩你的位置，你有資格堅持。|擋太多方向會累，挑重要的守。
進|消息和進展來得很快，跟上節奏。|太快會漏東西，出發前再檢查一遍。
守|累了但快到了，撐住最後一段。|防備心太重，可以相信一個人看看。
等|你扛得太多了，放幾根下來。|正在學會放手，別再撿回去。
進|好奇心帶路，去試一件新鮮事。|點子多、落地少，先做一個小的。
進|充滿衝勁地出發，記得帶地圖。|急著跑反而繞路，慢半拍。
合|你的自信和溫暖會吸引人靠近。|能量被掏空了，先替自己添柴。
守|有遠見、敢負責，適合帶大家往前。|標準太高會嚇到夥伴，放軟一點。`],['聖杯',`合|心裡的水滿出來了，把愛給出去也收進來。|心事悶著，先倒給一個信任的人。
合|兩個人坐下來，好好看著對方說話。|話沒說到一塊，換個時間再談。
合|朋友相聚，笑聲就是最好的藥。|玩得太累了，留一晚給自己。
等|眼前的都提不起勁，先休息，別勉強。|你開始注意到新的機會了。
轉|難過是真的，身後還有兩杯沒倒，也是真的。|你慢慢走出來了，為自己高興。
合|舊時光和老朋友帶來溫暖。|別一直住在過去，今天也有好風景。
等|選項好多、好夢幻，先挑看得見摸得到的。|霧散了，你知道自己要什麼了。
轉|離開已經不適合的地方，需要勇氣，你有。|想走又回頭，問問自己還在等什麼。
守|心願有機會成真，好好感謝自己。|得到了還是空空的，想想真正要的是什麼。
合|一家人和和樂樂，是最踏實的幸福。|想像的完美太重了，接受有點吵鬧的真實。
合|一個溫柔的驚喜或消息，帶著童心打開它。|情緒來得快，先抱抱自己。
進|帶著誠意走向對方，慢慢說。|浪漫很好，承諾也要做得到。
合|你很會接住別人的情緒，也請接住自己。|別人的情緒不必都背回家。
守|心像深海一樣穩，能包容又有分寸。|表面平靜、底下翻湧，找人說說吧。`],['寶劍',`進|腦袋忽然清楚了，把真相說出來。|想法還混亂，寫下來理一理。
等|兩邊都難選，先拿下眼罩看清楚。|僵局鬆動了，可以做決定了。
轉|心會痛，因為你在乎。讓眼淚流一下。|傷口正在癒合，別急著說沒事。
等|放下劍，好好睡一覺，恢復也是進度。|休息夠了，可以慢慢起身。
轉|就算吵贏，也可能很孤單。想想值不值得。|有機會和好，先遞出一句對不起或謝謝。
轉|慢慢划向比較平靜的水面，會好的。|行李太重，船走不快，再放下一些。
守|別用小聰明繞路，攤開來講更省事。|心裡藏著的話，說出來會輕很多。
轉|你覺得被困住，其實綁得沒那麼緊。|你看見出口了，踏出去。
等|半夜的擔心會把影子放大，天亮再看一次。|最焦慮的時刻快過去了，找人陪你聊聊。
等|到底了，接下來就是往上。先好好休息。|最難的已經過了，一點一點站起來。
進|保持好奇，多問問題，會有新發現。|話說太快容易傷人，先想三秒。
進|目標清楚就全力去做，留意身邊的人。|衝太猛會撞牆，先踩一下煞車。
守|清楚的界線，是對彼此的尊重。|太冷了會讓人不敢靠近，加點溫度。
守|用事實和原則判斷，你會做得公正。|別只想證明自己對，聽聽另一邊。`],['錢幣',`進|一顆實在的種子落到手上，好好種下去。|機會還沒準備好，先把基礎顧好。
轉|兩邊都要顧，保持彈性，像拋接球一樣。|手上球太多了，先放下一顆。
合|團隊一起做，手藝和分工都會被看見。|步調沒對上，開個短會說清楚。
守|守得很穩，但抓太緊，手就沒辦法接新的。|你願意鬆手了，流動會帶來新的。
等|這段比較冷，記得窗戶裡有燈，可以求助。|情況慢慢回暖，接受別人的幫忙。
合|有能力就給，有需要就收，兩邊都自在。|付出和回報有點失衡，把話講清楚。
等|種下去了，現在是看著它長的時間。|看不到成果會急，檢查方法，別拔苗。
守|一次一次練，你的功夫會越來越細。|重複到麻木了，換個小挑戰。
守|靠自己打造的小花園，好好享受。|別用花錢填補疲累，先休息。
合|長久的安穩，來自一家人一起累積。|錢和家人的事，攤開來談比較好。
進|認真學一樣新東西，踏實地開始。|計畫很多還沒動手，先做第一課。
守|慢，但每一步都算數，照計畫走。|太固執於老路，調整一下也可以。
合|把生活過得又暖又實在，是你的本事。|顧了大家忘了自己，留點資源給你。
守|穩穩經營，成果會一直留下來。|別只看數字，人也很重要。`]];
const RK=['一','二','三','四','五','六','七','八','九','十','侍從','騎士','皇后','國王'];
const D=[...RAW.map(([n,k,u,r],i)=>({n,k,u,r,m:i})),...SUIT.flatMap(([s,t],si)=>t.split('\n').map((l,ri)=>{const[k,u,r]=l.split('|');return{n:s+RK[ri],k,u,r,s:si,p:ri}}))];
const SP=[['一張指引',['給你的提醒'],'抽一張，當作今天的提醒。'],['三張牌陣',['現在的你','卡住的地方','可以怎麼做'],'抽三張，看清楚一件事的來龍去脈。'],['二選一',['選第一個','選第二個','你真正在意的'],'先想好兩個選項的順序，再抽三張。']];
const STEP={進:'替這件事花二十分鐘，做出看得見的第一步。',守:'把已經答應自己的一件小事，好好做完。',等:'今天先不做決定，早點休息，明天再看一次。',轉:'換一個做法，只試一次就好。',合:'找一個信任的人，把這件事說給他聽。'};
/* 牌面 */
const I='stroke="#0a0a0f" fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"',R='#d4000a',G='#12edf4',W='#c8ccd2';
const ray=(x,y,a,b,n)=>Array.from({length:n},(_,i)=>{const t=i*2*Math.PI/n;return`M${(x+a*Math.cos(t)).toFixed(1)} ${(y+a*Math.sin(t)).toFixed(1)}L${(x+b*Math.cos(t)).toFixed(1)} ${(y+b*Math.sin(t)).toFixed(1)}`}).join('');
const hill=`<path d="M8 128Q30 96 48 112T92 100V140H8Z" fill="${W}" opacity=".6"/>`,star=(x,y,r)=>`<path d="${ray(x,y,0,r,8)}" ${I} stroke-width="2"/><circle cx="${x}" cy="${y}" r="${r*.35}" fill="${R}"/>`;
const ART=[`${hill}<circle cx="70" cy="42" r="13" fill="${R}"/><path d="M34 104V72M34 82 24 94M34 82 46 76M34 104 26 120M34 104 42 118M46 90 58 54" ${I}/><circle cx="34" cy="63" r="7" fill="#0a0a0f"/><circle cx="60" cy="52" r="7" fill="${G}"/>`,
`<path d="M50 42C38 26 22 30 24 42S40 56 50 42 74 28 76 42 62 58 50 42Z" ${I}/><path d="M50 62V118" ${I} stroke-width="6"/><circle cx="50" cy="62" r="6" fill="${R}"/><path d="M20 122H80" ${I}/>`,
`<path d="M22 44V124M78 44V124M14 124H30M70 124H86M14 44H30M70 44H86" ${I} stroke-width="5"/><path d="M58 52A20 20 0 1 0 58 88 16 20 0 0 1 58 52Z" fill="${R}"/>`,
`<path d="M50 126V52" ${I}/>${[60,74,88,102].map(y=>`<path d="M50 ${y}q-20-2-22-18q18 2 22 18q20-2 22-18q-18 2-22 18" fill="${G}"/>`).join('')}<circle cx="50" cy="42" r="8" fill="${R}"/>`,
`<path d="M10 126 44 66 58 88 68 74 92 126Z" fill="#0a0a0f"/><path d="M34 60V38L43 48 50 34 57 48 66 38V60Z" fill="${G}"/><circle cx="50" cy="30" r="4" fill="${R}"/>`,
`<g ${I} stroke-width="5"><path d="M30 118 66 50M70 118 34 50"/><path d="M36 108l-9-5M64 108l9-5"/></g><circle cx="70" cy="42" r="10" fill="none" stroke="${R}" stroke-width="5"/><circle cx="30" cy="42" r="10" fill="none" stroke="${G}" stroke-width="5"/>`,
`<circle cx="38" cy="92" r="22" ${I}/><circle cx="62" cy="92" r="22" ${I}/><path d="M50 62C30 46 40 30 50 42 60 30 70 46 50 62Z" fill="${R}"/>`,
`<circle cx="50" cy="96" r="25" ${I} stroke-width="5"/><path d="${ray(50,96,4,24,8)}" ${I}/><path d="M22 60 50 34 78 60" ${I} stroke="${R}" stroke-width="6"/>`,
`<path d="M50 126C22 122 24 92 40 78 40 92 48 90 46 72 44 56 54 48 60 42 58 60 80 78 76 100 74 116 64 124 50 126Z" fill="${R}"/><path d="M50 122C40 118 42 104 52 94 62 106 62 118 50 122Z" fill="${G}"/>`,
`<path d="M34 34Q50 18 66 34M50 26V44M34 56H66L70 104H30ZM26 104H74M36 44H64V56H36Z" ${I}/><path d="M50 96C38 88 46 76 50 66 56 76 62 88 50 96Z" fill="${R}"/>`,
`<circle cx="50" cy="80" r="36" ${I} stroke-width="5"/><circle cx="50" cy="80" r="22" ${I}/><path d="${ray(50,80,8,36,8)}" ${I}/><circle cx="50" cy="80" r="8" fill="${R}"/>`,
`<path d="M50 36V120M32 120H68M18 54H82M18 54 8 86H28ZM82 54 72 86H92Z" ${I}/><path d="M6 86H30Q18 100 6 86ZM70 86H94Q82 100 70 86Z" fill="${G}"/><circle cx="50" cy="36" r="6" fill="${R}"/>`,
`<path d="M12 36Q50 26 90 38M50 32V56" ${I} stroke-width="5"/><path d="M50 56C40 58 42 68 46 72 28 78 26 116 50 118 74 116 72 78 54 72 58 68 60 58 50 56Z" fill="${G}"/><path d="M40 72H60" stroke="${R}" stroke-width="5"/><path d="M70 34q14 6 16 20q-14-4-16-20" fill="${W}"/>`,
`<path d="M44 128Q50 90 36 44M46 88Q66 80 72 58M42 68Q28 64 22 52" ${I} stroke-width="5"/><path d="M36 44q-10-8-4-20q10 8 4 20" fill="#0a8f96"/><path d="M76 92q14 0 18 12q-14 2-18-12M62 110q12-4 20 6q-12 6-20-6" fill="${R}"/>`,
`<path d="M18 48H46Q44 70 32 70 20 70 18 48ZM54 100H82Q80 122 68 122 56 122 54 100Z" fill="${G}"/><path d="M44 58Q64 66 66 100" ${I} stroke="#0a8f96" stroke-width="6"/>`,
`<g ${I} stroke-width="6"><ellipse cx="34" cy="50" rx="13" ry="18"/><ellipse cx="50" cy="78" rx="13" ry="18"/><path d="M58 98A13 18 0 1 0 76 102"/></g><path d="M74 78 86 66M80 86 94 82" stroke="${R}" stroke-width="4" stroke-linecap="round"/>`,
`<path d="M34 126 38 62H64L68 126ZM32 62V48H40V54H47V48H55V54H62V48H70V62Z" fill="#0a0a0f"/><path d="M74 24 52 58H64L46 92 78 52H66L84 24Z" fill="${R}"/>`,
`${star(50,58,24)}${star(22,92,9)}${star(78,96,9)}${star(24,36,7)}${hill}`,
`<path d="M62 34A28 28 0 1 0 62 86 22 28 0 0 1 62 34Z" fill="${G}"/><path d="M10 112Q24 102 38 112T66 112 92 112M16 124Q30 114 44 124T72 124" ${I}/>`,
`<circle cx="50" cy="74" r="22" fill="${R}"/><path d="${ray(50,74,29,42,12)}" ${I} stroke="${R}" stroke-width="5"/>`,
`<path d="M50 34C28 38 34 84 20 100H80C66 84 72 38 50 34ZM50 34V24" ${I} stroke-width="5"/><circle cx="50" cy="108" r="8" fill="${R}"/><path d="M10 60Q4 74 10 88M90 60Q96 74 90 88" ${I}/>`,
`<ellipse cx="50" cy="78" rx="32" ry="44" ${I} stroke="#0a8f96" stroke-width="9" stroke-dasharray="7 9"/><circle cx="50" cy="78" r="16" fill="${R}"/><path d="M34 78Q50 66 66 78M50 62Q42 78 50 94" stroke="#fff" fill="none" stroke-width="2"/>`];
const PIP=[(x,y,z)=>`<g transform="translate(${x} ${y}) scale(${z})"><path d="M0-14V14" stroke="#0a0a0f" stroke-width="5" stroke-linecap="round"/><path d="M0-8q9-1 10-9q-9 0-10 9M0 2q-9-1-10-9q9 0 10 9" fill="#0a8f96"/></g>`,(x,y,z)=>`<g transform="translate(${x} ${y}) scale(${z})"><path d="M-10-12H10Q9 4 0 4T-10-12ZM-2 4H2V10H8V13H-8V10H-2Z" fill="${G}"/><path d="M-7-9H7" stroke="${R}" stroke-width="3"/></g>`,(x,y,z)=>`<g transform="translate(${x} ${y}) scale(${z})"><path d="M0-15 3-10V6H-3V-10Z" fill="#0a0a0f"/><path d="M-8 6H8" stroke="${R}" stroke-width="3"/><path d="M0 7V14" stroke="#0a0a0f" stroke-width="4"/></g>`,(x,y,z)=>`<g transform="translate(${x} ${y}) scale(${z})"><circle r="12" fill="${G}" stroke="#0a0a0f" stroke-width="2"/><path d="M-4-4H4V4H-4Z" fill="#fff" stroke="#0a0a0f" stroke-width="1.5"/></g>`];
const LAY=[[[50,80]],[[50,54],[50,106]],[[50,46],[50,80],[50,114]],[[32,56],[68,56],[32,104],[68,104]],[[32,52],[68,52],[50,80],[32,108],[68,108]],[[32,48],[68,48],[32,80],[68,80],[32,112],[68,112]],[[32,48],[68,48],[50,64],[32,82],[68,82],[32,114],[68,114]],[[32,42],[68,42],[32,68],[68,68],[32,94],[68,94],[32,120],[68,120]],[[32,42],[68,42],[32,67],[68,67],[50,80],[32,93],[68,93],[32,118],[68,118]],[[32,42],[68,42],[50,54],[32,68],[68,68],[32,94],[68,94],[50,106],[32,120],[68,120]]];
const face=(c,rv)=>{const b=c.m!=null?ART[c.m]:c.p<10?LAY[c.p].map(([x,y])=>PIP[c.s](x,y,c.p?(c.p<3?1.1:.85):2.4)).join(''):`${PIP[c.s](50,58,1.7)}<rect x="24" y="90" width="52" height="36" rx="4" fill="${R}"/><text x="50" y="116" font-size="21" font-weight="900" fill="#fff" text-anchor="middle" font-family="Noto Sans TC,sans-serif">${RK[c.p]}</text>`;
return`<svg class="tc" viewBox="0 0 100 160" role="img" aria-label="${c.n}${rv?'逆位':'正位'}"${rv?' style="rotate:180deg"':''}><rect x="1" y="1" width="98" height="158" rx="7" fill="#fff" stroke="#0a0a0f" stroke-width="2"/><rect x="6" y="6" width="88" height="148" rx="4" fill="none" stroke="#0a0a0f"/>${b}<text x="50" y="148" font-size="13" font-weight="700" fill="#0a0a0f" text-anchor="middle" font-family="Noto Sans TC,sans-serif">${c.n}</text></svg>`};
const back='<svg viewBox="0 0 44 66" aria-hidden="true"><rect x="1" y="1" width="42" height="64" fill="#0a0a0f" stroke="#fff"/><circle cx="25" cy="35" r="14" fill="#12edf4"/><circle cx="21" cy="32" r="14" fill="#d4000a"/><text x="21" y="38" font-size="16" font-weight="900" fill="#fff" text-anchor="middle" font-family="Noto Sans TC,sans-serif">南</text></svg>';
let deck=[],got=[];
const cur=()=>SP[S.sp??=1];
function form(){got=[];mat(`<div class="row" style="justify-content:center" role="group" aria-label="牌陣">${SP.map((s,i)=>`<button class="chip" data-sp="${i}" aria-pressed="${i===(S.sp??=1)}">${s[0]}</button>`).join('')}</div><p class="hint">${cur()[2]}</p><div class="stack">${back}${back}${back}</div><button class="go" id="mix">洗牌</button>`)}
async function mix(){clink(260,8);document.querySelector('.stack')?.classList.add('shake');await wait(900);deck=D.map((_,i)=>i);for(let i=77;i>0;i--){const j=rnd(i+1);[deck[i],deck[j]]=[deck[j],deck[i]]}deck=deck.slice(0,21).map(i=>[i,rnd(2)]);got=[];spread();say('憑感覺，選跟你對到眼的那幾張。')}
function spread(){const n=cur()[1].length;mat(`<p class="hint" aria-live="polite">${got.length<n?`選第 ${got.length+1} 張：${cur()[1][got.length]}`:'翻牌中…'}</p><div class="deck">${deck.map((_,i)=>`<button data-c="${i}" aria-label="第 ${i+1} 張牌"${got.includes(i)?' class="up"':''}${got.includes(i)||got.length>=n?' disabled':''}>${back}</button>`).join('')}</div><button class="alt" id="mix">重新洗牌</button>`)}
async function choose(i){if(got.includes(i))return;got.push(i);clink(900,1);spread();if(got.length===cur()[1].length){await wait(700);const r={s:S.sp,c:got.map(i=>deck[i]),t:S.t,q:S.q.trim()};show(r);log(r);form()}}
function show(r){const P=SP[r.s][1],C=r.c.map(([i,v])=>({c:D[i],v})),rd=(x,i)=>x.v||(r.s===1&&i===1)?x.c.r:x.c.u,key=C[C.length-1],step=STEP[key.c.k],nm=x=>x.c.n+(x.v?'（逆位）':'（正位）'),mj=C.filter(x=>x.c.m!=null).length;
render({q:r.q,t:r.t,k:key.c.k,core:rd(key,C.length-1),title:'塔羅・'+SP[r.s][0],say:C[0].v?C[0].c.r:C[0].c.u,talk:[r.q?`你問「${r.q}」。`:'',...C.map((x,i)=>`${P[i]}，是${x.c.n}${x.v?'逆位':''}。${rd(x,i)}`),ADV[key.c.k][r.t],'今天可以做的一小步：'+step].filter(Boolean),
html:`<h2>${SP[r.s][0]}</h2>${r.q?`<p class="old">你問「${esc(r.q)}」。</p>`:''}<div class="cards n${C.length}">${C.map((x,i)=>`<div><b>${P[i]}</b>${face(x.c,x.v)}</div>`).join('')}</div><div class="two">${C.map((x,i)=>`<div><h3>${P[i]}：${nm(x)}</h3><p class="big">${rd(x,i)}</p></div>`).join('')}<div><h3>關於${TOP[r.t]==='其他'?'這件事':TOP[r.t]}</h3><p class="big">${ADV[key.c.k][r.t]}</p></div>${mj>1?'<div><h3>整體感覺</h3><p>大牌出現得多，代表這件事在你心裡份量不輕，慢慢想沒關係。</p></div>':''}</div><p class="step">今天可以做的一小步：${step}</p>${r.s===2?'<p class="old">牌只是幫你看見自己比較在意哪一邊。看到結果時，你心裡是鬆一口氣還是失望，那個反應更值得參考。</p>':''}`})}
return{form,mix,choose,show,name:r=>'塔羅：'+D[r.c[r.c.length-1][0]].n,D,face}};
