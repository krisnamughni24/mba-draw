/* ===================== D. icons, view, editing, pointer + keyboard ===================== */
const IC={undo:'M9 14 4 9l5-5M4 9h10.5a5.5 5.5 0 0 1 0 11H11',redo:'M15 14l5-5-5-5M20 9H9.5a5.5 5.5 0 0 0 0 11H13',trash:'M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3',
front:'M12 19V8M7 12l5-5 5 5M5 4h14',back:'M12 5v11M7 12l5 5 5-5M5 20h14',layout:'M3 5h7v5H3zM14 14h7v5h-7zM6.5 10v6.5H14',
zin:'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM20 20l-4.8-4.8M7.5 10.5h6M10.5 7.5v6',zout:'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM20 20l-4.8-4.8M7.5 10.5h6',
fit:'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5',shapes:'M4 4h7v7H4zM17.5 4a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7zM4 20l3.5-6 3.5 6zM14 14h7v7h-7z',panel:'M4 4h16v16H4zM14 4v16',
spark:'M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z',export:'M12 3v12M7 8l5-5 5 5M5 21h14',
save:'M5 3h11l3 3v15H5zM8 3v6h8M8 21v-7h8v7',help:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.5 9a2.5 2.5 0 0 1 5 0c0 2-2.5 2-2.5 4M12 17h.01',file:'M14 3H6v18h12V7zM14 3v4h4',
x:'M6 6l12 12M18 6 6 18',dots:'M5 12h.01M12 12h.01M19 12h.01',chev:'M6 9l6 6 6-6',up:'M6 15l6-6 6 6',down:'M6 9l6 6 6-6',
al:'M4 3v18M8 7h11v4H8zM8 14h7v4H8z',ac:'M12 3v18M6 7h12v4H6zM8 14h8v4H8z',ar:'M20 3v18M5 7h11v4H5zM9 14h7v4H9z',at:'M3 4h18M7 8h4v11H7zM14 8h4v7h-4z',am:'M3 12h18M7 6h4v12H7zM14 8h4v8h-4z',ab:'M3 20h18M7 5h4v11H7zM14 9h4v7h-4z',dh:'M4 3v18M20 3v18M10 8h4v8h-4z',dv:'M3 4h18M3 20h18M8 10h8v4H8z',
menu:'M4 6h16M4 12h16M4 18h16',monitor:'M3 4h18v12H3zM8 20h8M12 16v4',sun:'M12 8a4 4 0 1 0 0 8a4 4 0 0 0 0-8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
moon:'M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z',fill:'M5 12.5L11.5 6l7 7-6.5 6.5zM5 12.5h13.5M20.2 15.5c0 1.6 1.2 2.4 1.2 3.6a1.2 1.2 0 0 1-2.4 0c0-1.2 1.2-2 1.2-3.6z',pen:'M4 20l4-1 11-11-3-3L5 16zM14 6l3 3',
shadow:'M4 4h12v12H4zM8 20h12V8',rorth:'M4 6h8v12h8',rstraight:'M5 19L19 5',rcurved:'M4 18C4 8 20 16 20 6',aend:'M4 12h14M13 7l5 5-5 5',plus:'M12 5v14M5 12h14',
tpl:'M4 4h7v7H4zM13 4h7v4h-7zM13 11h7v9h-7zM4 14h7v6H4z',grid:'M4 4h16v16H4zM9.3 4v16M14.7 4v16M4 9.3h16M4 14.7h16',map:'M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14',
search:'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM20 20l-4.8-4.8',list:'M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01',lock:'M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3',unlock:'M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 6.8-1.2',
group:'M3 3h4M17 3h4M3 21h4M17 21h4M3 3v4M21 3v4M3 17v4M21 17v4M7 7h6v6H7zM11 11h6v6h-6z',ungroup:'M4 4h7v7H4zM13 13h7v7h-7z',rot:'M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5',
flipH:'M12 3v18M9 7L4 17h5zM15 7l5 10h-5z',flipV:'M3 12h18M7 9L17 4v5zM7 15l10 5v-5z',copy:'M8 8h12v12H8zM4 16V4h12',paste:'M8 4h8v3H8zM6 6H5v15h14V6h-1',
cut:'M8.5 8.5L20 18M8.5 15.5L20 6M6 3.5a2.5 2.5 0 1 1 0 5a2.5 2.5 0 0 1 0-5zM6 15.5a2.5 2.5 0 1 1 0 5a2.5 2.5 0 0 1 0-5z',dup:'M8 8h12v12H8zM4 16V4h12M14 11v6M11 14h6',img:'M4 5h16v14H4zM4 16l5-5 4 4 2-2 5 5M15.5 9.5h.01',
bold:'M7 5h6a3.5 3.5 0 0 1 0 7H7zM7 12h7a3.5 3.5 0 0 1 0 7H7z',italic:'M10 5h8M6 19h8M14 5l-4 14',under:'M7 4v7a5 5 0 0 0 10 0V4M5 20h14',
tl:'M4 6h16M4 10h10M4 14h16M4 18h10',tc:'M4 6h16M7 10h10M4 14h16M7 18h10',tr:'M4 6h16M10 10h10M4 14h16M10 18h10',vt:'M4 5h16M8 9h8M10 13h4',vm:'M8 8h8M4 12h16M8 16h8',vb:'M10 11h4M8 15h8M4 19h16',
check:'M5 12.5l4.5 4.5L19 7',link:'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',edit:'M4 20h4L19 9l-4-4L4 16zM13 7l4 4',
data:'M5 6c0-1.7 3.1-3 7-3s7 1.3 7 3-3.1 3-7 3-7-1.3-7-3zM5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3',warn:'M12 3L2 20h20zM12 9v5M12 17h.01',
page:'M6 3h9l4 4v14H6zM15 3v4h4',folder:'M3 6h6l2 2h10v11H3z',keyboard:'M3 6h18v12H3zM7 10h.01M11 10h.01M15 10h.01M7 14h10',conn:'M5 19L19 5M14 5h5v5',text:'M5 6V4h14v2M12 4v16M9 20h6',
swap:'M7 4L3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7',size:'M4 14v6h6M20 10V4h-6M4 20l7-7M20 4l-7 7'};
const ic=(n,s=19)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${IC[n]||''}"/></svg>`;
function hydrateIcons(root=document){$$('[data-ic]',root).forEach(b=>{if(b.dataset.icd)return;b.dataset.icd='1';b.insertAdjacentHTML('afterbegin',ic(b.dataset.ic))})}
function setIcon(el,name){if(!el)return;const s=el.querySelector('svg');if(s)s.outerHTML=ic(name);else el.insertAdjacentHTML('afterbegin',ic(name));el.dataset.ic=name;el.dataset.icd='1'}

/* ---------- view ---------- */
function applyView(){vp.setAttribute('transform',`translate(${f1(view.x)} ${f1(view.y)}) scale(${view.k})`);const s=G*view.k,S=G*5*view.k,tr=`translate(${f1(view.x)} ${f1(view.y)})`;
 const gm=$('#gm'),gM=$('#gM');gm.setAttribute('width',s);gm.setAttribute('height',s);gm.setAttribute('patternTransform',tr);$('#gmP').setAttribute('d',`M${s} 0H0V${s}`);
 gM.setAttribute('width',S);gM.setAttribute('height',S);gM.setAttribute('patternTransform',tr);$('#gMP').setAttribute('d',`M${S} 0H0V${S}`);
 $('#bgMinor').style.display=s<6||!gridOn?'none':'';$('#bgMajor').style.display=gridOn?'':'none';$('#zoomV').textContent=Math.round(view.k*100)+'%';if(editing)positionEditor();renderMiniView()}
function world(e){const r=svg.getBoundingClientRect();return{x:(e.clientX-r.left-view.x)/view.k,y:(e.clientY-r.top-view.y)/view.k}}
function zoomAt(k,cx,cy){k=clamp(k,.1,4);const wx=(cx-view.x)/view.k,wy=(cy-view.y)/view.k;view.k=k;view.x=cx-wx*k;view.y=cy-wy*k;applyView();renderOverlay()}
function zoomBy(f){const r=svg.getBoundingClientRect();zoomAt(view.k*f,r.width/2,r.height/2)}
function zoomTo(k){const r=svg.getBoundingClientRect();zoomAt(k,r.width/2,r.height/2)}
function bbox(ns){if(!ns||!ns.length)return null;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const m of ns){const n=eb(m);x0=Math.min(x0,n.x);y0=Math.min(y0,n.y);x1=Math.max(x1,n.x+n.w);y1=Math.max(y1,n.y+n.h)}return{x0,y0,x1,y1}}
function fit(ns){if(!D)return false;ns=ns||sceneData().nodes;const r=svg.getBoundingClientRect();if(r.width<20||r.height<20)return false;
 if(!ns.length){view={x:r.width/2-200,y:r.height/2-150,k:1};applyView();renderOverlay();return true}
 const b=bbox(ns),pad=Math.min(70,r.width*.07),bw=b.x1-b.x0+60,bh=b.y1-b.y0+70,k=clamp(Math.min((r.width-pad*2)/bw,(r.height-pad*2)/bh),.1,1.25);
 view.k=k;view.x=(r.width-(b.x1-b.x0)*k)/2-b.x0*k;view.y=(r.height-(b.y1-b.y0)*k)/2-b.y0*k;applyView();renderOverlay();return true}
