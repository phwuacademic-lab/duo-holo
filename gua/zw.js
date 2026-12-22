/* 紫微斗數與流年。排盤：iztro 2.6.5（MIT，github.com/SylarLong/iztro）；解說為本站白話新寫 */
window.ZW=function({$,esc,S,save,mat,say,wait,stopTalk,render,log}){
/* 主星|命宮|事業|財|感情|內心 */
const STAR=Object.fromEntries(`紫微|你天生有主見，別人會不自覺看你怎麼做。記得偶爾也讓別人當主角。|適合定方向、帶頭，細節就交給信任的人。|重視品質，花錢先問值不值得，別只為了面子。|你需要被尊重，也別忘了先聽對方說完。|心裡常想把一切扛起來，學會說「今天先這樣」。
天機|你腦筋動得快，點子一個接一個。想清楚後，挑一個做到底。|適合企劃、分析、教人，變化多的環境更有活力。|靠腦袋賺錢，進出頻繁時更要記帳。|別只在心裡推演，把想法直接講出來。|念頭停不下來時，寫在紙上就輕了。
太陽|你像太陽，習慣照亮別人。照顧大家的時候，也留一點光給自己。|適合站到台前，教學、公眾、服務都能發揮。|為別人花錢很大方，先留好自己的那一份。|你付出很多，也要讓對方有機會照顧你。|怕讓人失望，其實你休息一下，天也不會塌。
武曲|你實在、果斷，說到做到。硬氣之外，偶爾也可以軟一點。|目標明確、講求成果的工作，你做得最好。|對錢有感覺，適合有紀律地慢慢累積。|行動多、話少，記得把關心說出口。|習慣自己撐，找人幫忙不算輸。
天同|你溫和、好相處，懂得享受生活。給自己一點小目標會更有勁。|氣氛好的團隊讓你發揮得更穩。|夠用就好是福氣，也替以後存一點。|你要的是舒服的陪伴，有不滿也要說。|內心有個孩子，定期帶他出去玩。
廉貞|你有魅力也有原則，愛恨分明。把熱情放對地方，力量很大。|適合需要協調、判斷和魄力的位置。|衝動消費前先放一晚。|感情濃烈，記得留空間給彼此。|對自己要求很高，允許自己有不完美的一天。
天府|你穩重、會照顧人，像一座存糧的倉庫。偶爾也可以冒點小險。|擅長管理與守成，把資源分配得好好的。|會存會管，是理財的好底子。|你給人安全感，也要說出自己的需要。|踏實讓你安心，不必事事都先備好三份。
太陰|你細膩、體貼，看得到別人沒說出口的事。別把委屈都收在心裡。|適合需要耐心、美感和照顧人的工作。|細水長流型，慢慢累積最適合你。|溫柔是你的強項，猜心太累，直接問就好。|情緒像月亮有圓有缺，缺的時候就早點睡。
貪狼|你多才多藝，對世界充滿好奇。專注選一兩樣，會更耀眼。|適合交際、創作、學新東西的環境。|興趣多、花費也多，先設好玩樂預算。|有吸引力也愛新鮮，相處要多一點共同的新體驗。|想要的很多，先問自己最想要哪一個。
巨門|你看得深、問得準，口才是你的工具。話出口前先加一點溫度。|適合靠說話、研究、分析吃飯的工作。|合約和帳目先問清楚，你最擅長這個。|有疑問就好好問，別讓猜疑先跑。|容易想到最壞的情況，也練習想一次最好的。
天相|你公道、體面，是大家信任的協調者。也要記得站在自己這邊。|適合輔佐、管理、需要信用的位置。|用錢有分寸，幫人作保要特別小心。|重視和諧，但真心話比表面平靜重要。|太在意別人怎麼看，先問自己舒不舒服。
天梁|你老成、有擔當，常當別人的大樹。別忘了樹也需要澆水。|適合教育、照護、顧問這類給人方向的工作。|不愛計較，重要的錢還是要寫清楚。|你像長輩一樣照顧人，也試著撒個嬌。|操心的事多，有些讓他們自己學。
七殺|你有衝勁、不怕難，敢走別人沒走過的路。走快時記得回頭看看夥伴。|適合開創、獨立作業、有挑戰的任務。|來得快去得也快，先替自己留安全墊。|愛得直接，遇到爭執先慢三秒。|獨自扛慣了，可以讓人陪你走一段。
破軍|你敢拆敢建，舊的不去新的不來。動手拆之前，先想好要蓋什麼。|適合改革、創新、從零開始的事。|開銷起伏大，固定存一筆就穩了。|喜歡新鮮感，承諾也需要一點耐心。|變動讓你有活力，也給自己一個不變的角落。`.split('\n').map(l=>{const[n,...a]=l.split('|');return[n,a]}));
const MINOR={左輔:'有可靠的平輩幫手',右弼:'有體貼的人在旁協助',文昌:'讀書、文書、考試的好幫手',文曲:'才藝與口才會加分',天魁:'常有長輩或主管提點',天鉞:'常有人默默幫你一把',祿存:'穩穩存下來的福氣',天馬:'動起來、走出去比較順',擎羊:'衝勁強，動作放慢一點',陀羅:'事情會拖一下，多給點時間',火星:'爆發力強，火氣也要顧',鈴星:'悶著的急，找機會說出來',地空:'想法天馬行空，落地前先確認',地劫:'容易有意外的花費或變動，留點餘裕'};
/* 宮位|白話|流年焦點|化忌提醒 */
const PAL=Object.fromEntries(`命宮|你自己|今年的主角是你自己，適合重新決定想成為什麼樣的人。|別對自己太嚴，事情沒做到滿分也算數。
兄弟|手足與同輩|今年和兄弟姊妹、同輩的往來變多，互相幫忙會有收穫。|跟同輩合作，錢和分工先講清楚。
夫妻|伴侶與親密關係|今年的重心在親密關係，適合好好談一次心。|別冷戰過夜，先說感受再說道理。
子女|孩子、晚輩與創作|今年適合陪孩子、帶學生，或把一個作品做出來。|對晚輩多問少念，作品也別急著求完美。
財帛|錢的進出|今年要好好看待錢，怎麼賺、怎麼花都值得重新整理。|大筆支出多等三天，不熟的投資別碰。
疾厄|作息與身心節奏|今年要把身體和休息排在前面，調整作息最划算。|累了就休息，不舒服就去看醫生，別硬撐。
遷移|出門與外面的世界|今年適合走出去，換個環境會看見新機會。|出門多留時間，行程先做備案。
交友|朋友與團隊|今年人脈很熱鬧，挑對夥伴比認識很多人重要。|借錢和作保先婉拒，答應人之前想一晚。
官祿|事業與學業|今年的舞台在工作或學業，努力容易被看見。|工作別一個人扛，重要的事留下文字紀錄。
田宅|家與居住空間|今年的心力會放在家裡，整理、搬動、修繕都可以談。|房子和合約的事多看幾遍，找懂的人幫忙。
福德|內心與興趣|今年要照顧自己的心，重新找回喜歡的事。|想太多的時候先停下來，找人聊聊。
父母|長輩與主管|今年和長輩、主管、文件手續的緣分比較深。|跟長輩說話放軟一點，文件仔細核對。`.split('\n').map(l=>{const[n,...a]=l.split('|');return[n,a]}));
const HUA={祿:['化祿','這裡比較順，好處和機會容易從這邊來。'],權:['化權','這裡可以主動一點，你說的話有份量。'],科:['化科','這裡容易遇到幫手，名聲和學習都加分。'],忌:['化忌','']},HK=['祿','權','科','忌'];
const pn=n=>n==='僕役'?'交友':n,HRS=['子時（0–1 點）','丑時（1–3 點）','寅時（3–5 點）','卯時（5–7 點）','辰時（7–9 點）','巳時（9–11 點）','午時（11–13 點）','未時（13–15 點）','申時（15–17 點）','酉時（17–19 點）','戌時（19–21 點）','亥時（21–23 點）','子時（23–24 點）'];
const now=new Date(),YR=now.getFullYear()+(now.getMonth()===11?1:0);
const B=()=>S.b??={cal:'0',y:'',mo:'1',d:'1',h:'',g:''};
let lib;const load=()=>lib??=new Promise((ok,no)=>{if(window.iztro)return ok();const e=document.createElement('script');e.src='iztro.min.js';e.onload=ok;e.onerror=()=>{lib=null;e.remove();no(Error('load'))};document.body.append(e)});
const opt=(a,v)=>a.map(([k,t])=>`<option value="${k}"${String(v)===String(k)?' selected':''}>${t}</option>`).join('');
function form(){const b=B(),fl=S.m===5;load().catch(()=>{});S.fy??=YR;
mat(`<p class="hint">${fl?'用你的紫微命盤，看某一年的重心和要留意的地方。':'填生日和出生時辰，排出你的紫微命盤。'}</p><div class="bf">
<label for="b-cal">曆法<select id="b-cal">${opt([[0,'國曆'],[1,'農曆'],[2,'農曆閏月']],b.cal)}</select></label>
<label for="b-y">出生年（西元或民國）<input id="b-y" inputmode="numeric" maxlength="4" placeholder="例如 1990 或 79" value="${esc(b.y)}"></label>
<label for="b-mo">月<select id="b-mo">${opt([...Array(12)].map((_,i)=>[i+1,i+1+' 月']),b.mo)}</select></label>
<label for="b-d">日<select id="b-d">${opt([...Array(31)].map((_,i)=>[i+1,i+1+' 日']),b.d)}</select></label>
<label for="b-h">出生時辰<select id="b-h">${opt([['','請選擇'],...HRS.map((t,i)=>[i,t]),['x','不確定']],b.h)}</select></label>
<label for="b-g">性別（決定大限順逆）<select id="b-g">${opt([['','請選擇'],['男','男'],['女','女']],b.g)}</select></label>
${fl?`<label for="b-fy" class="w2">想看哪一年<select id="b-fy">${opt([...Array(16)].map((_,i)=>{const y=now.getFullYear()-3+i;return[y,`${y} 年（民國 ${y-1911} 年）`]}),S.fy)}</select></label>`:''}</div>
<button class="go" id="zw">${fl?'看流年':'排命盤'}</button><p class="hint" id="zmsg" aria-live="polite" style="font-size:15px">生日只留在你自己的瀏覽器裡。</p>`)}
function input(e){const k=e.target.id.slice(2);if(k==='y')e.target.value=e.target.value.replace(/\D/g,'');if(k==='fy')S.fy=+e.target.value;else B()[k]=e.target.value;save()}
const msg=t=>{if($('zmsg'))$('zmsg').textContent=t};
function chart(b){let y=+b.y;if(y<200)y+=1911;if(!b.y||y<1900||y>now.getFullYear())throw Error('出生年要在西元 1900 年到今年之間，也可以填民國年。');
if(b.h==='x')throw Error('紫微斗數要有時辰才排得準。可以查出生證明或問問家人；不確定的話，先用銅錢或測字問事就好。');
if(b.h==='')throw Error('請選出生時辰。');if(!b.g)throw Error('請選性別，大限的順逆會用到。');
const D=window.iztro.astro,s=`${y}-${b.mo}-${b.d}`;let a;
if(b.cal==='0'){const t=new Date(y,b.mo-1,+b.d);if(t.getMonth()!==b.mo-1)throw Error('這個月沒有這一天，再看一下日期。');if(t>new Date())throw Error('這個日期還沒到喔。');a=D.bySolar(s,+b.h,b.g,true,'zh-TW')}
else{const lp=b.cal==='2';try{a=D.byLunar(s,+b.h,b.g,lp,true,'zh-TW')}catch(e){throw Error('農曆沒有這一天，再看一下日期。')}
const r=a.rawDates.lunarDate;if(r.lunarMonth!==+b.mo||r.lunarDay!==+b.d||r.lunarYear!==y)throw Error('農曆這個月沒有這一天，再看一下日期。');if(lp&&!r.isLeap)throw Error('那一年沒有這個閏月，請改選「農曆」。');if(new Date(...a.solarDate.split('-').map((v,i)=>i===1?v-1:+v))>new Date())throw Error('這個日期還沒到喔。')}
return{a,y}}
const main=p=>p.majorStars.map(s=>s.name),idx=(P,n)=>P.findIndex(p=>pn(p.name)===n),opp=i=>(i+6)%12;
const read=(P,i,k)=>{const own=main(P[i]),bo=!own.length,st=bo?main(P[opp(i)]):own;return(bo?'這一宮沒有主星，借對面的星來看。':'')+st.map(n=>STAR[n]?.[k]||'').join('')};
const POS={巳:[1,1],午:[1,2],未:[1,3],申:[1,4],辰:[2,1],酉:[2,4],卯:[3,1],戌:[3,4],寅:[4,1],丑:[4,2],子:[4,3],亥:[4,4]};
function grid(a,h,fl){const y=h.yearly;return`<div class="zp" role="group" aria-label="紫微命盤，點宮位看說明">${a.palaces.map((p,i)=>{const[r,c]=POS[p.earthlyBranch],f=s=>{const k=fl?y.mutagen.indexOf(s.name):-1;return k<0?'':`<em class="f">${HK[k]}</em>`};
return`<button data-p="${i}" style="grid-area:${r}/${c}" class="${p.name==='命宮'?'me':''}${fl&&i===y.index?' fy':''}"><span>${p.majorStars.map(s=>`<b>${s.name}${s.mutagen?`<em>${s.mutagen}</em>`:''}${f(s)}</b>`).join('')||'<i>無主星</i>'}</span><small>${p.minorStars.filter(s=>s.mutagen||f(s)).map(s=>s.name+(s.mutagen?`<em>${s.mutagen}</em>`:'')+f(s)).join(' ')}</small><u>${pn(p.name)}${p.isBodyPalace?'・身':''}</u><small>${fl?'流'+pn(y.palaceNames[i]):p.decadal.range.join('–')+' 歲'}</small></button>`}).join('')}
<div class="mid"><strong>${fl?`${h._y} 流年`:'紫微命盤'}</strong><span>${a.solarDate}</span><span>${a.lunarDate.replace('闰','閏').replace('腊','臘')}</span><span>${a.time}・${a.fiveElementsClass}</span></div></div>`}
function detail(a,h,i,fl){const p=a.palaces[i],n=pn(p.name),k={官祿:1,財帛:2,夫妻:3,福德:4}[n]??0,mi=p.minorStars.filter(s=>MINOR[s.name]),mu=[...p.majorStars,...p.minorStars].filter(s=>s.mutagen);
return`<h3>${n}宮：${PAL[n][0]}</h3><p>${p.majorStars.map(s=>s.name+(s.brightness?`（${s.brightness==='不'?'不得地':s.brightness}）`:'')).join('、')||'沒有主星，參考對面的'+main(a.palaces[opp(i)]).join('、')}</p>${n==='命宮'||k?`<p>${read(a.palaces,i,k)}</p>`:`<p>${(main(p).length?main(p):main(a.palaces[opp(i)])).join('、')}的特質會表現在${PAL[n][0]}這一塊，可以對照命宮的說明來看。</p>`}
${mi.map(s=>`<p>${s.name}：${MINOR[s.name]}。</p>`).join('')}${mu.map(s=>`<p>生年${HUA[s.mutagen][0]}（${s.name}）：${s.mutagen==='忌'?PAL[n][2]:HUA[s.mutagen][1]}</p>`).join('')}<p class="old">大限 ${p.decadal.range.join('–')} 歲走這一宮${fl?`；${h._y} 年是流年${pn(h.yearly.palaceNames[i])}宮`:''}。</p>`.replaceAll('命宮宮','命宮')}
const card=(t,s)=>`<div><h3>${t}</h3><p>${s}</p></div>`;
const iso=d=>`${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`,md=d=>`${d.getMonth()+1}/${d.getDate()}`,add=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
/* 依農曆月初一切出流月 */
function months(a,y){const at=d=>a.horoscope(iso(d)),first=h=>h.lunarDate.endsWith('初一');let d=new Date(y,0,20);for(let i=0;i<34;i++,d=add(d,1)){const l=at(d).lunarDate;if(l.includes('年正月初一'))break}
const out=[];for(let i=0;i<13;i++){const h=at(d);if(i&&h.lunarDate.includes('年正月'))break;const e=first(at(add(d,29)))?add(d,29):add(d,30);out.push({n:h.lunarDate.replace(/^.*年/,'').replace('初一','').replace('闰','閏').replace('腊','臘'),s:d,e:add(e,-1),i:h.monthly.index});d=e}return out}
const TIP={命宮:'整理自己',兄弟:'找同輩幫忙',夫妻:'陪伴另一半',子女:'陪孩子、做作品',財帛:'整理收支',疾厄:'好好休息',遷移:'出門走走',交友:'和朋友聚聚',官祿:'專心衝工作',田宅:'整理家裡',福德:'做喜歡的事',父母:'關心長輩'};
function show(r,fresh=true){const{a,y}=chart(r.b),fl=r.k==='y',P=a.palaces,h=a.horoscope(fl?`${r.y}-7-1`:iso(now));h._y=r.y||now.getFullYear();
if(fl&&r.y<a.rawDates.lunarDate.lunarYear)throw Error('那一年你還沒出生喔，換一年看看。');
const at=n=>idx(P,n),find=s=>P.findIndex(p=>[...p.majorStars,...p.minorStars].some(x=>x.name===s));let body,talk,title,step;
if(!fl){const m=at('命宮'),st=main(P[m]),mm=(st.length?st:main(P[opp(m)])).join('、'),dc=h.decadal,dp=P[dc.index],hua=HK.map(k=>{const i=P.findIndex(p=>[...p.majorStars,...p.minorStars].some(s=>s.mutagen===k));return[k,i]}).filter(x=>x[1]>=0);
title=`紫微命盤：命宮${st.length?'':'借'}${mm}`;step=PAL[pn(P[hua.find(x=>x[0]==='祿')?.[1]??m].name)];step=TIP[pn(P[hua.find(x=>x[0]==='祿')?.[1]??m].name)]+'，從這裡開始最順。';
const c=[['你是怎樣的人',read(P,m,0)],['事業與學業',read(P,at('官祿'),1)],['錢',read(P,at('財帛'),2)],['感情',read(P,at('夫妻'),3)],['內心',read(P,at('福德'),4)],[`${h.age.nominalAge} 虛歲，現在這個大限`,dc.name==='童限'?'還在童限，先好好長大、好好玩，家人的陪伴最重要。':`走在${pn(dp.name)}宮（${dp.decadal.range.join('–')} 歲），這十年的功課在${PAL[pn(dp.name)][0]}。`]];
body=`<div class="two">${c.map(x=>card(...x)).join('')}</div><h3>天生的四個記號</h3><div class="two">${hua.map(([k,i])=>card(`${HUA[k][0]}在${pn(P[i].name)}宮`,k==='忌'?`${PAL[pn(P[i].name)][0]}是你最放在心上的地方。${PAL[pn(P[i].name)][2]}`:HUA[k][1])).join('')}</div>`;
talk=['這是你的紫微命盤，命宮是'+mm+'。',...c.slice(0,5).map(x=>x[0]+'。'+x[1])]}
else{const Y=h.yearly,F=n=>Y.palaceNames.findIndex(x=>pn(x)===n),on=pn(P[Y.index].name),gz=Y.heavenlyStem+Y.earthlyBranch,mu=Y.mutagen.map((s,k)=>[HK[k],s,find(s)]).filter(x=>x[2]>=0),ji=mu.find(x=>x[0]==='忌'),lu=mu.find(x=>x[0]==='祿');
title=`${r.y} ${gz}年流年`;step=lu?`${TIP[pn(P[lu[2]].name)]}，這是今年最順的入口。`:'先把今年最想做的一件事寫下來。';
const c=[['今年的焦點',`流年命宮走到你本命的${on}宮。${PAL[on][1]}`],['事業與學業',read(P,F('官祿'),1)],['錢',read(P,F('財帛'),2)],['感情',read(P,F('夫妻'),3)]],ms=months(a,r.y);
body=`<p class="old">${r.y} 年農曆正月初一（${md(ms[0].s)}）起算，虛歲 ${h.age.nominalAge}。</p><div class="two">${c.map(x=>card(...x)).join('')}</div><h3>今年的四個記號</h3><div class="two">${mu.map(([k,s,i])=>card(`${s}${HUA[k][0]}，在${pn(P[i].name)}宮`,k==='忌'?`${PAL[pn(P[i].name)][0]}要多留心。${PAL[pn(P[i].name)][2]}`:`${PAL[pn(P[i].name)][0]}：${HUA[k][1]}`)).join('')}</div><h3>每個月的小重點</h3><ol class="mo">${ms.map(m=>`<li><b>${m.n}</b><span>${md(m.s)}–${md(m.e)}</span>${TIP[pn(P[m.i].name)]}</li>`).join('')}</ol>`;
talk=[`${r.y}年，${gz}年。`,...c.map(x=>x[0]+'。'+x[1]),lu?`今年比較順的地方，是${PAL[pn(P[lu[2]].name)][0]}。`:'',ji?`要多留心的，是${PAL[pn(P[ji[2]].name)][0]}。${PAL[pn(P[ji[2]].name)][2]}`:''].filter(Boolean)}
const si=fl?h.yearly.index:at('命宮');
render({title,talk:[...talk,'今天可以做的一小步：'+step],say:fl?`${r.y} 年，我們一起慢慢走。`:'這是你的盤，我慢慢說給你聽。',html:`<h2>${title}</h2>${grid(a,h,fl)}<p class="old">紅字是生年四化${fl?'，深色底是流年四化':''}。點任何一宮，看它在說什麼。</p><div class="pd" id="pd">${detail(a,h,si,fl)}</div>${body.replaceAll('命宮宮','命宮')}<p class="step">今天可以做的一小步：${step}</p><p class="old">命盤是認識自己的一種角度，不是定論。各派排法略有不同，這裡農曆年以正月初一換年，未校正真太陽時${y>=1945&&y<=1979?'；民國 34 到 68 年間有些夏天實施過日光節約時間，那段時間出生可能要減一小時':''}。</p>`});
document.querySelector('.zp').onclick=e=>{const b=e.target.closest('button');if(b)$('pd').innerHTML=detail(a,h,+b.dataset.p,fl)};
if(fresh)log({b:{...r.b},k:r.k,y:r.y})}
async function go(){const t=$('zw');t.disabled=true;const o=t.textContent;t.textContent='排盤中…';try{await load();await wait(30);show({b:B(),k:S.m===5?'y':'n',y:S.m===5?+S.fy:undefined})}catch(e){msg(e.message==='load'?'排盤程式沒載入成功，檢查網路後再按一次。':/[一-龥]/.test(e.message)?e.message:'這個日期排不出來，再檢查一次。')}finally{if($('zw')){$('zw').disabled=false;$('zw').textContent=o}}}
return{form,input,go,open:async r=>{try{await load();show(r,false)}catch(e){say('排盤程式沒載入成功，等一下再試。')}},name:r=>r.k==='y'?r.y+' 流年':'紫微命盤',STAR,PAL}};
