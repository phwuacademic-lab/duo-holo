{
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const KEY='car3d-mx-v1',calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let st={tab:'job',job:null,step:0,mine:{},done:{}};
try{Object.assign(st,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};
if(st.job&&!JOBS.some(j=>j.id===st.job)){st.job=null;st.step=0}

/* 場景 */
const stage=$('stage'),ren=new THREE.WebGLRenderer({antialias:true,alpha:true});
ren.setPixelRatio(Math.min(devicePixelRatio,2));ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFSoftShadowMap;ren.outputEncoding=THREE.sRGBEncoding;ren.toneMapping=THREE.ACESFilmicToneMapping;ren.toneMappingExposure=1.05;
stage.prepend(ren.domElement);$('wait').remove();
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(32,1,.05,60),ctl=new THREE.OrbitControls(cam,ren.domElement);
ctl.enableDamping=!calm;ctl.minDistance=.5;ctl.maxDistance=14;ctl.enablePan=true;
scene.add(WORLD);
{const e=new THREE.Scene(),b=(c,i,p,s)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(...s),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(i)}));m.position.set(...p);e.add(m)};
 e.background=new THREE.Color(0xa49b86);b(0xffffff,7,[0,6,0],[5,.1,3]);b(0xffffff,4,[0,3,7],[8,2,.1]);b(0xfff0d0,3,[7,3,-3],[.1,3,5]);b(0x55503f,1,[0,-4,0],[20,.1,20]);
 const g=new THREE.PMREMGenerator(ren);scene.environment=g.fromScene(e,.04).texture;}
