// 真南人練墨坊：筆墨引擎（WebGL2）
// 紙上每一點記四個量：R 還會流動的墨、G 水分、B 已經吃進紙裡的墨、A 朱砂。
// 每格畫面：水沿紙纖維滲開並帶著墨走，水分蒸發，墨慢慢固定。
{
const VS=`#version 300 es
in vec2 a;out vec2 uv;void main(){uv=a*.5+.5;gl_Position=vec4(a,0,1);}`;

const NOISE=`
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+17.1;a*=.5;}return s;}`;

// 紙的質地：R 吸水性、G 表面凹凸、B 看得見的纖維、A 灑金
const PAPER=`#version 300 es
precision highp float;in vec2 uv;out vec4 o;uniform vec2 uR;uniform float uSeed,uFib;${NOISE}
void main(){vec2 p=uv*uR+uSeed;float fib=0.,see=0.;
 for(int i=0;i<9;i++){float a=float(i)*.713+.3;mat2 m=mat2(cos(a),-sin(a),sin(a),cos(a));
  vec2 q=m*p+float(i)*91.7;q.y+=sin(q.x*.013+float(i))*9.+(vn(q*.02)-.5)*22.;
  float n=vn(q*vec2(.012,.22));float gate=smoothstep(.45,.8,vn(q*vec2(.006,.035)+50.));
  float l=smoothstep(.09,.0,abs(n-.5))*gate;fib=max(fib,l);if(i<4)see=max(see,l*smoothstep(.55,.9,vn(q*.004+9.)));}
 float g=vn(p*.95)*.30+vn(p*.47+40.)*.34+fbm(p*.12)*.22+fib*.14;
 float K=.30+.42*fbm(p*.045)+.38*fib*uFib+.25*(vn(p*.5)-.5);
 vec2 c=floor(p/46.),f=fract(p/46.);float r=h1(c+3.1);vec2 ce=vec2(h1(c+1.7),h1(c+9.2))*.6+.2;
 vec2 d=f-ce;float an=r*6.3;d=mat2(cos(an),-sin(an),sin(an),cos(an))*d;
 float sz=.015+.07*pow(h1(c+5.5),3.);
 float fl=step(.42,r)*smoothstep(sz+.02,sz,max(abs(d.x)*(.7+r),abs(d.y)+abs(d.x)*.4*r));
 o=vec4(clamp(K,0.,1.),g,clamp(see*.6+fib*.25,0.,1.),fl*(.55+.45*h1(c+2.)));}`;

const SIM=`#version 300 es
precision highp float;precision highp sampler2D;out vec4 o;
uniform sampler2D uS,uP;uniform float uK,uTh,uEv,uFix,uMob;
vec4 s;vec4 ps;float W,P;
void fl(ivec2 q,ivec2 mx){if(q.x<0||q.y<0||q.x>mx.x||q.y>mx.y)return;
 vec4 n=texelFetch(uS,q,0);float kn=(ps.r+texelFetch(uP,q,0).r)*.5;
 float th=uTh*(1.45-kn*1.25),hi=max(n.g,s.g);
 float f=uK*kn*smoothstep(th,th*1.5,hi)*(n.g-s.g);
 W+=f;P+=f*uMob*(f>0.?n.r/max(n.g,1e-3):s.r/max(s.g,1e-3));}
void main(){ivec2 p=ivec2(gl_FragCoord.xy),mx=textureSize(uS,0)-1;
 s=texelFetch(uS,p,0);ps=texelFetch(uP,p,0);W=s.g;P=s.r;
 fl(p+ivec2(1,0),mx);fl(p-ivec2(1,0),mx);fl(p+ivec2(0,1),mx);fl(p-ivec2(0,1),mx);
 W=clamp(W-uEv*(.6+.8*ps.g),0.,1.5);P=clamp(P,0.,3.4);
 float d=P*clamp(uFix+.22*smoothstep(.16,0.,W),0.,1.);
 o=vec4(P-d,W,min(s.b+d,4.),min(s.a,2.2));}`;

// 筆痕：一個落點就是一瓣筆腹帶著筆尖的形狀，筆毛開叉與紙面凹凸決定飛白
const SVS=`#version 300 es
in vec2 q;in vec4 i0;in vec4 i1;in vec4 i2;in vec2 i3;uniform vec2 uR;
out vec2 p;flat out vec4 a,b,c;flat out vec2 e;
void main(){vec2 mn=min(i0.xy-i1.y,i0.zw-i1.x)-2.,mx=max(i0.xy+i1.y,i0.zw+i1.x)+2.;
 p=mix(mn,mx,q*.5+.5);a=i0;b=i1;c=i2;e=i3;gl_Position=vec4(p/uR*2.-1.,0,1);}`;
const SFS=`#version 300 es
precision highp float;precision highp sampler2D;in vec2 p;flat in vec4 a,b,c;flat in vec2 e;out vec4 o;
uniform sampler2D uP;${NOISE}
void main(){vec2 t=a.xy,y=a.zw,ba=y-t;float L=max(dot(ba,ba),1e-3);
 float h=clamp(dot(p-t,ba)/L,0.,1.);float r=mix(b.y,b.x,h*(2.-h));
 float d=length(p-t-ba*h)-r;float m=smoothstep(.75,-.75,d);if(m<=0.)discard;
 vec2 n=vec2(-c.y,c.x);float v=dot(p-y,n)/max(b.x,.5);
 float g=texelFetch(uP,ivec2(p),0).g;
 float hair=vn(vec2(v*(5.+b.x*.42)+e.y,e.x*.011))*.62+vn(vec2(v*(11.+b.x*1.1)-e.y,e.x*.03))*.38;
 float lim=c.z;float cov=smoothstep(lim-.07,lim+.09,hair*.62+g*.62-.10*v*v);
 m*=mix(1.,cov,smoothstep(-.28,-.02,lim));
 float pig=b.w*(.62+.76*hair);
 o=c.w>.5?vec4(0,b.z*m*.5,0,pig*m):vec4(pig*m,b.z*m,0,0);}`;

const SHOW=`#version 300 es
precision highp float;precision highp sampler2D;in vec2 uv;out vec4 o;
uniform sampler2D uS,uP;uniform vec2 uR;uniform vec3 uCol;uniform float uGold,uSize;
float H(vec2 q){return texture(uP,q).g*.15+min(texture(uS,q).g,1.)*.42;}
void main(){vec2 q=vec2(uv.x,1.-uv.y),x=1./uR;vec4 s=texture(uS,q),p=texture(uP,q);
 float gx=H(q+vec2(x.x,0))-H(q-vec2(x.x,0)),gy=H(q+vec2(0,x.y))-H(q-vec2(0,x.y));
 vec3 N=normalize(vec3(-gx,-gy,.9));vec3 Li=normalize(vec3(-.55,-.7,1.));
 float li=dot(N,Li)/Li.z*1.0;
 vec2 wp=q*uR;float laid=smoothstep(.55,1.,sin(wp.y*.9+sin(wp.x*.006)*1.5))*.012+smoothstep(.985,1.,sin(wp.x*.052))*.016;
 vec3 pap=uCol*(.99+.055*(p.g-.5)-laid)*mix(vec3(1.),vec3(.925,.915,.89),p.b*.75);
 pap*=mix(1.,li,.55);pap*=1.-.055*min(s.g,1.);
 float gl=p.a*uGold;vec3 gc=mix(vec3(.72,.55,.22),vec3(1.,.88,.52),p.g);pap=mix(pap,gc,gl);
 float D=s.r+s.b;D*=.80+.40*p.g+.12*(p.r-.5);
 vec3 T=exp(-D*1.5*vec3(1.02,1.,.95));vec3 ink=vec3(.060,.056,.062)*(1.+.5*(li-1.));
 vec3 c=mix(ink,pap,T);
 float A=s.a*(.82+.36*p.g);c=mix(vec3(.66,.13,.09)*mix(1.,li,.5),c,exp(-A*vec3(1.9,2.6,2.6)));
 float w=smoothstep(.25,1.,s.g);float sp=pow(max(dot(reflect(-Li,N),vec3(0,0,1)),0.),26.);
 c+=w*(.05+.20*sp)*smoothstep(.3,2.,D);
 o=vec4(c,1);}`;
const SEAL=`#version 300 es
precision highp float;in vec2 uv;out vec4 o;uniform sampler2D uT,uP;uniform vec2 uO,uZ;${NOISE}
void main(){vec2 p=vec2(uv.x,uv.y);float m=texture(uT,p).r;vec2 w=uO+uv*uZ;
 float g=texelFetch(uP,ivec2(w),0).g;m*=smoothstep(.16,.44,g+.35*fbm(w*.05)+.08);
 o=vec4(0,0,0,m*1.5);}`;

const PAPERS={
 raw:{n:'生宣',d:'吸水快，墨會暈開',col:[.955,.935,.885],fib:1,k:.21,th:.34,ev:.0042,fix:.016,mob:.86,gold:0,t:16},
 half:{n:'半熟宣',d:'微微暈，好控制',col:[.95,.925,.865],fib:.7,k:.13,th:.55,ev:.0055,fix:.03,mob:.7,gold:0,t:11},
 sized:{n:'熟宣',d:'幾乎不暈，適合小楷',col:[.94,.91,.84],fib:.3,k:.05,th:.9,ev:.007,fix:.05,mob:.5,gold:0,t:8},
 bamboo:{n:'毛邊紙',d:'練字用，色黃微澀',col:[.90,.82,.64],fib:.9,k:.15,th:.48,ev:.006,fix:.03,mob:.7,gold:0,t:10},
 red:{n:'灑金紅宣',d:'寫春聯、福字',col:[.80,.17,.12],fib:.35,k:.05,th:.88,ev:.006,fix:.045,mob:.5,gold:1,t:9}};
const FL=14; // 每個落點的數值個數

class Ink{
 constructor(cv){this.cv=cv;const g=this.g=cv.getContext('webgl2',{alpha:false,antialias:false,preserveDrawingBuffer:true,powerPreference:'high-performance'});
  if(!g||!(g.getExtension('EXT_color_buffer_float')||g.getExtension('EXT_color_buffer_half_float')))throw Error('webgl');
  this.pr={paper:this.prog(VS,PAPER),sim:this.prog(VS,SIM),show:this.prog(VS,SHOW),seal:this.prog(VS,SEAL),st:this.prog(SVS,SFS,['q','i0','i1','i2','i3'])};
  const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),g.STATIC_DRAW);
  this.va=g.createVertexArray();g.bindVertexArray(this.va);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
  this.vs=g.createVertexArray();g.bindVertexArray(this.vs);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
  this.ib=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,this.ib);g.bufferData(g.ARRAY_BUFFER,4096*FL*4,g.DYNAMIC_DRAW);
  [[1,4,0],[2,4,4],[3,4,8],[4,2,12]].forEach(([l,n,o])=>{g.enableVertexAttribArray(l);g.vertexAttribPointer(l,n,g.FLOAT,false,FL*4,o*4);g.vertexAttribDivisor(l,1)});
  g.bindVertexArray(null);this.q=[];this.undoS=[];this.paper='raw';this.wet=0;this.dirty=true;this.seed=Math.random()*900;this.rec=[];}
 prog(v,f,at=['a']){const g=this.g,p=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,v],[g.FRAGMENT_SHADER,f]]){const h=g.createShader(t);g.shaderSource(h,s);g.compileShader(h);if(!g.getShaderParameter(h,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(h));g.attachShader(p,h)}
  at.forEach((n,i)=>g.bindAttribLocation(p,i,n));g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw Error(g.getProgramInfoLog(p));
  const u={},n=g.getProgramParameter(p,g.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=g.getActiveUniform(p,i);u[a.name]=g.getUniformLocation(p,a.name)}return{p,u}}
 tex(fl){const g=this.g,t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);
  g.texStorage2D(g.TEXTURE_2D,1,fl?g.RGBA16F:g.RGBA8,this.w,this.h);
  for(const[k,v]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,k,v);
  const f=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);return{t,f}}
 free(x){if(x){this.g.deleteTexture(x.t);this.g.deleteFramebuffer(x.f)}}
 size(w,h){[this.A,this.B,this.Pt,...this.undoS].forEach(x=>this.free(x));this.undoS=[];this.w=this.cv.width=w;this.h=this.cv.height=h;
  this.A=this.tex(1);this.B=this.tex(1);this.Pt=this.tex(0);this.mkPaper();this.rec=[];this.q=[];this.wet=0}
 use(n,T){const g=this.g,p=this.pr[n];g.useProgram(p.p);let i=0;for(const k in T){g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,T[k]);g.uniform1i(p.u[k],i++)}return p.u}
 quad(f,w=this.w,h=this.h){const g=this.g;g.bindFramebuffer(g.FRAMEBUFFER,f);g.viewport(0,0,w,h);g.bindVertexArray(this.va);g.drawArrays(g.TRIANGLE_STRIP,0,4)}
 mkPaper(){const g=this.g,u=this.use('paper',{});g.uniform2f(u.uR,this.w,this.h);g.uniform1f(u.uSeed,this.seed);g.uniform1f(u.uFib,PAPERS[this.paper].fib);this.quad(this.Pt.f);this.dirty=true}
 setPaper(k){this.paper=k;this.mkPaper()}
 // 落點：筆尖 xy、筆腹 xy、筆腹半徑、筆尖半徑、水、墨、方向 xy、乾枯門檻、是否朱砂、路徑長、筆毛編號
 stamp(a){this.q.push(a);if(this.recOn)this.rec.push([this.recT(),a])}
 flush(){const g=this.g;if(!this.q.length)return;const u=this.use('st',{uP:this.Pt.t});g.uniform2f(u.uR,this.w,this.h);
  g.bindFramebuffer(g.FRAMEBUFFER,this.A.f);g.viewport(0,0,this.w,this.h);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE);g.bindVertexArray(this.vs);g.bindBuffer(g.ARRAY_BUFFER,this.ib);
  while(this.q.length){const c=this.q.splice(0,4096),d=new Float32Array(c.length*FL);c.forEach((s,i)=>d.set(s,i*FL));g.bufferSubData(g.ARRAY_BUFFER,0,d);g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,c.length)}
  g.disable(g.BLEND);this.wet=performance.now()+PAPERS[this.paper].t*1000;this.dirty=true}
 sim(n){const p=PAPERS[this.paper];for(let i=0;i<n;i++){const u=this.use('sim',{uS:this.A.t,uP:this.Pt.t}),g=this.g;
   g.uniform1f(u.uK,p.k*(this.ks||1));g.uniform1f(u.uTh,p.th);g.uniform1f(u.uEv,p.ev/(this.ks||1));g.uniform1f(u.uFix,p.fix);g.uniform1f(u.uMob,p.mob);this.quad(this.B.f);[this.A,this.B]=[this.B,this.A]}this.dirty=true}
 show(){const g=this.g,p=PAPERS[this.paper],u=this.use('show',{uS:this.A.t,uP:this.Pt.t});g.uniform2f(u.uR,this.w,this.h);g.uniform3fv(u.uCol,p.col);g.uniform1f(u.uGold,p.gold);this.quad(null);this.dirty=false}
 frame(){this.flush();if(performance.now()<this.wet)this.sim(this.steps||2);if(this.dirty)this.show()}
 blit(a,b){const g=this.g;g.bindFramebuffer(g.READ_FRAMEBUFFER,a.f);g.bindFramebuffer(g.DRAW_FRAMEBUFFER,b.f);g.blitFramebuffer(0,0,this.w,this.h,0,0,this.w,this.h,g.COLOR_BUFFER_BIT,g.NEAREST)}
 snap(){this.flush();const s=this.undoS.length>=5?this.undoS.shift():this.tex(1);this.blit(this.A,s);s.rec=this.rec.length;s.old=null;this.undoS.push(s);return s}
 undo(){const s=this.undoS.pop();if(!s)return null;this.q=[];this.blit(s,this.A);this.rec=s.old||this.rec.slice(0,s.rec);this.wet=performance.now()+4000;this.dirty=true;const tag=s.tag;this.free(s);return{tag}}
 clear(){const g=this.g;this.q=[];g.bindFramebuffer(g.FRAMEBUFFER,this.A.f);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);this.wet=0;this.dirty=true;this.rec=[]}
 seal(src,x,y,s){const g=this.g,t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,src);
  for(const k of[g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_2D,k,g.LINEAR);for(const k of[g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,k,g.CLAMP_TO_EDGE);
  const u=this.use('seal',{uT:t,uP:this.Pt.t});x=Math.round(Math.max(0,Math.min(this.w-s,x-s/2)));y=Math.round(Math.max(0,Math.min(this.h-s,y-s/2)));g.uniform2f(u.uO,x,y);g.uniform2f(u.uZ,s,s);
  g.bindFramebuffer(g.FRAMEBUFFER,this.A.f);g.viewport(x,y,s,s);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE);g.bindVertexArray(this.va);g.drawArrays(g.TRIANGLE_STRIP,0,4);g.disable(g.BLEND);g.deleteTexture(t);this.dirty=true}
 // 讀回某一區的墨量，縮成 n×n
 read(x,y,w,h,n){const g=this.g;x=Math.max(0,x|0);y=Math.max(0,y|0);w=Math.min(this.w-x,w|0);h=Math.min(this.h-y,h|0);g.bindFramebuffer(g.FRAMEBUFFER,this.A.f);const d=new Float32Array(w*h*4);g.readPixels(x,y,w,h,g.RGBA,g.FLOAT,d);
  const o=new Float32Array(n*n);for(let j=0;j<n;j++)for(let i=0;i<n;i++){const k=(((j+.5)/n*h|0)*w+((i+.5)/n*w|0))*4;o[j*n+i]=d[k]+d[k+2]+d[k+3]}return o}
}

