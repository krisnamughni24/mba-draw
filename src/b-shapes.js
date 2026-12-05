/* ===================== B. shape engine + rendering ===================== */
const SPC=new Map();
/* scale an absolute path drawn in a 100x100 box to w x h */
function sp(d,w,h){const key=d+'|'+w+'|'+h;let r=SPC.get(key);if(r)return r;const sx=w/100,sy=h/100;let out='',cmd='',i=0;
 for(const t of d.match(/[A-Za-z]|-?\d*\.?\d+(?:e[-+]?\d+)?/g)||[]){if(/[A-Za-z]/.test(t)){cmd=t;i=0;out+=t;continue}const v=+t,k=i%7;let s;
  if(cmd==='H')s=f1(v*sx);else if(cmd==='V')s=f1(v*sy);else if(cmd==='A')s=k===0||k===5?f1(v*sx):k===1||k===6?f1(v*sy):v;else s=i%2===0?f1(v*sx):f1(v*sy);
  out+=(/[A-Za-z]$/.test(out)?'':' ')+s;i++}
 if(SPC.size>8000)SPC.clear();SPC.set(key,out);return out}
function regPoly(k,rot=-90){let d='';for(let i=0;i<k;i++){const a=(rot+i*360/k)*Math.PI/180;d+=(i?'L':'M')+f1(50+50*Math.cos(a))+' '+f1(50+50*Math.sin(a))}return d+'Z'}
function starPoly(k,inner=.45,rot=-90){let d='';for(let i=0;i<k*2;i++){const r=i%2?50*inner:50,a=(rot+i*180/k)*Math.PI/180;d+=(i?'L':'M')+f1(50+r*Math.cos(a))+' '+f1(50+r*Math.sin(a))}return d+'Z'}
function gearD(t=8){let d='';const N=t*4;for(let i=0;i<N;i++){const a=i/N*Math.PI*2,r=(i%4<2)?46:35;d+=(i?'L':'M')+f1(50+r*Math.cos(a))+' '+f1(50+r*Math.sin(a))}return d+'ZM64 50a14 14 0 1 0-28 0a14 14 0 1 0 28 0Z'}
const lb1=n=>String(n.label||'').split('\n')[0];
function TS(n,c){const s=n.style||{};return{fs:s.fs||13,wt:s.b?700:500,it:!!s.i,ud:!!s.u,ff:FONTS[s.ff]?FONTS[s.ff][1]:FF,col:c.tc}}
function tx(s,x,y,o){const t=o.maxW?trimTo(s,o.maxW,o.fs,o.wt,o.ff,o.it):String(s);if(!t)return '';
 return `<text class="lb" x="${f1(x)}" y="${f1(y)}" font-size="${o.fs}" font-weight="${o.wt}"${o.it?' font-style="italic"':''}${o.ud?' text-decoration="underline"':''} font-family='${o.ff}' fill="${o.col}" text-anchor="${o.anchor||'start'}">${esc(t)}</text>`}
function txLines(str,x,y,maxW,maxH,T){const lh=T.fs*1.35,L=wrap(String(str||''),Math.max(10,maxW),T.fs,T.wt,T.ff,T.it),k=Math.max(0,Math.floor(maxH/lh));return L.slice(0,k).map((l,i)=>tx(l,x,y+T.fs*.95+i*lh,{...T,maxW})).join('')}
const RX=(w,h,A,rx)=>`<rect class="b" width="${f1(w)}" height="${f1(h)}"${rx?` rx="${f1(rx)}"`:''} ${A}/>`;
const ELL=(w,h,A)=>`<ellipse class="b" cx="${f1(w/2)}" cy="${f1(h/2)}" rx="${f1(w/2)}" ry="${f1(h/2)}" ${A}/>`;
const HIT=(w,h)=>`<rect width="${f1(w)}" height="${f1(h)}" fill="transparent"/>`;
const P=(d,d2,o={})=>({...o,r:(w,h,A,A2)=>`<path class="b" d="${sp(d,w,h)}" ${A}/>`+(d2?`<path d="${sp(d2,w,h)}" ${A2}/>`:'')});
const BELOW=(w,h)=>({x:-40,y:h+4,w:w+80,h:40,va:'t',out:1});
const INSET=(l,t,r,b)=>(w,h)=>({x:w*l,y:h*t,w:w*(1-l-r),h:h*(1-t-b)});
const HC=c=>c.stroke==='none'?'#8a9aa3':c.stroke;
const TOPBAND=(w,hh,r,fill,op)=>`<path d="M${r} 0H${f1(w-r)}Q${f1(w)} 0 ${f1(w)} ${r}V${f1(hh)}H0V${r}Q0 0 ${r} 0Z" fill="${fill}" fill-opacity="${op}" stroke="none"/>`;

/* ---------- icon line-art, 100x100 ---------- */
const ICP={
 server:['M15 10h70v22H15zM15 39h70v22H15zM15 68h70v22H15z','M25 21h22M25 50h22M25 79h22M72 21h.1M72 50h.1M72 79h.1'],
 desktop:['M8 12h84v54H8z','M40 66l-4 16h28l-4-16M28 86h44'],laptop:['M18 16h64v46H18z','M6 70h88l-7 12H13z'],
 phone:['M32 4h36a6 6 0 0 1 6 6v80a6 6 0 0 1-6 6H32a6 6 0 0 1-6-6V10a6 6 0 0 1 6-6z','M45 86h10'],tablet:['M16 8h68a6 6 0 0 1 6 6v72a6 6 0 0 1-6 6H16a6 6 0 0 1-6-6V14a6 6 0 0 1 6-6z','M47 84h6'],
 router:['M8 46h84v30H8z','M26 46V22M74 46V22M20 61h.1M31 61h.1M42 61h.1M60 61h18'],switch:['M4 36h92v30H4z','M14 51h6M26 51h6M38 51h6M50 51h6M62 51h6M74 51h6M86 51h.1'],
 firewall:['M8 18h84v64H8z','M8 39h84M8 61h84M33 18v21M67 18v21M20 39v22M50 39v22M80 39v22M33 61v21M67 61v21'],
 cloud:['M28 78C14 78 6 68 8 57C10 47 19 42 27 43C29 30 40 22 52 23C64 24 72 32 74 42C86 41 95 50 94 61C93 71 85 78 75 78Z',''],
 wifi:['M32 70h36v18H32z','M50 61h.1M36 50a20 20 0 0 1 28 0M27 40a32 32 0 0 1 46 0M18 30a45 45 0 0 1 64 0'],printer:['M26 8h48v26H26zM8 34h84v38H8zM26 58h48v32H26z','M18 46h8'],
 storage:['M14 20a36 10 0 1 0 72 0a36 10 0 1 0-72 0zM14 20v60a36 10 0 0 0 72 0V20','M14 40a36 10 0 0 0 72 0M14 60a36 10 0 0 0 72 0'],
 user:['M66 30a16 16 0 1 1-32 0a16 16 0 1 1 32 0zM16 94c0-21 15-35 34-35s34 14 34 35z',''],
 users:['M48 32a13 13 0 1 1-26 0a13 13 0 1 1 26 0zM8 86c0-18 12-30 27-30s27 12 27 30z','M64 22a12 12 0 1 1 0 24M70 56c13 2 22 13 22 30H70'],
 lb:['M50 6a44 44 0 1 1 0 88a44 44 0 1 1 0-88z','M20 50h20M40 50l26-20M40 50h34M40 50l26 20M60 26l7 4-4 7M68 46l6 4-6 4M60 74l7-4-4-7'],mail:['M8 22h84v56H8z','M8 22l42 32 42-32'],
 globe:['M50 6a44 44 0 1 1 0 88a44 44 0 1 1 0-88z','M6 50h88M50 6c-16 13-16 75 0 88M50 6c16 13 16 75 0 88M14 28h72M14 72h72'],
 chip:['M28 28h44v44H28z','M38 28V14M50 28V14M62 28V14M38 72v14M50 72v14M62 72v14M28 38H14M28 50H14M28 62H14M72 38h14M72 50h14M72 62h14'],lock:['M24 44h52v46H24z','M34 44V30a16 16 0 0 1 32 0v14M50 60v14'],
 vm:['M10 14h80v58H10z','M30 86h40M50 72v14M26 30h48v26H26z'],container:['M50 8l38 20v44L50 92 12 72V28z','M12 28l38 20 38-20M50 48v44'],
 cluster:['M16 16h28v28H16zM56 16h28v28H56zM36 56h28v28H36z','M44 30h12M30 44l10 12M70 44l-10 12'],
 func:['M36 12c-11 0-11 9-11 18s-2 15-11 20c9 5 11 11 11 20s0 18 11 18M64 12c11 0 11 9 11 18s2 15 11 20c-9 5-11 11-11 20s0 18-11 18','M42 66l16-32'],
 cdn:['M50 10a40 40 0 1 1 0 80a40 40 0 1 1 0-80z','M10 50h80M50 10c-14 12-14 68 0 80M50 10c14 12 14 68 0 80M74 74l18 18M80 92h12V80'],dns:['M46 8v84','M46 16h34l8 11-8 11H46M46 46H18l-8 11 8 11h28'],
 api:['M38 8v22M62 8v22','M28 30h44v20a22 22 0 0 1-44 0zM50 72v20'],queue:['M8 34h84v32H8z','M29 34v32M50 34v32M71 34v32'],bolt:['M58 4L20 56h28l-8 40 40-54H52z',''],
 dwh:['M10 18a40 10 0 1 0 80 0a40 10 0 1 0-80 0zM10 18v64a40 10 0 0 0 80 0V18','M10 39a40 10 0 0 0 80 0M10 60a40 10 0 0 0 80 0'],chart:['M10 90h80','M20 90V58h14v32M43 90V30h14v60M66 90V46h14v44'],
 monitor:['M8 12h84v60H8z','M16 48h16l8-18 10 32 8-22 6 8h20M34 88h32M50 72v16'],key:['M44 50a18 18 0 1 1-36 0a18 18 0 1 1 36 0z','M44 50h48M80 50v16M66 50v12'],
 shieldu:['M50 4L88 18V48C88 72 70 88 50 96C30 88 12 72 12 48V18Z','M58 40a8 8 0 1 1-16 0a8 8 0 1 1 16 0M34 70c0-10 7-17 16-17s16 7 16 17'],bucket:['M14 22h72l-8 66H22z','M14 22c0 9 72 9 72 0'],
 bell:['M50 12c-16 0-26 12-26 28v18l-8 12h68l-8-12V40c0-16-10-28-26-28z','M42 78a8 8 0 0 0 16 0'],code:['M8 14h84v72H8z','M38 36L24 50l14 14M62 36l14 14-14 14M55 30L45 70'],
 cicd:['M78 40a30 30 0 0 0-56-6M22 60a30 30 0 0 0 56 6','M18 22v14h14M82 78V64H68'],ai:['M50 8l9 25 25 9-25 9-9 25-9-25-25-9 25-9z','M78 66l4 10 10 4-10 4-4 10-4-10-10-4 10-4z'],
 card:['M8 22h84v56H8z','M8 36h84M18 64h22'],doc:['M24 6h38l16 16v72H24z','M62 6v16h16M34 44h32M34 56h32M34 68h22'],folder:['M8 22h30l8 9h46v51H8z',''],
 clock:['M50 8a42 42 0 1 1 0 84a42 42 0 1 1 0-84z','M50 26v24l16 10'],shield:['M50 4L88 18V48C88 72 70 88 50 96C30 88 12 72 12 48V18Z','M34 50l11 11 21-22'],
 search:['M44 12a30 30 0 1 1 0 60a30 30 0 1 1 0-60z','M66 66l24 24'],cam:['M8 30h60v40H8z','M68 42l24-12v40L68 58'],
 iot:['M30 30h40v40H30z','M50 30V12M50 88V70M30 50H12M88 50H70M22 22l8 8M78 22l-8 8M22 78l8-8M78 78l-8-8'],
 net:['M50 10a10 10 0 1 1 0 20a10 10 0 1 1 0-20zM16 70a10 10 0 1 1 0 20a10 10 0 1 1 0-20zM84 70a10 10 0 1 1 0 20a10 10 0 1 1 0-20z','M50 30v20M50 50L18 70M50 50l32 20'],
 wan:['M50 6a44 44 0 1 1 0 88a44 44 0 1 1 0-88z','M28 50h44M60 38l12 12-12 12M40 62L28 50l12-12'],rack:['M20 4h60v92H20z','M28 14h44v10H28zM28 30h44v10H28zM28 46h44v10H28zM28 62h44v10H28zM28 78h44v10H28z'],
 person:['M66 26a16 16 0 1 1-32 0a16 16 0 1 1 32 0z','M20 94V74c0-12 8-20 18-20h24c10 0 18 8 18 20v20'],cart:['M8 14h14l12 50h48l10-36H28','M40 80a6 6 0 1 0 .1 0M76 80a6 6 0 1 0 .1 0'],
 money:['M8 26h84v48H8z','M50 38a12 12 0 1 1 0 24a12 12 0 1 1 0-24M20 38v24M80 38v24'],target:['M50 6a44 44 0 1 1 0 88a44 44 0 1 1 0-88z','M50 26a24 24 0 1 1 0 48a24 24 0 1 1 0-48M50 44a6 6 0 1 1 0 12a6 6 0 1 1 0-12'],
 idea:['M50 6a30 30 0 0 1 18 54v14H32V60A30 30 0 0 1 50 6z','M36 84h28M40 94h20M44 74V54l6-6 6 6v20'],flag:['M18 6v90','M18 10h60l-12 18 12 18H18'],
 home:['M10 46L50 10l40 36','M20 38v52h22V64h16v26h22V38'],chat:['M10 14h80v54H44L24 86V68H10z','M26 34h48M26 48h32'],
 trophy:['M30 8h40v24a20 20 0 0 1-40 0z','M30 16H14c0 14 8 22 18 22M70 16h16c0 14-8 22-18 22M50 52v18M34 90h32M38 70h24v20H38'],cal:['M10 16h80v74H10z','M10 34h80M30 8v16M70 8v16M24 50h10M45 50h10M66 50h10M24 68h10M45 68h10'],
 gear:[gearD(8),'']};