const sun=new THREE.DirectionalLight(0xffffff,1.5);sun.position.set(2.5,5,3);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:1,far:12});sun.shadow.bias=-.0004;sun.shadow.normalBias=.015;scene.add(sun);
const under=new THREE.DirectionalLight(0xffffff,.7);under.position.set(1,-4,2);scene.add(under);
const floor=new THREE.Mesh(new THREE.PlaneGeometry(30,30),new THREE.ShadowMaterial({opacity:.3}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);

const VIEW={front:[[4.2,1.75,4.0],[0,.48,0]],rear:[[-4.0,1.5,3.7],[-.4,.4,0]],rearhi:[[-4.2,2.3,-3.5],[-.2,.45,0]],over:[[1.9,3.1,4.3],[-.1,.4,.1]],side:[[1.6,.6,4.1],[.4,.4,0]],jack:[[3.7,.35,1.9],[.9,.32,0]],bay:[[2.55,1.95,1.15],[1.05,.58,0]],time:[[2.12,1.0,.36],[1.2,.75,0]],bat:[[-2.75,1.65,1.25],[-1.42,.52,.22]],air:[[2.35,1.55,-1.35],[1.25,.58,-.33]],under:[[-.2,.1,1.35],[.84,.34,.08]],filter:[[1.0,.12,1.85],[.93,.48,.1]],wheel:[[1.88,.75,2.75],[1.08,.45,.75]],brake:[[.6,.72,2.15],[1.04,.45,.68]],cabin:[[-.9,1.4,-1.7],[.45,.55,-.3]],wide:[[5.2,2.9,5.3],[0,.7,0]]};
let dirty=2,fly=null,anim=null,xray=false,forceX=false,ghosts=[],ex=0,exT=0,hi=[],orders=false,dots=[],wires=new THREE.Group();CAR.add(wires);
function look(name,now){const [p,t]=VIEW[name],a=cam.aspect,k=Math.max(1,1.35/a),T=V(...t),P=V(...p).sub(T).multiplyScalar(k).add(T);
 if(now||calm){cam.position.copy(P);ctl.target.copy(T);ctl.update();dirty=2}else fly={p0:cam.position.clone(),t0:ctl.target.clone(),p1:P,t1:T,s:performance.now()}}

/* 步驟狀態：從頭累加動作，任何一步都能直接跳到 */
const blank=()=>{const s={lift:0,spin:0,p:{}};for(const k in PARTS)s.p[k]={o:[0,0,0],r:0,v:!PARTS[k].hide};return s};
const copy=s=>({lift:s.lift,spin:s.spin,p:Object.fromEntries(Object.entries(s.p).map(([k,q])=>[k,{o:[...q.o],r:q.r,v:q.v}]))});
function pair(job,n){let s=blank(),from,gone=[];for(let i=0;i<=n;i++){gone.forEach(k=>{s.p[k].v=false});gone=[];from=copy(s);
 for(const [a,k,x] of job.steps[i].ops||[]){if(a==='lift'||a==='spin'){s[a]=k;continue}const q=s.p[k],f=from.p[k];
  if(a==='out'){q.o=x;gone.push(k)}if(a==='in'){f.v=q.v=true;f.o=x;q.o=[0,0,0]}if(a==='rot')q.r=x;if(a==='move')q.o=x;if(a==='show')f.v=q.v=true;if(a==='hide')f.v=q.v=false}}
 return[from,s]}
let cur=blank();
function pose(a,b,t){cur={lift:a.lift+(b.lift-a.lift)*t};PIVOT.rotation.z=cur.lift*.1;
 for(const k in PARTS){const P=PARTS[k],x=a.p[k],y=b.p[k],g=P.g;g.visible=y.v;
  g.position.set(...[0,1,2].map(i=>P.at[i]+x.o[i]+(y.o[i]-x.o[i])*t+P.ex[i]*ex));g.rotation.z=P.rot0+x.r+(y.r-x.r)*t}
 PARTS.jack.g.scale.y=(.165+cur.lift*.215)/.39;PARTS.sjack.g.scale.y=(.155+cur.lift*.15)/.39;const w=(a.spin+(b.spin-a.spin)*t)*Math.PI*2;for(const k of['crankS','boss','cpulley'])PARTS[k].g.rotation.x=w;PARTS.camE.g.rotation.x=PARTS.camI.g.rotation.x=w/2;dirty=2}
let A=blank(),B=A;
function play(a,b,now){A=a;B=b;if(now||calm){pose(A,B,1);anim=null}else{pose(A,B,0);anim={s:performance.now()+350}}}
function paint(){const x=xray||forceX;for(const k in PARTS){const on=hi.includes(k),P=PARTS[k];P.g.traverse(m=>{if(!m.isMesh)return;const u=m.userData,q=m.material,ghost=!on&&(x&&P.shell||ghosts.includes(k));
  q.color.copy(u.c);if(on)q.color.setHex(0x1a5cff);q.emissive.setHex(on?0x0a4bdb:0);q.emissiveIntensity=on?.45:0;q.opacity=ghost?Math.min(u.op,.1):u.op;const tr=ghost||u.tr;if(q.transparent!==tr){q.transparent=tr;q.needsUpdate=true}q.depthWrite=!ghost;m.castShadow=!ghost&&u.op===1})}
 $('xray').setAttribute('aria-pressed',x);dirty=2}
function focus(ids,o={}){hi=ids.filter(i=>PARTS[i]);forceX=!!o.x;ghosts=o.g||[];orders=!!o.ord;paint()}

/* 標籤 */
const tag=$('tag'),nums=[1,3,2,4].map((_,i)=>{const e=document.createElement('div');e.className='num';e.hidden=true;stage.append(e);return e});
// 依對角順序：螺帽位置 0→2→1→3
[0,2,1,3].forEach((pos,i)=>nums[pos].textContent=i+1);
const v3=V(0,0,0),bx=new THREE.Box3();
function put(e,p,dx,dy){p.project(cam);const w=stage.clientWidth,h=stage.clientHeight,x=(p.x+1)/2*w+dx,y=(1-p.y)/2*h+dy;e.hidden=p.z>1;const W=e.offsetWidth;e.style.transform=`translate(${Math.max(6,Math.min(w-W-6,x))}px,${Math.max(44,Math.min(h-90,y))}px)`}
function labels(){const P=hi.map(i=>PARTS[i]).find(p=>p.g.visible);if(!P)tag.hidden=true;else{tag.textContent=P.name;bx.setFromObject(P.g);bx.getCenter(v3);v3.y=bx.max.y;put(tag,v3,14,-38)}
 nums.forEach((e,i)=>{if(!orders||!PARTS.nuts.g.visible){e.hidden=true;return}v3.set(Math.sin(ang(i))*.095,Math.cos(ang(i))*.095,.03);PARTS.nuts.g.localToWorld(v3);put(e,v3,-12,-12)})}

/* 迴圈：有變化才重畫 */
const ease=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2;
function tick(now){requestAnimationFrame(tick);
 if(fly){const t=Math.min(1,(now-fly.s)/800),e=ease(Math.max(0,t));cam.position.lerpVectors(fly.p0,fly.p1,e);ctl.target.lerpVectors(fly.t0,fly.t1,e);if(t>=1)fly=null;dirty=2}
 if(anim){const t=Math.max(0,Math.min(1,(now-anim.s)/(A.spin!==B.spin?3200:1000)));pose(A,B,ease(t));if(t>=1)anim=null}
 if(Math.abs(ex-exT)>.001){ex+=(exT-ex)*(calm?1:.18);if(!anim)pose(A,B,1)}
 if(dots.length&&!calm){dots.forEach(d=>d.m.position.copy(d.c.getPointAt((now/2600+d.o)%1)));dirty=2}
 if(ctl.update())dirty=2;if(dirty>0){dirty--;ren.render(scene,cam);labels()}}
ctl.addEventListener('change',()=>dirty=2);ctl.addEventListener('start',()=>fly=null);
let first=true,lastV='front';
const ro=new ResizeObserver(()=>{const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;ren.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix();if(first){first=false;look(lastV,1)}dirty=2});ro.observe(stage);

/* 點選零件 */
const ray=new THREE.Raycaster();let dn=null;
ren.domElement.addEventListener('pointerdown',e=>dn=[e.clientX,e.clientY]);
ren.domElement.addEventListener('pointerup',e=>{if(!dn||Math.hypot(e.clientX-dn[0],e.clientY-dn[1])>6)return;const r=ren.domElement.getBoundingClientRect();
 ray.setFromCamera({x:(e.clientX-r.left)/r.width*2-1,y:1-(e.clientY-r.top)/r.height*2},cam);
 const h=ray.intersectObject(WORLD,true).find(h=>{const P=PARTS[h.object.userData.id];return P&&P.g.visible&&!((xray||forceX)&&P.shell)&&!ghosts.includes(P.id)});if(h)pick(h.object.userData.id,1)});

/* 面板 */
const body=$('body'),TABS=[['job','保養'],['fault','故障'],['part','零件'],['wire','電路'],['mine','我的車']];
let node=null,trail=[],sel=null,find='',ci=0;
$('tabs').innerHTML=TABS.map(([k,n])=>`<button role="tab" id="t-${k}" data-k="${k}">${n}</button>`).join('');
$('tabs').onclick=e=>{const k=e.target.dataset.k;if(k){st.tab=k;if(k==='job'&&st.job===null)st.step=0;save();show()}};
function pick(id,go){sel=id;if(st.tab!=='part'){st.tab='part';find='';show()}else{focus([id],{x:0});parts()}if(go)body.scrollTop=0}
const jobNow=()=>JOBS.find(j=>j.id===st.job);
const spec=k=>st.mine[k]?`${esc(st.mine[k])}<span class="chk">我的車</span>`:`${SPEC[k].r}<span class="chk">上車核對</span>`;
function clearWires(){dots=[];while(wires.children.length)wires.remove(wires.children[0])}
function rest(v='front'){play(blank(),blank(),1);lastV=v;look(v)}
function show(){for(const b of $('tabs').children)b.setAttribute('aria-selected',b.dataset.k===st.tab);clearWires();$('nav').hidden=!(st.tab==='job'&&st.job);$('exl').hidden=st.tab!=='part';if(st.tab!=='part'){exT=0;$('ex').value=0}body.scrollTop=0;
 ({job,fault,part:()=>{rest();focus(sel?[sel]:[]);parts()},wire,mine})[st.tab]()}
function job(){const j=jobNow();if(!j){rest();focus([]);body.innerHTML=`<h2>今天要做哪一項？</h2><p class="dim">選一項，畫面會標出每一步要動的零件。規格對應 2005 年馬自達 MX-5 渦輪版，外形是通用的雙座敞篷車。</p><ul class="rows" style="margin-top:16px">${JOBS.map(j=>`<li><button data-j="${j.id}"><b>${j.n}</b><small>${j.lv}</small><small class="w">${j.steps.length} 個步驟，${j.time}${st.done[j.id]?'，上次完成 '+esc(st.done[j.id]):''}</small></button></li>`).join('')}</ul>`;return}step()}
function step(now){const j=jobNow(),n=st.step=Math.max(0,Math.min(j.steps.length-1,st.step)),s=j.steps[n];$('nav').hidden=false;
 body.innerHTML=`<div class="top"><button class="back" data-a="jobs">所有保養項目</button><span class="dim">第 ${n+1} 步，共 ${j.steps.length} 步</span></div><p class="dim">${j.n}</p><div class="bar" aria-hidden="true">${j.steps.map((_,i)=>`<i class="${i<=n?'on':''}"></i>`).join('')}</div>
 <h2>${s.t}</h2><p>${s.d}</p>${s.w?`<p class="warn">${s.w}</p>`:''}<dl>${n===0?`<div><dt>準備</dt><dd>${j.need}</dd></div>`:''}${s.tool?`<div><dt>工具</dt><dd>${s.tool}</dd></div>`:''}${s.spec?`<div><dt>規格</dt><dd>${SPEC[s.spec].n}：${spec(s.spec)}</dd></div>`:''}${s.ord?'<div><dt>順序</dt><dd>照畫面上的 1 到 4，對角鎖</dd></div>':''}${s.ok?`<div><dt>確認</dt><dd>${s.ok}</dd></div>`:''}</dl>
 <details><summary>看全部步驟</summary><ol>${j.steps.map((q,i)=>`<li><button data-s="${i}" class="${i===n?'cur':''}">${i+1}. ${q.t}</button></li>`).join('')}</ol></details>`;
 $('prev').disabled=n===0;$('next').textContent=n===j.steps.length-1?'完成':'下一步';body.scrollTop=0;
 const [a,b]=pair(j,n);play(a,b,now||!s.ops);focus(s.hi||[],{x:s.x,ord:s.ord,g:s.g});lastV=s.v;look(s.v);save()}
function go(d){const j=jobNow();if(!j)return;if(d>0&&st.step===j.steps.length-1){const t=new Date();st.done[j.id]=`${t.getMonth()+1} 月 ${t.getDate()} 日`;st.job=null;st.step=0;save();show();return}st.step+=d;step()}
$('prev').onclick=()=>go(-1);$('next').onclick=()=>go(1);$('again').onclick=()=>step();
addEventListener('keydown',e=>{if(st.tab!=='job'||!st.job||/INPUT/.test(e.target.tagName))return;if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft'&&st.step)go(-1)});
function near(ids){if(!ids||!ids.length)return'front';const g=ids[0];return{battery:'bat',pos:'bat',neg:'bat',disc:'brake',pads:'brake',caliper:'brake',wheelFR:'wheel',oilpan:'under',plug:'under',engine:'bay',starter:'bay',fluid:'bay',radiator:'bay'}[g]||'front'}
function scene4(q){const ids=q.hi||[],s=blank();const v=near(ids);if(v==='bay')s.p.hood.r=1.15;if(v==='bat')s.p.trunk.r=-1.1;if(v==='brake'){s.p.wheelFR.v=false;s.p.nuts.v=false}play(s,s,1);focus(ids,{x:ids.length&&v!=='brake'&&v!=='wheel'});lastV=v;look(v)}
function fault(){if(!node){trail=[];rest();focus([]);body.innerHTML=`<h2>車子怎麼了？</h2><p class="dim">選一個症狀，回答幾個問題，找出可能原因。</p><ul class="rows" style="margin-top:16px">${FAULTS.map((f,i)=>`<li><button data-f="${i}"><b>${f.n}</b></button></li>`).join('')}</ul>`;return}
 const q=node;scene4(q);body.scrollTop=0;body.innerHTML=`<div class="top"><button class="back" data-a="fback">${trail.length?'回上一題':'所有症狀'}</button></div>`+(q.q?`<h2>${q.q}</h2><p class="dim">${q.h}</p><div class="opts">${q.o.map((o,i)=>`<button data-o="${i}">${o[0]}</button>`).join('')}</div>`:
 `<h2>${q.r}</h2>${q.stop?'<p class="warn">先不要繼續開車。</p>':''}<p style="margin-top:12px">${q.f}</p><p class="dim" style="margin-top:12px">這是依症狀推測的方向，不是確診。</p><div class="opts">${q.job?`<button class="btn go" data-j="${q.job}">看「${JOBS.find(j=>j.id===q.job).n}」</button>`:''}<button data-a="fall">查其他症狀</button></div>`)}
const LIST=Object.values(PARTS);
function parts(){const P=sel&&PARTS[sel],f=find.trim(),m=LIST.filter(p=>!f||(p.name+p.desc+p.cat).includes(f)),cs=[...new Set(m.map(p=>p.cat))];
 if(!$('find')){body.innerHTML='<div id="pinfo"></div><label class="f" for="find">找零件<input id="find" type="search" placeholder="例如：電瓶、煞車" autocomplete="off"></label><div id="plist"></div>';$('find').value=find;$('find').oninput=e=>{find=e.target.value;parts()}}
 $('pinfo').innerHTML=P?`<h2>${P.name}</h2><p>${P.desc}</p>${JOBS.filter(j=>j.steps.some(s=>(s.hi||[]).includes(sel))).map(j=>`<button class="back" style="display:block" data-j="${j.id}">相關保養：${j.n}</button>`).join('')}`:`<h2>點一個零件看看</h2><p class="dim">直接點車子，或從下面 ${LIST.length} 個零件裡找。拉動「分解」可以看內部。</p>`;
 $('plist').innerHTML=cs.map(c=>`<h3>${c}</h3><ul class="rows">${m.filter(p=>p.cat===c).map(p=>`<li><button data-p="${p.id}"><b>${p.name}</b></button></li>`).join('')}</ul>`).join('')||'<p class="dim" style="margin-top:14px">找不到，換個說法試試。</p>'}
function wire(){const c=CIRCUITS[ci];clearWires();const s=blank();play(s,s,1);focus(c.hi,{x:1});lastV=c.v;look(c.v);
 for(const p of c.p){const q=new THREE.CatmullRomCurve3(p.map(a=>V(...a)));wires.add(new THREE.Mesh(new THREE.TubeGeometry(q,60,.012,8),new THREE.MeshBasicMaterial({color:c.c,depthTest:false,transparent:true})));
  for(let i=0;i<3;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.024,14,10),new THREE.MeshBasicMaterial({color:0xffffff,depthTest:false,transparent:true}));m.renderOrder=3;m.position.copy(q.getPointAt(i/3));wires.add(m);dots.push({m,c:q,o:i/3})}}
 body.innerHTML=`<h2>${c.n}</h2><p>${c.d}</p><p style="margin-top:10px"><b>檢查方向：</b>${c.t}</p><h3>經過的零件</h3><p>${c.hi.map(i=>PARTS[i].name).join('、')}</p><h3>選擇電路</h3><div class="opts" style="margin-top:6px">${CIRCUITS.map((q,i)=>`<button data-c="${i}" aria-pressed="${i===ci}">${q.n}</button>`).join('')}</div><p class="dim" style="margin-top:14px">線路走向是教學示意，不是任何車款的電路圖。</p>`}
function mine(){rest();focus([]);body.innerHTML=`<h2>填入你的車</h2><p class="dim">照車主手冊填寫，步驟裡的規格就會換成你的數字。資料只存在這台裝置的瀏覽器。</p>${[['name','車款與年份','例如：2005 年 MX-5 渦輪版'],...Object.entries(SPEC).map(([k,s])=>[k,s.n,s.r])].map(([k,n,h])=>`<label class="f" for="m-${k}">${n}<input id="m-${k}" data-m="${k}" placeholder="${h}" value="${esc(st.mine[k]||'')}" autocomplete="off"></label>`).join('')}<h3>這份教學的限制</h3><p class="dim">外形、零件大小與位置都經過簡化。扭力與容量來自下面的公開資料，不是原廠手冊原文，也沒有在真車上逐步驗證。改裝過的車、其他年份或非渦輪版可能不同，動手前請查這台車的原廠手冊。本頁與馬自達公司無關。</p><h3>資料來源</h3><ul>${SOURCES.map(([n,u])=>`<li><a href="${u}" target="_blank" rel="noopener" style="color:var(--act);display:inline-block;padding:6px 0">${n}</a></li>`).join('')}</ul>`}
body.addEventListener('input',e=>{const k=e.target.dataset.m;if(k){st.mine[k]=e.target.value.trim();save()}});
body.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.j){st.tab='job';st.job=d.j;st.step=0;show()}else if(d.s)(st.step=+d.s,step());else if(d.a==='jobs'){st.job=null;st.step=0;save();show()}
 else if(d.f){node=FAULTS[d.f].s;trail=[];fault()}else if(d.o){trail.push(node);node=node.o[d.o][1];fault()}else if(d.a==='fback'){node=trail.pop()||null;fault()}else if(d.a==='fall'){node=null;fault()}
 else if(d.p)pick(d.p,1);else if(d.c){ci=+d.c;wire()}});
$('xray').onclick=()=>{const x=xray||forceX;xray=!x;forceX=false;paint()};
$('home').onclick=()=>look(lastV);
$('ex').oninput=e=>{exT=e.target.value/100;if(exT>.25&&lastV!=='wide'){lastV='wide';look('wide')}dirty=2};
show();requestAnimationFrame(tick);
}
