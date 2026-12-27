{
const {track,T,HERO,SAY,WEEK,SPEC,KIT,PIC}=SITE,app=document.getElementById('app'),nav=document.getElementById('nav');let clean=null,down=null;const R={ug:'大學部',gr:'研究所'};
const store={get(k,d){try{return JSON.parse(localStorage.getItem('zn2-'+track+'-'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('zn2-'+track+'-'+k,JSON.stringify(v))}catch{}}};
let role=store.get('role',null);if(!R[role])role=null;
const M={d7:'7 天模式',ws:'工作坊模式'};let mode=store.get('mode',null);if(!M[mode])mode=null;
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const clock=m=>`${Math.floor(m/60)}:${String(m%60).padStart(2,'0')}`;
// 工作坊模式：依序排時間，過了 55 分鐘插入一次休息
const slots=w=>{let t=0,rest=false;const o=[];w.time.forEach(([m,a,b])=>{if(!rest&&t>=55){o.push([clock(t),clock(t+=5),'休息','離開螢幕，走一走']);rest=true}o.push([clock(t),clock(t+=m),a,b])});return o};
const copy=async(b,t)=>{const o=b.dataset.o||(b.dataset.o=b.textContent);try{await navigator.clipboard.writeText(t);b.textContent='已複製'}catch{b.textContent='無法複製，請手動選取'}clearTimeout(b.t);b.t=setTimeout(()=>b.textContent=o,1600)};
const pic=n=>`<img src="img/${n}.webp" alt="${PIC[n]}" width="1120" height="630">`;
const table=(H,R)=>`<table class="stack"><thead><tr>${H.map(x=>`<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${R.map(r=>`<tr>${r.map((x,i)=>i?`<td data-l="${H[i]}">${x}</td>`:`<th scope="row">${x}</th>`).join('')}</tr>`).join('')}</tbody></table>`;
const planText=w=>`【${T.name} 第 ${w.week} 週】${w.title}（${R[role]}）
${w.ask}

${M[mode]}
${mode==='ws'?slots(w).map(x=>`${x[0]}–${x[1]}　${x[2]}：${x[3]}`).join('\n'):w.time.map(x=>`第 ${x[3]} 天　${x[1]}（${x[0]} 分鐘）：${x[2]}`).join('\n')}

打包成一個壓縮檔，上傳教學平台
${w.submit[role].concat('AI 使用聲明').map(x=>'□ '+x).join('\n')}`;
const DECL='AI 使用聲明\n工具與日期（Gemini 或 ChatGPT）：\nAI 協助的部分：\n我親手完成或修改的部分：\n我如何驗證 AI 的結果：\n我發現的 AI 錯誤，以及處理方式：\n沒有交給 AI 的資料（個資、研究資料等）：';
// 漫畫速度線
{let s=7,d='';const r=()=>(s=s*16807%2147483647)/2147483647;for(let a=0;a<360;a+=1.6+r()*4.6){const w=.25+r()*1.3,q=30+r()*26,p=(x,m)=>(50+Math.cos(x*Math.PI/180)*m*1.5).toFixed(1)+' '+(50+Math.sin(x*Math.PI/180)*m).toFixed(1);d+='M'+p(a,q)+'L'+p(a-w,90)+'L'+p(a+w,90)+'Z'}document.documentElement.style.setProperty('--lines',`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'><path fill='#0a0a0f' d='${d}'/></svg>`)}")`)}
const cut=()=>{const e=document.getElementById('cut');e.className='';void e.offsetWidth;e.className='on'};
const who=()=>`<section class="lines" id="who"><div class="w"><h2>先選擇你的身分</h2><p>兩種身分的作業、學習單和評分規準不同。之後可以在頁面上方更改，兩邊填的內容會分開保存。</p><div class="who"><button data-role="ug"><b>大學部</b>看懂、改得動、說得清楚。每週交作品、學習單和 2 分鐘說明影片。</button><button data-role="gr"><b>研究所</b>還要論證設計、檢驗證據，並連結自己的研究。每週另有${COURSE[0].id[0]==='s'?'書面分析':'書面報告'}。</button></div></div></section>`;
const how=()=>`<section class="lines" id="who"><div class="w"><h2>再選擇你的進度</h2><p>兩種進度學的內容、要交的東西和截止時間都相同。中途可以更改，填過的答案不會消失。</p><div class="who"><button data-mode="d7"><b>7 天模式</b>每天一小段，每次約 10 到 35 分鐘。適合平日時間零碎，或想多想幾天再修改的人。</button><button data-mode="ws"><b>工作坊模式</b>每週空出一次 2 小時，從頭做到尾，中間休息 5 分鐘。需要請人試用時，要先約好時間。</button></div></div></section>`;
const bindWho=()=>app.querySelectorAll('[data-role]').forEach(b=>b.onclick=()=>{role=b.dataset.role;store.set('role',role);route()});
const bindHow=()=>app.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{mode=b.dataset.mode;store.set('mode',mode);route()});
function home(){
 const top=`<header class="hero"><div class="w g"><div><h1>${T.name}</h1><p style="font-weight:700;font-size:22px;line-height:1.5">${T.ask}</p><p>${T.line}</p><p>線上非同步課程，共 2 週。每週約 2 小時線上學習，另加書面作業時間。可以分 7 天完成，也可以一次做完。</p>${role&&mode?`<div class="acts" style="margin-bottom:22px"><a class="btn main" href="#week1">從第 1 週開始</a><a class="btn" href="#sheet1">打開學習單</a></div>`:''}<p class="say">${SAY.home}</p></div><div class="pic">${pic(HERO)}</div></div></header>`;
 if(!role||!mode){app.innerHTML=top+(role?how():who());bindWho();bindHow();if(role)document.getElementById('who').scrollIntoView();return}
 app.innerHTML=top+`<section class="lines"><div class="w"><h2>第一週做出來，第二週證明它可靠</h2><div class="weeks">${COURSE.map(w=>`<a href="#week${w.week}">${pic(WEEK[w.week-1])}<div><span class="lv">第 ${w.week} 週</span><h3>${w.title}</h3>${w.ask}<br><b>做出：</b>${w.make}</div></a>`).join('')}</div></div></section>
<section class="dark"><div class="w"><h2>${M[mode]}的節奏</h2><ol class="flow">${mode==='ws'?'<li><b>開始前</b>登入 AI 工具，下載教材，約好要幫忙試用的人</li><li><b>前半場</b>先想一題、看教材、寫規格，開始動手做</li><li><b>後半場</b>檢查、請人試用，修一件最重要的事</li><li><b>結束後</b>補完書面報告，打包上傳教學平台</li>':`<li><b>第 1–2 天</b>先想一題、看教材、寫下規格或計畫</li><li><b>第 3–4 天</b>和 AI 一起做，再親手檢查</li><li><b>第 5–6 天</b>請人測試或交換，修一件最重要的事</li><li><b>第 7 天</b>打包成一個壓縮檔，上傳教學平台</li>`}</ol><p style="margin:18px 0 0">可以提早完成，但請依週次繳交，截止時間以教學平台公告為準。老師回饋後，每份作業可以修改重交一次。</p></div></section>
<section class="dots"><div class="w"><h2>${R[role]}每週要交什麼</h2><div class="packs">${COURSE.map(w=>`<div><h3>第 ${w.week} 週</h3><ul>${w.submit[role].concat('AI 使用聲明').map(x=>`<li>${x}</li>`).join('')}</ul><a class="btn main" href="#sheet${w.week}">打開第 ${w.week} 週學習單</a></div>`).join('')}</div></div></section>
<section class="lines"><div class="w"><h2>${R[role]}評量規準</h2>${table(['面向','比重','達標','優秀'],T.rubric[role].map(r=>[r[0],r[1]+'%',r[2],r[3]]))}<p class="small" style="margin-top:12px">第 1 週以完成和回饋為主，第 2 週依規準評定完整成果。比重是建議值，以授課教師公告為準。</p></div></section>
<section><div class="w duo"><div><h2>Gemini 或 ChatGPT，選一個</h2><ul><li>兩個都可以，同一週請用同一個。</li><li>開課前先登入，貼一句提示詞試試。</li><li>每週開一個新對話，提示詞一次貼一句。</li><li>同樣的提示詞，每個人得到的結果不會一樣，請以自己的檢查為準。</li><li>工具不能用時，每週學習單的最後都有替代做法。</li></ul></div><div><h2>說明影片</h2><p>每週錄 2 分鐘。在學習單抽兩題，打開你的作品，邊指邊說明。</p><p>不必露臉，也不必剪接。講不清楚的部分，老師會請你補充一次。</p></div></div></section>
<section class="dots"><div class="w"><h2>先寫規格，再請 AI 動手</h2><p class="soft">改掉範例文字，下方的提示詞就會跟著變。</p><div class="build">${SPEC.map((f,i)=>`<label for="s${i}">${f[0]}<input id="s${i}"></label>`).join('')}</div><pre class="p" id="made"></pre><button class="cp" id="cpm">複製提示詞</button></div></section>
<section class="dark"><div class="w duo"><div><h2>AI 使用約定</h2><ul><li><b>可以用，要說明。</b>繳交作品時附上 AI 使用聲明。</li><li><b>交出來的，要能解釋。</b>用說明影片證明你看得懂。</li><li><b>AI 給的文獻和數字，自己查證。</b>查不到來源就不能使用。</li><li><b>個資和未公開的研究資料，不貼給 AI。</b></li></ul><p class="small soft">這是建議版本，請依學校與系所的規定調整。</p></div><div><h2>聲明範本</h2><pre class="p" style="margin:0">${DECL}</pre><button class="cp" id="cps">複製範本</button></div></div></section>`;
 const v=store.get('spec-'+role,{}),mk=()=>{const g=i=>document.getElementById('s'+i).value.trim()||'＿＿';document.getElementById('made').textContent=`我是${g(0)}。請協助我完成一個作品，目的是：${g(1)}。\n必要功能：${g(2)}。\n規則：${g(3)}。\n驗證方法：${g(4)}。\n這次不做：${g(5)}。\n開始之前，請先列出你的理解、不確定的地方，以及分成哪幾個步驟。等我確認後，一次只做一步。`};
 SPEC.forEach((f,i)=>{const e=document.getElementById('s'+i);e.value=v[i]??(i?f[1]:`修${T.name}的${R[role]}學生`);e.oninput=()=>{v[i]=e.value;store.set('spec-'+role,v);mk()}});mk();
 document.getElementById('cpm').onclick=e=>copy(e.target,document.getElementById('made').textContent);document.getElementById('cps').onclick=e=>copy(e.target,DECL);
}
function week(w){
 const D=DEMOS[w.id],o=COURSE[2-w.week];
 app.innerHTML=`<header class="band"><div class="w g"><div><p class="ask">第 ${w.week} 週　${w.ask}</p><h1>${w.title}</h1><dl class="facts"><div><dt>這週完成</dt><dd>${w.make}</dd></div><div><dt>核心能力</dt><dd>${w.skill}</dd></div><div><dt>準備</dt><dd>${w.bring}</dd></div><div><dt>本週課程包</dt><dd><a href="#sheet${w.week}" style="color:inherit">打開學習單與教材檔</a></dd></div></dl></div><div class="pic">${pic(WEEK[w.week-1])}</div></div></header>
<section class="dots"><div class="w duo"><div><h2>這週的進度</h2><p>${mode==='ws'?`一次完成，含休息共 2 小時 5 分鐘。${w.ws[role]}`:'線上學習共 120 分鐘，分 7 天完成。'}</p><div class="time">${mode==='ws'?slots(w).map((s,k,a)=>`<div><time><b>${s[0]}–${s[1]}</b></time><p class="${s[2]==='休息'?'rest':k===a.length-1?'k':''}"><b>${s[2]}</b><span>${s[3]}</span></p></div>`).join(''):w.time.map((s,k,a)=>`<div><time><b>第 ${s[3]} 天</b>${s[0]} 分鐘</time><p class="${k===a.length-1?'k':''}"><b>${s[1]}</b><span>${s[2]}</span></p></div>`).join('')}</div><button class="cp" id="cpp" style="margin-top:14px">複製本週進度</button></div><div><h2>完成後，你能做到</h2><ul>${w.goals.map(g=>`<li>${g}</li>`).join('')}</ul><p class="say" style="margin:14px 0 34px">${SAY.week[w.week-1]}</p><h2>打包進作業壓縮檔</h2><p>${mode==='ws'?'書面報告可以在工作坊後補完，再':'第 7 天前'}上傳到教學平台，每週一個壓縮檔。</p><ul>${w.submit[role].concat('AI 使用聲明').map(g=>`<li>${g}</li>`).join('')}</ul></div></div></section>
<section class="dark"><div class="w"><h2>${['','先拆解這件作品','先拆解兩件作品','先拆解三件作品'][w.works.length]}</h2><div class="works">${w.works.map(x=>`<a href="${LINK(x[1])}" target="_blank" rel="noopener"><b>${x[0]}</b><span class="small" style="color:#50505c">${x[2]}</span></a>`).join('')}</div></div></section>
<section><div class="w duo"><div><h2>跟著五句提示詞做</h2><p>貼到 Gemini 或 ChatGPT，一次一句。讀懂結果，再貼下一句。</p><ol class="steps">${w.steps.map((s,k)=>`<li><h3>${s[0]}</h3><pre class="p">${esc(s[1])}</pre><button class="cp" data-cp="${k}">複製</button></li>`).join('')}</ol></div><div class="demo"><h2 style="font-size:25px">體驗區：${D.title}</h2><div id="demo"></div></div></div></section>
<section class="lines"><div class="w duo"><div class="lvl" style="display:block"><div class="${role}"><h3 style="font-size:25px">${R[role]}的任務</h3><ul>${w.task[role].map(t=>`<li>${t}</li>`).join('')}</ul><b>延伸提示詞</b><pre class="p">${esc(w.ext[role])}</pre><button class="cp" id="cpx">複製</button></div></div><div><h2>AI 工具不能用時</h2><p>${w.backup}</p><h2 style="margin-top:1.2em">常見卡關</h2><dl class="trap">${w.traps.map(t=>`<dt>${t[0]}</dt><dd>${t[1]}</dd>`).join('')}</dl></div></div></section>
<section><div class="w"><h2>繳交前的四項檢核</h2>${w.check.map((c,k)=>`<label class="ck"><input type="checkbox" data-ck="${k}">${c}</label>`).join('')}<p class="small soft" id="ckm" style="margin-top:8px"></p></div><div class="w nx" style="margin-top:26px"><a class="btn" href="#sheet${w.week}">打開第 ${w.week} 週學習單</a><a class="btn main" href="#week${o.week}">${w.week===1?'前往第 2 週':'回到第 1 週'}</a></div></section>`;
 app.querySelector('#cpp').onclick=e=>copy(e.target,planText(w));app.querySelector('#cpx').onclick=e=>copy(e.target,w.ext[role]);
 app.querySelectorAll('[data-cp]').forEach(b=>b.onclick=()=>copy(b,w.steps[+b.dataset.cp][1]));
 const kk='ck-'+role+w.week,ck=store.get(kk,[]),cm=()=>{const n=ck.filter(Boolean).length;app.querySelector('#ckm').textContent=n===4?'四項都完成了，可以繳交！':`完成 ${n}／4，只記在這台裝置。`};
 app.querySelectorAll('[data-ck]').forEach(b=>{const k=+b.dataset.ck;b.checked=!!ck[k];b.onchange=()=>{ck[k]=b.checked;store.set(kk,ck);cm()}});cm();
 clean=D.run(app.querySelector('#demo'))||null;
}
// 產生不壓縮的 ZIP（影片本來就壓縮過），檔名用 UTF-8
const CRC=Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xEDB88320^n>>>1:n>>>1;return n>>>0});
const makeZip=async L=>{const te=new TextEncoder,out=[],cen=[],seen={};let off=0;const d=new Date,tm=d.getHours()<<11|d.getMinutes()<<5|d.getSeconds()>>1,dt=(d.getFullYear()-1980)<<9|(d.getMonth()+1)<<5|d.getDate();
 for(let[name,file]of L){while(seen[name])name=name.replace(/(\.[^./]*)?$/,'_2$1');seen[name]=1;const nb=te.encode(name);let c=0xFFFFFFFF;
  for(let p=0;p<file.size;p+=4194304){const u=new Uint8Array(await file.slice(p,p+4194304).arrayBuffer());for(let i=0;i<u.length;i++)c=CRC[(c^u[i])&255]^c>>>8}
  c=(c^0xFFFFFFFF)>>>0;const h=new DataView(new ArrayBuffer(26));[20,0x800,0,tm,dt].forEach((v,i)=>h.setUint16(i*2,v,true));h.setUint32(10,c,true);h.setUint32(14,file.size,true);h.setUint32(18,file.size,true);h.setUint16(22,nb.length,true);
  out.push(new Uint8Array([80,75,3,4]),h.buffer,nb,file);const t=new DataView(new ArrayBuffer(14));t.setUint32(10,off,true);cen.push(new Uint8Array([80,75,1,2,20,0]),h.buffer,t.buffer,nb);off+=30+nb.length+file.size}
 const cs=cen.reduce((a,x)=>a+x.byteLength,0),e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,L.length,true);e.setUint16(10,L.length,true);e.setUint32(12,cs,true);e.setUint32(16,off,true);return new Blob([...out,...cen,e.buffer],{type:'application/zip'})};