function I(k,o={}){return{icon:1,lb:'below',...o,r:(w,h,A,A2,c)=>{const[d,d2]=ICP[k]||ICP.cloud,s=Math.min(w,h)/100,ox=(w-100*s)/2,oy=(h-100*s)/2,swi=f1(c.sw/s),st=c.stroke==='none'?'none':c.stroke;
 return HIT(w,h)+`<g transform="translate(${f1(ox)} ${f1(oy)}) scale(${f3(s)})"><path class="b" d="${d}" fill="${c.fill}" fill-rule="evenodd" stroke="${st}" stroke-width="${swi}" stroke-linejoin="round" stroke-linecap="round"/>${d2?`<path d="${d2}" fill="none" stroke="${st}" stroke-width="${swi}" stroke-linejoin="round" stroke-linecap="round"/>`:''}</g>`}}}

/* ---------- compartment shapes: UML class, ER table, table, list ---------- */
const KEYRE=/^\s*(PK\s*,\s*FK|PK\s+FK|PK|FK|UK)\b[\s:]*/i;
function classComps(L){const c=[[]];for(const l of L)if(/^\s*(--+|—+|_{3,})\s*$/.test(l))c.push([]);else c[c.length-1].push(l);return c}
const LISTR={
 umlClass(w,h,A,A2,c,n,T){const lh=Math.round(T.fs*1.55),cps=classComps(String(n.label||'').split('\n')),hs=cps.map((p,i)=>i===0?Math.max(30,p.length*lh+12):Math.max(14,p.length*lh+10)),tot=hs.reduce((a,b)=>a+b,0);if(tot<h)hs[hs.length-1]+=h-tot;
  let s=RX(w,h,A,0)+`<rect width="${f1(w)}" height="${f1(Math.min(hs[0],h))}" fill="${HC(c)}" fill-opacity=".1" stroke="none"/>`,y=0;
  cps.forEach((p,i)=>{if(y>=h-2)return;if(i)s+=`<path d="M0 ${f1(y)}H${f1(w)}" ${A2}/>`;
   if(i===0){const y0=y+(hs[0]-p.length*lh)/2+lh*.7;p.forEach((l,j)=>{const t=l.trim(),stx=/^(«.*»|<<.*>>)$/.test(t);s+=tx(t,w/2,y0+j*lh,{...T,wt:stx?400:700,it:stx||T.it,fs:stx?T.fs-1:T.fs,anchor:'middle',maxW:w-12})})}
   else p.forEach((l,j)=>{const yy=y+5+lh*.72+j*lh;if(yy<h)s+=tx(l,8,yy,{...T,maxW:w-14})});y+=hs[i]});return s},
 erTable(w,h,A,A2,c,n,T){const L=String(n.label||'').split('\n'),lh=Math.round(T.fs*1.5),hh=Math.max(30,lh+12),rh=Math.max(22,lh+6),rows=L.slice(1),kc=keyCol(rows,T);
  let s=RX(w,h,A,4)+TOPBAND(w,hh,4,HC(c),.16)+`<path d="M0 ${hh}H${f1(w)}" ${A2}/>`+tx(L[0]||'',w/2,hh/2+T.fs*.36,{...T,wt:700,anchor:'middle',maxW:w-12});
  if(kc&&rows.length)s+=`<path d="M${kc} ${hh}V${f1(Math.min(h,hh+rows.length*rh))}" ${A2} stroke-opacity=".35"/>`;
  rows.forEach((r,i)=>{const y=hh+i*rh;if(y+rh>h+2)return;const m=r.match(KEYRE),key=m?m[1].replace(/\s+/g,'').toUpperCase():'',body=m?r.slice(m[0].length):r.trim();
   if(i)s+=`<path d="M0 ${f1(y)}H${f1(w)}" ${A2} stroke-opacity=".22"/>`;if(key)s+=tx(key,kc/2,y+rh/2+T.fs*.34,{...T,fs:T.fs-2,wt:700,anchor:'middle'});
   s+=tx(body,kc+8,y+rh/2+T.fs*.36,{...T,wt:key.includes('PK')?600:T.wt,ud:T.ud||key.includes('PK'),maxW:w-kc-14})});return s},
 table(w,h,A,A2,c,n,T){const rows=String(n.label||'').split('\n').map(l=>l.split('|').map(x=>x.trim())),nr=Math.max(1,rows.length),nc=Math.max(1,...rows.map(r=>r.length)),rh=h/nr,cw=w/nc;
  let s=RX(w,h,A,0)+`<rect width="${f1(w)}" height="${f1(rh)}" fill="${HC(c)}" fill-opacity=".12" stroke="none"/>`;
  for(let i=1;i<nr;i++)s+=`<path d="M0 ${f1(i*rh)}H${f1(w)}" ${A2} stroke-opacity=".45"/>`;for(let j=1;j<nc;j++)s+=`<path d="M${f1(j*cw)} 0V${f1(h)}" ${A2} stroke-opacity=".45"/>`;
  rows.forEach((r,i)=>r.forEach((t,j)=>{if(t)s+=tx(t,j*cw+8,i*rh+rh/2+T.fs*.36,{...T,wt:i===0?700:T.wt,maxW:cw-14})}));return s},
 list(w,h,A,A2,c,n,T){const L=String(n.label||'').split('\n'),lh=Math.round(T.fs*1.5),hh=Math.max(30,lh+12),rh=Math.max(22,lh+6);
  let s=RX(w,h,A,4)+TOPBAND(w,hh,4,HC(c),.14)+`<path d="M0 ${hh}H${f1(w)}" ${A2}/>`+tx(L[0]||'',10,hh/2+T.fs*.36,{...T,wt:700,maxW:w-20});
  L.slice(1).forEach((r,i)=>{const y=hh+i*rh;if(y+rh>h+2)return;if(i)s+=`<path d="M8 ${f1(y)}H${f1(w-8)}" ${A2} stroke-opacity=".18"/>`;s+=tx(r,10,y+rh/2+T.fs*.36,{...T,maxW:w-20})});return s}};
function keyCol(rows,T){let m=0;for(const r of rows){const k=r.match(KEYRE);if(k)m=Math.max(m,tw(k[1].replace(/\s+/g,'').toUpperCase(),T.fs-2,700,T.ff))}return m?Math.max(32,Math.ceil(m)+14):0}
function autoSize(n){const s=shapeOf(n);if(!(SH[s]&&SH[s].auto))return;const T=TS(n,ncol(n)),L=String(n.label||'').split('\n'),mw=Math.max(0,...L.map(l=>tw(l,T.fs,700,T.ff)));const up=v=>Math.ceil(v/G)*G;
 if(s==='umlClass'){const lh=Math.round(T.fs*1.55);n.h=classComps(L).reduce((a,p,i)=>a+(i===0?Math.max(30,p.length*lh+12):Math.max(14,p.length*lh+10)),0);n.w=Math.max(n.w,up(mw+28))}
 else if(s==='erTable'||s==='list'){const lh=Math.round(T.fs*1.5),kc=s==='erTable'?keyCol(L.slice(1),T):0;n.h=Math.max(30,lh+12)+Math.max(1,L.length-1)*Math.max(22,lh+6);n.w=Math.max(n.w,up(mw+kc+30))}
 else if(s==='table'){const rows=L.map(l=>l.split('|')),nc=Math.max(1,...rows.map(r=>r.length)),cm=Math.max(40,...rows.flat().map(t=>tw(t.trim(),T.fs,700,T.ff)));n.h=Math.max(n.h,rows.length*30);n.w=Math.max(n.w,up(nc*(cm+22)))}}

