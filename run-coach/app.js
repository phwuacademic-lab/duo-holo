{
const $=i=>document.getElementById(i),now=()=>performance.now()/1000,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const store={get(k,d){try{return JSON.parse(localStorage.getItem('zrun-'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('zrun-'+k,JSON.stringify(v))}catch{}}};
const SL=[['easy','輕鬆跑','#12edf4'],['mid','中速跑','#ffffff'],['fast','快速跑','#ff3b43']],NAME=Object.fromEntries(SL.map(s=>[s[0],s[1]])),COL=Object.fromEntries(SL.map(s=>[s[0],s[2]]));
const S={clips:{},res:[],cur:0,mins:store.get('mins',10),feel:new Set(),run:0,demo:false,coach:null};
const show=id=>{for(const k of['home','proc','res','run'])$(k).hidden=k!==id;if(id!=='run')scrollTo(0,0)};
const pace=s=>{const t=Math.round(s);return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')};

/* ---------- 首頁 ---------- */
$('ht').value=store.get('ht',175);$('ht').onchange=()=>{const v=Math.max(100,Math.min(220,+$('ht').value||170));$('ht').value=v;store.set('ht',v)};
function paintSlots(){$('slots').innerHTML=SL.map(([k,n,c])=>{const x=S.clips[k];return`<div class="slot" style="--c:${c}">${x?.th?`<img class="th" src="${x.th}" alt="${n}影片縮圖">`:`<div class="th">${n[0]}</div>`}<div><b>${n}</b><div class="r"><label class="pick">${x?'換一段':'選影片'}<input type="file" accept="video/*" id="f-${k}" data-k="${k}" aria-label="選${n}影片"></label>${x?`<select id="s-${k}" data-s="${k}" aria-label="${n}影片倍速">${[[1,'正常速度'],[2,'慢動作 2 倍'],[4,'慢動作 4 倍'],[8,'慢動作 8 倍']].map(([v,t])=>`<option value="${v}"${x.slow===v?' selected':''}>${t}</option>`).join('')}</select>`:''}</div></div></div>`}).join('');
 const n=Object.keys(S.clips).length;$('bGo').disabled=!n;$('bGo').textContent=n?`開始分析 ${n} 段影片`:'先放一段影片'}
$('slots').onchange=async e=>{const k=e.target.dataset.k,s=e.target.dataset.s;if(s){S.clips[s].slow=+e.target.value;return}const f=e.target.files?.[0];if(!k||!f)return;
 if(S.clips[k])URL.revokeObjectURL(S.clips[k].url);const c=S.clips[k]={url:URL.createObjectURL(f),slow:1};paintSlots();try{await open(c);await seek(Math.min(.4,c.dur/2));const t=document.createElement('canvas');t.width=t.height=168;const r=Math.max(168/c.W,168/c.H);t.getContext('2d').drawImage(V,84-c.W*r/2,84-c.H*r/2,c.W*r,c.H*r);c.th=t.toDataURL('image/jpeg',.7)}catch{}paintSlots()};
function paintLog(){const L=store.get('log',[]);$('logs').innerHTML=L.length?L.slice(-6).reverse().map(x=>`<p><span>${x.d}　${x.type==='run'?`陪跑 ${x.min} 分，${x.bpm} 步`:`${x.name} 分析`}</span><span>${x.type==='run'?(x.rpe||''):`步頻 ${x.cad}，腳超前 ${x.over} 公分`}</span></p>`).join(''):'<p>還沒有紀錄。第一段影片就是你的起點。</p>'}
const today=()=>{const d=new Date();return d.getMonth()+1+'/'+d.getDate()};
const log=x=>{const L=store.get('log',[]);L.push({d:today(),...x});store.set('log',L.slice(-60));paintLog()};

/* ---------- 影片與骨架 ---------- */
const V=$('v');let curUrl='';
async function open(c){if(curUrl!==c.url){V.pause();curUrl=c.url;const p=new Promise((r,j)=>{V.onloadeddata=r;V.onerror=()=>j(Error('這支影片打不開，請換一支，或先在手機裡存成一般影片。'));setTimeout(()=>j(Error('影片讀取太久，請換一支短一點的。')),25000)});V.src=c.url;V.load();await p;try{await Promise.race([V.play(),new Promise(r=>setTimeout(r,800))])}catch{}V.pause()}
 c.W=V.videoWidth;c.H=V.videoHeight;c.dur=V.duration;if(!c.W||!isFinite(c.dur)||c.dur<.5)throw Error('讀不到影片內容，請換一支。')}
const seek=t=>new Promise(r=>{let d=0;const f=()=>{if(d)return;d=1;V.removeEventListener('seeked',f);r()};if(Math.abs(V.currentTime-t)<1e-4&&!V.seeking)return f();V.addEventListener('seeked',f);setTimeout(f,2500);V.currentTime=t});
let mpP=null,stamp=0;
async function bytes(u,cb){const r=await fetch(u);if(!r.ok)throw Error('骨架模型下載失敗，請檢查網路再試一次。');if(!r.body)return new Uint8Array(await r.arrayBuffer());const d=r.body.getReader(),p=[];let n=0;for(;;){const{done,value}=await d.read();if(done)break;p.push(value);n+=value.length;cb(n)}const o=new Uint8Array(n);let i=0;for(const x of p){o.set(x,i);i+=x.length}return o}
function model(cb){return mpP||(mpP=(async()=>{const b=new URL('mp/',document.baseURI).href,lib=await import(b+'vision_bundle.js'),m=await bytes('https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_full/float16/1/pose_landmarker_full.task',n=>cb(n/9.4e6));
 const mk=d=>lib.PoseLandmarker.createFromOptions({wasmLoaderPath:b+'vision_wasm_internal.js',wasmBinaryPath:b+'vision_wasm_internal.wasm'},{baseOptions:{modelAssetBuffer:m.slice(),delegate:d},runningMode:'VIDEO',numPoses:1,minPoseDetectionConfidence:.4,minPosePresenceConfidence:.4,minTrackingConfidence:.4});
 try{return await mk('GPU')}catch{return await mk('CPU')}})().catch(e=>{mpP=null;throw e}))}
const E_=[[11,12],[23,24],[11,23],[12,24],[11,13],[13,15],[12,14],[14,16],[23,25],[25,27],[24,26],[26,28],[27,29],[29,31],[27,31],[28,30],[30,32],[28,32]];
function bones(x,P,lw,cl='#12edf4',cr='#ff3b43'){x.lineCap='round';x.lineJoin='round';for(const pass of[0,1])for(const[a,b]of E_){x.strokeStyle=pass?(a%2&&b%2?cl:a%2||b%2?'#fff':cr):'#0a0a0f';x.lineWidth=pass?lw:lw*2;x.beginPath();x.moveTo(P[a][0],P[a][1]);x.lineTo(P[b][0],P[b][1]);x.stroke()}}
let job=0;
async function analyzeAll(){const me=++job,ks=SL.map(s=>s[0]).filter(k=>S.clips[k]),C=$('pc'),x=C.getContext('2d'),bar=p=>$('pb').style.width=Math.min(100,p*100)+'%',msg=t=>$('pm').textContent=t;
 stopPlay();show('proc');$('perr').hidden=true;$('pt').textContent='我來看看';$('pBack').textContent='取消，回首頁';bar(0);msg('準備骨架模型，第一次會久一點');S.res=[];S.demo=false;const errs=[];
 const fail=m=>{$('pt').textContent='這段看不出來';$('perr').textContent=m;$('perr').hidden=false;$('pBack').textContent='回首頁再試';msg('')};
 let L;try{L=await model(p=>{if(me===job){bar(p);msg(`下載骨架模型 ${Math.min(99,Math.round(p*100))}%`)}})}catch(e){if(me===job)fail(e.message||'骨架模型載入失敗。');return}
 for(const[ci,k]of ks.entries()){if(me!==job)return;const c=S.clips[k];try{await open(c);
  const r=Math.min(1,1280/Math.max(c.W,c.H));C.width=Math.round(c.W*r);C.height=Math.round(c.H*r);
  const det=(ms)=>{stamp+=Math.max(1,ms);return L.detectForVideo(C,stamp)},grab=async t=>{await seek(Math.min(t,c.dur-.01));x.drawImage(V,0,0,C.width,C.height)};
  /* 長影片先粗看一遍，找人最完整的一段 */
  const len=Math.min(c.dur,5*c.slow);let t0=0;if(c.dur>len*1.3){const n=Math.min(48,Math.ceil(c.dur*2)),ok=[];for(let i=0;i<n;i++){if(me!==job)return;const t=c.dur*i/n;await grab(t);const p=det(900).landmarks[0];ok.push([t,p&&[11,12,23,24,27,28].every(j=>p[j].x>.02&&p[j].x<.98&&p[j].y<1)?1:0]);bar(i/n);msg(`${NAME[k]}：找出你在畫面裡的時候`)}
   let best=-1;for(const[t]of ok){if(t+len>c.dur+.3)break;const s=ok.reduce((a,o)=>a+(o[0]>=t&&o[0]<t+len?o[1]:0),0);if(s>best){best=s;t0=t}}t0=Math.min(t0,Math.max(0,c.dur-len))}
  const fps=50/c.slow,n=Math.max(2,Math.floor(Math.min(len,c.dur-t0)*fps)),fr=[];stamp+=2000;
  for(let i=0;i<n;i++){if(me!==job)return;const ft=t0+i/fps;await grab(ft);const p=det(20).landmarks[0];const img=p?p.map(q=>[q.x*c.W,q.y*c.H,q.visibility??1]):null;fr.push({t:i/50,ft,i,img});if(img)bones(x,img.map(q=>[q[0]*r,q[1]*r]),Math.max(3,C.width/220));bar((i+1)/n);msg(`${NAME[k]}：第 ${i+1} 格，共 ${n} 格`);if(i%6===5)await new Promise(r=>setTimeout(r))}
  const g=Gait.analyze(fr,{height:+$('ht').value||170,W:c.W,H:c.H});S.res.push({k,clip:c,fr,...g,seen:fr.map(f=>f.img?f:null)})}catch(e){errs.push(NAME[k]+'：'+(e.message||'分析失敗'))}}
 if(me!==job)return;if(!S.res.length)return fail(errs.join('\n'));
 for(const r of S.res)log({type:'form',name:NAME[r.k],cad:Math.round(r.M.cad),over:Math.round(r.M.over)});present(errs)}

/* ---------- 示範：用步態模型算出三種速度的骨架 ---------- */
function synth(k,o){const H=420,W=960,Y=500,fr=[],ip=(t,a)=>{t=((t%1)+1)%1;for(let i=0;i<a.length-1;i++)if(t<=a[i+1][0]){const[x,y]=a[i],[X,Z]=a[i+1],u=(t-x)/(X-x);return y+(Z-y)*(.5-Math.cos(u*Math.PI)/2)}return a[0][1]},R=Math.PI/180;
 const hipA=[[0,o.reach],[.36,-24],[.45,-22],[.82,o.reach+12],[1,o.reach]],kn=[[0,o.kn],[.14,38],[.34,20],[.62,o.heel],[.84,52],[1,o.kn]];const st=o.cad/120,raw=[];
 for(let i=0;i<175;i++){const t=i/50,ph=t*st,leg=p=>{const h=ip(p,hipA)*R,z=h-ip(p,kn)*R,K=[Math.sin(h)*.245*H,Math.cos(h)*.245*H],A=[K[0]+Math.sin(z)*.246*H,K[1]+Math.cos(z)*.246*H],stn=((p%1)+1)%1,fa=(stn<.06?12*(1-stn/.06):stn<.2?0:stn<.4?-(stn-.2)*220:ip(p,[[0,12],[.4,-44],[.6,-60],[.85,-5],[1,12]]))*R,c=Math.cos(fa),s=Math.sin(fa),f=(a,b)=>[A[0]+a*c*H+b*s*H,A[1]-a*s*H+b*c*H];return{K,A,he:f(-.035,.038),to:f(.105,.038)}};
  const a=leg(ph),b=leg(ph+.5),lo=Math.max(a.he[1],a.to[1],b.he[1],b.to[1]),hop=(1-Math.cos((ph*2-.05)*2*Math.PI))/2;raw.push({t,a,b,lo,hop,ph})}
 const base=Gait.med(raw.map(r=>r.lo));for(const{t,a,b,hop,ph}of raw){const hx=W/2,hy=Y-base-(hop-.5)*o.osc/170*H,tr=o.trunk*R,sh=[hx+Math.sin(tr)*.288*H,hy-Math.cos(tr)*.288*H],P=Array(33).fill(0).map(()=>[sh[0]+Math.sin(tr)*50,sh[1]-58,1]);P[0][0]+=14;
  const arm=(p,z)=>{const u=(-6-Math.cos(p*2*Math.PI)*34)*R,f=u+o.el*R,e=[sh[0]+z+Math.sin(u)*.17*H,sh[1]+Math.cos(u)*.17*H];return[e,[e[0]+Math.sin(f)*.15*H,e[1]+Math.cos(f)*.15*H]]};
  for(const[l,s,z,p]of[[a,'L',-4,ph],[b,'R',4,ph+.5]]){const D=Gait.SD[s],put=(i,q)=>P[i]=[hx+z+q[0],hy+q[1],1],[e,w]=arm(p+.0,z);P[D.sh]=[sh[0]+z,sh[1],1];P[D.el]=[...e,1];P[D.wr]=[...w,1];put(D.hip,[0,0]);put(D.kn,l.K);put(D.an,l.A);put(D.he,l.he);put(D.to,l.to)}
  fr.push({t,ft:t,i:fr.length,img:P})}
 const g=Gait.analyze(fr,{height:175,W,H:540});g.M.mps=1000/o.pace;g.M.pace=o.pace;g.M.step=g.M.mps/g.M.cad*6000;return{k,clip:{W,H:540,dur:3.5,slow:1,demo:true},fr,...g}}
function demo(){stopPlay();job++;S.demo=true;S.res=[synth('easy',{cad:162,reach:31,kn:10,heel:78,osc:9.5,trunk:4,el:88,pace:350}),synth('mid',{cad:172,reach:30,kn:14,heel:94,osc:9,trunk:6,el:92,pace:290}),synth('fast',{cad:184,reach:29,kn:18,heel:110,osc:8,trunk:8,el:95,pace:240})];present([])}

/* ---------- 教練判斷：只給一個重點 ---------- */
const FOCUS={
 over:{t:'腳別伸那麼前面',cue:'腳落在身體下面',why:m=>`你著地時，腳踝大約在髖部前面 ${Math.round(m.over)} 公分，小腿還往前斜 ${Math.round(m.shin)} 度。腳伸太前面，每一步都像輕踩煞車，膝蓋和小腿要多扛。`,how:'不用刻意縮腳。拍子快一點點、步子小一點點，腳自然會落回身體下面。',say:['腳落在身體下面。','步子小一點，輕輕踩。','想像地板很燙，快踩快離開。'],up:1.05},
 cad:{t:'步子碎一點點',cue:'輕、快、小步',why:m=>`你每分鐘大約 ${Math.round(m.cad)} 步，這個速度算偏慢，每一步都跨得比較大。`,how:'先加 5% 就好。速度不變，只讓腳步更密。',say:['速度不變，腳步密一點。','跟著拍子，輕輕踩。','小步，不是用力跑。'],up:1.05},
 osc:{t:'少往上跳，多往前走',cue:'頭頂有天花板',why:m=>`你每一步大約上下起伏 ${m.osc.toFixed(0)} 公分。往上跳的力氣，沒有帶你往前。`,how:'想像頭頂有一片矮天花板，用輕快的小步滑過去。',say:['頭頂有天花板，別撞到。','往前滑，不要往上彈。','腳步聲小一點。'],up:1.04},
 back:{t:'身體跟著腳往前',cue:'從腳踝開始前傾',why:m=>`你的上半身平均只前傾 ${Math.round(m.trunk)} 度，幾乎直立或往後。腳容易跑到身體前面去。`,how:'從腳踝整個人微微往前倒，不是彎腰。眼睛看前面 20 公尺。',say:['整個人一起往前倒一點。','不要彎腰，胸口打開。','眼睛看前面。'],up:1.02},
 fold:{t:'別彎腰跑',cue:'胸口打開，站高',why:m=>`你的上半身平均前傾 ${Math.round(m.trunk)} 度，比較像彎腰。下背會累，腿也抬不順。`,how:'想像有人把你頭頂往上拉，從腳踝前傾就好。',say:['站高一點，胸口打開。','頭頂往上拉。','肩膀放鬆，別往前縮。'],up:1},
 ok:{t:'跑姿很順，維持住',cue:'輕鬆跑，能講話',why:m=>`步頻約 ${Math.round(m.cad)} 步，落腳和前傾都在常見範圍。現在不用改動作。`,how:'把這個節奏跑熟，慢慢加時間。動作沒問題時，硬改反而容易受傷。',say:['這樣很好，維持住。','肩膀放鬆。','講句話給我聽，會喘就放慢。'],up:1}};
function judge(m){const H=(+$('ht').value||170)/170,z=[['over',m.shin>7&&m.over>24*H?(m.shin-7)/5+(m.over/H-24)/8+.6:0],['cad',m.cad<165?(165-m.cad)/10:0],['osc',m.osc>10.5*H?(m.osc/H-10.5)/2:0],['back',m.trunk<2?(2-m.trunk)/3+.3:0],['fold',m.trunk>16?(m.trunk-16)/4+.3:0]].filter(a=>a[1]>.25).sort((a,b)=>b[1]-a[1]);return z[0]||['ok',0]}
function coach(){let b=null;for(const r of S.res){const[j,w]=judge(r.M),s=w*(r.k==='easy'?1.25:1);if(!b||s>b.s)b={j,s,r}}const f=FOCUS[b.j],e=S.res.find(r=>r.k==='easy')||b.r,bpm=Math.max(140,Math.min(190,Math.round(e.M.cad*f.up)));S.coach={...b,f,bpm,base:Math.round(Math.max(130,Math.min(200,e.M.cad)))}}

const ROWS=[['cad','步頻',v=>Math.round(v)+'',' 步／分','a','速度越快通常越高，輕鬆跑常見 160 到 180。',m=>m.cad<165],
['over','著地時腳踝超前髖部',v=>Math.round(v)+'',' 公分','b','越小代表煞車越少。跟小腿角度一起看才準。',m=>judge(m)[0]==='over'],
['shin','著地時小腿往前斜',v=>Math.round(v)+'','°','b','接近 0 到 7 度最省力，負值是膝蓋已經在腳踝前面。',m=>m.shin>7],
['knee','著地時膝蓋彎曲',v=>Math.round(v)+'','°','b','大約 10 到 25 度，太直比較難吸震。',m=>m.knee<8],
['trunk','上半身前傾',v=>Math.round(v)+'','°','b','大約 3 到 12 度，從腳踝傾，不是彎腰。',m=>m.trunk<2||m.trunk>16],
['osc','身體上下起伏',v=>v.toFixed(1),' 公分','b','多數人約 6 到 10 公分。',m=>m.osc>10.5*(+$('ht').value||170)/170],
['elbow','手肘角度',v=>Math.round(v)+'','°','b','90 度上下最常見，放鬆比角度重要。',()=>false],
['pace','配速',pace,' 分／公里','b','手機固定不動、跑過畫面才算得出來。',()=>false],
['step','每一步跨多遠',v=>Math.round(v)+'',' 公分','b','速度除以步頻。先求穩，再求大。',()=>false]];
const FEEL=[['none','很輕鬆'],['puff','很喘'],['knee','膝蓋前面不舒服'],['shin','小腿前側緊'],['calf','小腿肚緊'],['ham','大腿後面緊'],['back','下背痠'],['sho','肩膀緊']];
function bodyTalk(){const F=S.feel,j=S.coach.j,o=[];if(!F.size)return'選了之後，我把感覺和數字放在一起看。';
 const br=j==='over'||j==='cad';
 if(F.has('knee'))o.push(br?'膝蓋的感覺和影片對得上：腳落太前面或步子太大，膝蓋前面比較吃力。今天照新拍子跑，量減一半。':'影片沒看到明顯煞車，膝蓋可能和跑量或鞋子有關。先減量觀察。');
 if(F.has('shin'))o.push(br?'小腿前側緊，常和腳尖用力翹起、腳伸太前面一起出現。步子縮小，落腳放輕。':'小腿前側緊，先檢查最近是不是突然加量。');
 if(F.has('calf'))o.push('小腿肚緊時，先別再加步頻，也不要刻意用前腳掌跑。拍子我幫你調回原本的。');
 if(F.has('ham'))o.push('大腿後面緊，先不跑快的，暖身多走兩分鐘。');
 if(F.has('back'))o.push(j==='fold'||j==='back'?'下背痠和上半身角度對得上，先把身體站高。':'下背痠時，跑 10 分鐘就好，注意別彎腰。');
 if(F.has('sho'))o.push('肩膀緊，跑的時候每兩分鐘甩甩手。我會提醒你。');
 if(F.has('puff'))o.push('很喘就先慢下來。能講完一句話的速度，才適合練動作。');
 if(F.has('none')&&F.size===1)o.push(j==='ok'?'感覺輕鬆，數字也順。可以慢慢加時間。':'感覺輕鬆很好，趁不累的時候改動作最有效。');
 if(['knee','shin','calf','ham','back'].some(k=>F.has(k)))o.push('如果是刺痛，或休息幾天還在痛，先停跑，找醫師或物理治療師看。');return o.join('')}
const target=()=>S.coach?(S.feel.has('calf')?S.coach.base:S.coach.bpm):172;
function plan(min){const c=S.coach,b=c?.base||172,t=target(),p=[['走路暖身',60,0]];let L=min*60-120;if(!c||t===b){p.push(['輕鬆跑',L,t])}else{const n=Math.max(2,Math.round(L/150)),u=L/n;for(let i=0;i<n;i++){p.push(['照新拍子跑',Math.round(u*.6),t]);p.push(['照原本跑',Math.round(u*.4),b])}}p.push(['走路緩和',60,0]);return p}
function paintPlan(){const P=plan(S.mins),c=S.coach,t=target();$('mins').innerHTML=[6,10,20,30].map(m=>`<button data-m="${m}" aria-pressed="${m===S.mins}">${m} 分</button>`).join('');$('plan').innerHTML=P.map(p=>`<i class="${p[2]===t?'on':''}" style="flex:${p[1]}"></i>`).join('');
 $('pl').textContent=t!==c.base?`青色段跟 ${t} 步的拍子，灰色段回到你原本的 ${c.base} 步，頭尾各走一分鐘。輪流跑，身體比較記得住。`:`頭尾各走一分鐘，中間用 ${t} 步的拍子輕鬆跑。`}
function present(errs){coach();const c=S.coach,m=c.r.M;S.feel.clear();S.cur=S.res.indexOf(c.r);show('res');
 $('t1').textContent=c.f.t;$('t2').textContent=(S.demo?'示範數據。':'')+(S.res.length>1&&c.j!=='ok'?`最明顯的是${NAME[c.r.k]}這段。`:'')+c.f.why(m);$('t3').textContent=c.f.how;
 const w=[...errs,...S.res.flatMap(r=>r.warn.map(x=>NAME[r.k]+'：'+x))];$('warn').hidden=!w.length;$('warn').textContent=w.join('。');
 $('ms').innerHTML=ROWS.filter(r=>S.res.some(x=>x.M[r[0]]!=null)).map(([k,n,f,u,t,tip,bad])=>`<div class="m"><div class="h"><h3>${n}</h3><span class="tag ${t}">${t==='a'?'量到的':'推估的'}</span></div><div class="vs">${S.res.map(r=>r.M[k]==null?'':`<div class="${bad(r.M)?'bad':''}" style="--c:${COL[r.k]}"><small>${NAME[r.k]}</small><b>${f(r.M[k])}</b>${u}</div>`).join('')}</div><p class="s">${tip}</p></div>`).join('');
 $('key').innerHTML=S.res.map(r=>`<span><i style="background:${r.k==='mid'?'#0a0a0f;outline:1px solid #fff':COL[r.k]}"></i>${NAME[r.k]}</span>`).join('');$('ovT').textContent=S.res.length>1?'疊在一起看':'你的一個步伐';
 $('feel').innerHTML=FEEL.map(([k,t])=>`<button data-f="${k}" aria-pressed="false">${t}</button>`).join('');$('body').textContent=bodyTalk();paintPlan();pickClip(S.cur)}
$('feel').onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.f;S.feel.has(k)?S.feel.delete(k):S.feel.add(k);b.setAttribute('aria-pressed',S.feel.has(k));$('body').textContent=bodyTalk();paintPlan()};
$('mins').onclick=e=>{const b=e.target.closest('button');if(b){S.mins=+b.dataset.m;store.set('mins',S.mins);paintPlan()}};

/* ---------- 播放與關鍵畫面 ---------- */
const cv=$('cv'),cx=cv.getContext('2d');let pos=0,playing=false,last=0,busy=false,tok=0;
const R_=()=>S.res[S.cur];
function scene(x,r,i,w,h,crop){const c=r.clip,f=r.fr[i];x.save();x.clearRect(0,0,w,h);let k=w/c.W,ox=0,oy=0;const ref=f.img||r.fr[r.range[0]].img;
 if(crop){const cxp=(ref[23][0]+ref[24][0])/2,cyp=(ref[23][1]+ref[24][1])/2;k=h/(r.Hpx*1.25);ox=w/2-cxp*k;oy=h*.53-cyp*k}
 if(c.demo){x.fillStyle='#24242e';x.fillRect(0,0,w,h);x.fillStyle=RED;x.beginPath();x.arc(w/2,h*.45,h*.36,0,7);x.fill();x.fillStyle='#0a0a0f';x.fillRect(0,500*k+oy,w,h);x.fillStyle='#fff';const q=(f.t*(r.M.mps||3)*240)%160;for(let a=-1;a<9;a++)x.fillRect((a*160-q)*k+ox%160,512*k+oy,70*k,5*k)}else x.drawImage(V,ox,oy,c.W*k,c.H*k);
 if(f.img){const P=f.img.map(p=>[p[0]*k+ox,p[1]*k+oy]),hx=(P[23][0]+P[24][0])/2,hy=(P[23][1]+P[24][1])/2;if(c.demo){x.fillStyle='#fff';x.beginPath();x.arc(P[7][0],P[7][1],r.Hpx*k*.06,0,7);x.fill()}
  x.strokeStyle='#fff200';x.setLineDash([8,6]);x.lineWidth=Math.max(2,w/320);x.beginPath();x.moveTo(hx,hy);x.lineTo(hx,hy+r.Hpx*k*.58);x.stroke();x.setLineDash([]);bones(x,P,Math.max(3,r.Hpx*k/70));
  const s=r.keys.find(q=>q.st===i);if(s){const a=P[Gait.SD[s.k].an];x.strokeStyle='#fff200';x.lineWidth=Math.max(3,w/200);x.beginPath();x.moveTo(hx,a[1]);x.lineTo(a[0],a[1]);x.stroke()}}x.restore()}
async function draw(i,t=tok){const r=R_();if(!r.clip.demo){await open(r.clip);await seek(r.fr[i].ft)}if(t===tok&&r===R_())scene(cx,r,i,cv.width,cv.height,r.zoom)}
async function pickClip(n){stopPlay();const t=++tok;S.cur=n;const r=R_(),k=Math.min(1,1000/Math.max(r.clip.W,r.clip.H));r.zoom=r.Hpx<r.clip.H*.55;cv.width=r.zoom?900:r.clip.W*k;cv.height=r.zoom?760:r.clip.H*k;pos=r.range[0];
 $('clipSeg').hidden=S.res.length<2;$('clipSeg').innerHTML=S.res.map((x,i)=>`<button data-i="${i}" aria-pressed="${i===n}">${NAME[x.k]}</button>`).join('');
 const L=r.keys.find(q=>q.k==='L'),R=r.keys.find(q=>q.k==='R'),B=r.keys[Math.min(1,r.keys.length-1)],K=[L&&['左腳著地',L.st,L.over],R&&['右腳著地',R.st,R.over],['支撐中期',B.ms],['推蹬離地',B.to]].filter(Boolean);
 $('strip').innerHTML=K.map(([a,i,o])=>`<button data-i="${i}"><canvas width="360" height="360"></canvas><span>${a}${o!=null?`，超前 ${Math.round(o)} 公分`:''}</span></button>`).join('');
 const cs=$('strip').querySelectorAll('canvas');try{for(let j=0;j<K.length;j++){if(!r.clip.demo){await open(r.clip);await seek(r.fr[K[j][1]].ft)}if(t!==tok)return;scene(cs[j].getContext('2d'),r,K[j][1],360,360,true)}await draw(K[0][1],t);if(t===tok){pos=K[0][1];sync()}}catch{}}
function sync(){const r=R_();$('rng').value=(pos-r.range[0])/(r.range[1]-r.range[0]||1)*1000}
function stopPlay(){playing=false;V.pause();$('bPlay').textContent='播放'}
$('clipSeg').onclick=e=>{const b=e.target.closest('button');if(b)pickClip(+b.dataset.i)};
$('strip').onclick=e=>{const b=e.target.closest('button');if(b){stopPlay();pos=+b.dataset.i;draw(pos);sync();cv.scrollIntoView({behavior:still?'auto':'smooth',block:'center'})}};
$('rng').oninput=async()=>{stopPlay();const r=R_();pos=Math.round(r.range[0]+$('rng').value/1000*(r.range[1]-r.range[0]));if(busy)return;busy=true;let p;do{p=pos;await draw(p)}while(p!==pos);busy=false};
$('bPlay').onclick=async()=>{if(playing)return stopPlay();const r=R_();playing=true;$('bPlay').textContent='停';last=now();if(pos>=r.range[1]-1)pos=r.range[0];if(!r.clip.demo){await open(r.clip);await seek(r.fr[Math.round(pos)].ft);V.playbackRate=Math.min(4,+$('spd').value*r.clip.slow);try{await V.play()}catch{stopPlay()}}};
$('spd').onchange=()=>{const r=R_();if(playing&&!r.clip.demo)V.playbackRate=Math.min(4,+$('spd').value*r.clip.slow)};
function playStep(){const r=R_();if(!playing||!r)return;const t=now();if(r.clip.demo){pos+=(t-last)*50*+$('spd').value;if(pos>r.range[1])pos=r.range[0]}else{const a=r.fr[0].ft,d=r.fr[1].ft-a;pos=(V.currentTime-a)/d;if(pos>=r.range[1]||V.ended){V.currentTime=r.fr[r.range[0]].ft;pos=r.range[0];if(V.ended)V.play().catch(()=>{})}}last=t;scene(cx,r,Math.max(r.range[0],Math.min(r.range[1],Math.round(pos))),cv.width,cv.height,r.zoom);sync()}

/* ---------- 疊圖 ---------- */
const ov=$('ov'),ox=ov.getContext('2d');
function overlay(){const d=Math.min(2,devicePixelRatio||1),w=ov.clientWidth,h=ov.clientHeight;if(!w)return;if(ov.width!==Math.round(w*d)){ov.width=Math.round(w*d);ov.height=Math.round(h*d)}ox.setTransform(d,0,0,d,0,0);ox.fillStyle='#fff';ox.fillRect(0,0,w,h);const H=h*.84,gy=h-24,x0=w/2;
 ox.fillStyle='#0a0a0f';ox.fillRect(0,gy,w,24);ox.strokeStyle='#8d8d99';ox.setLineDash([6,6]);ox.lineWidth=2;ox.beginPath();ox.moveTo(x0,h*.1);ox.lineTo(x0,gy);ox.stroke();ox.setLineDash([]);
 const ph=still?0:(now()*.42)%1,hold=ph<.12?0:(ph-.12)/.88;
 for(const r of S.res){const N=r.loop.length,u=hold*N,i=Math.floor(u)%N,k=u-Math.floor(u),A=r.loop[i],B=r.loop[(i+1)%N],P=A.map((a,j)=>[x0+(a[0]+(B[j][0]-a[0])*k)*H,gy-(a[1]+(B[j][1]-a[1])*k)*H]),c=r.k==='mid'?'#0a0a0f':r.k==='easy'?'#00b9c2':'#d4000a';ox.lineCap='round';
  for(const[a,b]of E_){ox.globalAlpha=a%2||b%2?1:.45;ox.strokeStyle=c;ox.lineWidth=a>22?6:4.5;ox.beginPath();ox.moveTo(...P[a]);ox.lineTo(...P[b]);ox.stroke()}ox.globalAlpha=1;ox.lineWidth=4;ox.beginPath();ox.arc((P[7][0]+P[8][0])/2,(P[7][1]+P[8][1])/2,H*.055,0,7);ox.stroke()}}

/* ---------- 聲音 ---------- */
let ac,mg,voice;const pickV=()=>{const v=speechSynthesis.getVoices().filter(v=>/^(zh|cmn)/i.test(v.lang)),tw=v.filter(x=>/tw|hant/i.test(x.lang));voice=tw.find(x=>/yunjhe|雲哲|zhiwei|male|男/i.test(x.name)&&!/female/i.test(x.name))||tw[0]||v[0]};
if('speechSynthesis'in window){pickV();speechSynthesis.onvoiceschanged=pickV}
function audio(){if(!ac){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=new A();mg=ac.createGain();mg.gain.value=.6;mg.connect(ac.destination)}ac.resume()}
function speak(s){if(!('speechSynthesis'in window))return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(s);u.lang='zh-TW';if(voice)u.voice=voice;u.pitch=.75;u.rate=1.05;u.onstart=()=>mg?.gain.setTargetAtTime(.22,ac.currentTime,.05);u.onend=u.onerror=()=>mg?.gain.setTargetAtTime(.6,ac.currentTime,.1);window._u=u;speechSynthesis.speak(u)}
$('bSay').onclick=()=>speak([$('t1'),$('t2'),$('t3')].map(e=>e.textContent).join('。'));

/* ---------- 陪跑 ---------- */
const G={on:false,pause:false,el:0,i:0,bpm:172,beat:true,voice:true,plan:[],talk:0,n:0,runT:0};let b0=0,t0=0,nb=0,wl;
const beat=(t=now())=>b0+(t-t0)*(G.bpm||110)/60,setB=b=>{const t=now();b0=beat(t);t0=t;G.bpm=b;$('bpm').textContent=b||'走'};
setInterval(()=>{if(!G.on||G.pause||!G.bpm)return;const t=now();if(nb<beat(t)-1)nb=Math.ceil(beat(t));while(nb<beat(t+.16)){if(G.beat&&ac?.state==='running'){const a=Math.max(ac.currentTime,ac.currentTime+t0+(nb-b0)*60/G.bpm-t),o=ac.createOscillator(),g=ac.createGain();o.type='square';o.frequency.value=nb%2?1050:1400;g.gain.setValueAtTime(.2,a);g.gain.exponentialRampToValueAtTime(.001,a+.05);o.connect(g).connect(mg);o.start(a);o.stop(a+.06)}nb++}},40);
const line=s=>{$('line').textContent=s;if(G.voice)speak(s)};
function phase(i){G.i=i;const[n,,b]=G.plan[i];setB(b);$('ph').textContent=n;const f=S.coach?.f;G.talk=0;line(b===0?(i?'收工，慢慢走一分鐘。':'先走一分鐘，肩膀轉一轉。'):n==='照原本跑'?'回到你原本的節奏，感覺一下差別。':f?`跟上拍子。${f.cue}。`:'跟上拍子，輕輕跑。')}
function startRun(p){stopPlay();audio();Object.assign(G,{on:true,pause:false,el:0,n:0,runT:0,plan:p});show('run');b0=0;t0=now();nb=0;size();phase(0);navigator.wakeLock?.request('screen').then(w=>wl=w).catch(()=>{})}
const SORE=['甩甩手，肩膀放下來。'],GEN=['講句話給我聽，會喘就放慢。','穿西裝都能跑，你也可以。','慢不丟臉，停下來才可惜。'];
function runStep(dt){if(!G.on||G.pause)return;G.el+=dt;if(G.bpm)G.runT+=dt;let a=0,i=0;while(i<G.plan.length&&G.el>=a+G.plan[i][1])a+=G.plan[i++][1];if(i>=G.plan.length)return endRun();if(i!==G.i)phase(i);$('ck').textContent=pace(Math.max(0,Math.ceil(a+G.plan[i][1]-G.el)));
 G.talk+=dt;if(G.talk>22&&G.bpm){G.talk=0;const L=[...(S.coach?.f.say||[]),...GEN,...(S.feel.has('sho')?SORE:[])];line(L[G.n++%L.length])}}
function endRun(){if(!G.on)return;G.on=false;$('pz').hidden=true;wl?.release?.();const m=Math.max(1,Math.round(G.el/60));$('eT').textContent=`今天陪你 ${m} 分鐘，其中跑了 ${Math.round(G.runT/60)} 分鐘。`;$('rpe').innerHTML=['很輕鬆','剛剛好','有點累','太累了'].map(t=>`<button aria-pressed="false">${t}</button>`).join('');$('end').hidden=false;line('跑完了，做得好。先走一走。')}
$('rpe').onclick=e=>{const b=e.target.closest('button');if(b)for(const x of $('rpe').children)x.setAttribute('aria-pressed',x===b)};
$('eOk').onclick=()=>{const r=[...$('rpe').children].find(b=>b.getAttribute('aria-pressed')==='true')?.textContent;if(G.el>=20)log({type:'run',min:Math.max(1,Math.round(G.el/60)),bpm:S.coach?target():Math.max(...G.plan.map(p=>p[2])),rpe:r});$('end').hidden=true;show('home')};
const pauseRun=()=>{if(G.on&&!G.pause){G.pause=true;$('pz').hidden=false;window.speechSynthesis?.cancel()}};
$('rStop').onclick=pauseRun;$('zGo').onclick=()=>{G.pause=false;t0=now();b0=Math.ceil(b0);nb=b0;audio();$('pz').hidden=true;line('好，慢慢來。')};$('zEnd').onclick=endRun;
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseRun();else if(G.on)navigator.wakeLock?.request('screen').then(w=>wl=w).catch(()=>{})});
const tweak=d=>{if(!G.bpm)return;const o=G.bpm,n=Math.max(130,Math.min(200,o+d));G.plan.forEach((p,i)=>{if(i>=G.i&&p[2]===o)p[2]=n});setB(n)};$('bm').onclick=()=>tweak(-2);$('bp').onclick=()=>tweak(2);
$('kB').onclick=()=>$('kB').setAttribute('aria-pressed',G.beat=!G.beat);$('kV').onclick=()=>{$('kV').setAttribute('aria-pressed',G.voice=!G.voice);if(!G.voice)window.speechSynthesis?.cancel()};
const rc=$('rc'),rx=rc.getContext('2d');let bg,bf=-1;
function size(){const d=Math.min(2,devicePixelRatio||1);rc.width=innerWidth*d;rc.height=innerHeight*d}addEventListener('resize',()=>{if(G.on)size()});
function runDraw(){const w=rc.width,h=rc.height,x=rx,t=now(),q=still?0:Math.floor(t*(G.bpm?8:2)),cy=h*.5,r=Math.min(w*.46,h*.3),cN=G.bpm&&S.coach&&G.bpm===G.plan[G.i][2]&&G.plan[G.i][0]!=='照原本跑';x.fillStyle=G.bpm?(cN?RED:'#fff'):CY;x.fillRect(0,0,w,h);let sd=q*131+7;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;x.fillStyle=INK;for(let i=0;i<40;i++){const a=i/40*6.283+rnd()*.1,e=.004+rnd()*.016,s=r*(1.2+rnd()*.5),D=w+h;x.beginPath();x.moveTo(w/2+Math.cos(a)*s,cy+Math.sin(a)*s);x.lineTo(w/2+Math.cos(a-e)*D,cy+Math.sin(a-e)*D);x.lineTo(w/2+Math.cos(a+e)*D,cy+Math.sin(a+e)*D);x.fill()}
 const disc=(d,c)=>{x.fillStyle=c;x.beginPath();x.arc(w/2+d,cy,r,0,7);x.fill()};disc(-w*.012,cN?'#fff':RED);disc(w*.012,INK);disc(0,cN?CY:G.bpm?CY:RED);
 if(!ready)return;const k=Math.min(h*.53/TALL,w*.8/760),foot=h*.765,p=beat();x.fillStyle='rgba(10,10,15,.5)';x.beginPath();x.ellipse(w/2,foot+4,230*k,34*k,0,0,7);x.fill();
 const put=(dx,set)=>{x.save();x.translate(w/2+dx,foot-FOOT*k);x.scale(k,k);x.translate(-CX,0);puppet(x,G.bpm?p:.02+Math.sin(t*3)*.08,set);x.restore()};put(-14*k,TINT[CY]);put(14*k,TINT[RED]);put(0,PT)}

/* ---------- 主迴圈 ---------- */
let lt=now();(function loop(){requestAnimationFrame(loop);const t=now(),dt=Math.min(1,t-lt);lt=t;if(!$('res').hidden){playStep();overlay()}if(!$('run').hidden){runStep(dt);if(!$('run').hidden)runDraw()}})();
$('bGo').onclick=()=>{audio();analyzeAll()};$('bDemo').onclick=demo;$('bHome').onclick=()=>{stopPlay();window.speechSynthesis?.cancel();show('home')};$('pBack').onclick=()=>{job++;show('home')};
$('bJog').onclick=()=>{S.coach=null;S.feel.clear();startRun(plan(S.mins))};$('bRun').onclick=()=>startRun(plan(S.mins));
paintSlots();paintLog();window.__run={S,G};
}
