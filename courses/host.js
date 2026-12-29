// 真南人虛擬主播：首頁主播台＋右下角隨行主播。聲音是事先合成的語音，按了才會播放。
{
const $=i=>document.getElementById(i),SKIN='#edc3a0',calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const NAME={home:'課程總館',courses:'三門大學課程','c-web':'網頁程式設計','c-game':'遊戲式學習','c-stat':'統計學',workshops:'十六場工作坊',films:'AI 影片',start:'怎麼開始'};
const NEXT={home:[['我是修課同學','courses'],['我想開研習','workshops'],['先看怎麼開始','start']],courses:[['網頁程式設計','c-web'],['遊戲式學習','c-game'],['統計學','c-stat']],'c-web':[['遊戲式學習','c-game'],['統計學','c-stat']],'c-game':[['統計學','c-stat'],['網頁程式設計','c-web']],'c-stat':[['網頁程式設計','c-web'],['遊戲式學習','c-game']],workshops:[['第一次參加','ws3'],['語言','isle-lang'],['運動','isle-sport'],['音樂','isle-music']],films:[['大學課程','courses'],['工作坊','workshops'],['怎麼開始','start']],start:[['大學課程','courses'],['工作坊','workshops']]};
const shop=k=>SHOPS.find(w=>w.id===k),name=k=>NAME[k]||shop(k).title;
const next=k=>{if(NEXT[k])return NEXT[k];const i=SHOPS.indexOf(shop(k)),n=SHOPS[(i+1)%SHOPS.length];return[['下一場：'+n.title,n.id],['回工作坊','workshops']]};
let uid=0;
const face=vb=>{const id='mc'+(++uid);return`<svg viewBox="${vb}" aria-hidden="true"><g class="bd"><image href="img/stand.webp" width="1120" height="630"/>
<g class="ey" style="display:none"><path fill="${SKIN}" d="M489 125l3-15 17-7 15 1 2 8-14 11zM443 153l5-12 11-6 11-1-1 9-11 10-12 4z"/><path fill="none" stroke="#26120c" stroke-width="2.6" stroke-linecap="round" d="M492 123q17-1 31-13M446 151q12-2 21-11"/></g>
<g class="mo" style="display:none"><ellipse cx="503" cy="189.500" rx="13" ry="7" transform="rotate(-30 503 189.500)" fill="${SKIN}"/><path class="sh" fill="none" stroke="#b98d74" stroke-width="3.500" stroke-linecap="round" d="M495 194q9-1 15-8"/><clipPath id="${id}"><path class="cp"/></clipPath><path class="in" fill="#43100f"/><g clip-path="url(#${id})"><ellipse class="to" rx="11" ry="6" fill="#d8505a"/><path class="te" fill="none" stroke="#fff"/></g><path class="ln" fill="none" stroke="#2a1208" stroke-width="2" stroke-linejoin="round"/></g></g></svg>`};
const panel=st=>`${st?face('0 0 1120 630'):''}<div class="say"><p class="who"><b>虛擬主播　真南人</b><span class="tp"></span></p><p class="cap"></p><div class="bar"><i></i></div><div class="ctl"><button class="go main"></button><button class="mu">關閉聲音</button></div><div class="nx"></div></div>`;
const stage=$('stage');stage.innerHTML=panel(1);
const f=document.createElement('aside');f.id='host';f.className='shut';f.setAttribute('aria-label','真南人虛擬主播');
f.innerHTML=`<button class="face" aria-expanded="false">${face('405 4 236 236')}<span class="lb">聽介紹</span></button><div class="pn">${panel(0)}<button class="x" aria-label="收起主播">×</button></div>`;document.body.append(f);
const V=[stage,f],A=new Audio();A.preload='none';
let cur='home',on=false,soft=0,hold=0,open_=false,m=0,nextBlink=2,bl=0,capNow='';
const q=(s,fn)=>V.forEach(v=>v.querySelectorAll(s).forEach(fn));
const now=()=>soft?(performance.now()-soft)/1000:A.currentTime,len=()=>HOST[cur].t.at(-1)[2]+.3;
const setOpen=o=>{open_=o;f.classList.toggle('shut',!o);f.querySelector('.face').setAttribute('aria-expanded',o)};
const cap=s=>{if(s!==capNow){capNow=s;q('.cap',e=>e.textContent=s)}};
const paint=()=>{q('.go',b=>b.textContent=on?'停止介紹':'聽我介紹');q('.tp',b=>b.textContent=name(cur));f.querySelector('.lb').textContent=on?'介紹中':'聽介紹';V.forEach(v=>v.classList.toggle('on',on));
 if(!on){cap(HOST[cur].t[0][0]);q('.bar i',i=>i.style.width='0')}
 q('.nx',n=>n.innerHTML=next(cur).map(([t,k])=>`<a href="#${k}" data-say="${k}">${t}</a>`).join(''))};
const stop=()=>{on=false;soft=0;A.pause();mouth(0);paint()};
const play=k=>{if(!HOST[k]){if(on)stop();return}document.querySelectorAll('video').forEach(v=>v.pause());cur=k;on=true;soft=0;m=0;A.src=`voice/${k}.mp3`;const p=A.play(),me=A.src;p&&p.catch(e=>{if(on&&A.src===me&&e.name!=='AbortError')soft=performance.now()});if(!vis())setOpen(true);paint();loop()};
const set=k=>{if(k===cur||!HOST[k])return;on?play(k):(cur=k,paint())};
const mouth=v=>q('.mo',g=>{g.style.display=v<.06?'none':'';if(v<.06)return;const dx=.5,dy=.866,o=30*v,tx=501+dx*-3*v,ty=172-dy*3*v,bx=504+dx*o,by=176+dy*o,top=`M484 186Q${tx} ${ty} 522 164`,all=`${top}Q${bx} ${by} 484 186Z`;g.querySelector('.cp').setAttribute('d',all);g.querySelector('.in').setAttribute('d',all);g.querySelector('.ln').setAttribute('d',all);const te=g.querySelector('.te');te.setAttribute('d',top);te.setAttribute('stroke-width',4+7*v);const to=g.querySelector('.to');to.setAttribute('cx',503+dx*o*.5);to.setAttribute('cy',176+dy*o*.52);to.setAttribute('transform',`rotate(-30 ${503+dx*o*.5} ${176+dy*o*.52})`);g.querySelector('.sh').setAttribute('transform',`translate(${dx*13*v} ${dy*13*v})`)});
let last=0,run=0;
const loop=()=>{if(!run)run=requestAnimationFrame(tick)};
const tick=ts=>{run=0;if(!on&&(calm||document.hidden))return;loop();if(ts-last<40)return;last=ts;const s=ts/1000;
 if(on){const t=now(),h=HOST[cur];if(A.ended&&!soft||t>=len()&&soft){stop();return}
  const l=h.t.filter(x=>t>=x[1]-.12).at(-1)||h.t[0];cap(l[0]);q('.bar i',i=>i.style.width=Math.min(100,t/len()*100)+'%');
  if(!calm){const w=+(h.m[Math.floor(t*15)]||0)/9;m+=(w-m)*.62;mouth(m)}}
 if(calm)return;
 if(s>nextBlink){bl=s;nextBlink=s+2.4+Math.random()*3}const c=s-bl<.13;q('.ey',e=>e.style.display=c?'':'none');
 const a=on?1:.35;q('.bd',g=>g.setAttribute('transform',`translate(${(-14+Math.sin(s*1.1)*4*a).toFixed(2)} ${(-2-m*3*a+Math.sin(s*2.1)*1.6*a).toFixed(2)}) scale(1.025)`))};
const vis=()=>{const r=stage.getBoundingClientRect();return!$('home').hidden&&r.bottom>150&&r.top<innerHeight*.8};
// 看到哪一區，就準備介紹哪一區
const spy=()=>{const v=vis();f.classList.toggle('off',v);if($('home').hidden||on||scrollY===hold)return;if(hold>=0&&Math.abs(scrollY-hold)<160)return;hold=-1;let k='home';for(const i of['c-web','c-game','c-stat','workshops','films','start']){const e=$(i);if(e&&e.getBoundingClientRect().top<innerHeight*.45)k=i}set(k)};
const go=()=>{const k=location.hash.slice(1)||'home';hold=Math.round(scrollY);set(HOST[k]?k:/^v-/.test(k)?'films':'home');f.classList.toggle('off',vis());if(on&&!vis())setOpen(true)};
addEventListener('scroll',spy,{passive:true});addEventListener('hashchange',()=>requestAnimationFrame(go));
document.addEventListener('click',e=>{const b=e.target.closest('[data-say]');if(b){play(b.dataset.say);return}if(e.target.closest('.go'))on?stop():play(cur);else if(e.target.closest('.mu')){A.muted=!A.muted;q('.mu',x=>{x.textContent=A.muted?'開啟聲音':'關閉聲音'})}else if(e.target.closest('#host .face')){if(open_){setOpen(false)}else{setOpen(true);if(!on)play(cur)}}else if(e.target.closest('#host .x')){if(on)stop();setOpen(false);f.querySelector('.face').focus()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&open_){if(on)stop();setOpen(false)}});
document.addEventListener('play',e=>{if(e.target.tagName==='VIDEO'&&on)stop()},true);
document.addEventListener('visibilitychange',()=>document.hidden||loop());
paint();go();loop();
}