/* ---------- mockup / UI renderers (draw their own text) ---------- */
const UI={
 btn:(w,h,A,A2,c,n,T)=>RX(w,h,A,Math.min(8,h/2))+tx(lb1(n),w/2,h/2+T.fs*.36,{...T,wt:Math.max(600,T.wt),anchor:'middle',maxW:w-12}),
 input:(w,h,A,A2,c,n,T)=>RX(w,h,A,6)+tx(lb1(n),10,h/2+T.fs*.36,{...T,maxW:w-20}),
 textarea:(w,h,A,A2,c,n,T)=>RX(w,h,A,6)+txLines(n.label,10,8,w-20,h-16,T)+`<path d="M${f1(w-12)} ${f1(h-4)}L${f1(w-4)} ${f1(h-12)}M${f1(w-8)} ${f1(h-4)}L${f1(w-4)} ${f1(h-8)}" ${A2}/>`,
 search:(w,h,A,A2,c,n,T)=>{const r=h*.17;return RX(w,h,A,h/2)+`<circle cx="${f1(h*.5)}" cy="${f1(h/2-1)}" r="${f1(r)}" ${A2}/><path d="M${f1(h*.5+r*.7)} ${f1(h/2-1+r*.7)}l${f1(r*.8)} ${f1(r*.8)}" ${A2}/>`+tx(lb1(n),h*.92,h/2+T.fs*.36,{...T,maxW:w-h-10})},
 select:(w,h,A,A2,c,n,T)=>RX(w,h,A,6)+tx(lb1(n),10,h/2+T.fs*.36,{...T,maxW:w-40})+`<path d="M${f1(w-22)} ${f1(h/2-3)}l6 6 6-6" ${A2}/>`,
 check:(w,h,A,A2,c,n,T)=>{const y=h/2-8;return HIT(w,h)+`<rect class="b" y="${f1(y)}" width="16" height="16" rx="3" ${A}/><path d="M3.5 ${f1(y+8)}l3.5 3.5 6-7" fill="none" stroke="${HC(c)}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`+tx(lb1(n),24,h/2+T.fs*.36,{...T,maxW:w-26})},
 radio:(w,h,A,A2,c,n,T)=>HIT(w,h)+`<circle class="b" cx="8" cy="${f1(h/2)}" r="8" ${A}/><circle cx="8" cy="${f1(h/2)}" r="4" fill="${HC(c)}"/>`+tx(lb1(n),24,h/2+T.fs*.36,{...T,maxW:w-26}),
 toggle:(w,h,A,A2,c,n,T)=>HIT(w,h)+`<rect class="b" y="${f1(h/2-10)}" width="36" height="20" rx="10" fill="${HC(c)}" stroke="none"/><circle cx="26" cy="${f1(h/2)}" r="7" fill="#ffffff"/>`+tx(lb1(n),46,h/2+T.fs*.36,{...T,maxW:w-48}),
 slider:(w,h,A,A2,c)=>{const y=h/2,x=w*.6;return HIT(w,h)+`<path d="M4 ${f1(y)}H${f1(w-4)}" stroke="${HC(c)}" stroke-opacity=".3" stroke-width="4" stroke-linecap="round"/><path d="M4 ${f1(y)}H${f1(x)}" stroke="${HC(c)}" stroke-width="4" stroke-linecap="round"/><circle class="b" cx="${f1(x)}" cy="${f1(y)}" r="8" fill="#ffffff" stroke="${HC(c)}" stroke-width="2"/>`},
 progress:(w,h,A,A2,c,n)=>{const m=String(n.label||'').match(/(\d{1,3})\s*%/),p=m?clamp(+m[1],0,100)/100:.65,bh=Math.min(12,h*.5),y=h/2-bh/2;return HIT(w,h)+`<rect class="b" y="${f1(y)}" width="${f1(w)}" height="${f1(bh)}" rx="${f1(bh/2)}" fill="${c.fill==='none'?'#e5ecef':c.fill}" stroke="none"/><rect y="${f1(y)}" width="${f1(w*p)}" height="${f1(bh)}" rx="${f1(bh/2)}" fill="${HC(c)}"/>`},
 tabs:(w,h,A,A2,c,n,T)=>{const it=lb1(n).split('|').map(s=>s.trim()).filter(Boolean),k=Math.max(1,it.length),cw=w/k;let s=`<rect class="b" width="${f1(w)}" height="${f1(h)}" fill="${c.fill}" stroke="none"/><path d="M0 ${f1(h)}H${f1(w)}" ${A2} stroke-opacity=".4"/>`;
  it.forEach((t,i)=>{s+=tx(t,i*cw+cw/2,h/2+T.fs*.36,{...T,wt:i===0?700:T.wt,col:i===0?HC(c):T.col,anchor:'middle',maxW:cw-8});if(i===0)s+=`<path d="M8 ${f1(h-1.5)}H${f1(cw-8)}" stroke="${HC(c)}" stroke-width="3"/>`});return s},
 nav:(w,h,A,A2,c,n,T)=>{const it=lb1(n).split('|').map(s=>s.trim()).filter(Boolean);let s=RX(w,h,A,0)+(it[0]?tx(it[0],14,h/2+T.fs*.4,{...T,wt:700,fs:T.fs+2,maxW:w*.4}):''),x=w-14;
  for(let i=it.length-1;i>=1;i--){const ww=tw(it[i],T.fs,T.wt,T.ff);if(x-ww<w*.42)break;s+=tx(it[i],x,h/2+T.fs*.36,{...T,anchor:'end'});x-=ww+22}return s},
 card:(w,h,A,A2,c,n,T)=>{const L=String(n.label||'').split('\n');return RX(w,h,A,10)+tx(L[0]||'',14,14+T.fs,{...T,wt:700,fs:T.fs+1,maxW:w-28})+txLines(L.slice(1).join('\n'),14,24+T.fs,w-28,h-36-T.fs,{...T,col:MUTE()})},
 avatar:(w,h,A,A2,c)=>{const r=Math.min(w,h)/2;return ELL(w,h,A)+`<circle cx="${f1(w/2)}" cy="${f1(h*.4)}" r="${f1(r*.3)}" fill="${HC(c)}" fill-opacity=".55"/><path d="M${f1(w/2-r*.55)} ${f1(h*.84)}a${f1(r*.55)} ${f1(r*.42)} 0 0 1 ${f1(r*1.1)} 0z" fill="${HC(c)}" fill-opacity=".55"/>`},
 image:(w,h,A,A2,c)=>RX(w,h,A,4)+`<path d="M${f1(w*.12)} ${f1(h*.8)}L${f1(w*.38)} ${f1(h*.45)}L${f1(w*.56)} ${f1(h*.66)}L${f1(w*.7)} ${f1(h*.52)}L${f1(w*.88)} ${f1(h*.8)}Z" fill="${HC(c)}" fill-opacity=".25" stroke="none"/><circle cx="${f1(w*.72)}" cy="${f1(h*.3)}" r="${f1(Math.min(w,h)*.08)}" fill="${HC(c)}" fill-opacity=".3"/>`,
 lines:(w,h,A,A2,c)=>{let s=HIT(w,h);const k=Math.max(1,Math.floor(h/18)),ws=[1,.96,.9,.94];for(let i=0;i<k;i++)s+=`<rect y="${f1(i*18+3)}" width="${f1(w*(i===k-1&&k>1?.6:ws[i%4]))}" height="9" rx="4.5" fill="${HC(c)}" fill-opacity=".22"/>`;return s},
 alert:(w,h,A,A2,c,n,T)=>RX(w,h,A,8)+`<circle cx="22" cy="${f1(h/2)}" r="9" fill="${HC(c)}"/><path d="M22 ${f1(h/2-1)}v6M22 ${f1(h/2-5)}v.5" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/>`+tx(lb1(n),40,h/2+T.fs*.36,{...T,maxW:w-50}),
 pager:(w,h,A,A2,c,n,T)=>{const it=lb1(n).split(/\s+/).filter(Boolean),bw=Math.min(36,w/Math.max(1,it.length)-4,h);let s=HIT(w,h);it.forEach((t,i)=>{const x=i*(bw+4),on=i===1;s+=`<rect class="b" x="${f1(x)}" y="${f1(h/2-bw/2)}" width="${f1(bw)}" height="${f1(bw)}" rx="6" fill="${on?HC(c):c.fill}" stroke="${HC(c)}" stroke-width="1"/>`+tx(t,x+bw/2,h/2+T.fs*.36,{...T,col:on?'#ffffff':T.col,anchor:'middle'})});return s},
 video:(w,h,A,A2,c)=>{const m=Math.min(w,h);return RX(w,h,A,6)+`<circle cx="${f1(w/2)}" cy="${f1(h/2)}" r="${f1(m*.16)}" fill="#ffffff" fill-opacity=".9"/><path d="M${f1(w/2-m*.05)} ${f1(h/2-m*.08)}l${f1(m*.13)} ${f1(m*.08)}l-${f1(m*.13)} ${f1(m*.08)}Z" fill="${c.fill==='none'?'#06222e':c.fill}"/>`},
 chart:(w,h,A,A2,c)=>{let s=RX(w,h,A,6);const v=[.45,.7,.55,.85,.6,.9],bw=(w-24)/v.length;v.forEach((t,i)=>{const bh=(h-24)*t;s+=`<rect x="${f1(12+i*bw+bw*.15)}" y="${f1(h-12-bh)}" width="${f1(bw*.7)}" height="${f1(bh)}" rx="2" fill="${HC(c)}" fill-opacity="${i===v.length-1?1:.45}"/>`});return s},
 iconbtn:(w,h,A)=>ELL(w,h,A)+`<path d="M${f1(w/2)} ${f1(h*.3)}V${f1(h*.7)}M${f1(w*.3)} ${f1(h/2)}H${f1(w*.7)}" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/>`,
 browser:(w,h,A,A2,c,n,T)=>{const hh=34;return RX(w,h,A,8)+TOPBAND(w,hh,8,HC(c),.1)+`<path d="M0 ${hh}H${f1(w)}" ${A2}/><circle cx="16" cy="17" r="4.5" fill="#ff5f57"/><circle cx="30" cy="17" r="4.5" fill="#febc2e"/><circle cx="44" cy="17" r="4.5" fill="#28c840"/><rect x="60" y="8" width="${f1(Math.max(20,w-72))}" height="18" rx="9" fill="${PAPER()}" stroke="${HC(c)}" stroke-opacity=".3"/>`+tx(lb1(n),72,17+Math.min(T.fs,12)*.36,{...T,fs:Math.min(T.fs,12),col:MUTE(),maxW:w-90})},
 phone:(w,h,A,A2,c)=>{const r=Math.min(28,w*.14);return RX(w,h,A,r)+`<rect x="${f1(w/2-w*.14)}" y="10" width="${f1(w*.28)}" height="9" rx="4.5" fill="${HC(c)}"/><rect x="${f1(w/2-w*.18)}" y="${f1(h-12)}" width="${f1(w*.36)}" height="4" rx="2" fill="${HC(c)}" fill-opacity=".6"/>`},
 win:(w,h,A,A2,c,n,T)=>{const hh=30;return RX(w,h,A,6)+TOPBAND(w,hh,6,HC(c),.1)+`<path d="M0 ${hh}H${f1(w)}" ${A2}/>`+tx(lb1(n),12,hh/2+T.fs*.36,{...T,wt:600,maxW:w-90})+`<path d="M${f1(w-66)} 15h10M${f1(w-44)} 10h9v9h-9zM${f1(w-22)} 11l8 8M${f1(w-14)} 11l-8 8" ${A2}/>`},
 modal:(w,h,A,A2,c,n,T)=>{const hh=42;return RX(w,h,A,10)+`<path d="M0 ${hh}H${f1(w)}" ${A2} stroke-opacity=".3"/>`+tx(lb1(n),16,hh/2+T.fs*.42,{...T,wt:700,fs:T.fs+2,maxW:w-60})+`<path d="M${f1(w-27)} ${hh/2-6}l12 12M${f1(w-15)} ${hh/2-6}l-12 12" ${A2}/>`+txLines(String(n.label||'').split('\n').slice(1).join('\n'),16,hh+10,w-32,h-hh-20,{...T,col:MUTE()})}};
const UIS=(k,o={})=>({noTxt:1,...o,r:(w,h,A,A2,c,n)=>UI[k](w,h,A,A2,c,n,TS(n,c))});

/* ---------- BPMN ---------- */
const BM={user:(c)=>`<g fill="none" stroke="${c}" stroke-width="1.3"><circle cx="8" cy="5" r="3.2"/><path d="M2 15c0-4 2.6-6 6-6s6 2 6 6z"/></g>`,
 service:(c)=>`<g fill="none" stroke="${c}" stroke-width="1.3"><circle cx="8" cy="8" r="4.4"/><circle cx="8" cy="8" r="1.8"/><path d="M8 1v2.4M8 12.6V15M1 8h2.4M12.6 8H15M3 3l1.7 1.7M11.3 11.3L13 13M3 13l1.7-1.7M11.3 4.7L13 3"/></g>`,
 send:(c)=>`<rect x="1" y="3" width="14" height="10" fill="${c}"/><path d="M1 3l7 5 7-5" fill="none" stroke="#ffffff" stroke-width="1.2"/>`,
 receive:(c)=>`<g fill="none" stroke="${c}" stroke-width="1.3"><rect x="1" y="3" width="14" height="10"/><path d="M1 3l7 5 7-5"/></g>`,
 script:(c)=>`<path d="M4 1h10c-2 3-2 5 0 7s2 4 0 7H2c2-3 2-5 0-7S2 4 4 1zM5 5h6M5 8h6M5 11h6" fill="none" stroke="${c}" stroke-width="1.2"/>`,
 rule:(c)=>`<g fill="none" stroke="${c}" stroke-width="1.2"><rect x="1" y="2" width="14" height="12"/><path d="M1 6h14M5 6v8"/></g>`};