function centerOn(ns){const b=bbox(ns);if(!b)return;const r=svg.getBoundingClientRect();const k=Math.min(view.k,(r.width-60)/(b.x1-b.x0+60),(r.height-60)/(b.y1-b.y0+60));view.k=clamp(k,.1,4);view.x=r.width/2-(b.x0+b.x1)/2*view.k;view.y=r.height/2-(b.y0+b.y1)/2*view.k;applyView()}
function viewCenter(){const r=svg.getBoundingClientRect();return world({clientX:r.left+r.width/2,clientY:r.top+r.height/2})}

/* ---------- pipeline ---------- */
function audit(msg){D.audit.unshift({at:Date.now(),msg:String(msg).slice(0,160)});if(D.audit.length>200)D.audit.length=200;if(bpTab==='aud'&&bpOpen)renderAudit()}
function changed(msg){D.updated=Date.now();if(msg)audit(msg);fixCur();sel=new Set([...sel].filter(id=>node(id)||edge(id)));renderScene();renderOverlay();renderInspector();renderPages();renderLeft();scheduleValidate();markDirty();updUR();if(!$('#find').hidden)runFind(false)}
let vT=0;function scheduleValidate(){clearTimeout(vT);vT=setTimeout(validateNow,180)}
function validateNow(){if(!D)return;findings=validate(pg());renderValidation();renderOverlay();if(mode==='model')renderLeft()}
function renderAll(){document.body.classList.toggle('model',mode==='model');$('#docName').value=D.name;renderScene();renderOverlay();renderInspector();renderPages();renderLeft();renderValidation();if(bpTab==='aud')renderAudit();if(bpTab==='ver')renderVersions();updUR()}
function commitDrag(pre,msg){U.push(pre);if(U.length>150)U.shift();R.length=0;changed(msg)}

/* ---------- selection helpers ---------- */
const selN=()=>[...sel].map(node).filter(Boolean),selE=()=>[...sel].map(edge).filter(Boolean);
const gMembers=gid=>pg().nodes.filter(n=>n.gid===gid).map(n=>n.id);
function withGroups(ids){const s=new Set(ids);for(const id of ids){const n=node(id);if(n&&n.gid)for(const m of gMembers(n.gid))s.add(m)}return s}
function inside(o,c){const a=eb(o);return a.x>=c.x-.5&&a.y>=c.y-.5&&a.x+a.w<=c.x+c.w+.5&&a.y+a.h<=c.y+c.h+.5}
function movable(ids){const out=new Set();for(const id of ids){const n=node(id);if(n&&!n.locked)out.add(id)}
 for(const id of[...out]){const c=node(id);if(!isCont(c))continue;for(const n of pg().nodes)if(!out.has(n.id)&&!n.locked&&n.id!==c.id&&inside(n,c))out.add(n.id)}return[...out]}
function selectAll(){sel=new Set(pg().nodes.map(n=>n.id));renderOverlay();renderInspector()}
function selectEdges(){sel=new Set(pg().edges.map(e=>e.id));renderOverlay();renderInspector()}
function selectNodesOnly(){sel=new Set(pg().nodes.map(n=>n.id));renderOverlay();renderInspector()}
function showIds(ids){sel=new Set(ids.filter(id=>node(id)||edge(id)));const ns=[...sel].map(node).filter(Boolean);
 if(!ns.length){for(const id of sel){const e=edge(id);if(e){const a=node(e.from),b=node(e.to);if(a)ns.push(a);if(b)ns.push(b)}}}if(ns.length)centerOn(ns);renderOverlay();renderInspector();setRT('fmt')}

/* ---------- editing actions ---------- */
function snapN(n){if(snapOn){n.x=Math.round(n.x/G)*G;n.y=Math.round(n.y/G)*G}return n}
function addStencil(sid,cx,cy,o={}){if(PROP)return null;const s=ST[sid];if(!s)return null;if(s.act==='img'){pickImage({x:cx,y:cy});return null}
 pushUndo(snap());const n=snapN(fromStencil(sid,cx,cy,o));pg().nodes.push(n);sel=new Set([n.id]);lastSt=sid;changed('Menambah '+s.name);return n}
function addNode(kind,cx,cy,o={}){const sid=KSTENCIL[kind]||'g_rect';if(PROP)return null;pushUndo(snap());const K=KINDS[kind]||KINDS.shape,s=ST[sid];
 const n=snapN(fromStencil(sid,cx,cy,{label:o.label!=null?o.label:K.n,props:o.props,style:o.style,meta:o.meta}));if(s.kind!==kind&&KINDS[kind]){n.kind=kind;delete n.shape}pg().nodes.push(n);sel=new Set([n.id]);changed('Menambah '+K.n);return n}
function defRel(a,b){if(!a||!b)return 'flow';const A=a.kind,B=b.kind,cA=(KINDS[A]||{}).c,cB=(KINDS[B]||{}).c;
 if(A==='entity'&&B==='entity')return 'onemany';if(A==='class'&&B==='class')return 'associates';if(A==='lifeline'&&B==='lifeline')return 'msg';
 if(A==='person'||A==='unit')return 'reports';if(A==='topic'||B==='topic')return 'branch';if(cA==='net'&&cB==='net')return 'connects';
 if((A==='actor'&&B==='usecase')||(A==='usecase'&&B==='actor'))return 'associates';if(A==='dataobj'||B==='dataobj')return 'assoc';if(A==='state'||B==='state')return 'transition';
 if(A==='actor')return 'uses';if(B==='auth')return 'auth';if(B==='monitor')return 'logs';if(A==='client'&&(B==='gateway'||B==='service'))return 'https';if(B==='database')return 'readwrite';if(B==='cache')return 'reads';if(B==='queue')return 'publishes';if(A==='queue')return 'consumes';if(B==='storage')return 'writes';
 if(cA==='arch'&&cB==='arch')return 'calls';return 'flow'}
function cloneOf(a){return mkNode(a.kind,0,0,{w:a.w,h:a.h,shape:a.shape,style:{...a.style},props:{...a.props},label:SH[shapeOf(a)]&&SH[shapeOf(a)].list?a.label.split('\n')[0]:''})}
function placeFree(n,side){let guard=0;const ov=o=>o!==n&&!isCont(o)&&n.x<o.x+o.w&&o.x<n.x+n.w&&n.y<o.y+o.h&&o.y<n.y+n.h;while(pg().nodes.some(ov)&&guard++<20){if(side==='l'||side==='r')n.y+=n.h+30;else n.x+=n.w+30}}
function cloneConnect(id,side,sid){const a=node(id);if(!a||PROP)return;pushUndo(snap());const n=sid?fromStencil(sid,0,0):cloneOf(a);const B=eb(a),gx=side==='r'?B.w/2+80+n.w/2:side==='l'?-(B.w/2+80+n.w/2):0,gy=side==='b'?B.h/2+70+n.h/2:side==='t'?-(B.h/2+70+n.h/2):0,c=ctr(a);
 n.x=Math.round((c.x+gx-n.w/2)/G)*G;n.y=Math.round((c.y+gy-n.h/2)/G)*G;placeFree(n,side);pg().nodes.push(n);pg().edges.push(mkEdge(a.id,n.id,eo(defRel(a,n))));sel=new Set([n.id]);changed('Menambah '+((KINDS[n.kind]||{}).n||'bentuk')+' terhubung');return n}
function delSel(msg='Menghapus'){if(!sel.size||PROP)return;const lockN=selN().filter(n=>n.locked);if(lockN.length===sel.size){toast('Elemen terkunci. Buka kunci dulu (Ctrl+L).');return}
 pushUndo(snap());const P=pg(),ids=new Set([...sel].filter(id=>!(node(id)&&node(id).locked))),c=ids.size;P.nodes=P.nodes.filter(n=>!ids.has(n.id));P.edges=P.edges.filter(e=>!ids.has(e.id)&&!ids.has(e.from)&&!ids.has(e.to));sel=new Set();changed(`${msg} ${c} elemen`)}