// 把填好的學習單轉成純文字
const sheetText=(root,w)=>{const val=n=>{if(n.nodeType===3)return n.data;if(n.nodeType!==1||n.tagName==='BUTTON')return'';if(n.type==='checkbox')return n.checked?'☑ ':'☐ ';if(n.dataset.f)return n.value.trim()||'（未填）';if(n.tagName==='BR')return'\n';return[...n.childNodes].map(val).join('')};
 const out=[`${T.name} 第 ${w.week} 週學習單（${R[role]}）：${w.title}`];
 root.querySelectorAll(':scope>*').forEach(e=>{if(e.id==='zip'||e.classList.contains(mode==='ws'?'d7':'ws'))return;if(e.tagName==='TABLE'){const H=[...e.querySelectorAll('thead th')].map(x=>x.textContent);e.querySelectorAll('tbody tr').forEach(r=>out.push([...r.children].map((c,i)=>H[i]+'：'+val(c).trim()).join('｜')))}else if(/^(UL|OL)$/.test(e.tagName))[...e.children].forEach((l,i)=>out.push((e.tagName==='OL'?i+1+'. ':'')+val(l).trim()));else out.push((/^H/.test(e.tagName)?'\n':'')+val(e).trim())});return out.join('\n')};
function sheet(w){
 const kit=KIT[w.week-1];
 app.innerHTML=`<header class="band"><div class="w g"><div><p class="ask">第 ${w.week} 週課程包</p><h1>${w.title}</h1><p style="margin:0">直接在網頁填寫。答案只存在這台裝置的瀏覽器，老師看不到。標示「必填」的部分都要完成。</p></div><div class="pic">${pic(WEEK[w.week-1])}</div></div></header>
<section><div class="w pk"><p class="note"><b>用學校或共用電腦？</b>離開前先複製或下載答案，再按「清空」，下一位使用者才看不到你的內容。</p><h2>教材檔</h2><p>「看效果」會在頁面內執行；要自己修改時，請下載或複製內容，存成同名檔案。</p>${kit.map((k,i)=>`${k[4]?`<label class="ck"><input type="checkbox" data-lock>我已經把分析計畫貼到教學平台討論區，可以打開資料了</label>`:''}<details data-k="${i}"${k[4]?' hidden':''}><summary>${k[0]}</summary><div><p>${k[2]}</p><div class="acts" style="margin:0 0 14px"><button data-dl hidden>下載檔案</button><button data-cc>複製內容</button>${k[1].endsWith('.html')?'<button data-run>看效果</button>':''}</div><div data-fr></div><pre class="src">載入中…</pre></div></details>`).join('')}</div><div class="w pk" id="pk">${PACKS[w.id][role]}</div></section>
<div class="bar"><div class="w"><p class="small" id="st"></p><button id="wipe">清空</button><button id="txt" hidden>下載文字檔</button><button class="main" id="all">複製全部答案</button></div></div>`;
 const pk=app.querySelector('#pk'),st=app.querySelector('#st'),key='sheet-'+role+w.week,v=store.get(key,{}),F=[...pk.querySelectorAll('[data-f]')];
 pk.querySelectorAll('table').forEach(t=>t.classList.add('stack'));
 const fit=e=>{if(e.tagName==='TEXTAREA'){e.style.height='auto';e.style.height=e.scrollHeight+(e.offsetHeight-e.clientHeight)+'px'}},count=()=>{const n=F.filter(e=>e.type==='checkbox'?0:e.value.trim()).length,a=F.filter(e=>e.type!=='checkbox').length;st.textContent=`已填 ${n}／${a} 格，自動存在這台裝置`};
 F.forEach(e=>{const k=e.dataset.f;if(e.type==='checkbox')e.checked=!!v[k];else e.value=v[k]||'';e.oninput=()=>{v[k]=e.type==='checkbox'?e.checked:e.value;store.set(key,v);fit(e);count()};fit(e)});count();
 app.querySelector('#all').onclick=e=>copy(e.target,sheetText(pk,w));
 const dq=pk.querySelector('#draw'),dw=()=>{dq.innerHTML=v.q?`<ol>${v.q.map(i=>`<li>${esc(w.q[i])}</li>`).join('')}</ol>`:'<button class="main">抽我的兩題</button>';if(!v.q)dq.firstChild.onclick=()=>{const a=Math.floor(Math.random()*5);v.q=[a,(a+1+Math.floor(Math.random()*4))%5];store.set(key,v);dw()}};dw();
 const lk=app.querySelector('[data-lock]');if(lk){const d=lk.parentNode.nextElementSibling;lk.checked=!!v.plan;d.hidden=!v.plan;lk.onchange=()=>{v.plan=lk.checked;store.set(key,v);d.hidden=!v.plan}}
 const tb=app.querySelector('#txt');tb.hidden=!down;tb.onclick=async()=>{try{await down.save({filename:`${T.name}_第${w.week}週_${R[role]}學習單.txt`,data:sheetText(pk,w)})}catch{}};
 // 作業壓縮檔：把每一項選到的檔案和學習單放進同一個 ZIP
 const zb=pk.querySelector('#zip'),items=w.submit[role].filter(x=>!x.startsWith('學習單')),dir=x=>/\.html/.test(x)?'作品':/影片/.test(x)?'說明影片':'書面資料';
 zb.innerHTML=`<h3>打包作業壓縮檔</h3><div data-zip${down?'':' hidden'}><p>選好檔案後按「打包」。學習單和 AI 使用聲明會自動放進去。檔案只在這台裝置處理，不會傳到別的地方。</p>${items.map((x,i)=>`<label class="fl">${x}<input type="file" multiple data-z="${i}"></label>`).join('')}<label class="fl">學號（只用在檔名，不會保存）<input type="text" id="sid" autocomplete="off"></label><button class="main" id="mk">打包</button><p class="msg" id="zm" aria-live="polite" hidden></p></div><details><summary>自己動手打包</summary><div><ol><li>開一個資料夾，命名為「學號_${T.name}_第${w.week}週」。</li><li>放進上面勾選的檔案。學習單請按「複製全部答案」，貼到文字檔後一起放入；用紙本填寫的，請拍照或掃描。</li><li>在資料夾上按右鍵，選擇壓縮成 ZIP。</li><li>打開壓縮檔檢查一次，再上傳到教學平台。</li></ol></div></details><p class="small" style="margin-top:12px">影片太大、教學平台收不下時，把影片連結寫在「影片檔名或連結」，並確認老師打得開。</p>`;
 let warned='';zb.querySelector('#mk').onclick=async e=>{const b=e.target,zm=zb.querySelector('#zm'),say=t=>{zm.hidden=false;zm.textContent=t},id=zb.querySelector('#sid').value.trim().replace(/[^\p{L}\p{N}_-]/gu,'');
  if(!id)return say('請先填學號，壓縮檔會用它命名。');
  const L=[];zb.querySelectorAll('[data-z]').forEach(i=>[...i.files].forEach(f=>L.push([dir(items[i.dataset.z])+'/'+f.name,f])));
  const miss=[...zb.querySelectorAll('[data-z]')].filter(i=>!i.files.length).map(i=>items[i.dataset.z]),blank=F.filter(x=>x.type!=='checkbox'&&!x.value.trim()).length,sig=miss.join()+blank;
  if((miss.length||blank)&&warned!==sig){warned=sig;return say(`${miss.length?`還沒選檔案：${miss.join('、')}。`:''}${blank?`學習單還有 ${blank} 格沒填。`:''}補齊後再按「打包」；確定要這樣交，就再按一次。`)}
  b.disabled=true;say('打包中，影片較大時需要等一下……');
  try{const z=await makeZip([['學習單.txt',new Blob(['\ufeff'+sheetText(pk,w)])],...L]),n=`${id}_${T.name}_第${w.week}週.zip`;await down.save({filename:n,data:z});say(`已產生「${n}」。打開檢查一次，再上傳到教學平台。`)}catch(x){say(x?.code==='declined'?'你取消了儲存。需要時再按一次「打包」。':'這裡無法產生壓縮檔，請用下面「自己動手打包」的方法。')}b.disabled=false};
 let sure=0;app.querySelector('#wipe').onclick=e=>{const b=e.target;if(!sure){sure=1;b.textContent='再按一次就清空';setTimeout(()=>{sure=0;b.textContent='清空'},3000);return}sure=0;b.textContent='清空';F.forEach(x=>{x.type==='checkbox'?x.checked=false:x.value='';fit(x)});zb.querySelectorAll('input').forEach(x=>x.value='');zb.querySelector('#zm').hidden=true;for(const k in v)delete v[k];store.set(key,v);dw();if(lk){lk.checked=false;lk.onchange()}count()};
 app.querySelectorAll('details[data-k]').forEach(d=>{const k=kit[+d.dataset.k],url='kit/'+k[1];let txt=null;const get=async()=>txt??(txt=await(await fetch(url)).text()),pre=d.querySelector('pre');
  d.ontoggle=()=>d.open&&get().then(t=>pre.textContent=k[3]?t.replace(/\n$/,'').split('\n').map((l,i)=>String(i+1).padStart(2)+'  '+l).join('\n'):t.replace(/^\ufeff/,''),()=>pre.textContent='檔案載入失敗，請重新整理頁面。');
  d.querySelector('[data-cc]').onclick=async e=>copy(e.target,(await get()).replace(/^\ufeff/,''));
  const dl=d.querySelector('[data-dl]');if(down)dl.hidden=false;dl.onclick=async()=>{try{await down.save({filename:k[0],data:await get()})}catch{}};
  const r=d.querySelector('[data-run]');if(r)r.onclick=()=>{const f=d.querySelector('[data-fr]');if(f.firstChild){f.textContent='';r.textContent='看效果'}else{f.innerHTML=`<iframe src="${url}" title="${esc(k[0])}" style="margin-bottom:14px"></iframe>`;r.textContent='關閉'}}});
}
let first=true;
const route=()=>{if(clean){clean();clean=null}const k=location.hash.slice(1),m=/^(week|sheet)([12])$/.exec(k),w=m&&role&&mode&&COURSE[m[2]-1];document.body.dataset.mode=mode||'';
 nav.innerHTML=[['home','課程總覽'],['week1','第 1 週'],['sheet1','第 1 週學習單'],['week2','第 2 週'],['sheet2','第 2 週學習單']].map(x=>`<a href="#${x[0]}"${(m?k:'home')===x[0]?' aria-current="page"':''}>${x[1]}</a>`).join('');
 const set=document.getElementById('set'),pick=(n,O,c)=>`<label>${n}<select data-s="${n}">${Object.keys(O).map(r=>`<option value="${r}"${r===c?' selected':''}>${O[r]}</option>`).join('')}</select></label>`;set.hidden=!role||!mode;
 set.innerHTML=set.hidden?'':`<div class="w">${pick('身分',R,role)}${pick('進度',M,mode)}</div>`;
 set.querySelectorAll('select').forEach(e=>e.onchange=()=>{const y=scrollY;if(e.dataset.s==='身分'){role=e.value;store.set('role',role)}else{mode=e.value;store.set('mode',mode)}route();scrollTo(0,y)});
 if(!first)cut();first=false;m&&!w?(app.innerHTML=role?how():who(),bindWho(),bindHow()):!m?home():m[1]==='week'?week(w):sheet(w);scrollTo(0,0);const c=nav.querySelector('[aria-current]');nav.scrollLeft=c.offsetLeft-nav.clientWidth/2+c.offsetWidth/2};
addEventListener('hashchange',route);route();
// 一般網站：直接由瀏覽器下載
if(!window.claude){down={save:async({filename,data})=>{const u=URL.createObjectURL(data instanceof Blob?data:new Blob([data])),a=document.createElement('a');a.href=u;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000)}};document.querySelectorAll('[data-dl],#txt,[data-zip]').forEach(b=>b.hidden=false)}
window.claude?.use?.('downloads').then(d=>{if(d){down=d;document.querySelectorAll('[data-dl],#txt,[data-zip]').forEach(b=>b.hidden=false)}},()=>{});
}
