import{c as s}from"./createLucideIcon-Z_kdgxe2.js";const f=()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches;function r(e,o){if(f())return null;document.querySelectorAll(".fx").forEach(a=>a.remove());const t=document.createElement("div");return t.className=`fx ${e}`,t.setAttribute("aria-hidden","true"),document.body.append(t),window.setTimeout(()=>t.remove(),o),t}function c(e,o,t,a=""){const n=document.createElement(o);return n.className=t,n.textContent=a,e.append(n),n}function b(e,o,t="hero"){const a=r("fx-band",1700);if(!a)return;const n=c(a,"div","fx-band-in"),d=c(n,"img","fx-band-pic");d.src=`./img/${t}.webp`;const i=c(n,"div","fx-band-text");c(i,"b","",e),c(i,"span","",o)}function k(e,o="red"){const t=r("fx-stamp",1050);t&&c(t,"b",`fx-${o}`,e)}function g(e,o,t="grin"){const a=r("fx-burst",1900);if(!a)return;c(a,"i","fx-lines");const n=c(a,"div","fx-burst-card"),d=c(n,"img","");d.src=`./img/${t}.webp`,c(n,"b","",e),o&&c(n,"span","",o)}function _(){const e=r("iris",900);return e?(e.append(...[0,1,2].map(()=>document.createElement("i"))),560):0}function M(e){return e.type==="mcq"?e.isTrueFalse?"是非題":e.allowMultiple?"多選題":"單選題":{wordcloud:"文字雲",short_answer:"簡答題",pin:"點圖題",drawing:"手繪題"}[e.type]}/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],w=s("Check",p);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],v=s("CircleCheck",u);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const l=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],N=s("MapPin",l);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m=[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]],C=s("Trash2",m);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y=[["path",{d:"M9 14 4 9l5-5",key:"102s5s"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11",key:"f3b9sd"}]],$=s("Undo2",y);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],T=s("X",h),E=[{bg:"#d4000a",fg:"#ffffff"},{bg:"#12edf4",fg:"#0a0a0f"},{bg:"#1d2452",fg:"#ffffff"},{bg:"#ffffff",fg:"#0a0a0f"}];export{w as C,N as M,E as O,C as T,$ as U,T as X,v as a,g as b,k as c,_ as d,b as p,M as q};