function clipData(){const P=pg(),ns=P.nodes.filter(n=>sel.has(n.id));if(!ns.length)return null;const ids=new Set(ns.map(n=>n.id));return{v:2,nodes:JSON.parse(JSON.stringify(ns)),edges:JSON.parse(JSON.stringify(P.edges.filter(e=>ids.has(e.from)&&ids.has(e.to))))}}
function copySel(){const c=clipData();if(!c)return false;clip=JSON.stringify(c);pasteN=0;return true}
function pasteData(c,at){if(!c||PROP||!Array.isArray(c.nodes)||!c.nodes.length)return;const ns=c.nodes.map(normNode).filter(Boolean);if(!ns.length)return;pushUndo(snap());pasteN++;const map=new Map(),gmap=new Map(),b=bbox(ns);
 let dx=20*pasteN,dy=20*pasteN;if(!at){const v=visRect(),cx=(b.x0+b.x1)/2+dx,cy=(b.y0+b.y1)/2+dy;if(cx<v.x0||cx>v.x1||cy<v.y0||cy>v.y1)at=viewCenter()}if(at){dx=snapOn?Math.round((at.x-(b.x0+b.x1)/2)/G)*G:at.x-(b.x0+b.x1)/2;dy=snapOn?Math.round((at.y-(b.y0+b.y1)/2)/G)*G:at.y-(b.y0+b.y1)/2}
 const add=ns.map(n=>{const id=uid('n');map.set(n.id,id);const o={...n,id,x:Math.round(n.x+dx),y:Math.round(n.y+dy)};if(n.gid){if(!gmap.has(n.gid))gmap.set(n.gid,uid('g'));o.gid=gmap.get(n.gid)}return o});
 pg().nodes.push(...add);for(const e of(c.edges||[]).map(normEdge).filter(Boolean))if(map.has(e.from)&&map.has(e.to))pg().edges.push({...e,id:uid('e'),from:map.get(e.from),to:map.get(e.to)});
 sel=new Set(add.map(n=>n.id));changed(`Menempel ${add.length} elemen`)}
let styleClip=null;
function copyStyle(){const n=selN()[0],e=!n&&selE()[0];if(n)styleClip={t:'n',style:JSON.parse(JSON.stringify(n.style)),shape:n.shape};else if(e)styleClip={t:'e',e:{route:e.route,dash:e.dash,end:e.end,start:e.start,color:e.color,width:e.width,fs:e.fs}};else return;toast('Gaya disalin. Pilih elemen lain lalu Tempel gaya (Ctrl+Shift+V).')}
function pasteStyle(){if(!styleClip||PROP)return;const ns=selN(),es=selE();if(!ns.length&&!es.length)return;pushUndo(snap());
 if(styleClip.t==='n'){for(const n of ns){n.style=JSON.parse(JSON.stringify(styleClip.style));if(SH[shapeOf(n)]&&SH[shapeOf(n)].auto)autoSize(n)}for(const e of es){if(isHex(styleClip.style.stroke))e.color=styleClip.style.stroke}}
 else{for(const e of es)for(const[k,v]of Object.entries(styleClip.e)){if(v==null||v==='')delete e[k];else e[k]=v}for(const n of ns)if(isHex(styleClip.e.color))n.style.stroke=styleClip.e.color}changed('Menempel gaya')}
function fitSel(){const ns=selN();if(ns.length)fit(ns);else{const es=selE(),m=[];for(const e of es){const a=node(e.from),b=node(e.to);if(a)m.push(a);if(b)m.push(b)}if(m.length)fit(m);else fit()}}
function paste(at){if(!clip)return;pasteData(safeParse(clip),at)}
function dupSel(){if(copySel()){pasteN=0;paste()}}
function zorder(d){if(!sel.size||PROP)return;pushUndo(snap());const P=pg(),pick=a=>a.filter(x=>sel.has(x.id)),rest=a=>a.filter(x=>!sel.has(x.id));P.nodes=d>0?[...rest(P.nodes),...pick(P.nodes)]:[...pick(P.nodes),...rest(P.nodes)];P.edges=d>0?[...rest(P.edges),...pick(P.edges)]:[...pick(P.edges),...rest(P.edges)];changed(d>0?'Membawa ke depan':'Mengirim ke belakang')}
function align(a){const ns=selN().filter(n=>!n.locked);if(ns.length<2)return;pushUndo(snap());const b=bbox(ns);
 if(a==='al')ns.forEach(n=>n.x=b.x0);if(a==='ar')ns.forEach(n=>n.x=b.x1-n.w);if(a==='ac')ns.forEach(n=>n.x=(b.x0+b.x1)/2-n.w/2);if(a==='at')ns.forEach(n=>n.y=b.y0);if(a==='ab')ns.forEach(n=>n.y=b.y1-n.h);if(a==='am')ns.forEach(n=>n.y=(b.y0+b.y1)/2-n.h/2);
 if(a==='dh'&&ns.length>2){const s=[...ns].sort((p,q)=>p.x-q.x),gap=(b.x1-b.x0-s.reduce((t,n)=>t+n.w,0))/(s.length-1);let x=b.x0;s.forEach(n=>{n.x=x;x+=n.w+gap})}
 if(a==='dv'&&ns.length>2){const s=[...ns].sort((p,q)=>p.y-q.y),gap=(b.y1-b.y0-s.reduce((t,n)=>t+n.h,0))/(s.length-1);let y=b.y0;s.forEach(n=>{n.y=y;y+=n.h+gap})}
 if(a==='sw'||a==='sh'||a==='ss'){const p=ns[0];ns.forEach(n=>{if(a!=='sh')n.w=p.w;if(a!=='sw')n.h=p.h})}
 changed(a==='sw'||a==='sh'||a==='ss'?`Menyamakan ukuran ${ns.length} bentuk`:`Meratakan ${ns.length} bentuk`)}
