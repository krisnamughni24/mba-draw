/* ===================== A. core: helpers, state, model ===================== */
const $=s=>document.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const f1=v=>Math.round(v*10)/10, f3=v=>Math.round(v*1000)/1000;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const uid=(p='n')=>p+Math.random().toString(36).slice(2,8)+(Date.now()%1e7).toString(36);
const isHex=c=>typeof c==='string'&&/^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(c);
const isCol=c=>c==='none'||isHex(c);
const safeId=s=>typeof s==='string'&&/^[\w.~:@+-]{1,64}$/.test(s)?s:null;
const safeParse=s=>{try{return JSON.parse(s)}catch(e){return null}};
const LS={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v);return true}catch(e){return false}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
const fmtDate=t=>new Date(t).toLocaleString('id-ID',{dateStyle:'medium',timeStyle:'short'});
const fmtTime=t=>{const d=new Date(t);return d.toDateString()===new Date().toDateString()?d.toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'}):fmtDate(t)};
const slug=s=>String(s||'').normalize('NFKD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,40)||'diagram';
const cap=s=>s?s[0].toUpperCase()+s.slice(1):s;
const withTimeout=(p,ms)=>Promise.race([p,new Promise((_,rej)=>setTimeout(()=>rej({code:'timeout'}),ms))]);
let G=10;
const FONTS={inter:['Inter','Inter, "Helvetica Neue", Arial, sans-serif'],grotesk:['Space Grotesk','"Space Grotesk", Inter, sans-serif'],serif:['Serif','Georgia, "Times New Roman", serif'],mono:['Monospace','ui-monospace, Menlo, Consolas, monospace'],hand:['Tulisan tangan','Caveat, "Comic Sans MS", cursive']};
const FF=FONTS.inter[1];

/* ---------- theme-aware ink ---------- */
const mq=matchMedia('(prefers-color-scheme: dark)');
const isDark=()=>{const r=document.documentElement,u=r.getAttribute('data-ui');if(u)return u==='dark';const t=r.getAttribute('data-theme');return t==='dark'||(t!=='light'&&mq.matches)};
let EXP=false;
const INK=()=>!EXP&&isDark()?'#dff1f7':'#06222e';
const EDGEC=()=>!EXP&&isDark()?'#9cc2d2':'#3a5664';
const PAPER=()=>!EXP&&isDark()?'#0a2430':'#ffffff';
const MUTE=()=>!EXP&&isDark()?'#93b5c4':'#5a7886';

/* ---------- state ---------- */
let D=null,cur=0,sel=new Set(),U=[],R=[],findings=[],mode='design',snapOn=true,gridOn=true,PROP=null,lastSt='g_rect',defRoute='orth',defEnd='arrow';
let hover=null,drag=null,editing=null,clip=null,pasteN=0,NM=new Map(),touched=false,MY=[],view={x:0,y:0,k:1};
let sample=null,DL=null,capsReady=false,bpOpen=true,bpTab='val',cm='gen',copCtl=null,tileDragged=false,lastDown={t:0,id:null,x:0,y:0},spaceDown=false,pinch=null,nudgeT=0,fitted=false,ti=0;
let fmtTab='style',rtab='fmt',showMini=false,uiTheme='system',libOpen={},libOn=null,findHits=[],findI=-1;
const touches=new Map(),MKS=new Map(),GRD=new Map(),WC=new Map();
const svg=$('#cv'),vp=$('#vp'),LG=$('#lg'),LE=$('#le'),LN=$('#ln'),LO=$('#lo'),MK=$('#mk'),GR=$('#gr'),ED=$('#editor'),stage=$('#stage');
const pg=()=>D.pages[cur];
const node=id=>pg().nodes.find(n=>n.id===id);
const edge=id=>pg().edges.find(e=>e.id===id);
const snap=()=>JSON.stringify(D.pages);
const narrow=()=>matchMedia('(max-width:980px)').matches;
function pushUndo(s){U.push(s);if(U.length>150)U.shift();R.length=0;updUR()}
function updUR(){$('#btnUndo').disabled=!U.length&&!PROP;$('#btnRedo').disabled=!R.length}
function fixCur(){cur=clamp(cur,0,D.pages.length-1)}

/* ---------- text measurement ---------- */
const MC=document.createElement('canvas').getContext('2d');
function tw(s,size=13,wt=500,ff=FF,it=false){MC.font=`${it?'italic ':''}${wt} ${size}px ${ff}`;return MC.measureText(s).width}
function trimTo(s,maxW,size,wt,ff,it){s=String(s);if(maxW<=4)return '';if(tw(s,size,wt,ff,it)<=maxW)return s;while(s.length>1&&tw(s+'…',size,wt,ff,it)>maxW)s=s.slice(0,-1);return s+'…'}
function wrap(str,maxW,size,wt,ff=FF,it=false){const key=str+'\u0001'+f1(maxW)+'|'+size+'|'+wt+'|'+ff+'|'+it;if(WC.has(key))return WC.get(key);const out=[];
 for(const para of String(str).split('\n')){const words=para.split(/\s+/).filter(Boolean);if(!words.length){out.push('');continue}let line='';
  for(let w of words){const t=line?line+' '+w:w;if(tw(t,size,wt,ff,it)<=maxW){line=t;continue}if(line)out.push(line);while(w.length>1&&tw(w,size,wt,ff,it)>maxW){let i=w.length-1;while(i>1&&tw(w.slice(0,i),size,wt,ff,it)>maxW)i--;out.push(w.slice(0,i));w=w.slice(i)}line=w}out.push(line)}
 if(WC.size>4000)WC.clear();WC.set(key,out);return out}

/* ---------- model factories + normalisation ---------- */
const META0=()=>({owner:'',status:'planned',req:'',desc:'',doc:'',code:''});
function mkNode(kind,x,y,o={}){const k=KINDS[kind]?kind:'process',K=KINDS[k];const n={id:o.id||uid('n'),kind:k,label:o.label!=null?String(o.label):K.n,x,y,w:o.w||K.w,h:o.h||K.h,props:{...(o.props||{})},meta:{...META0(),...(o.meta||{})},style:{...(o.style||{})}};
 if(o.shape&&o.shape!==K.s)n.shape=o.shape;if(o.img)n.img=o.img;if(o.rot)n.rot=o.rot;return n}
function fromStencil(sid,cx,cy,o={}){const s=ST[sid]||ST.g_rect;const n=mkNode(s.kind,0,0,{w:s.w,h:s.h,shape:s.shape,label:o.label!=null?o.label:(s.l!=null?s.l:s.name),props:{...(s.p||{}),...(o.props||{})},style:{...(s.st||{}),...(o.style||{})},meta:o.meta});
 if(o.w)n.w=o.w;if(o.h)n.h=o.h;n.x=cx-n.w/2;n.y=cy-n.h/2;if(SH[shapeOf(n)]&&SH[shapeOf(n)].auto&&o.auto!==false)autoSize(n);return n}
function mkEdge(from,to,o={}){const r=RSTY[o.rel]||{};return{id:o.id||uid('e'),from,to,rel:o.rel||'flow',label:o.label||'',route:o.route||r.route||'orth',dash:o.dash!=null?o.dash:(r.dash||''),end:o.end||r.end||'arrow',start:o.start||r.start||'none',color:o.color||'',width:o.width||1.5,...(o.sa?{sa:o.sa}:{}),...(o.ta?{ta:o.ta}:{}),...(o.fs?{fs:o.fs}:{})}}
function strMap(m){const o={};if(m&&typeof m==='object')for(const[k,v]of Object.entries(m)){if(!/^[\w.-]{1,40}$/.test(k))continue;if(Array.isArray(v))o[k]=v.map(String).join('\n').slice(0,4000);else if(v!=null&&typeof v!=='object')o[k]=String(v).slice(0,4000)}return o}
const MALIAS={diamond:'diam',circle:'circ',triangle:'tri',block:'tri',classic:'arrow'};
const IMGRE=/^data:image\/(png|jpe?g|gif|webp|svg\+xml);base64,[A-Za-z0-9+/=]+$/;
function normAnchor(a){if(!a||typeof a!=='object')return null;const x=+a.x,y=+a.y;if(!Number.isFinite(x)||!Number.isFinite(y))return null;return{x:f3(clamp(x,0,1)),y:f3(clamp(y,0,1))}}
function normNode(n){if(!n||typeof n!=='object')return null;const kind=KINDS[n.kind]?n.kind:'process',K=KINDS[kind],num=(v,d)=>Number.isFinite(+v)&&v!==''&&v!=null?+v:d;
 const o={id:safeId(n.id)||uid('n'),kind,label:String(n.label??'').slice(0,3000),x:num(n.x,0),y:num(n.y,0),w:clamp(num(n.w,K.w),4,6000),h:clamp(num(n.h,K.h),4,6000),props:strMap(n.props),meta:{...META0(),...strMap(n.meta)},style:{}};
 if(SH[n.shape]&&n.shape!==K.s)o.shape=n.shape;if(!STATUS[o.meta.status])o.meta.status='planned';
 const st=n.style||{};for(const k of['fill','fill2','stroke','tc'])if(isCol(st[k])&&!(k==='tc'&&st[k]==='none'))o.style[k]=st[k];
 if(st.dash)o.style.dash=st.dash==='dot'?'dot':'dash';for(const k of['rounded','shadow','b','i','u'])if(st[k])o.style[k]=1;
 if(+st.fs)o.style.fs=clamp(+st.fs,6,96);if(+st.sw)o.style.sw=clamp(+st.sw,.5,12);if(st.op!=null&&st.op!==''&&+st.op<100)o.style.op=clamp(Math.round(+st.op),5,100);
 if(FONTS[st.ff])o.style.ff=st.ff;if(['l','c','r'].includes(st.ta))o.style.ta=st.ta;if(['t','m','b'].includes(st.va))o.style.va=st.va;if(['below','above','in'].includes(st.lp))o.style.lp=st.lp;if(st.gd==='h')o.style.gd='h';
 if(+n.rot)o.rot=((Math.round(+n.rot)%360)+360)%360;if(n.flipH)o.flipH=1;if(n.flipV)o.flipV=1;if(safeId(n.gid))o.gid=n.gid;if(n.locked)o.locked=1;
 if(typeof n.img==='string'&&n.img.length<3e6&&IMGRE.test(n.img))o.img=n.img;return o}
function normEdge(e){if(!e||typeof e!=='object')return null;const o={id:safeId(e.id)||uid('e'),from:String(e.from),to:String(e.to),rel:RELS[e.rel]?e.rel:'flow',label:String(e.label||'').slice(0,300),route:ROUTES[e.route]?e.route:'orth',dash:e.dash==='dot'?'dot':e.dash?'dash':'',end:ARW[e.end]?e.end:(MALIAS[e.end]||'arrow'),start:ARW[e.start]?e.start:(MALIAS[e.start]||'none'),color:isHex(e.color)?e.color:'',width:clamp(+e.width||1.5,.5,8)};
 const sa=normAnchor(e.sa),ta=normAnchor(e.ta);if(sa)o.sa=sa;if(ta)o.ta=ta;if(Number.isFinite(+e.mid)&&(e.midAx==='x'||e.midAx==='y')){o.mid=f1(+e.mid);o.midAx=e.midAx}if(+e.fs)o.fs=clamp(+e.fs,8,40);if(isHex(e.tc))o.tc=e.tc;return o}
function normPage(p){const nodes=(Array.isArray(p&&p.nodes)?p.nodes:[]).map(normNode).filter(Boolean);const seen=new Set();for(const n of nodes){if(seen.has(n.id))n.id=uid('n');seen.add(n.id)}
 const edges=(Array.isArray(p&&p.edges)?p.edges:[]).map(normEdge).filter(e=>e&&seen.has(e.from)&&seen.has(e.to));const o={id:safeId(p&&p.id)||uid('p'),name:String((p&&p.name)||'Halaman').slice(0,60),nodes,edges};if(p&&isHex(p.bg))o.bg=p.bg;return o}
function normDoc(o){const d={id:safeId(o&&o.id)||uid('d'),name:String((o&&o.name)||'Diagram tanpa judul').slice(0,120),desc:String((o&&o.desc)||'').slice(0,2000),created:+(o&&o.created)||Date.now(),updated:+(o&&o.updated)||Date.now(),pages:[],versions:[],audit:[]};
 for(const p of(Array.isArray(o&&o.pages)?o.pages:[]))d.pages.push(normPage(p));if(!d.pages.length)d.pages.push({id:uid('p'),name:'Halaman 1',nodes:[],edges:[]});
 for(const v of(Array.isArray(o&&o.versions)?o.versions:[]).slice(0,15))if(v&&typeof v.pages==='string')d.versions.push({id:safeId(v.id)||uid('v'),name:String(v.name||'Versi').slice(0,80),at:+v.at||Date.now(),pages:v.pages});
 for(const a of(Array.isArray(o&&o.audit)?o.audit:[]).slice(0,200))if(a&&a.msg)d.audit.push({at:+a.at||Date.now(),msg:String(a.msg).slice(0,160)});return d}