// 毛筆：筆尖拖在筆腹後面，提按決定粗細，墨會用完
class Brush{
 constructor(ink){this.ink=ink;this.R=20;this.load=1;this.conc=1;this.wet=.8;this.cin=false;this.x=this.y=0;this.r=0;this.lx=-1;this.ly=-1;this.dx=.7;this.dy=.7;this.s=0;this.seed=0;this.sp=0}
 begin(x,y){this.x=x;this.y=y;this.r=this.R*.05;this.lx=-this.R*.1;this.ly=-this.R*.1;this.dx=.7;this.dy=.7;this.s=0;this.seed=Math.random()*60;this.sp=0;this.rt=this.R*.5}
 put(flow){const L=this.load,f=Math.max(0,1-Math.max(0,Math.min(1,(L-.02)/.34)));
  let dry=-.32+.98*f*f*(3-2*f)+.42*Math.min(1,this.sp)*(1-L*.75)-.12*Math.min(1,this.r/this.R);
  if(L<=.004)dry=Math.max(dry,.72);
  const w=(.24+.62*L)*this.wet*flow,p=this.conc*(.55+.45*Math.min(1,L*3))*flow;
  this.ink.stamp([this.x+this.lx,this.y+this.ly,this.x,this.y,Math.max(.6,this.r),Math.max(.35,this.r*(this.demo?.62:.16)),w,p,this.dx,this.dy,dry,this.cin?1:0,this.s,this.seed]);
  this.load=Math.max(0,this.load-flow*this.r*this.r/(this.R*this.R*(this.demo?330:430)))}
 // 走到新位置；rt 為目標半徑
 to(x,y,rt,sp){let X=x-this.x,Y=y-this.y,D=Math.hypot(X,Y);if(D<.01){this.rt=rt;return}const ux=X/D,uy=Y/D;this.sp+=(sp-this.sp)*.35;
  while(D>0){const ds=Math.min(D,Math.max(.7,this.r*.11));D-=ds;this.x+=ux*ds;this.y+=uy*ds;this.s+=ds;
   const kd=1-Math.exp(-ds/(this.r*.5+1.5));this.dx+=(ux-this.dx)*kd;this.dy+=(uy-this.dy)*kd;const m=Math.hypot(this.dx,this.dy)||1;const nx=this.dx/m,ny=this.dy/m;
   let gx=-nx*.8-.34,gy=-ny*.8-.34;const q=Math.hypot(gx,gy)||1,LL=this.r*(this.demo?.5:1.2);gx=gx/q*LL;gy=gy/q*LL;
   const kl=1-Math.exp(-ds/(this.r*.8+1));this.lx+=(gx-this.lx)*kl;this.ly+=(gy-this.ly)*kl;
   this.r+=(rt-this.r)*(1-Math.exp(-ds/(this.demo?2:this.R*.42)));
   const ox=this.dx,oy=this.dy;this.dx=nx;this.dy=ny;this.put(ds/(2*Math.max(this.r,1))*2.5);this.dx=ox;this.dy=oy}
  this.rt=rt}
 // 停筆不動：筆越按越重，墨慢慢滲出來
 hold(dt){const t=Math.max(this.r,this.R*.86);this.r+=(t-this.r)*Math.min(1,dt/420);this.sp*=.8;if(this.load>.01)this.put(Math.min(.07,dt/700))}
 // 收筆：快速提起就出鋒
 lift(){const v=this.sp;if(this.r>1.2){const n=10,len=this.r*(.55+Math.min(3,v*3.4)),r0=this.r,sx=this.x,sy=this.y,m=Math.hypot(this.dx,this.dy)||1,ux=this.dx/m,uy=this.dy/m;
   for(let i=1;i<=n;i++){const k=i/n;this.r=r0*(1-k)**1.15;this.to(sx+ux*len*k,sy+uy*len*k,r0*Math.max(.03,(1-k)**1.25),v)}}}
}
window.InkCore={Ink,Brush,PAPERS};
}