function undo(){if(PROP){rejectProp();return}if(editing)commitEdit();if(!U.length)return;R.push(snap());D.pages=JSON.parse(U.pop());fixCur();changed('Undo')}
function redo(){if(!R.length||PROP)return;U.push(snap());D.pages=JSON.parse(R.pop());fixCur();changed('Redo')}
function groupSel(){const ns=selN();if(ns.length<2||PROP){toast('Pilih minimal dua bentuk untuk dikelompokkan');return}pushUndo(snap());const g=uid('g');ns.forEach(n=>n.gid=g);changed(`Mengelompokkan ${ns.length} bentuk`)}
function ungroupSel(){const ns=selN().filter(n=>n.gid);if(!ns.length||PROP)return;pushUndo(snap());ns.forEach(n=>delete n.gid);changed('Memisahkan grup')}
function lockSel(){const ns=selN();if(!ns.length||PROP)return;const v=!ns.every(n=>n.locked);pushUndo(snap());ns.forEach(n=>{if(v)n.locked=1;else delete n.locked});changed(v?'Mengunci bentuk':'Membuka kunci bentuk');toast(v?'Terkunci: tidak bisa dipindah atau diubah ukurannya':'Kunci dibuka')}
function rotSel(d){const ns=selN().filter(n=>!n.locked);if(!ns.length||PROP)return;pushUndo(snap());ns.forEach(n=>{const r=(((n.rot||0)+d)%360+360)%360;if(r)n.rot=r;else delete n.rot});changed('Memutar '+ns.length+' bentuk')}
function flipSel(ax){const ns=selN().filter(n=>!n.locked);if(!ns.length||PROP)return;pushUndo(snap());const k=ax==='h'?'flipH':'flipV';ns.forEach(n=>{if(n[k])delete n[k];else n[k]=1});changed('Membalik bentuk')}
function setStyle(patch,msg='Mengubah gaya'){const ns=selN();if(!ns.length||PROP)return;pushUndo(snap());for(const n of ns){for(const[k,v]of Object.entries(patch)){if(v==null||v===''||v===false)delete n.style[k];else n.style[k]=v}if(SH[shapeOf(n)]&&SH[shapeOf(n)].auto&&('fs' in patch||'b' in patch||'ff' in patch))autoSize(n)}changed(msg)}
function toggleStyle(k){const ns=selN();if(!ns.length)return;const on=!ns.every(n=>n.style[k]);setStyle({[k]:on?1:null},'Mengubah format teks')}
function setEdges(patch,msg='Mengubah konektor'){const es=selE();if(!es.length||PROP)return;pushUndo(snap());for(const e of es)for(const[k,v]of Object.entries(patch)){if(v==null)delete e[k];else e[k]=v;if(k==='route'){delete e.mid;delete e.midAx}}changed(msg)}
function reverseSel(){const es=selE();if(!es.length||PROP)return;pushUndo(snap());for(const e of es){[e.from,e.to]=[e.to,e.from];const sa=e.sa,ta=e.ta;delete e.sa;delete e.ta;if(ta)e.sa=ta;if(sa)e.ta=sa;[e.start,e.end]=[e.end,e.start]}changed('Membalik arah konektor')}
function applyQS(q){const ns=selN(),es=selE();if(ns.length)setStyle({fill:q[0],stroke:q[1],tc:q[2]},'Menerapkan gaya cepat');else if(es.length)setEdges({color:q[1]},'Mewarnai konektor')}
function setShape(s){const ns=selN();if(!ns.length||!SH[s]||PROP)return;pushUndo(snap());ns.forEach(n=>{const K=KINDS[n.kind];if(K&&K.s===s)delete n.shape;else n.shape=s;if(SH[s].auto)autoSize(n)});changed('Mengganti bentuk')}
let imgAt=null;
function pickImage(at){imgAt=at||viewCenter();$('#imgIn').value='';$('#imgIn').click()}
/* images are stored inside the diagram, so keep each one small enough for cloud saves */
const IMG_MAX=160000;
function encImg(im,w,h,png,q){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');if(!png){x.fillStyle='#ffffff';x.fillRect(0,0,w,h)}x.drawImage(im,0,0,w,h);return c.toDataURL(png?'image/png':'image/jpeg',q)}
function readImage(f){return new Promise((res,rej)=>{if(!f||!/^image\/(png|jpe?g|gif|webp)$/.test(f.type)){rej(new Error('type'));return}const r=new FileReader();r.onload=()=>{const url=String(r.result),im=new Image();
 im.onload=()=>{const w0=im.naturalWidth||200,h0=im.naturalHeight||150;if(url.length<=IMG_MAX&&Math.max(w0,h0)<=1400){res({url,w:w0,h:h0,packed:false});return}
  let s=Math.min(1,1400/Math.max(w0,h0)),png=/png|gif/.test(f.type),q=.86,out='',w=w0,h=h0;
  for(let i=0;i<9;i++){w=Math.max(1,Math.round(w0*s));h=Math.max(1,Math.round(h0*s));out=encImg(im,w,h,png,q);if(out.length<=IMG_MAX)break;if(png){png=false;continue}if(q>.62)q-=.08;else s*=.78}
  res({url:out,w,h,packed:true})};im.onerror=()=>rej(new Error('decode'));im.src=url};r.onerror=()=>rej(new Error('read'));r.readAsDataURL(f)})}
async function insertImageFile(f,at){if(PROP)return;try{const{url,w,h,packed}=await readImage(f);if(packed)toast('Gambar diperkecil agar diagram tetap ringan dan bisa disimpan');if(!IMGRE.test(url)){toast('Format gambar tidak didukung');return}const s=Math.min(1,320/w,240/h),p=at||viewCenter();
 pushUndo(snap());const n=mkNode('image',0,0,{w:Math.max(20,Math.round(w*s)),h:Math.max(20,Math.round(h*s)),label:''});n.img=url;n.x=Math.round(p.x-n.w/2);n.y=Math.round(p.y-n.h/2);pg().nodes.push(n);sel=new Set([n.id]);changed('Menyisipkan gambar')}
 catch(err){toast('Gambar tidak bisa dibaca. Gunakan PNG, JPG, GIF, atau WebP.')}}
$('#imgIn').addEventListener('change',e=>{const f=e.target.files[0];if(f)insertImageFile(f,imgAt)});

/* ---------- quick insert popup ---------- */
const QI=['g_rect','g_round','g_ellipse','g_diamond','g_text','g_note','f_proc','f_dec','f_start','f_io','g_cyl','g_cloud','k_svc','k_db','e_table','u_class','p_task','m_btn'];
function quickInsert(cx,cy,cb,first){const ids=[...new Set([...(first?[first]:[]),lastSt,...QI])].filter(id=>id==='__clone'||ST[id]).slice(0,18),m=$('#menu');
 m.className='menu qg';m.innerHTML=ids.map(id=>`<button data-qi="${id}" title="${esc(id==='__clone'?'Sama seperti sumber':ST[id].name)}" aria-label="${esc(id==='__clone'?'Sama seperti sumber':ST[id].name)}">${id==='__clone'?ic('dup',22):previewSVG(id)}</button>`).join('');m.hidden=false;m.style.left='0px';m.style.top='0px';
 const r=m.getBoundingClientRect();m.style.left=clamp(cx-r.width/2,8,innerWidth-r.width-8)+'px';m.style.top=clamp(cy+12,8,innerHeight-r.height-8)+'px';
 m.onclick=ev=>{const b=ev.target.closest('[data-qi]');if(!b)return;hideMenu();cb(b.dataset.qi)};const f=m.querySelector('button');if(f)f.focus()}

/* ---------- label editor ---------- */
function startEdit(id){if(PROP)return;const n=node(id),e=!n&&edge(id);if(!n&&!e)return;if(n&&n.locked){toast('Elemen terkunci');return}editing={id,pre:snap()};ED.value=n?n.label:e.label;
 const lst=!!(n&&SH[shapeOf(n)]&&SH[shapeOf(n)].list);ED.classList.toggle('list',lst);ED.style.textAlign=lst?'left':(n&&n.style.ta==='l'?'left':n&&n.style.ta==='r'?'right':'center');
 ED.hidden=false;positionEditor();ED.focus();ED.select();if(lst&&!LS.get('mbadraw.listhint')){LS.set('mbadraw.listhint','1');toast('Satu baris = satu baris tabel. Tekan Ctrl+Enter untuk selesai.')}}
function positionEditor(){if(!editing)return;const n=node(editing.id);let r,fs=13;
 if(n){const s=shapeOf(n),d=SH[s]||{},b=lbOf(n);fs=n.style.fs||13;if(d.list||d.noTxt&&!isCont(n))r={x:n.x,y:n.y,w:Math.max(n.w,180),h:Math.max(n.h,60)};else if(isCont(n))r={x:n.x,y:n.y,w:Math.min(n.w,360),h:40};else if(b.out||b.y>=n.h*.6||b.x<0)r={x:n.x+b.x,y:n.y+b.y,w:b.w,h:Math.max(b.h,34)};else r={x:n.x,y:n.y,w:n.w,h:n.h}}
 else{const e=edge(editing.id),g=e&&egeom(e);if(!g){commitEdit();return}r={x:g.m.x-90,y:g.m.y-18,w:180,h:36}}
 ED.style.left=f1(r.x*view.k+view.x)+'px';ED.style.top=f1(r.y*view.k+view.y)+'px';ED.style.width=Math.max(130,r.w*view.k)+'px';ED.style.height=Math.max(36,r.h*view.k)+'px';ED.style.fontSize=Math.max(13,fs*view.k)+'px'}
function commitEdit(){if(!editing)return;const{id,pre}=editing;editing=null;ED.hidden=true;const v=ED.value.replace(/\s+$/,'');const n=node(id),e=!n&&edge(id);const old=n?n.label:e?e.label:null;if(old==null||old===v){$('#stage').focus({preventScroll:true});return}
 U.push(pre);if(U.length>150)U.shift();R.length=0;if(n){n.label=v;if(SH[shapeOf(n)]&&SH[shapeOf(n)].auto)autoSize(n)}else e.label=v;changed('Mengubah teks');$('#stage').focus({preventScroll:true})}
function cancelEdit(){if(!editing)return;editing=null;ED.hidden=true;$('#stage').focus({preventScroll:true})}
ED.addEventListener('keydown',e=>{e.stopPropagation();if(e.isComposing||e.keyCode===229)return;const lst=ED.classList.contains('list');if(e.key==='Enter'&&((!lst&&!e.shiftKey)||e.ctrlKey||e.metaKey)){e.preventDefault();commitEdit()}else if(e.key==='Escape'){e.preventDefault();cancelEdit()}else if(e.key==='Tab'){e.preventDefault();commitEdit()}});
ED.addEventListener('blur',()=>commitEdit());

/* ---------- incremental rendering (keeps drags smooth on large diagrams) ---------- */
const elOf=id=>{const q=`[data-id="${CSS.escape(id)}"]`;return LN.querySelector(':scope>'+q)||LG.querySelector(':scope>'+q)||LE.querySelector(':scope>'+q)};
function swapEl(el,html){if(!el)return null;if(!html){el.remove();return null}el.insertAdjacentHTML('afterend',html);const nu=el.nextElementSibling;el.remove();return nu}
const edgesOf=ids=>{const s=ids instanceof Set?ids:new Set(ids);return pg().edges.filter(e=>s.has(e.from)||s.has(e.to))};
function defsSync(f){const m=MKS.size,g=GRD.size;f();if(MKS.size!==m)MK.innerHTML=markerDefs();if(GRD.size!==g)GR.innerHTML=gradDefs()}
function fastEdges(es){defsSync(()=>{for(const e of es){const el=elOf(e.id);if(el)swapEl(el,edgeSVG(e,null))}})}
function fastNodes(ids,es){if(PROP){renderScene();return}defsSync(()=>{for(const id of ids){const n=node(id),el=elOf(id);if(n&&el)swapEl(el,nodeSVG(n,null))}});fastEdges(es||edgesOf(ids))}
function fastMove(ids,es){if(PROP){renderScene();return}for(const id of ids){const n=node(id),el=elOf(id);if(n&&el)el.setAttribute('transform',`translate(${f1(n.x)} ${f1(n.y)})${n.rot?` rotate(${n.rot} ${f1(n.w/2)} ${f1(n.h/2)})`:''}`)}fastEdges(es)}
function cancelDrag(){const d=drag;if(!d)return;drag=null;clearTimeout(lpT);stopAP();svg.classList.remove('panning');if(d.pre&&d.moved){D.pages=JSON.parse(d.pre);renderScene()}if(d.type==='marquee')sel=d.base;hover=null;renderOverlay();renderInspector()}

/* ---------- canvas pointer handling ---------- */
function hitNode(p,ex){const ns=pg().nodes,inB=n=>{const b=eb(n);return p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h};
 for(let i=ns.length-1;i>=0;i--){const n=ns[i];if(n.id===ex||isCont(n))continue;if(inB(n))return n.id}
 for(let i=ns.length-1;i>=0;i--){const n=ns[i];if(n.id!==ex&&isCont(n)&&inB(n))return n.id}return null}
function nearAnchor(n,p){if(!n||n.rot)return null;if(shapeOf(n)==='lifeline')return{x:.5,y:f3(clamp((p.y-n.y)/n.h,Math.min(.99,46/n.h),1))};let best=null,bd=12/view.k;
 for(const[ax,ay]of APTS){const d=Math.hypot(n.x+ax*n.w-p.x,n.y+ay*n.h-p.y);if(d<bd){bd=d;best={x:ax,y:ay}}}return best}
function guides(prim,nx,ny,moving){const T=6/view.k,xs=[nx,nx+prim.w/2,nx+prim.w],ys=[ny,ny+prim.h/2,ny+prim.h];let bx=null,by=null,dxb=T,dyb=T;
 for(const n of pg().nodes){if(moving.has(n.id)||isCont(n))continue;const B=eb(n),ox=[B.x,B.x+B.w/2,B.x+B.w],oy=[B.y,B.y+B.h/2,B.y+B.h];
  for(let i=0;i<3;i++)for(let j=0;j<3;j++){if((i===1)!==(j===1))continue;const d=ox[j]-xs[i];if(Math.abs(d)<dxb){dxb=Math.abs(d);bx={d,x:ox[j]}}const f=oy[j]-ys[i];if(Math.abs(f)<dyb){dyb=Math.abs(f);by={d:f,y:oy[j]}}}}
 const lines=[];if(bx)lines.push({x:bx.x});if(by)lines.push({y:by.y});return{x:nx+(bx?bx.d:0),y:ny+(by?by.d:0),lines}}
function capP(e){try{svg.setPointerCapture(e.pointerId)}catch(_){}}
function startPan(e){drag={type:'pan',sx:e.clientX,sy:e.clientY,vx:view.x,vy:view.y};svg.classList.add('panning');capP(e)}
function updateHover(e,p){const t=e.target;let h=null;const ch=t.closest&&t.closest('[data-ch]');if(ch)h=ch.dataset.for;else{const el=t.closest&&t.closest('[data-t="n"]');if(el)h=el.dataset.id;else if(hover){const n=node(hover);if(n){const B=eb(n),m=30/view.k;if(p.x>B.x-m&&p.x<B.x+B.w+m&&p.y>B.y-m&&p.y<B.y+B.h+m)h=hover}}}if(h!==hover){hover=h;renderOverlay()}}
svg.addEventListener('pointerdown',e=>{hideMenu();if(narrow()){$('#lib').classList.remove('open');$('#rp').classList.remove('open')}
 if(editing)commitEdit();const ae=document.activeElement;if(ae&&ae!==document.body&&ae.id!=='stage')ae.blur();$('#stage').focus({preventScroll:true});
 clearTimeout(lpT);if(e.pointerType==='touch')touches.set(e.pointerId,{x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY});
 if(touches.size>=2){const[a,b]=[...touches.values()];if(drag&&drag.pre&&drag.moved){D.pages=JSON.parse(drag.pre);renderScene()}drag=null;svg.classList.remove('panning');pinch={d:Math.hypot(a.x-b.x,a.y-b.y)||1,k:view.k,cx:(a.x+b.x)/2,cy:(a.y+b.y)/2,vx:view.x,vy:view.y};renderOverlay();return}
 if(e.button===2)return;if(PROP||e.button===1||spaceDown){startPan(e);return}
 const p=world(e),t=e.target;
 const vb=t.closest('[data-vb]');if(vb){showIds([vb.dataset.vb]);setBp('val',true);return}
 const ro=t.closest('[data-roth]');if(ro){const n=node(ro.dataset.for);if(n){const c=ctr(n);drag={type:'rotate',id:n.id,c,a0:Math.atan2(p.y-c.y,p.x-c.x)*180/Math.PI,r0:n.rot||0,pre:snap(),moved:false};capP(e)}return}
 const eh=t.closest('[data-eh]');if(eh){const ed=edge(eh.dataset.for),g=ed&&egeom(ed);if(g){const end=eh.dataset.eh;drag={type:'reconn',id:ed.id,end,p1:end==='s'?g.pts[g.pts.length-1]:g.pts[0],p2:p,moved:false};capP(e);renderOverlay()}return}
 const bh=t.closest('[data-bh]');if(bh){const ed=edge(bh.dataset.for);if(ed){drag={type:'bend',id:ed.id,ax:bh.dataset.bh,pre:snap(),moved:false};capP(e)}return}
 const ch=t.closest('[data-ch]');if(ch){const n=node(ch.dataset.for);if(n){drag={type:'connect',from:n.id,side:ch.dataset.ch,p,p1:port(eb(n),ch.dataset.ch),p2:p,pre:snap(),sx:e.clientX,sy:e.clientY};capP(e)}return}
 const rh=t.closest('[data-rh]');if(rh){const n=node(rh.dataset.for);if(n){drag={type:'resize',id:n.id,h:rh.dataset.rh,o:{x:n.x,y:n.y,w:n.w,h:n.h},p,pre:snap(),moved:false};capP(e)}return}
 const el=t.closest('[data-id]'),now=performance.now(),idk=el?el.dataset.id:'__bg',dbl=lastDown.id===idk&&now-lastDown.t<380&&Math.hypot(e.clientX-lastDown.x,e.clientY-lastDown.y)<7;
 lastDown={t:dbl?0:now,id:idk,x:e.clientX,y:e.clientY};
 if(dbl){e.preventDefault();if(el){const id=el.dataset.id;setTimeout(()=>startEdit(id),0)}else{const cx=e.clientX,cy=e.clientY;setTimeout(()=>quickInsert(cx,cy,sid=>{const n=addStencil(sid,p.x,p.y);if(n&&!SH[shapeOf(n)].noTxt)startEdit(n.id)}),0)}return}
 if(el&&e.altKey&&el.dataset.t==='n'&&isCont(node(el.dataset.id))&&e.pointerType!=='touch'){if(!e.shiftKey&&sel.size){sel=new Set();renderInspector()}drag={type:'marquee',a:p,b:p,base:new Set(sel)};capP(e);renderOverlay();return}
 if(el){const id=el.dataset.id,isE=el.dataset.t==='e',n=!isE&&node(id);
  if(e.shiftKey||e.metaKey||e.ctrlKey){const grp=n&&n.gid&&!e.altKey?gMembers(n.gid):[id];if(sel.has(id))grp.forEach(i=>sel.delete(i));else grp.forEach(i=>sel.add(i));renderOverlay();renderInspector();return}
  if(!sel.has(id)||e.altKey){sel=new Set(n&&n.gid&&!e.altKey?gMembers(n.gid):[id]);renderOverlay();renderInspector()}if(isE||!n||n.locked){armLP(e,el);return}
  const ids=movable([id,...[...sel].filter(i=>i!==id)]);if(!ids.length)return;
  const set=new Set(ids),emid=new Map();for(const ed of pg().edges)if(ed.mid!=null&&set.has(ed.from)&&set.has(ed.to))emid.set(ed.id,ed.mid);
  drag={type:'move',ids,set,edges:edgesOf(set),emid,p,orig:new Map(ids.map(i=>{const m=node(i);return[i,{x:m.x,y:m.y}]})),pre:snap(),moved:false};capP(e);armLP(e,el);return}
 if(e.pointerType==='touch'){startPan(e);drag.tapBg=true;armLP(e,null);return}
 if(!e.shiftKey){if(sel.size){sel=new Set();renderInspector()}}drag={type:'marquee',a:p,b:p,base:new Set(sel)};capP(e);renderOverlay()});
function onMove(e){const tp=touches.get(e.pointerId);if(tp){tp.x=e.clientX;tp.y=e.clientY;if(Math.hypot(tp.x-tp.sx,tp.y-tp.sy)>9)clearTimeout(lpT)}
 if(pinch&&touches.size>=2){const[a,b]=[...touches.values()],r=svg.getBoundingClientRect(),d=Math.hypot(a.x-b.x,a.y-b.y),k=clamp(pinch.k*d/pinch.d,.1,4),wx=(pinch.cx-r.left-pinch.vx)/pinch.k,wy=(pinch.cy-r.top-pinch.vy)/pinch.k;view.k=k;view.x=(a.x+b.x)/2-r.left-wx*k;view.y=(a.y+b.y)/2-r.top-wy*k;applyView();renderOverlay();return}
 const p=world(e);if(!drag){if(!PROP&&e.pointerType!=='touch')updateHover(e,p);return}if(!e.__syn&&drag.type!=='pan')autoPanCheck(e);
 if(drag.type==='pan'){view.x=drag.vx+(e.clientX-drag.sx);view.y=drag.vy+(e.clientY-drag.sy);applyView();return}
 if(drag.type==='move'){let dx=p.x-drag.p.x,dy=p.y-drag.p.y;if(!drag.moved&&Math.hypot(dx,dy)*view.k<3)return;drag.moved=true;const prim=node(drag.ids[0]),o=drag.orig.get(prim.id);let nx=o.x+dx,ny=o.y+dy;
  if(snapOn&&!e.altKey){nx=Math.round(nx/G)*G;ny=Math.round(ny/G)*G}let gx=nx,gy=ny;drag.guides=[];if(!e.altKey&&!prim.rot){const gs=guides(prim,nx,ny,drag.set);drag.guides=gs.lines;gx=gs.x;gy=gs.y}dx=gx-o.x;dy=gy-o.y;
  for(const id of drag.ids){const n=node(id),q=drag.orig.get(id);if(n){n.x=q.x+dx;n.y=q.y+dy}}for(const[eid,m]of drag.emid){const ed=edge(eid);if(ed)ed.mid=f1(m+(ed.midAx==='x'?dx:dy))}fastMove(drag.ids,drag.edges);renderOverlay();return}
 if(drag.type==='resize'){const n=node(drag.id),o=drag.o,hd=drag.h,dx=p.x-drag.p.x,dy=p.y-drag.p.y;if(!n)return;if(!drag.moved&&Math.hypot(dx,dy)*view.k<2)return;drag.moved=true;let x=o.x,y=o.y,w=o.w,h=o.h;
  if(hd.includes('e'))w=o.w+dx;if(hd.includes('s'))h=o.h+dy;if(hd.includes('w')){x=o.x+dx;w=o.w-dx}if(hd.includes('n')){y=o.y+dy;h=o.h-dy}
  if((e.shiftKey||n.kind==='image')&&hd.length===2){const r=o.w/o.h;if(Math.abs(w/o.w)>Math.abs(h/o.h)){const nh=w/r;if(hd.includes('n'))y=o.y+o.h-nh;h=nh}else{const nw=h*r;if(hd.includes('w'))x=o.x+o.w-nw;w=nw}}
  if(snapOn&&!e.altKey){const sx=v=>Math.round(v/G)*G;if(hd.includes('w')){const r=x+w;x=sx(x);w=r-x}else if(hd.includes('e'))w=sx(x+w)-x;if(hd.includes('n')){const b=y+h;y=sx(y);h=b-y}else if(hd.includes('s'))h=sx(y+h)-y}
  const mn=6;if(w<mn){if(hd.includes('w'))x=o.x+o.w-mn;w=mn}if(h<mn){if(hd.includes('n'))y=o.y+o.h-mn;h=mn}Object.assign(n,{x,y,w,h});fastNodes([n.id],drag.edges||(drag.edges=edgesOf([n.id])));renderOverlay();return}
 if(drag.type==='rotate'){const n=node(drag.id);if(!n)return;const a=Math.atan2(p.y-drag.c.y,p.x-drag.c.x)*180/Math.PI;let r=drag.r0+(a-drag.a0);if(!e.shiftKey)r=Math.round(r/15)*15;r=((Math.round(r)%360)+360)%360;drag.moved=true;if(r)n.rot=r;else delete n.rot;fastNodes([n.id],drag.edges||(drag.edges=edgesOf([n.id])));renderOverlay();return}
 if(drag.type==='bend'){const ed=edge(drag.id);if(!ed)return;drag.moved=true;const v=p[drag.ax];ed.mid=snapOn&&!e.altKey?Math.round(v/G)*G:f1(v);ed.midAx=drag.ax;fastEdges([ed]);renderOverlay();return}
 if(drag.type==='connect'||drag.type==='reconn'){drag.p2=p;drag.moved=true;const ov=hitNode(p,drag.type==='connect'?drag.from:null);drag.over=ov;drag.anc=ov?nearAnchor(node(ov),p):null;if(drag.anc){const t=node(ov);drag.p2={x:t.x+drag.anc.x*t.w,y:t.y+drag.anc.y*t.h}}renderOverlay();return}
 if(drag.type==='marquee'){drag.b=p;renderOverlay()}}
svg.addEventListener('pointermove',onMove);
let apRAF=0,apEv=null,apD={dx:0,dy:0};
function autoPanCheck(e){if(!['move','connect','reconn','marquee','resize','bend'].includes(drag.type)){stopAP();return}const r=svg.getBoundingClientRect(),m=26,sp=12;let dx=0,dy=0;
 if(e.clientX<r.left+m)dx=sp;else if(e.clientX>r.right-m)dx=-sp;if(e.clientY<r.top+m)dy=sp;else if(e.clientY>r.bottom-m)dy=-sp;if(!dx&&!dy){stopAP();return}
 apEv={clientX:e.clientX,clientY:e.clientY,altKey:e.altKey,shiftKey:e.shiftKey,pointerId:e.pointerId,pointerType:e.pointerType,target:e.target,__syn:true};apD={dx,dy};if(!apRAF)apRAF=requestAnimationFrame(apStep)}
function apStep(){apRAF=0;if(!drag||!apEv)return;view.x+=apD.dx;view.y+=apD.dy;applyView();onMove(apEv);if(apEv&&drag)apRAF=requestAnimationFrame(apStep)}
function stopAP(){apEv=null;if(apRAF){cancelAnimationFrame(apRAF);apRAF=0}}
function endPointer(e,cancel){touches.delete(e.pointerId);clearTimeout(lpT);stopAP();if(pinch){if(touches.size<2)pinch=null;return}if(!drag)return;const d=drag;drag=null;svg.classList.remove('panning');
 if(cancel){if(d.pre&&d.moved){D.pages=JSON.parse(d.pre);renderScene()}renderOverlay();return}
 if(d.type==='pan'){if(d.tapBg&&Math.hypot(e.clientX-d.sx,e.clientY-d.sy)<8&&sel.size){sel=new Set();renderInspector()}renderOverlay();return}
 if(d.type==='move'){if(d.moved)commitDrag(d.pre,`Memindahkan ${d.ids.length} elemen`);else renderOverlay()}
 else if(d.type==='resize'){if(d.moved){const n=node(d.id);commitDrag(d.pre,'Mengubah ukuran')}else renderOverlay()}
 else if(d.type==='rotate'){if(d.moved)commitDrag(d.pre,'Memutar bentuk');else renderOverlay()}
 else if(d.type==='bend'){if(d.moved)commitDrag(d.pre,'Mengubah jalur konektor');else renderOverlay()}
 else if(d.type==='reconn'){const ed=edge(d.id);if(ed&&d.over&&d.moved){pushUndo(snap());const k=d.end==='s'?'from':'to',ak=d.end==='s'?'sa':'ta';ed[k]=d.over;if(d.anc)ed[ak]=d.anc;else delete ed[ak];delete ed.mid;delete ed.midAx;changed('Menyambung ulang konektor')}else renderOverlay()}
 else if(d.type==='connect'){const moved=Math.hypot(e.clientX-d.sx,e.clientY-d.sy)>6,a=node(d.from);if(!a){renderOverlay();return}
  if(!moved){cloneConnect(d.from,d.side);return}
  if(d.over&&d.over!==d.from){const b=node(d.over);pushUndo(snap());const o=eo(defRel(a,b));
   if(shapeOf(a)==='lifeline'&&shapeOf(b)==='lifeline'){o.sa={x:.5,y:f3(clamp((d.p2.y-a.y)/a.h,.05,1))};o.ta={x:.5,y:f3(clamp((d.p2.y-b.y)/b.h,.05,1))}}else if(d.anc)o.ta=d.anc;
   const ed=mkEdge(a.id,b.id,o);pg().edges.push(ed);sel=new Set([ed.id]);changed(`Menghubungkan ${lb(a)} → ${lb(b)}`);return}
  const q=d.p2;renderOverlay();quickInsert(e.clientX,e.clientY,sid=>{if(sid==='__clone'){pushUndo(snap());const n=cloneOf(a);n.x=Math.round((q.x-n.w/2)/G)*G;n.y=Math.round((q.y-n.h/2)/G)*G;pg().nodes.push(n);pg().edges.push(mkEdge(a.id,n.id,eo(defRel(a,n))));sel=new Set([n.id]);changed('Menambah bentuk terhubung');if(!SH[shapeOf(n)].noTxt)startEdit(n.id);return}
   const s=ST[sid];if(!s||s.act)return;pushUndo(snap());const n=snapN(fromStencil(sid,q.x,q.y));pg().nodes.push(n);pg().edges.push(mkEdge(a.id,n.id,eo(defRel(a,n))));sel=new Set([n.id]);lastSt=sid;changed('Menambah '+s.name+' terhubung')},'__clone')}
 else if(d.type==='marquee'){const x0=Math.min(d.a.x,d.b.x),x1=Math.max(d.a.x,d.b.x),y0=Math.min(d.a.y,d.b.y),y1=Math.max(d.a.y,d.b.y);if(x1-x0>2||y1-y0>2){const s=new Set(d.base);for(const n of pg().nodes){const B=eb(n);if(B.x>=x0&&B.y>=y0&&B.x+B.w<=x1&&B.y+B.h<=y1)s.add(n.id)}
   for(const ed of pg().edges){if(s.has(ed.from)&&s.has(ed.to))s.add(ed.id);else{const g=egeom(ed);if(g&&g.pts.every(pt=>pt.x>=x0&&pt.x<=x1&&pt.y>=y0&&pt.y<=y1))s.add(ed.id)}}sel=s}renderOverlay();renderInspector()}
 else renderOverlay()}
svg.addEventListener('pointerup',e=>endPointer(e,false));svg.addEventListener('pointercancel',e=>endPointer(e,true));
let lpT=0;
function armLP(e,el){if(e.pointerType!=='touch'||touches.size!==1||PROP)return;const cx=e.clientX,cy=e.clientY,id=el&&el.dataset.id,pid=e.pointerId;
 lpT=setTimeout(()=>{const tp=touches.get(pid);if(!tp||touches.size!==1||Math.hypot(tp.x-tp.sx,tp.y-tp.sy)>9||(drag&&drag.moved))return;drag=null;svg.classList.remove('panning');
  if(id&&!sel.has(id)){const n=node(id);sel=new Set(n&&n.gid?gMembers(n.gid):[id]);renderOverlay();renderInspector()}else if(!id&&sel.size){sel=new Set();renderOverlay();renderInspector()}try{navigator.vibrate&&navigator.vibrate(12)}catch(_){}
  showMenu(ctxItems(world({clientX:cx,clientY:cy})),cx,cy+8)},520)}
addEventListener('pointerup',e=>{touches.delete(e.pointerId)},true);addEventListener('pointercancel',e=>{touches.delete(e.pointerId);if(!touches.size)pinch=null},true);
svg.addEventListener('pointerleave',()=>{if(!drag&&hover){hover=null;renderOverlay()}});
svg.addEventListener('wheel',e=>{e.preventDefault();const r=svg.getBoundingClientRect();if(e.ctrlKey||e.metaKey){zoomAt(view.k*Math.exp(-e.deltaY*(e.deltaMode?.05:.0022)),e.clientX-r.left,e.clientY-r.top);return}
 let dx=e.deltaX,dy=e.deltaY;if(e.deltaMode===1){dx*=16;dy*=16}if(e.shiftKey&&!dx){dx=dy;dy=0}view.x-=dx;view.y-=dy;applyView()},{passive:false});
svg.addEventListener('contextmenu',e=>{e.preventDefault();if(PROP)return;const el=e.target.closest('[data-id]');if(el&&!sel.has(el.dataset.id)){const n=node(el.dataset.id);sel=new Set(n&&n.gid?gMembers(n.gid):[el.dataset.id]);renderOverlay();renderInspector()}
 const p=world(e);showMenu(ctxItems(p),e.clientX,e.clientY)});
function ctxItems(p){const ns=selN(),es=selE();
 if(!sel.size)return[{t:'Tempel',k:'Ctrl+V',f:()=>paste(p),dis:!clip},{t:'Sisipkan bentuk…',f:()=>{const r=svg.getBoundingClientRect();quickInsert(p.x*view.k+view.x+r.left,p.y*view.k+view.y+r.top,sid=>addStencil(sid,p.x,p.y))}},{t:'Sisipkan gambar…',f:()=>pickImage(p)},'-',
  {t:'Pilih semua',k:'Ctrl+A',f:selectAll},{t:'Pilih semua konektor',k:'Ctrl+Shift+E',f:selectEdges},'-',{t:'Rapikan otomatis',f:autoArrange},{t:'Sesuaikan ke layar',k:'Ctrl+0',f:()=>fit()},{t:'Warna latar halaman…',f:pageBgMenu},{t:gridOn?'Sembunyikan grid':'Tampilkan grid',f:()=>setGrid(!gridOn)}];
 const it=[];if(sel.size===1)it.push({t:'Edit teks',k:'Enter',f:()=>startEdit([...sel][0])});
 if(sel.size===1)it.push({t:'Salin gaya',k:'Ctrl+Shift+C',f:copyStyle});if(styleClip)it.push({t:'Tempel gaya',k:'Ctrl+Shift+V',f:pasteStyle});
 if(ns.length){it.push({t:'Duplikat',k:'Ctrl+D',f:dupSel},{t:'Salin',k:'Ctrl+C',f:()=>{if(copySel())toast('Disalin')}},{t:'Potong',k:'Ctrl+X',f:()=>{if(copySel())delSel('Memotong')}})}
 it.push({t:'Tempel',k:'Ctrl+V',f:()=>paste(p),dis:!clip},{t:'Hapus',k:'Del',f:()=>delSel()},'-');
 if(es.length&&!ns.length){it.push({mh:'Konektor'},{t:'Siku',c:es.every(e=>e.route==='orth'),f:()=>setEdges({route:'orth'})},{t:'Lurus',c:es.every(e=>e.route==='straight'),f:()=>setEdges({route:'straight'})},{t:'Lengkung',c:es.every(e=>e.route==='curved'),f:()=>setEdges({route:'curved'})},{t:'Balik arah',f:reverseSel},{t:'Atur ulang jalur',f:()=>setEdges({mid:null,midAx:null,sa:null,ta:null},'Mengatur ulang jalur')},'-')}
 if(ns.length){it.push({t:'Ke depan',k:'Ctrl+Shift+F',f:()=>zorder(1)},{t:'Ke belakang',k:'Ctrl+Shift+B',f:()=>zorder(-1)},'-');
  if(ns.length>1)it.push({t:'Kelompokkan',k:'Ctrl+G',f:groupSel});if(ns.some(n=>n.gid))it.push({t:'Pisahkan grup',k:'Ctrl+Shift+U',f:ungroupSel});
  it.push({t:ns.every(n=>n.locked)?'Buka kunci':'Kunci',k:'Ctrl+L',f:lockSel},{t:'Putar 90°',k:'Ctrl+R',f:()=>rotSel(90)},{t:'Balik horizontal',f:()=>flipSel('h')},{t:'Balik vertikal',f:()=>flipSel('v')},'-',{t:'Edit gaya',f:()=>{setRT('fmt');openRP()}},{t:'Edit data',k:'Ctrl+M',f:()=>{setRT('dat');openRP()}})}
 return it}
stage.addEventListener('dragover',e=>{if(e.dataTransfer&&[...e.dataTransfer.types].includes('Files'))e.preventDefault()});
stage.addEventListener('drop',e=>{const f=e.dataTransfer&&e.dataTransfer.files[0];if(!f)return;e.preventDefault();if(/^image\/(png|jpe?g|gif|webp)$/.test(f.type))insertImageFile(f,world(e));else importFile(f)});

/* ---------- keyboard ---------- */
let pasteFB=0;
const btnFocus=ae=>!!(ae&&ae.matches&&ae.matches('button')&&!ae.closest('#modal,#menu,#tour,.find,#cop,#lib'));
window.addEventListener('keydown',e=>{const tg=e.target,typing=tg.closest&&tg.closest('input,textarea,select,[contenteditable]');
 if(lpOn())return;
 if(e.key==='Escape'&&drag&&drag.type!=='pan'){e.preventDefault();cancelDrag();return}
 if(!$('#tour').hidden){if(e.key==='Escape'){tourEnd();e.preventDefault()}else if(e.key==='ArrowRight'||(e.key==='Enter'&&!typing)){e.preventDefault();tourStep(1)}else if(e.key==='ArrowLeft'){e.preventDefault();tourStep(-1)}return}
 if(!$('#modal').hidden){if(e.key==='Escape')closeModal();return}
 if(!$('#menu').hidden){if(e.key==='Escape'){hideMenu();return}if(menuKeys(e))return}
 if(typing){if(e.key==='Escape'&&tg!==ED){if(tg.id==='findQ')closeFind();else tg.blur()}return}
 const ae=document.activeElement,onCanvas=!ae||ae===document.body||ae.id==='stage',onBtn=!onCanvas&&btnFocus(ae),mod=e.ctrlKey||e.metaKey,k=e.key.toLowerCase();
 if(e.key===' '&&onCanvas){spaceDown=true;svg.classList.add('grab');e.preventDefault();return}
 if(mod&&e.shiftKey&&k==='k'){e.preventDefault();togglePanel('lib');return}if(mod&&e.shiftKey&&k==='p'){e.preventDefault();togglePanel('fmt');return}
 if(mod&&k==='f'){e.preventDefault();openFind();return}
 if(PROP){if(e.key==='Escape')rejectProp();return}
 if(mod&&k==='z'){e.preventDefault();e.shiftKey?redo():undo();return}
 if(mod&&k==='y'){e.preventDefault();redo();return}
 if(mod&&k==='s'){e.preventDefault();saveVersion();return}
 if(mod&&k==='o'){e.preventDefault();openMine();return}
 if(mod&&(k==='='||k==='+')){e.preventDefault();zoomBy(1.2);return}if(mod&&k==='-'){e.preventDefault();zoomBy(1/1.2);return}if(mod&&k==='0'){e.preventDefault();fit();return}if(mod&&e.shiftKey&&k==='h'){e.preventDefault();sel.size?fitSel():fit();return}
 if(!onCanvas&&!onBtn)return;
 if(mod&&e.shiftKey&&k==='c'){e.preventDefault();copyStyle();return}if(mod&&e.shiftKey&&k==='v'){e.preventDefault();pasteStyle();return}
 if(mod&&k==='c'){copySel();return}if(mod&&k==='x'){copySel();return}
 if(mod&&k==='v'){clearTimeout(pasteFB);pasteFB=setTimeout(()=>paste(),150);return}
 if(mod&&k==='d'){e.preventDefault();dupSel();return}if(mod&&e.shiftKey&&k==='e'){e.preventDefault();selectEdges();return}if(mod&&k==='a'){e.preventDefault();selectAll();return}
 if(mod&&k==='g'){e.preventDefault();groupSel();return}if(mod&&e.shiftKey&&k==='u'){e.preventDefault();ungroupSel();return}if(mod&&k==='l'){e.preventDefault();lockSel();return}if(mod&&k==='r'){e.preventDefault();rotSel(90);return}
 if(mod&&e.shiftKey&&k==='f'){e.preventDefault();zorder(1);return}if(mod&&e.shiftKey&&k==='b'){e.preventDefault();zorder(-1);return}
 if(mod&&k==='b'){e.preventDefault();toggleStyle('b');return}if(mod&&k==='i'){e.preventDefault();toggleStyle('i');return}if(mod&&k==='u'){e.preventDefault();toggleStyle('u');return}
 if(mod&&k==='m'){e.preventDefault();setRT('dat');openRP();return}
 if(k==='delete'||k==='backspace'){e.preventDefault();delSel();return}
 if(k==='escape'){sel=new Set();renderOverlay();renderInspector();if(onBtn)ae.blur();return}
 const AR0={arrowleft:1,arrowright:1,arrowup:1,arrowdown:1}[k];if(!onCanvas&&!AR0)return;
 if((k==='enter'||k==='f2')&&sel.size===1){e.preventDefault();startEdit([...sel][0]);return}
 if(k==='tab'&&!mod&&!e.altKey&&ae&&ae.id==='stage'&&sel.size&&pg().nodes.length){e.preventDefault();const ns=pg().nodes,c0=ns.findIndex(n=>sel.has(n.id)),n=ns[((c0<0?-1:c0)+(e.shiftKey?-1:1)+ns.length)%ns.length];sel=new Set([n.id]);const v=visRect(),B=eb(n);if(B.x<v.x0||B.y<v.y0||B.x+B.w>v.x1||B.y+B.h>v.y1)centerOn([n]);renderOverlay();renderInspector();return}
 if(!mod&&!e.altKey&&e.key.length===1&&e.key!==' '&&sel.size===1){const id=[...sel][0],n=node(id);if((n&&!n.locked)||edge(id)){e.preventDefault();startEdit(id);if(editing){ED.value=e.key;ED.setSelectionRange(1,1);if(n&&SH[shapeOf(n)]&&SH[shapeOf(n)].list){ED.value=n.label+'\n'+e.key;ED.setSelectionRange(ED.value.length,ED.value.length)}}return}}
 if(k==='m'&&!mod){setMode(mode==='design'?'model':'design');return}
 if(k==='?'||(e.shiftKey&&k==='/')){openKeys();return}
 const AR={arrowleft:[-1,0],arrowright:[1,0],arrowup:[0,-1],arrowdown:[0,1]}[k];
 if(AR&&e.altKey&&e.shiftKey&&sel.size===1&&node([...sel][0])){e.preventDefault();cloneConnect([...sel][0],{arrowleft:'l',arrowright:'r',arrowup:'t',arrowdown:'b'}[k]);return}
 if(AR){const ns=selN().filter(n=>!n.locked);if(!ns.length)return;e.preventDefault();const s=e.shiftKey?G:1,now=Date.now();if(now-nudgeT>700)pushUndo(snap());nudgeT=now;ns.forEach(n=>{n.x+=AR[0]*s;n.y+=AR[1]*s});D.updated=now;const ids=ns.map(n=>n.id);fastMove(ids,edgesOf(ids));renderOverlay();clearTimeout(nudgeR);nudgeR=setTimeout(()=>{renderScene();renderInspector()},350);scheduleValidate();markDirty()}});
let nudgeR=0;
window.addEventListener('keyup',e=>{if(e.key===' '){spaceDown=false;svg.classList.remove('grab')}});
window.addEventListener('blur',()=>{spaceDown=false;svg.classList.remove('grab')});

/* ---------- system clipboard ---------- */
const canvasFocus=()=>{const ae=document.activeElement;return(!ae||ae===document.body||ae.id==='stage'||btnFocus(ae))&&$('#modal').hidden&&!editing};
document.addEventListener('copy',e=>{if(!canvasFocus()||!e.clipboardData)return;const c=clipData();if(!c)return;clip=JSON.stringify(c);pasteN=0;e.clipboardData.setData('text/plain','MBADRAW:'+clip);e.preventDefault();toast('Disalin')});
document.addEventListener('cut',e=>{if(!canvasFocus()||!e.clipboardData||PROP)return;const c=clipData();if(!c)return;clip=JSON.stringify(c);pasteN=0;e.clipboardData.setData('text/plain','MBADRAW:'+clip);e.preventDefault();delSel('Memotong')});
document.addEventListener('paste',e=>{if(!canvasFocus()||!e.clipboardData||PROP)return;clearTimeout(pasteFB);const cd=e.clipboardData,f=[...(cd.files||[])].find(x=>/^image\//.test(x.type));
 if(f){e.preventDefault();insertImageFile(f);return}const t=cd.getData('text/plain')||'';if(!t){paste();return}e.preventDefault();
 if(t.startsWith('MBADRAW:')){const c=safeParse(t.slice(8));if(c){const same=t.slice(8)===clip;if(!same){clip=t.slice(8);pasteN=0}pasteData(c)}return}
 if(/^\s*(<mxfile|<mxGraphModel|<\?xml|<svg)/i.test(t)||(/^\s*\{/.test(t)&&/"pages"\s*:/.test(t))){importText(t,'Tempelan');return}
 const s=t.trim().slice(0,3000);if(!s)return;const n=addStencil('g_text',viewCenter().x,viewCenter().y,{label:s});if(n){const T=TS(n,ncol(n)),L=s.split('\n');n.w=Math.min(520,Math.max(60,Math.ceil(Math.max(...L.map(l=>tw(l,T.fs,T.wt)))+20)));n.h=Math.min(600,Math.max(30,L.length*T.fs*1.3+14));renderScene();renderOverlay()}});