const bTask=mk=>({lb:INSET(.06,.12,.06,.06),dx:'rounded=1;arcSize=12;',r:(w,h,A,A2,c)=>RX(w,h,A,Math.min(10,h/4))+(mk?`<g transform="translate(7 7)">${BM[mk](HC(c))}</g>`:'')});
const EVM={msg:(st,f,end)=>`<rect x="28" y="34" width="44" height="32" fill="${end?st:'none'}" stroke="${st}" stroke-width="4"/><path d="M28 34l22 16 22-16" fill="none" stroke="${end?f:st}" stroke-width="4"/>`,
 timer:(st)=>`<circle cx="50" cy="50" r="24" fill="none" stroke="${st}" stroke-width="4"/><path d="M50 32v18l12 8" stroke="${st}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
 err:(st)=>`<path d="M30 70l10-34 12 20 14-24-8 38-12-20z" fill="${st}"/>`,term:(st)=>`<circle cx="50" cy="50" r="22" fill="${st}"/>`,
 signal:(st,f,end)=>`<path d="M50 28l24 40H26z" fill="${end?st:'none'}" stroke="${st}" stroke-width="4" stroke-linejoin="round"/>`};
const bEv=(type,mk)=>({lb:'below',dx:'ellipse;',r:(w,h,A,A2,c)=>{const st=HC(c),sw=type==='end'?Math.max(3,c.sw*2.2):c.sw,m=Math.min(w,h)/100,f=c.fill==='none'?'#ffffff':c.fill;
 let s=`<ellipse class="b" cx="${f1(w/2)}" cy="${f1(h/2)}" rx="${f1(w/2-sw/2)}" ry="${f1(h/2-sw/2)}" fill="${c.fill}" stroke="${st}" stroke-width="${f1(sw)}"/>`;
 if(type==='inter')s+=`<ellipse cx="${f1(w/2)}" cy="${f1(h/2)}" rx="${f1(w/2-4.5)}" ry="${f1(h/2-4.5)}" fill="none" stroke="${st}" stroke-width="${c.sw}"/>`;
 if(mk)s+=`<g transform="translate(${f1(w/2-50*m)} ${f1(h/2-50*m)}) scale(${f3(m)})">${EVM[mk](st,f,type==='end')}</g>`;return s}});
const GWM={x:st=>`<path d="M36 36l28 28M64 36L36 64" stroke="${st}" stroke-width="7" stroke-linecap="round"/>`,p:st=>`<path d="M50 30v40M30 50h40" stroke="${st}" stroke-width="7" stroke-linecap="round"/>`,
 o:st=>`<circle cx="50" cy="50" r="18" fill="none" stroke="${st}" stroke-width="6"/>`,e:st=>`<circle cx="50" cy="50" r="22" fill="none" stroke="${st}" stroke-width="3"/><circle cx="50" cy="50" r="17" fill="none" stroke="${st}" stroke-width="3"/><path d="M50 38l11 8-4 13H43l-4-13z" fill="none" stroke="${st}" stroke-width="3"/>`,
 c:st=>`<path d="M50 30v40M30 50h40M36 36l28 28M64 36L36 64" stroke="${st}" stroke-width="6" stroke-linecap="round"/>`};
const bGw=mk=>({lb:'below',dx:'rhombus;',r:(w,h,A,A2,c)=>{const m=Math.min(w,h)/100;return `<path class="b" d="${sp('M50 0L100 50L50 100L0 50Z',w,h)}" ${A}/>`+(mk?`<g transform="translate(${f1(w/2-50*m)} ${f1(h/2-50*m)}) scale(${f3(m)})">${GWM[mk](HC(c))}</g>`:'')}});

/* ---------- shape registry ---------- */
const SH={
 rect:{r:(w,h,A,A2,c,n)=>RX(w,h,A,n&&n.style&&n.style.rounded?Math.min(10,h/4,w/4):0),dx:'rounded=0;'},
 round:{r:(w,h,A)=>RX(w,h,A,Math.min(12,h/4,w/4)),dx:'rounded=1;arcSize=18;'},
 pill:{r:(w,h,A)=>RX(w,h,A,Math.min(w,h)/2),dx:'rounded=1;arcSize=50;'},
 ellipse:{r:(w,h,A)=>ELL(w,h,A),lb:INSET(.13,.13,.13,.13),dx:'ellipse;'},
 circleB:{r:(w,h,A)=>ELL(w,h,A),lb:'below',dx:'ellipse;'},
 diamond:P('M50 0L100 50L50 100L0 50Z',null,{lb:INSET(.18,.18,.18,.18),dx:'rhombus;'}),
 triangle:P('M50 0L100 100H0Z',null,{lb:INSET(.22,.42,.22,.04),dx:'triangle;direction=north;'}),
 rtri:P('M0 0L100 100H0Z',null,{lb:INSET(.05,.45,.42,.04)}),
 para:P('M18 0H100L82 100H0Z',null,{lb:INSET(.14,.06,.14,.06),dx:'shape=parallelogram;perimeter=parallelogramPerimeter;fixedSize=1;'}),
 trap:P('M20 0H80L100 100H0Z',null,{lb:INSET(.16,.06,.16,.06),dx:'shape=trapezoid;perimeter=trapezoidPerimeter;fixedSize=1;'}),
 pent:P(regPoly(5),null,{lb:INSET(.18,.26,.18,.1)}),
 hex:P('M15 0H85L100 50L85 100H15L0 50Z',null,{lb:INSET(.13,.06,.13,.06),dx:'shape=hexagon;perimeter=hexagonPerimeter2;fixedSize=1;'}),
 hept:P(regPoly(7),null,{lb:INSET(.18,.18,.18,.18)}),
 oct:P('M29 0H71L100 29V71L71 100H29L0 71V29Z',null,{lb:INSET(.1,.1,.1,.1)}),
 star5:P(starPoly(5,.42),null,{lb:INSET(.3,.36,.3,.24)}),star6:P(starPoly(6,.55),null,{lb:INSET(.24,.26,.24,.26)}),star4:P(starPoly(4,.32),null,{lb:INSET(.32,.36,.32,.36)}),
 cross:P('M35 0H65V35H100V65H65V100H35V65H0V35H35Z',null,{lb:INSET(.36,.36,.36,.36),dx:'shape=cross;'}),
 cyl:{r:(w,h,A,A2)=>{const r=f1(Math.min(12,h*.16));return `<path class="b" d="M0 ${r}A${f1(w/2)} ${r} 0 0 1 ${f1(w)} ${r}V${f1(h-r)}A${f1(w/2)} ${r} 0 0 1 0 ${f1(h-r)}Z" ${A}/><path d="M0 ${r}A${f1(w/2)} ${r} 0 0 0 ${f1(w)} ${r}" ${A2}/>`},lb:(w,h)=>{const r=Math.min(12,h*.16);return{x:6,y:r*2,w:w-12,h:h-r*2-4}},dx:'shape=cylinder3;boundedLbl=1;backgroundOutline=1;size=10;'},
 hcyl:{r:(w,h,A,A2)=>{const r=f1(Math.min(12,w*.1));return `<path class="b" d="M${r} 0H${f1(w-r)}A${r} ${f1(h/2)} 0 0 1 ${f1(w-r)} ${f1(h)}H${r}A${r} ${f1(h/2)} 0 0 1 ${r} 0Z" ${A}/><path d="M${f1(w-r)} 0A${r} ${f1(h/2)} 0 0 0 ${f1(w-r)} ${f1(h)}" ${A2}/>`},lb:(w,h)=>({x:14,y:4,w:w-36,h:h-8}),dx:'shape=cylinder3;boundedLbl=1;backgroundOutline=1;size=10;direction=south;'},
 cube:{r:(w,h,A,A2)=>{const d=Math.min(18,w*.2,h*.2);return `<path class="b" d="M0 ${f1(d)}L${f1(d)} 0H${f1(w)}V${f1(h-d)}L${f1(w-d)} ${f1(h)}H0Z" ${A}/><path d="M0 ${f1(d)}H${f1(w-d)}L${f1(w)} 0M${f1(w-d)} ${f1(d)}V${f1(h)}" ${A2}/>`},lb:(w,h)=>{const d=Math.min(18,w*.2,h*.2);return{x:6,y:d+4,w:w-d-12,h:h-d-8}},dx:'shape=cube;size=14;'},
 donut:{r:(w,h,A)=>`<path class="b" fill-rule="evenodd" d="M0 ${f1(h/2)}A${f1(w/2)} ${f1(h/2)} 0 1 0 ${f1(w)} ${f1(h/2)}A${f1(w/2)} ${f1(h/2)} 0 1 0 0 ${f1(h/2)}ZM${f1(w*.25)} ${f1(h/2)}A${f1(w*.25)} ${f1(h*.25)} 0 1 1 ${f1(w*.75)} ${f1(h/2)}A${f1(w*.25)} ${f1(h*.25)} 0 1 1 ${f1(w*.25)} ${f1(h/2)}Z" ${A}/>`,lb:INSET(.3,.3,.3,.3)},
 halfc:P('M0 100A50 100 0 0 1 100 100Z',null,{lb:INSET(.16,.45,.16,.02)}),
 frame:{r:(w,h,A)=>{const k=Math.min(w,h)*.12;return `<path class="b" fill-rule="evenodd" d="M0 0H${f1(w)}V${f1(h)}H0ZM${f1(k)} ${f1(k)}V${f1(h-k)}H${f1(w-k)}V${f1(k)}Z" ${A}/>`},lb:INSET(.15,.15,.15,.15)},
 lshape:P('M0 0H38V62H100V100H0Z',null,{lb:INSET(.04,.66,.04,.04)}),tee:P('M0 0H100V35H65V100H35V35H0Z',null,{lb:INSET(.04,.04,.04,.67)}),
 step:P('M0 0H82L100 50L82 100H0L18 50Z',null,{lb:INSET(.2,.06,.2,.06),dx:'shape=step;perimeter=stepPerimeter;fixedSize=1;'}),
 chevron:P('M0 0H75L100 50L75 100H0L25 50Z',null,{lb:INSET(.26,.06,.26,.06),dx:'shape=step;perimeter=stepPerimeter;fixedSize=1;size=25;'}),
 homeplate:P('M0 0H75L100 50L75 100H0Z',null,{lb:INSET(.06,.06,.26,.06)}),
 callout:P('M0 0H100V72H46L24 100L28 72H0Z',null,{lb:(w,h)=>({x:6,y:4,w:w-12,h:h*.72-8}),dx:'shape=callout;perimeter=calloutPerimeter;'}),
 calloutR:{r:(w,h,A)=>{const bh=h*.72,r=Math.min(14,bh/3,w/4);return `<path class="b" d="M${f1(r)} 0H${f1(w-r)}A${f1(r)} ${f1(r)} 0 0 1 ${f1(w)} ${f1(r)}V${f1(bh-r)}A${f1(r)} ${f1(r)} 0 0 1 ${f1(w-r)} ${f1(bh)}H${f1(w*.42)}L${f1(w*.2)} ${f1(h)}L${f1(w*.26)} ${f1(bh)}H${f1(r)}A${f1(r)} ${f1(r)} 0 0 1 0 ${f1(bh-r)}V${f1(r)}A${f1(r)} ${f1(r)} 0 0 1 ${f1(r)} 0Z" ${A}/>`},lb:(w,h)=>({x:8,y:4,w:w-16,h:h*.72-8})},
 cloud:{r:(w,h,A)=>`<path class="b" d="M${f1(w*.24)} ${f1(h*.92)}C${f1(w*.06)} ${f1(h*.92)} ${f1(-w*.02)} ${f1(h*.62)} ${f1(w*.13)} ${f1(h*.5)}C${f1(w*.05)} ${f1(h*.2)} ${f1(w*.33)} ${f1(h*.04)} ${f1(w*.45)} ${f1(h*.2)}C${f1(w*.55)} ${f1(-h*.04)} ${f1(w*.86)} ${f1(h*.04)} ${f1(w*.84)} ${f1(h*.34)}C${f1(w*1.04)} ${f1(h*.36)} ${f1(w*1.04)} ${f1(h*.92)} ${f1(w*.78)} ${f1(h*.92)}Z" ${A}/>`,lb:(w,h)=>({x:w*.15,y:h*.22,w:w*.7,h:h*.62}),dx:'ellipse;shape=cloud;'},
 thought:{r:(w,h,A,A2,c,n)=>SH.cloud.r(w,h*.82,A)+`<ellipse class="b" cx="${f1(w*.2)}" cy="${f1(h*.88)}" rx="${f1(w*.05)}" ry="${f1(h*.04)}" ${A}/><ellipse class="b" cx="${f1(w*.1)}" cy="${f1(h*.97)}" rx="${f1(w*.03)}" ry="${f1(h*.025)}" ${A}/>`,lb:(w,h)=>({x:w*.15,y:h*.18,w:w*.7,h:h*.5})},
 heart:P('M50 96C30 78 0 60 0 31C0 14 12 2 28 2C38 2 46 8 50 17C54 8 62 2 72 2C88 2 100 14 100 31C100 60 70 78 50 96Z',null,{lb:INSET(.2,.18,.2,.26)}),
 moon:P('M62 2A48 48 0 1 0 98 66A40 40 0 1 1 62 2Z',null,{lb:INSET(.12,.3,.45,.3)}),
 bolt:P('M60 0L14 58H44L34 100L86 38H56Z',null,{lb:INSET(.3,.4,.3,.3)}),
 card:P('M22 0H100V100H0V22Z',null,{dx:'shape=card;'}),
 tape:P('M0 9C25 -4 75 22 100 9V91C75 104 25 78 0 91Z',null,{lb:INSET(.04,.13,.04,.13),dx:'shape=tape;'}),
 note:{r:(w,h,A,A2)=>{const k=f1(Math.min(16,w*.15,h*.25));return `<path class="b" d="M0 0H${f1(w-k)}L${f1(w)} ${k}V${f1(h)}H0Z" ${A}/><path d="M${f1(w-k)} 0V${k}H${f1(w)}" ${A2}/>`},lb:(w,h)=>({x:10,y:10,w:w-28,h:h-16,ha:'l',va:'t'}),dx:'shape=note;size=14;'},
 doc:{r:(w,h,A)=>{const a=Math.min(10,h*.14);return `<path class="b" d="M0 0H${f1(w)}V${f1(h-a)}C${f1(w*.75)} ${f1(h-a*2.6)} ${f1(w*.3)} ${f1(h+a*1.2)} 0 ${f1(h-a*.6)}Z" ${A}/>`},lb:(w,h)=>({x:6,y:4,w:w-12,h:h-14}),dx:'shape=document;boundedLbl=1;'},
 mdoc:{r:(w,h,A)=>{const o=Math.min(8,w*.06,h*.08),a=Math.min(9,h*.12),W=w-2*o,H=h-2*o,dp=(x,y)=>`M${f1(x)} ${f1(y)}H${f1(x+W)}V${f1(y+H-a)}C${f1(x+W*.75)} ${f1(y+H-a*2.6)} ${f1(x+W*.3)} ${f1(y+H+a*1.2)} ${f1(x)} ${f1(y+H-a*.6)}Z`;return `<path class="b" d="${dp(2*o,0)}" ${A}/><path class="b" d="${dp(o,o)}" ${A}/><path class="b" d="${dp(0,2*o)}" ${A}/>`},lb:(w,h)=>{const o=Math.min(8,w*.06,h*.08);return{x:6,y:2*o+4,w:w-2*o-12,h:h-2*o-16}}},
 folder:P('M0 0H40L48 14H100V100H0Z','M0 14H48',{lb:(w,h)=>({x:6,y:h*.14+4,w:w-12,h:h*.86-8}),dx:'shape=folder;tabWidth=40;tabHeight=14;tabPosition=left;'}),
 banner:P('M0 18H100L88 50L100 82H0L12 50Z',null,{lb:INSET(.14,.2,.14,.2)}),
 tag:P('M18 0H100V100H18L0 50Z',null,{lb:INSET(.22,.06,.05,.06)}),
 funnel:P('M0 0H100L62 56V100H38V56Z',null,{lb:INSET(.14,.06,.14,.5)}),
 pyramid:P('M50 0L100 100H0Z','M33.3 33.3H66.7M16.7 66.7H83.3',{lb:INSET(.25,.7,.25,.02)}),
 shield:{r:(w,h,A)=>`<path class="b" d="M${f1(w/2)} 0L${f1(w)} ${f1(h*.14)}V${f1(h*.5)}C${f1(w)} ${f1(h*.78)} ${f1(w*.72)} ${f1(h*.9)} ${f1(w/2)} ${f1(h)}C${f1(w*.28)} ${f1(h*.9)} 0 ${f1(h*.78)} 0 ${f1(h*.5)}V${f1(h*.14)}Z" ${A}/>`,lb:(w,h)=>({x:w*.1,y:h*.1,w:w*.8,h:h*.62}),dx:'rounded=1;arcSize=30;'},
 bucket:{r:(w,h,A,A2)=>{const k=f1(Math.min(16,w*.12)),r=f1(Math.min(8,h*.12));return `<path class="b" d="M0 ${r}A${f1(w/2)} ${r} 0 0 1 ${f1(w)} ${r}L${f1(w-k)} ${f1(h)}H${k}Z" ${A}/><path d="M0 ${r}A${f1(w/2)} ${r} 0 0 0 ${f1(w)} ${r}" ${A2}/>`},lb:(w,h)=>{const r=Math.min(8,h*.12);return{x:12,y:r*2,w:w-24,h:h-r*2-4}},dx:'shape=trapezoid;perimeter=trapezoidPerimeter;fixedSize=1;flipV=1;'},
 actor:{r:(w,h,A)=>{const r=f1(Math.min(w*.2,h*.13)),bh=f1(h*.62),t=f1(r*2+3);return HIT(w,h)+`<circle class="b" cx="${f1(w/2)}" cy="${f1(+r+1)}" r="${r}" ${A}/><path class="b" d="M${f1(w*.14)} ${bh}C${f1(w*.14)} ${t} ${f1(w*.86)} ${t} ${f1(w*.86)} ${bh}Z" ${A}/>`},lb:(w,h)=>({x:-30,y:h*.65,w:w+60,h:h*.35+2,va:'t',out:1})},
 stick:{ink:1,r:(w,h,A,A2,c)=>{const r=Math.min(w,h)*.12,st=HC(c);return HIT(w,h)+`<circle class="b" cx="${f1(w/2)}" cy="${f1(r+1)}" r="${f1(r)}" ${A}/><path d="M${f1(w/2)} ${f1(2*r+1)}V${f1(h*.64)}M${f1(w*.08)} ${f1(h*.36)}H${f1(w*.92)}M${f1(w/2)} ${f1(h*.64)}L${f1(w*.12)} ${f1(h)}M${f1(w/2)} ${f1(h*.64)}L${f1(w*.88)} ${f1(h)}" fill="none" stroke="${st}" stroke-width="${c.sw}" stroke-linecap="round"/>`},lb:'below',dx:'shape=umlActor;verticalLabelPosition=bottom;verticalAlign=top;outlineConnect=0;'},
 none:{r:(w,h)=>HIT(w,h),dx:'text;strokeColor=none;fillColor=none;'},
 process:P('M0 0H100V100H0Z','M10 0V100M90 0V100',{lb:INSET(.12,.06,.12,.06),dx:'shape=process;backgroundOutline=1;'}),
 istore:P('M0 0H100V100H0Z','M14 0V100M0 18H100',{lb:INSET(.17,.21,.04,.04),dx:'shape=internalStorage;backgroundOutline=1;'}),
 minput:P('M0 28L100 0V100H0Z',null,{lb:INSET(.06,.3,.06,.04),dx:'shape=manualInput;'}),
 mop:P('M0 0H100L80 100H20Z',null,{lb:INSET(.2,.06,.2,.06),dx:'shape=trapezoid;flipV=1;perimeter=trapezoidPerimeter;fixedSize=1;'}),
 delay:P('M0 0H58A42 50 0 0 1 58 100H0Z',null,{lb:INSET(.06,.06,.2,.06),dx:'shape=delay;'}),
 display:P('M0 50L18 0H80A20 50 0 0 1 80 100H18Z',null,{lb:INSET(.2,.06,.2,.06),dx:'shape=display;'}),
 stored:P('M16 0H100A16 50 0 0 0 100 100H16A16 50 0 0 1 16 0Z',null,{lb:INSET(.16,.06,.16,.06),dx:'shape=dataStorage;'}),
 seqdata:{r:(w,h,A,A2)=>ELL(w,h,A)+`<path d="M${f1(w/2)} ${f1(h)}H${f1(w)}" ${A2}/>`,lb:INSET(.15,.15,.15,.15)},
 offpage:P('M0 0H100V68L50 100L0 68Z',null,{lb:INSET(.06,.06,.06,.32),dx:'shape=offPageConnector;'}),
 merge:P('M0 0H100L50 100Z',null,{lb:INSET(.25,.05,.25,.45),dx:'triangle;direction=south;'}),
 collate:P('M0 0H100L0 100H100Z',null,{dx:'shape=collate;'}),
 sort:P('M50 0L100 50L50 100L0 50Z','M0 50H100',{lb:INSET(.22,.2,.22,.52),dx:'shape=sortShape;perimeter=rhombusPerimeter;'}),
 sumj:{r:(w,h,A,A2)=>ELL(w,h,A)+`<path d="${sp('M14.6 14.6L85.4 85.4M85.4 14.6L14.6 85.4',w,h)}" ${A2}/>`,lb:'below',dx:'shape=sumEllipse;perimeter=ellipsePerimeter;'},
 orc:{r:(w,h,A,A2)=>ELL(w,h,A)+`<path d="${sp('M50 0V100M0 50H100',w,h)}" ${A2}/>`,lb:'below',dx:'shape=orEllipse;perimeter=ellipsePerimeter;'},
 loop:P('M20 0H80L100 20V100H0V20Z',null,{dx:'shape=loopLimit;'}),
 annot:{ink:1,r:(w,h,A,A2,c)=>{const k=Math.min(16,w*.3);return HIT(w,h)+`<path class="b" d="M${f1(k)} 0H0V${f1(h)}H${f1(k)}" fill="none" stroke="${HC(c)}" stroke-width="${c.sw}"/>`},lb:(w,h)=>({x:10,y:4,w:w-14,h:h-8,ha:'l'})},
 arrowR:P('M0 30H62V4L100 50L62 96V70H0Z',null,{lb:INSET(.04,.32,.3,.32),dx:'shape=singleArrow;arrowWidth=0.4;arrowSize=0.38;'}),
 arrowL:P('M100 30H38V4L0 50L38 96V70H100Z',null,{lb:INSET(.3,.32,.04,.32),dx:'shape=singleArrow;direction=west;arrowWidth=0.4;arrowSize=0.38;'}),
 arrowU:P('M30 100V38H4L50 0L96 38H70V100Z',null,{lb:INSET(.32,.3,.32,.04),dx:'shape=singleArrow;direction=north;arrowWidth=0.4;arrowSize=0.38;'}),
 arrowD:P('M30 0V62H4L50 100L96 62H70V0Z',null,{lb:INSET(.32,.04,.32,.3),dx:'shape=singleArrow;direction=south;arrowWidth=0.4;arrowSize=0.38;'}),
 arrowLR:P('M0 50L24 8V30H76V8L100 50L76 92V70H24V92Z',null,{lb:INSET(.24,.32,.24,.32),dx:'shape=doubleArrow;arrowWidth=0.4;arrowSize=0.24;'}),
 arrowUD:P('M50 0L92 24H70V76H92L50 100L8 76H30V24H8Z',null,{lb:INSET(.32,.24,.32,.24),dx:'shape=doubleArrow;direction=south;arrowWidth=0.4;arrowSize=0.24;'}),
 arrowQ:P('M50 0L66 16H57V43H84V34L100 50L84 66V57H57V84H66L50 100L34 84H43V57H16V66L0 50L16 34V43H43V16H34Z',null,{lb:INSET(.43,.43,.43,.43)}),
 notched:P('M0 26H62V0L100 50L62 100V74H0L13 50Z',null,{lb:INSET(.14,.3,.3,.3)}),
 uturn:P('M8 100V44C8 20 28 6 52 6C76 6 92 20 92 44V58H100L78 84L56 58H64V44C64 37 59 33 52 33C45 33 36 37 36 44V100Z',null,{lb:INSET(.1,.78,.6,.0)}),
 bent:P('M0 100V46C0 31 10 22 24 22H66V0L100 36L66 72V50H30V100Z',null,{lb:INSET(.3,.3,.3,.4)}),
 striped:P('M24 28H64V4L100 50L64 96V72H24Z','M0 28H6V72H0ZM12 28H18V72H12Z',{lb:INSET(.26,.32,.3,.32)}),
 hline:{ink:1,r:(w,h,A,A2,c)=>`<rect y="${f1(h/2-6)}" width="${f1(w)}" height="12" fill="transparent"/><path class="b" d="M0 ${f1(h/2)}H${f1(w)}" fill="none" stroke="${HC(c)}" stroke-width="${c.sw}"${c.da}/>`,lb:(w,h)=>({x:0,y:-24,w,h:22+h/2,va:'b'}),dx:'line;'},
 vline:{ink:1,r:(w,h,A,A2,c)=>`<rect x="${f1(w/2-6)}" width="12" height="${f1(h)}" fill="transparent"/><path class="b" d="M${f1(w/2)} 0V${f1(h)}" fill="none" stroke="${HC(c)}" stroke-width="${c.sw}"${c.da}/>`,lb:(w,h)=>({x:w/2+6,y:0,w:120,h,ha:'l',out:1}),dx:'line;direction=south;'},
 aline:{ink:1,r:(w,h,A,A2,c)=>{const st=HC(c),k=Math.max(7,c.sw*4);return `<rect y="${f1(h/2-8)}" width="${f1(w)}" height="16" fill="transparent"/><path class="b" d="M0 ${f1(h/2)}H${f1(w-k)}" fill="none" stroke="${st}" stroke-width="${c.sw}"${c.da}/><path d="M${f1(w-k*1.6)} ${f1(h/2-k*.6)}L${f1(w)} ${f1(h/2)}L${f1(w-k*1.6)} ${f1(h/2+k*.6)}Z" fill="${st}"/>`},lb:(w,h)=>({x:0,y:-24,w,h:22+h/2,va:'b'})},
 dline:{ink:1,r:(w,h,A,A2,c)=>{const st=HC(c),k=Math.max(7,c.sw*4);return `<rect y="${f1(h/2-8)}" width="${f1(w)}" height="16" fill="transparent"/><path class="b" d="M${f1(k)} ${f1(h/2)}H${f1(w-k)}" fill="none" stroke="${st}" stroke-width="${c.sw}"${c.da}/><path d="M${f1(w-k*1.6)} ${f1(h/2-k*.6)}L${f1(w)} ${f1(h/2)}L${f1(w-k*1.6)} ${f1(h/2+k*.6)}ZM${f1(k*1.6)} ${f1(h/2-k*.6)}L0 ${f1(h/2)}L${f1(k*1.6)} ${f1(h/2+k*.6)}Z" fill="${st}"/>`},lb:(w,h)=>({x:0,y:-24,w,h:22+h/2,va:'b'})},
 under:{ink:1,r:(w,h,A,A2,c)=>HIT(w,h)+`<path class="b" d="M0 ${f1(h-1)}H${f1(w)}" fill="none" stroke="${HC(c)}" stroke-width="${Math.max(2,c.sw)}" stroke-linecap="round"/>`},
 img:{r:(w,h,A,A2,c,n)=>{const ok=n&&n.img&&IMGRE.test(n.img);return(ok?`<image href="${n.img}" width="${f1(w)}" height="${f1(h)}" preserveAspectRatio="xMidYMid meet"/>`:`<rect width="${f1(w)}" height="${f1(h)}" rx="4" fill="#f1f5f9" stroke="#94a3b8"/><path d="M${f1(w*.12)} ${f1(h*.8)}L${f1(w*.38)} ${f1(h*.45)}L${f1(w*.56)} ${f1(h*.66)}L${f1(w*.7)} ${f1(h*.52)}L${f1(w*.88)} ${f1(h*.8)}Z" fill="#cbd5e1"/><circle cx="${f1(w*.72)}" cy="${f1(h*.3)}" r="${f1(Math.min(w,h)*.08)}" fill="#cbd5e1"/>`)+`<rect class="b" width="${f1(w)}" height="${f1(h)}" fill="transparent" stroke="${c.stroke==='none'?'none':c.stroke}" stroke-width="${c.stroke==='none'?0:c.sw}"/>`},lb:'below'},
 umlClass:{noTxt:1,auto:1,list:1,r:(w,h,A,A2,c,n)=>LISTR.umlClass(w,h,A,A2,c,n,TS(n,c))},
 erTable:{noTxt:1,auto:1,list:1,r:(w,h,A,A2,c,n)=>LISTR.erTable(w,h,A,A2,c,n,TS(n,c))},
 table:{noTxt:1,auto:1,list:1,r:(w,h,A,A2,c,n)=>LISTR.table(w,h,A,A2,c,n,TS(n,c))},
 list:{noTxt:1,auto:1,list:1,r:(w,h,A,A2,c,n)=>LISTR.list(w,h,A,A2,c,n,TS(n,c))},
 lifeline:{noTxt:1,r:(w,h,A,A2,c,n)=>{const hh=Math.min(40,h),T=TS(n,c);return RX(w,hh,A,4)+`<rect x="${f1(w/2-8)}" y="${hh}" width="16" height="${f1(Math.max(0,h-hh))}" fill="transparent"/><path d="M${f1(w/2)} ${hh}V${f1(h)}" fill="none" stroke="${HC(c)}" stroke-width="${c.sw}" stroke-dasharray="6 4"/>`+tx(lb1(n),w/2,hh/2+T.fs*.36,{...T,anchor:'middle',maxW:w-10})},dx:'shape=umlLifeline;perimeter=lifelinePerimeter;container=1;collapsible=0;size=40;'},
 umlFrame:{cont:1,noTxt:1,r:(w,h,A,A2,c,n)=>{const T=TS(n,c),t=lb1(n),k=Math.min(w-10,tw(t,T.fs,600,T.ff)+26);return RX(w,h,A,0)+`<path d="M0 0H${f1(k)}V14L${f1(k-8)} 24H0Z" fill="${HC(c)}" fill-opacity=".14" stroke="${HC(c)}" stroke-width="${c.sw}"/>`+tx(t,8,12+T.fs*.36,{...T,wt:600,maxW:k-14})}},
 umlComp:{r:(w,h,A,A2,c)=>RX(w,h,A,0)+`<path d="M${f1(w-26)} 8h16v20h-16zM${f1(w-30)} 12h8v4h-8zM${f1(w-30)} 20h8v4h-8z" fill="${c.fill==='none'?'#ffffff':c.fill}" stroke="${HC(c)}" stroke-width="1.2"/>`,lb:INSET(.06,.26,.06,.06),dx:'shape=component;align=left;spacingLeft=36;'},
 initial:{r:(w,h,A,A2,c)=>`<ellipse class="b" cx="${f1(w/2)}" cy="${f1(h/2)}" rx="${f1(w/2)}" ry="${f1(h/2)}" fill="${HC(c)}" stroke="${HC(c)}"/>`,lb:'below',dx:'ellipse;fillColor=#000000;'},
 final:{r:(w,h,A,A2,c)=>`<ellipse class="b" cx="${f1(w/2)}" cy="${f1(h/2)}" rx="${f1(w/2-1)}" ry="${f1(h/2-1)}" fill="${c.fill}" stroke="${HC(c)}" stroke-width="${c.sw}"/><ellipse cx="${f1(w/2)}" cy="${f1(h/2)}" rx="${f1(w*.31)}" ry="${f1(h*.31)}" fill="${HC(c)}"/>`,lb:'below',dx:'ellipse;shape=endState;fillColor=#000000;'},
 bar:{r:(w,h,A,A2,c)=>`<rect class="b" width="${f1(w)}" height="${f1(h)}" rx="2" fill="${HC(c)}" stroke="none"/>`,lb:'below'},
 container:{cont:1,noTxt:1,r:(w,h,A,A2,c,n)=>{const T=TS(n,c),hh=30;return RX(w,h,A,6)+TOPBAND(w,hh,6,HC(c),.12)+`<path d="M0 ${hh}H${f1(w)}" ${A2}/>`+tx(lb1(n),12,hh/2+T.fs*.36,{...T,wt:600,maxW:w-24})},dx:'swimlane;startSize=30;'},
 pool:{cont:1,noTxt:1,r:(w,h,A,A2,c,n)=>{const T=TS(n,c),hw=34;return RX(w,h,A,0)+`<rect width="${hw}" height="${f1(h)}" fill="${HC(c)}" fill-opacity=".1" stroke="none"/><path d="M${hw} 0V${f1(h)}" ${A2}/><text class="lb" transform="translate(${f1(hw/2+T.fs*.36)} ${f1(h/2)}) rotate(-90)" text-anchor="middle" font-size="${T.fs}" font-weight="600" font-family='${T.ff}' fill="${T.col}">${esc(trimTo(lb1(n),h-16,T.fs,600,T.ff))}</text>`},dx:'swimlane;horizontal=0;startSize=34;'},
 group:{cont:1,noTxt:1,r:(w,h,A,A2,c,n)=>{const T=TS(n,c),st=c.stroke==='none'?'#7da1b3':c.stroke,tint=c.fill!=='none'?c.fill:st;return `<rect width="${f1(w)}" height="${f1(h)}" rx="8" fill="${tint}" fill-opacity=".06" pointer-events="none"/><rect class="b" width="${f1(w)}" height="${f1(h)}" rx="8" fill="none" stroke="${st}" stroke-width="${c.sw}" stroke-dasharray="7 5"/><rect width="${f1(w)}" height="30" fill="transparent"/>`+tx(lb1(n),12,8+T.fs*.95,{...T,wt:600,maxW:w-24})},dx:'rounded=1;arcSize=4;dashed=1;fillColor=none;verticalAlign=top;align=left;spacingLeft=10;'},
 card2:{noTxt:1,r:(w,h,A,A2,c,n)=>{const T=TS(n,c),L=String(n.label||'').split('\n'),lh=Math.round(T.fs*1.45);let s=RX(w,h,A,8)+`<path d="M0 8Q0 0 8 0H${f1(w-8)}Q${f1(w)} 0 ${f1(w)} 8Z" fill="${HC(c)}"/>`;const y0=8+(h-8-L.length*lh)/2+lh*.72;
  L.forEach((l,i)=>{s+=tx(l,w/2,y0+i*lh,{...T,wt:i===0?700:T.wt,col:i===0?T.col:MUTE(),fs:i===0?T.fs:T.fs-1,anchor:'middle',maxW:w-14})});return s}},
 kpi:{noTxt:1,r:(w,h,A,A2,c,n)=>{const T=TS(n,c),L=String(n.label||'').split('\n'),big=Math.min(34,h*.34);let s=RX(w,h,A,10)+tx(L[0]||'',14,14+T.fs*.9,{...T,col:MUTE(),maxW:w-28})+tx(L[1]||'',14,h/2+big*.42,{...T,fs:f1(big),wt:700,ff:FONTS.grotesk[1],maxW:w-28});
  if(L[2]){const up=/^\s*[+▲↑]/.test(L[2]),dn=/^\s*[-−▼↓]/.test(L[2]);s+=tx(L[2],14,h-13,{...T,fs:T.fs-1,col:up?'#16a34a':dn?'#e5484d':MUTE(),maxW:w-28})}return s}},
 bTask:bTask(''),bUser:bTask('user'),bService:bTask('service'),bSend:bTask('send'),bReceive:bTask('receive'),bScript:bTask('script'),bRule:bTask('rule'),
 bSub:{r:(w,h,A,A2)=>RX(w,h,A,10)+`<rect x="${f1(w/2-7)}" y="${f1(h-17)}" width="14" height="14" ${A2}/><path d="M${f1(w/2)} ${f1(h-14)}v8M${f1(w/2-4)} ${f1(h-10)}h8" ${A2}/>`,lb:INSET(.06,.06,.06,.22),dx:'rounded=1;arcSize=12;'},
 evStart:bEv('start'),evStartMsg:bEv('start','msg'),evStartTimer:bEv('start','timer'),evInter:bEv('inter'),evInterMsg:bEv('inter','msg'),evInterTimer:bEv('inter','timer'),
 evEnd:bEv('end'),evEndMsg:bEv('end','msg'),evEndErr:bEv('end','err'),evEndTerm:bEv('end','term'),evSignal:bEv('inter','signal'),
 gwX:bGw('x'),gwP:bGw('p'),gwO:bGw('o'),gwE:bGw('e'),gwC:bGw('c'),gwN:bGw(''),
 dataObj:P('M0 0H70L100 30V100H0Z','M70 0V30H100',{lb:'below',dx:'shape=note;size=14;'}),
 drect:{r:(w,h,A,A2)=>RX(w,h,A,0)+`<rect x="4" y="4" width="${f1(w-8)}" height="${f1(h-8)}" ${A2}/>`,lb:INSET(.06,.1,.06,.1)},
 dellipse:{r:(w,h,A,A2)=>ELL(w,h,A)+`<ellipse cx="${f1(w/2)}" cy="${f1(h/2)}" rx="${f1(w/2-4)}" ry="${f1(h/2-4)}" ${A2}/>`,lb:INSET(.15,.15,.15,.15)},
 ddiamond:{r:(w,h,A,A2)=>`<path class="b" d="${sp('M50 0L100 50L50 100L0 50Z',w,h)}" ${A}/><path d="${sp('M50 9L91 50L50 91L9 50Z',w,h)}" ${A2}/>`,lb:INSET(.22,.22,.22,.22)},
 uiBrowser:UIS('browser',{cont:1}),uiPhone:UIS('phone',{cont:1}),uiWin:UIS('win',{cont:1}),uiModal:UIS('modal',{cont:1}),uiCard:UIS('card',{cont:1}),
 uiBtn:UIS('btn'),uiInput:UIS('input'),uiText:UIS('textarea'),uiSearch:UIS('search'),uiSelect:UIS('select'),uiCheck:UIS('check'),uiRadio:UIS('radio'),uiToggle:UIS('toggle'),uiSlider:UIS('slider'),
 uiProgress:UIS('progress'),uiTabs:UIS('tabs'),uiNav:UIS('nav'),uiAvatar:UIS('avatar'),uiImage:UIS('image'),uiLines:UIS('lines'),uiAlert:UIS('alert'),uiPager:UIS('pager'),uiVideo:UIS('video'),uiChart:UIS('chart'),uiIconBtn:UIS('iconbtn')};
SH.cylB={...SH.cyl,lb:'below'};
for(const k of Object.keys(ICP))SH['i_'+k]=I(k);

/* ---------- node rendering ---------- */
const shapeOf=n=>n.shape||(KINDS[n.kind]||KINDS.process).s;
function isCont(n){const d=SH[shapeOf(n)];return n.kind==='group'||!!(d&&d.cont)}
function lbOf(n){const s=shapeOf(n),d=SH[s]||SH.rect,lp=n.style&&n.style.lp,w=n.w,h=n.h;
 if(lp==='below')return BELOW(w,h);if(lp==='above')return{x:-40,y:-44,w:w+80,h:40,va:'b',out:1};if(lp==='in')return{x:6,y:4,w:w-12,h:h-8};
 if(d.lb==='below')return BELOW(w,h);if(typeof d.lb==='function')return d.lb(w,h,n);return{x:6,y:4,w:w-12,h:h-8}}
const LUMC=new Map();
function lum(h){if(!isHex(h))return .5;let v=LUMC.get(h);if(v!=null)return v;let c=h.slice(1);if(c.length===3)c=[...c].map(x=>x+x).join('');const r=[0,2,4].map(i=>parseInt(c.substr(i,2),16)/255);v=.2126*r[0]+.7152*r[1]+.0722*r[2];LUMC.set(h,v);return v}
const DFILL='#0f2a36';
function ncol(n){const K=KINDS[n.kind]||KINDS.process,s=n.style||{},sd=SH[shapeOf(n)]||{},dk=!EXP&&isDark(),b=lbOf(n),f0=s.fill||K.f||'#ffffff',fa=dk&&isHex(f0)&&lum(f0)>.97,fill=fa?DFILL:f0,out=b.out||fill==='none';
 let stroke=s.stroke||K.k||'#06222e';if(dk&&isHex(stroke)&&lum(stroke)<.26&&(fa||fill==='none'||sd.ink||sd.icon))stroke=INK();
 let tc0=s.tc||(out?INK():(K.t||'#06222e'));if(dk&&isHex(tc0)&&lum(tc0)<.22&&(fa||out))tc0=INK();
 return{fill,stroke,tc:tc0,sw:s.sw||K.sw||1.5,dash:s.dash||'',da:s.dash==='dot'?' stroke-dasharray="1.5 4" stroke-linecap="round"':s.dash?' stroke-dasharray="6 4"':'',shadow:!!s.shadow,op:s.op||100,grad:isHex(s.fill2)&&fill!=='none'}}
function textSVG(str,b,T,ha,va){const lh=T.fs*1.25;let L=wrap(str,Math.max(12,b.w),T.fs,T.wt,T.ff,T.it).slice();const max=Math.max(1,Math.floor((b.h+T.fs*.3)/lh));
 if(L.length>max){L=L.slice(0,max);const t=L[max-1];L[max-1]=tw(t+'…',T.fs,T.wt,T.ff,T.it)<=b.w?t+'…':trimTo(t,b.w,T.fs,T.wt,T.ff,T.it)}
 const x=f1(ha==='l'?b.x:ha==='r'?b.x+b.w:b.x+b.w/2),y0=f1(va==='t'?b.y+T.fs*.95:va==='b'?b.y+b.h-L.length*lh+T.fs*.95:b.y+(b.h-L.length*lh)/2+T.fs*.95);
 return `<text class="lb" x="${x}" y="${y0}" font-size="${T.fs}" font-weight="${T.wt}"${T.it?' font-style="italic"':''}${T.ud?' text-decoration="underline"':''} font-family='${T.ff}' fill="${T.col}" text-anchor="${ha==='l'?'start':ha==='r'?'end':'middle'}">${L.map((l,i)=>`<tspan x="${x}"${i?` dy="${f1(lh)}"`:''}>${esc(l)||' '}</tspan>`).join('')}</text>`}
function semSVG(n){if(!SEMK(n))return '';const K=KINDS[n.kind],t=K.n,w=tw(t,11,600)+16,pr=Object.entries(n.props).filter(([,v])=>String(v).trim()).slice(0,2).map(([k,v])=>k+': '+String(v).split('\n')[0]).join(' · '),small=n.w<90&&n.h<90;
 return `<g class="sem" pointer-events="none"><rect x="0" y="-23" width="${f1(w)}" height="18" rx="9" fill="${K.k==='none'?'#7da1b3':K.k}"/><text x="8" y="-10" font-size="11" font-weight="600" fill="#ffffff">${esc(t)}</text>${pr&&!small&&!lbOf(n).out?`<text x="0" y="${f1(n.h+16)}" font-size="11" fill="${MUTE()}">${esc(trimTo(pr,Math.max(n.w+40,200),11,500))}</text>`:''}</g>`}
function gradId(n,c){const id='g'+n.id+(EXP?'x':'');GRD.set(id,[c.fill,n.style.fill2,n.style.gd]);return id}
function gradDefs(){let s='';for(const[id,[a,b,d]]of GRD)s+=`<linearGradient id="${id}" x1="0" y1="0" x2="${d==='h'?1:0}" y2="${d==='h'?0:1}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;return s}
function nodeSVG(n,flag,tile){const s=shapeOf(n),d=SH[s]||SH.rect,c=ncol(n),st=c.stroke==='none'?'none':c.stroke,fv=c.grad&&!tile?`url(#${gradId(n,c)})`:c.fill;
 const A=`fill="${fv}" stroke="${st}" stroke-width="${c.sw}"${c.da}`,A2=`fill="none" stroke="${st}" stroke-width="${c.sw}"`;
 let body=d.r(n.w,n.h,A,A2,c,n);if(n.flipH||n.flipV)body=`<g transform="translate(${n.flipH?f1(n.w):0} ${n.flipV?f1(n.h):0}) scale(${n.flipH?-1:1} ${n.flipV?-1:1})">${body}</g>`;if(c.shadow&&!tile)body=`<g filter="url(#shd)">${body}</g>`;
 let txt='';if(!d.noTxt&&n.label&&!(tile&&s!=='none')){const b=lbOf(n),T=TS(n,c);txt=textSVG(n.label,b,T,n.style.ta||b.ha||'c',n.style.va||b.va||'m')}
 const tr=`translate(${f1(n.x)} ${f1(n.y)})${n.rot?` rotate(${n.rot} ${f1(n.w/2)} ${f1(n.h/2)})`:''}`,op=c.op<100?` opacity="${c.op/100}"`:'';
 if(tile)return `<g transform="${tr}"${op}>${body}${txt}</g>`;
 return `<g class="nd${flag?' f-'+flag:''}${n.locked?' lk':''}" data-id="${esc(n.id)}" data-t="n" transform="${tr}"${op}>${body}${txt}${EXP?'':semSVG(n)}</g>`}

/* ---------- edge geometry ---------- */
const ctr=n=>({x:n.x+n.w/2,y:n.y+n.h/2});
function eb(n){const r=n.rot||0;if(!r)return n;const t=r*Math.PI/180,cs=Math.abs(Math.cos(t)),sn=Math.abs(Math.sin(t)),w=n.w*cs+n.h*sn,h=n.w*sn+n.h*cs,c=ctr(n);return{id:n.id,kind:n.kind,shape:shapeOf(n),x:c.x-w/2,y:c.y-h/2,w,h}}
function port(n,s){switch(s){case 't':return{x:n.x+n.w/2,y:n.y};case 'b':return{x:n.x+n.w/2,y:n.y+n.h};case 'l':return{x:n.x,y:n.y+n.h/2};default:return{x:n.x+n.w,y:n.y+n.h/2}}}
function sides(a,b){const A=ctr(a),B=ctr(b),dx=B.x-A.x,dy=B.y-A.y,gx=Math.abs(dx)-(a.w+b.w)/2,gy=Math.abs(dy)-(a.h+b.h)/2;if(gx>=gy)return dx>=0?['r','l']:['l','r'];return dy>=0?['b','t']:['t','b']}
function perim(n,p){const c=ctr(n),dx=p.x-c.x,dy=p.y-c.y;if(!dx&&!dy)return c;const s=shapeOf(n);let t;
 if(['ellipse','cloud','circleB','initial','final','sumj','orc','seqdata'].includes(s)||/^ev/.test(s))t=1/Math.sqrt((dx/(n.w/2))**2+(dy/(n.h/2))**2);else if(s==='diamond'||/^gw/.test(s)||s==='sort')t=1/(Math.abs(dx)/(n.w/2)+Math.abs(dy)/(n.h/2));
 else t=Math.min(Math.abs((n.w/2)/(dx||1e-9)),Math.abs((n.h/2)/(dy||1e-9)));return{x:c.x+dx*t,y:c.y+dy*t}}
function apt(n,a){let x=n.x+a.x*n.w,y=n.y+a.y*n.h;if(n.rot){const c=ctr(n),t=n.rot*Math.PI/180,dx=x-c.x,dy=y-c.y;x=c.x+dx*Math.cos(t)-dy*Math.sin(t);y=c.y+dx*Math.sin(t)+dy*Math.cos(t)}return{x,y}}
function aside(n,a,pt,other){let s=a.y<=.001?'t':a.y>=.999?'b':a.x<=.001?'l':a.x>=.999?'r':null;
 if(!s){const dx=other.x-pt.x,dy=other.y-pt.y;return Math.abs(dx)>=Math.abs(dy)?(dx>=0?'r':'l'):(dy>=0?'b':'t')}
 if(n.rot){const O=['t','r','b','l'],k=Math.round(n.rot/90)%4;s=O[(O.indexOf(s)+k+4)%4]}return s}
function clean(P){const o=[];for(const p of P){const l=o[o.length-1];if(l&&Math.abs(l.x-p.x)<.5&&Math.abs(l.y-p.y)<.5)continue;o.push(p)}for(let i=o.length-2;i>0;i--){const a=o[i-1],b=o[i],c=o[i+1];if((Math.abs(a.x-b.x)<.5&&Math.abs(b.x-c.x)<.5)||(Math.abs(a.y-b.y)<.5&&Math.abs(b.y-c.y)<.5))o.splice(i,1)}return o}
function rpath(pts,r=9){const P=clean(pts);if(P.length<3)return 'M'+P.map(p=>`${f1(p.x)} ${f1(p.y)}`).join('L');let d=`M${f1(P[0].x)} ${f1(P[0].y)}`;
 for(let i=1;i<P.length-1;i++){const a=P[i-1],b=P[i],c=P[i+1],l1=Math.hypot(b.x-a.x,b.y-a.y),l2=Math.hypot(c.x-b.x,c.y-b.y),rr=Math.min(r,l1/2,l2/2);const p={x:b.x+(a.x-b.x)*rr/l1,y:b.y+(a.y-b.y)*rr/l1},q={x:b.x+(c.x-b.x)*rr/l2,y:b.y+(c.y-b.y)*rr/l2};d+=`L${f1(p.x)} ${f1(p.y)}Q${f1(b.x)} ${f1(b.y)} ${f1(q.x)} ${f1(q.y)}`}
 const z=P[P.length-1];return d+`L${f1(z.x)} ${f1(z.y)}`}
function pmid(P){let L=0;for(let i=1;i<P.length;i++)L+=Math.hypot(P[i].x-P[i-1].x,P[i].y-P[i-1].y);let h=L/2;for(let i=1;i<P.length;i++){const s=Math.hypot(P[i].x-P[i-1].x,P[i].y-P[i-1].y);if(h<=s&&s>0){const t=h/s;return{x:P[i-1].x+(P[i].x-P[i-1].x)*t,y:P[i-1].y+(P[i].y-P[i-1].y)*t}}h-=s}return P[0]}
function orthRoute(p,s1,q,s2,mid){const V={l:[-1,0],r:[1,0],t:[0,-1],b:[0,1]},d=18,p1={x:p.x+V[s1][0]*d,y:p.y+V[s1][1]*d},q1={x:q.x+V[s2][0]*d,y:q.y+V[s2][1]*d},H1=s1==='l'||s1==='r',H2=s2==='l'||s2==='r';
 const fwd=(s,from,to)=>s==='r'?to.x>=from.x-.5:s==='l'?to.x<=from.x+.5:s==='b'?to.y>=from.y-.5:to.y<=from.y+.5;
 if(H1&&H2){const mx=mid!=null?mid:(p.x+q.x)/2;if(mid!=null||(fwd(s1,p,{x:mx,y:p.y})&&fwd(s2,q,{x:mx,y:q.y})))return[p,{x:mx,y:p.y},{x:mx,y:q.y},q];const my=(p.y+q.y)/2;return[p,p1,{x:p1.x,y:my},{x:q1.x,y:my},q1,q]}
 if(!H1&&!H2){const my=mid!=null?mid:(p.y+q.y)/2;if(mid!=null||(fwd(s1,p,{x:p.x,y:my})&&fwd(s2,q,{x:q.x,y:my})))return[p,{x:p.x,y:my},{x:q.x,y:my},q];const mx=(p.x+q.x)/2;return[p,p1,{x:mx,y:p1.y},{x:mx,y:q1.y},q1,q]}
 if(H1){const c={x:q.x,y:p.y};if(fwd(s1,p,c)&&fwd(s2,q,c))return[p,c,q];return[p,p1,{x:p1.x,y:q1.y},q1,q]}
 const c={x:p.x,y:q.y};if(fwd(s1,p,c)&&fwd(s2,q,c))return[p,c,q];return[p,p1,{x:q1.x,y:p1.y},q1,q]}
function egeom(e,M=NM){const a=M.get(e.from),b=M.get(e.to);if(!a||!b)return null;const A=eb(a),B=eb(b);
 if(a===b){if(e.sa&&e.ta){const p=apt(a,e.sa),q=apt(a,e.ta),pts=[p,{x:p.x+40,y:p.y},{x:p.x+40,y:q.y},q];return{d:rpath(pts,4),m:{x:p.x+40,y:(p.y+q.y)/2},pts}}const p=port(A,'r'),q=port(A,'t'),pts=[p,{x:p.x+30,y:p.y},{x:p.x+30,y:A.y-30},{x:q.x,y:A.y-30},q];return{d:rpath(pts),m:pmid(pts),pts}}
 let p=e.sa?apt(a,e.sa):null,q=e.ta?apt(b,e.ta):null;
 if(e.route==='straight'){if(!p&&!q){p=perim(A,ctr(B));q=perim(B,ctr(A))}else if(!p)p=perim(A,q);else if(!q)q=perim(B,p);return{d:`M${f1(p.x)} ${f1(p.y)}L${f1(q.x)} ${f1(q.y)}`,m:{x:(p.x+q.x)/2,y:(p.y+q.y)/2},pts:[p,q]}}
 let s1=p?aside(a,e.sa,p,q||ctr(B)):null,s2=q?aside(b,e.ta,q,p||ctr(A)):null;
 if(!p||!q){const[x1,x2]=sides(A,B);if(!p){s1=x1;p=port(A,x1)}if(!q){s2=x2;q=port(B,x2)}}
 if(e.route==='curved'){const o=Math.max(36,Math.hypot(q.x-p.x,q.y-p.y)*.4),V={r:[1,0],l:[-1,0],t:[0,-1],b:[0,1]},c1={x:p.x+V[s1][0]*o,y:p.y+V[s1][1]*o},c2={x:q.x+V[s2][0]*o,y:q.y+V[s2][1]*o};
  return{d:`M${f1(p.x)} ${f1(p.y)}C${f1(c1.x)} ${f1(c1.y)} ${f1(c2.x)} ${f1(c2.y)} ${f1(q.x)} ${f1(q.y)}`,m:{x:.125*p.x+.375*c1.x+.375*c2.x+.125*q.x,y:.125*p.y+.375*c1.y+.375*c2.y+.125*q.y},pts:[p,q]}}
 const H1=s1==='l'||s1==='r',H2=s2==='l'||s2==='r',ax=H1&&H2?'x':(!H1&&!H2?'y':null),pts=clean(orthRoute(p,s1,q,s2,ax&&e.midAx===ax?e.mid:null));return{d:rpath(pts),m:pmid(pts),pts,ax}}

/* ---------- edge markers + rendering ---------- */
const MDEF={arrow:['0 0 10 10',9.5,7,c=>`<path d="M0 .5L10 5L0 9.5Z" fill="${c}"/>`],open:['0 0 10 10',9,7,c=>`<path d="M1 1L9 5L1 9" fill="none" stroke="${c}" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>`],
 tri:['0 0 12 12',11.5,9,(c,P)=>`<path d="M.7 .8L11.4 6L.7 11.2Z" fill="${P}" stroke="${c}" stroke-width="1.1" stroke-linejoin="round"/>`],diam:['0 0 18 10',17.5,11,c=>`<path d="M.5 5L9 .5L17.5 5L9 9.5Z" fill="${c}"/>`],
 diamO:['0 0 18 10',17.5,11,(c,P)=>`<path d="M.6 5L9 .6L17.4 5L9 9.4Z" fill="${P}" stroke="${c}" stroke-width="1"/>`],circ:['0 0 10 10',9.5,6,c=>`<circle cx="5" cy="5" r="4.2" fill="${c}"/>`],
 circO:['0 0 10 10',9.5,6,(c,P)=>`<circle cx="5" cy="5" r="4" fill="${P}" stroke="${c}" stroke-width="1"/>`],erMandOne:['0 0 20 20',20,13,c=>`<path d="M0 10H20M14 3V17M9 3V17" fill="none" stroke="${c}" stroke-width="1.2"/>`],
 erZeroOne:['0 0 24 20',24,15,(c,P)=>`<path d="M14 10H24M18 3V17" fill="none" stroke="${c}" stroke-width="1.2"/><circle cx="8" cy="10" r="4.6" fill="${P}" stroke="${c}" stroke-width="1.2"/>`],
 erMany:['0 0 20 20',20,13,c=>`<path d="M0 10H20M20 2L6 10L20 18" fill="none" stroke="${c}" stroke-width="1.2"/>`],erOneMany:['0 0 24 20',24,15,c=>`<path d="M0 10H24M24 2L10 10L24 18M7 3V17" fill="none" stroke="${c}" stroke-width="1.2"/>`],
 erZeroMany:['0 0 28 20',28,17,(c,P)=>`<path d="M13 10H28M28 2L15 10L28 18" fill="none" stroke="${c}" stroke-width="1.2"/><circle cx="7" cy="10" r="4.6" fill="${P}" stroke="${c}" stroke-width="1.2"/>`]};
function mk(t,col){if(!MDEF[t])t='arrow';const id='m'+t+col.slice(1)+(EXP?'x':'');MKS.set(id,[t,col]);return id}
function markerDefs(){let s='';const P=PAPER();for(const[id,[t,c]]of MKS){const[vb,rx,mw,b]=MDEF[t],[,,vw,vh]=vb.split(' ').map(Number);s+=`<marker id="${id}" viewBox="${vb}" refX="${rx}" refY="${vh/2}" markerWidth="${mw}" markerHeight="${f1(mw*vh/vw)}" orient="auto-start-reverse" markerUnits="strokeWidth">${b(c,P)}</marker>`}return s}
function pill(t,col,fs=11){const s=trimTo(String(t).split('\n')[0],240,fs,500),w=tw(s,fs,500)+14,h=fs+8;return `<rect x="${f1(-w/2)}" y="${f1(-h/2)}" width="${f1(w)}" height="${h}" rx="${h/2}" fill="${PAPER()}" stroke="${col}" stroke-opacity=".35"/><text y="${f1(fs*.36)}" text-anchor="middle" font-size="${fs}" font-weight="500" fill="${col}">${esc(s)}</text>`}
function edgeSVG(e,flag){const g=egeom(e);if(!g)return '';const col=isHex(e.color)?e.color:EDGEC(),w=e.width||1.5,da=e.dash==='dash'?' stroke-dasharray="7 5"':e.dash==='dot'?' stroke-dasharray="1.5 4" stroke-linecap="round"':'';
 const me=e.end&&e.end!=='none'?` marker-end="url(#${mk(e.end,col)})"`:'',ms=e.start&&e.start!=='none'?` marker-start="url(#${mk(e.start,col)})"`:'',lc=isHex(e.tc)?e.tc:col,fs=e.fs||11;
 const rel=RELS[e.rel]||e.rel;let L='';if(e.label)L+=`<g class="dl">${pill(e.label,lc,fs)}</g>`;if(!EXP)L+=`<g class="ml">${pill(rel+(e.label&&e.label!==rel?' · '+e.label:''),col)}</g>`;
 return `<g class="ed${flag?' f-'+flag:''}" data-id="${esc(e.id)}" data-t="e">${EXP?'':`<path d="${g.d}" fill="none" stroke="transparent" stroke-width="14"/>`}<path class="ln" d="${g.d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linejoin="round"${da}${me}${ms}/>${L?`<g transform="translate(${f1(g.m.x)} ${f1(g.m.y)})">${L}</g>`:''}</g>`}

/* ---------- scene, overlay, minimap ---------- */
function sceneData(){return PROP?PROP.scene:{nodes:pg().nodes,edges:pg().edges,flag:null}}
function renderScene(){if(!D)return;const S=sceneData();NM=new Map(S.nodes.map(n=>[n.id,n]));MKS.clear();GRD.clear();let g='',n='',e='';
 for(const x of S.nodes){const s=nodeSVG(x,S.flag&&S.flag.get(x.id));if(isCont(x))g+=s;else n+=s}
 for(const x of S.edges)e+=edgeSVG(x,S.flag&&S.flag.get(x.id));LG.innerHTML=g;LE.innerHTML=e;LN.innerHTML=n;MK.innerHTML=markerDefs();GR.innerHTML=gradDefs();
 $('#emptyHint').hidden=S.nodes.length>0;stage.style.background=pg().bg||'';renderMini()}
const HD=[['nw',0,0,'nwse'],['n',.5,0,'ns'],['ne',1,0,'nesw'],['e',1,.5,'ew'],['se',1,1,'nwse'],['s',.5,1,'ns'],['sw',0,1,'nesw'],['w',0,.5,'ew']];
const APTS=[[0,0],[.25,0],[.5,0],[.75,0],[1,0],[1,.25],[1,.5],[1,.75],[1,1],[.75,1],[.5,1],[.25,1],[0,1],[0,.75],[0,.5],[0,.25]];
function visRect(){const r=svg.getBoundingClientRect();return{x0:-view.x/view.k,y0:-view.y/view.k,x1:(r.width-view.x)/view.k,y1:(r.height-view.y)/view.k}}
function arrows(n){const k=view.k,d=20/k,s=6/k,B=eb(n);let h='';for(const[sd,[x,y,dx,dy]]of Object.entries({t:[B.x+B.w/2,B.y-d,0,-1],b:[B.x+B.w/2,B.y+B.h+d,0,1],l:[B.x-d,B.y+B.h/2,-1,0],r:[B.x+B.w+d,B.y+B.h/2,1,0]})){
 const tip=[x+dx*s,y+dy*s],b1=[x-dx*s-dy*s,y-dy*s+dx*s],b2=[x-dx*s+dy*s,y-dy*s-dx*s];h+=`<g class="ch" data-ch="${sd}" data-for="${esc(n.id)}"><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(13/k)}" fill="transparent"/><path d="M${f1(tip[0])} ${f1(tip[1])}L${f1(b1[0])} ${f1(b1[1])}L${f1(b2[0])} ${f1(b2[1])}Z"/></g>`}return h}
function bendHandle(e,g){if(!g||e.route!=='orth'||!g.ax||g.pts.length<4)return null;const i=Math.floor(g.pts.length/2)-1,a=g.pts[i],b=g.pts[i+1];if(!a||!b)return null;
 if(g.ax==='x'&&Math.abs(a.x-b.x)<.6)return{ax:'x',x:a.x,y:(a.y+b.y)/2};if(g.ax==='y'&&Math.abs(a.y-b.y)<.6)return{ax:'y',x:(a.x+b.x)/2,y:a.y};return null}
function rotPt(n,x,y){if(!n.rot)return{x,y};const c=ctr(n),t=n.rot*Math.PI/180,dx=x-c.x,dy=y-c.y;return{x:c.x+dx*Math.cos(t)-dy*Math.sin(t),y:c.y+dx*Math.sin(t)+dy*Math.cos(t)}}
function renderOverlay(){if(!D)return;const k=view.k;let h='';
 if(!PROP){const bad=new Map();for(const f of findings){if(f.sev==='suggestion')continue;for(const id of f.ids){const p=bad.get(id);if(!p||(p.s==='warning'&&f.sev==='critical'))bad.set(id,{s:f.sev,t:(p?p.t+'\n':'')+f.title});else p.t+='\n'+f.title}}
  for(const[id,b]of bad){const n=node(id);if(!n)continue;const B=eb(n);h+=`<g class="vb ${b.s}" data-vb="${esc(id)}" transform="translate(${f1(B.x+B.w+10/k)} ${f1(B.y-10/k)})"><circle r="${f1(8.5/k)}"/><text y="${f1(3.8/k)}" font-size="${f1(11/k)}" text-anchor="middle">!</text><title>${esc(b.t)}</title></g>`}
  const gids=new Set();
  for(const id of sel){const n=node(id);if(n){if(n.gid)gids.add(n.gid);const c=ctr(n);h+=`<rect class="sb" x="${f1(n.x-4/k)}" y="${f1(n.y-4/k)}" width="${f1(n.w+8/k)}" height="${f1(n.h+8/k)}" rx="${f1(4/k)}"${n.rot?` transform="rotate(${n.rot} ${f1(c.x)} ${f1(c.y)})"`:''}/>`;
    if(n.locked)h+=`<g class="lki" transform="translate(${f1(n.x+n.w-4/k)} ${f1(n.y+4/k)}) scale(${f3(1/k)})"><rect x="-10" y="-1" width="14" height="11" rx="2" fill="#06222e"/><path d="M-7 -1v-3a4 4 0 0 1 8 0v3" fill="none" stroke="#06222e" stroke-width="2"/></g>`;continue}
   const e=edge(id),g=e&&egeom(e);if(g){h+=`<path class="se" d="${g.d}"/>`;if(sel.size===1&&!drag){const a=g.pts[0],z=g.pts[g.pts.length-1];h+=`<circle class="eh" data-eh="s" data-for="${esc(e.id)}" cx="${f1(a.x)}" cy="${f1(a.y)}" r="${f1(6/k)}"/><circle class="eh" data-eh="t" data-for="${esc(e.id)}" cx="${f1(z.x)}" cy="${f1(z.y)}" r="${f1(6/k)}"/>`;
    const bh=bendHandle(e,g);if(bh)h+=`<rect class="bh" data-bh="${bh.ax}" data-for="${esc(e.id)}" x="${f1(bh.x-5.5/k)}" y="${f1(bh.y-5.5/k)}" width="${f1(11/k)}" height="${f1(11/k)}" rx="${f1(2/k)}"/>`}}}
  for(const gid of gids){const ms=pg().nodes.filter(n=>n.gid===gid).map(eb);if(ms.length<2)continue;const b=bbox(ms);h+=`<rect class="gb" x="${f1(b.x0-9/k)}" y="${f1(b.y0-9/k)}" width="${f1(b.x1-b.x0+18/k)}" height="${f1(b.y1-b.y0+18/k)}" rx="${f1(6/k)}"/>`}
  const one=sel.size===1?node([...sel][0]):null,busy=drag&&drag.type!=='pan';
  if(one&&!busy&&!one.locked){const s=9/k;if(!one.rot)for(const[hd,fx,fy,cu]of HD)h+=`<rect class="rh" data-rh="${hd}" data-for="${esc(one.id)}" x="${f1(one.x+one.w*fx-s/2)}" y="${f1(one.y+one.h*fy-s/2)}" width="${f1(s)}" height="${f1(s)}" style="cursor:${cu}-resize"/>`;
   const rp=rotPt(one,one.x-16/k,one.y-16/k);h+=`<g data-roth="1" data-for="${esc(one.id)}"><circle class="roth" cx="${f1(rp.x)}" cy="${f1(rp.y)}" r="${f1(7/k)}"/><path d="M${f1(rp.x-3.2/k)} ${f1(rp.y+1/k)}a${f1(3.2/k)} ${f1(3.2/k)} 0 1 1 ${f1(2/k)} ${f1(2.6/k)}" fill="none" stroke="#ff2e7e" stroke-width="${f1(1.3/k)}" pointer-events="none"/><title>Putar (Shift: bebas)</title></g>`}
  if(!busy){const T=new Set();if(hover&&node(hover))T.add(hover);if(one)T.add(one.id);for(const id of T)h+=arrows(node(id))}}
 if(drag&&(drag.type==='connect'||drag.type==='reconn')){const s=drag.p1,q=drag.p2||s;if(s)h+=`<path class="gl" d="M${f1(s.x)} ${f1(s.y)}L${f1(q.x)} ${f1(q.y)}"/>`;const t=drag.over&&node(drag.over);
  if(t){const B=eb(t);h+=`<rect class="tg" x="${f1(B.x-3/k)}" y="${f1(B.y-3/k)}" width="${f1(B.w+6/k)}" height="${f1(B.h+6/k)}" rx="${f1(4/k)}"/>`;if(!t.rot&&shapeOf(t)!=='lifeline')for(const[ax,ay]of APTS){const x=t.x+ax*t.w,y=t.y+ay*t.h,on=drag.anc&&drag.anc.x===ax&&drag.anc.y===ay,z=(on?5:3.5)/k;h+=`<path class="cp${on?' on':''}" d="M${f1(x-z)} ${f1(y-z)}L${f1(x+z)} ${f1(y+z)}M${f1(x+z)} ${f1(y-z)}L${f1(x-z)} ${f1(y+z)}"/>`}}}
 if(drag&&drag.type==='marquee'){const x=Math.min(drag.a.x,drag.b.x),y=Math.min(drag.a.y,drag.b.y);h+=`<rect class="mq" x="${f1(x)}" y="${f1(y)}" width="${f1(Math.abs(drag.a.x-drag.b.x))}" height="${f1(Math.abs(drag.a.y-drag.b.y))}"/>`}
 if(drag&&drag.guides&&drag.guides.length){const v=visRect();for(const l of drag.guides)h+=l.x!=null?`<line class="gd" x1="${f1(l.x)}" x2="${f1(l.x)}" y1="${f1(v.y0)}" y2="${f1(v.y1)}"/>`:`<line class="gd" y1="${f1(l.y)}" y2="${f1(l.y)}" x1="${f1(v.x0)}" x2="${f1(v.x1)}"/>`}
 LO.innerHTML=h;renderMiniView()}
let miniT={s:1,tx:0,ty:0};
function renderMini(){if(!showMini)return;const ns=sceneData().nodes.map(eb),b=bbox(ns)||{x0:0,y0:0,x1:400,y1:300},box=$('#mini').getBoundingClientRect(),mw=box.width||210,mh=box.height||140,bw=Math.max(80,b.x1-b.x0),bh=Math.max(60,b.y1-b.y0),s=Math.min((mw-16)/bw,(mh-16)/bh);
 miniT={s,tx:(mw-bw*s)/2-b.x0*s,ty:(mh-bh*s)/2-b.y0*s};$('#miniUse').setAttribute('transform',`translate(${f1(miniT.tx)} ${f1(miniT.ty)}) scale(${f3(s)})`);renderMiniView()}
function renderMiniView(){if(!showMini)return;const v=visRect(),r=$('#miniView'),{s,tx,ty}=miniT;r.setAttribute('x',f1(tx+v.x0*s));r.setAttribute('y',f1(ty+v.y0*s));r.setAttribute('width',f1(Math.max(4,(v.x1-v.x0)*s)));r.setAttribute('height',f1(Math.max(4,(v.y1-v.y0)*s)))}
function previewSVG(sid){const st0=ST[sid];if(st0&&(st0.shape==='none'||(!st0.shape&&(KINDS[st0.kind]||{}).s==='none'))){const S=st0.st||{},t=String(st0.name).split(' ')[0].slice(0,9),fs=S.fs>=20?17:15;return `<svg viewBox="0 0 60 40" aria-hidden="true"><text x="30" y="25" text-anchor="middle" font-size="${fs}" font-weight="${S.b?700:500}"${S.u?' text-decoration="underline"':''} fill="${isHex(S.tc)?S.tc:'currentColor'}" font-family='${FONTS[S.ff]?FONTS[S.ff][1]:FF}'>${esc(t)}</text></svg>`}
 const n=fromStencil(sid,0,0);n.x=0;n.y=0;n.rot=0;const big=Math.max(n.w,n.h),sc=40/big;n.style={...n.style,sw:f1(clamp(1.5/sc,.5,12))};delete n.style.shadow;
 const pad=big*.06;return `<svg viewBox="${f1(-pad)} ${f1(-pad)} ${f1(n.w+pad*2)} ${f1(n.h+pad*2)}" preserveAspectRatio="xMidYMid meet" aria-hidden="true" font-family='${FF}'>${nodeSVG(n,null,true)}</svg>`}
