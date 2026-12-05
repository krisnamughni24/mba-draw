/* ===================== E2. format + data panels ===================== */
const fld=(label,inner)=>`<label class="fld"><span>${label}</span>${inner}</label>`;
const inp=(f,v,type='text',extra='')=>`<input data-f="${f}" type="${type}" value="${esc(v)}" ${extra}>`;
const opts=(o,v)=>(Array.isArray(o)?o:Object.entries(o)).map(([k,t])=>`<option value="${esc(k)}"${String(k)===String(v)?' selected':''}>${esc(t)}</option>`).join('');
const opt=(f,v,o,lbl='')=>`<select data-f="${f}"${lbl?` aria-label="${esc(lbl)}"`:''}>${opts(o,v)}</select>`;
const ta=(f,v,rows=3,ph='')=>`<textarea data-f="${f}" rows="${rows}" placeholder="${esc(ph)}">${esc(v)}</textarea>`;
const hex6=v=>{if(!isHex(v))return '#ffffff';if(v.length===4)return '#'+[...v.slice(1)].map(x=>x+x).join('');return v.slice(0,7)};
const col=(f,v,lbl='')=>`<input data-f="${f}" type="color" value="${esc(hex6(v))}"${lbl?` aria-label="${esc(lbl)}"`:''}>`;
const frow=(label,inner)=>`<div class="frow"><span class="lbl">${label}</span>${inner}</div>`;
const ck=(f,on,t)=>`<label class="ck"><input type="checkbox" data-f="${f}"${on?' checked':''}> ${t}</label>`;
const rng=(f,v,min,max,step,suf='',lbl='')=>`<input type="range" data-f="${f}" min="${min}" max="${max}" step="${step}" value="${v}" data-suf="${suf}"${lbl?` aria-label="${esc(lbl)}"`:''}><span class="v">${v}${suf}</span>`;
const bgrp=items=>`<span class="bgrp">${items.map(([act,v,icn,title,on])=>`<button data-act="${act}" data-v="${v}" title="${esc(title)}" aria-label="${esc(title)}" aria-pressed="${!!on}" class="${on?'on':''}">${ic(icn,16)}</button>`).join('')}</span>`;
const fsec=(t,inner)=>`<div class="fsec"><h4>${t}</h4>${inner}</div>`;
function shapeSelect(cur){const has=SHN.some(([,a])=>a.some(([k])=>k===cur));return `<select data-f="shape" aria-label="Bentuk">${has?'':`<option value="${esc(cur)}" selected>${esc(SHNAME[cur]||cur)}</option>`}${SHN.map(([g,a])=>`<optgroup label="${esc(g)}">${a.map(([k,t])=>`<option value="${k}"${k===cur?' selected':''}>${esc(t)}</option>`).join('')}</optgroup>`).join('')}</select>`}
function kindSelect(cur){return `<select data-f="kind" aria-label="Tipe semantik">${CATS.map(([c,t])=>`<optgroup label="${esc(t)}">${Object.entries(KINDS).filter(([,K])=>K.c===c).map(([k,K])=>`<option value="${k}"${k===cur?' selected':''}>${esc(K.n)}</option>`).join('')}</optgroup>`).join('')}</select>`}
function relSelect(cur){return `<select data-f="e.rel" aria-label="Relasi semantik">${RELG.map(([g,a])=>`<optgroup label="${esc(g)}">${a.map(k=>`<option value="${k}"${k===cur?' selected':''}>${esc(RELS[k])}</option>`).join('')}</optgroup>`).join('')}</select>`}
const kcol=K=>K.k==='none'?'#7da1b3':K.k;

/* ---------- format tab ---------- */
const ncolRaw=n=>{const e=EXP;EXP=true;try{return ncol(n)}finally{EXP=e}};
function fmtNodes(ns){const n=ns[0],K=KINDS[n.kind]||KINDS.shape,c=ncolRaw(n),s=shapeOf(n),st=n.style,multi=ns.length>1,d=SH[s]||{};
 const head=`<div class="ih"><span class="kchip" style="--k:${kcol(K)}">${multi?ns.length+' bentuk':esc(K.n)}</span><code>${esc(SHNAME[s]||s)}</code></div>`;
 const tabs=`<div class="ftabs" role="tablist">${[['style','Gaya'],['text','Teks'],['arr','Susun']].map(([k,t])=>`<button data-ft="${k}" class="${fmtTab===k?'on':''}" role="tab" aria-selected="${fmtTab===k}">${t}</button>`).join('')}</div>`;
 let body='';
 if(fmtTab==='style'){const fillNone=c.fill==='none',strokeNone=c.stroke==='none',grad=isHex(st.fill2);
  body=`<div class="qs">${QS.map((q,i)=>`<button data-act="qs" data-v="${i}" style="background:${q[0]};border-color:${q[1]};color:${q[2]}" title="Gaya cepat ${i+1}" aria-label="Gaya cepat ${i+1}">Aa</button>`).join('')}</div>`+
  fsec('Isi',frow('Warna',col('st.fill',fillNone?'#ffffff':c.fill,'Warna isi')+ck('st.fillNone',fillNone,'Tanpa isi'))+frow('Gradien',ck('st.grad',grad,'Aktif')+(grad?col('st.fill2',st.fill2,'Warna gradien')+opt('st.gd',st.gd||'v',{v:'Vertikal',h:'Horizontal'},'Arah gradien'):'')))+
  fsec('Garis',frow('Warna',col('st.stroke',strokeNone?'#06222e':c.stroke,'Warna garis')+ck('st.strokeNone',strokeNone,'Tanpa garis'))+frow('Tebal',rng('st.sw',f1(c.sw),.5,8,.5,'','Tebal garis'))+frow('Pola',opt('st.dash',st.dash||'',DASH,'Pola garis')))+
  fsec('Efek',frow('Opasitas',rng('st.op',st.op||100,10,100,5,'%','Opasitas'))+`<div class="frow">${ck('st.shadow',!!st.shadow,'Bayangan')}${s==='rect'?ck('st.rounded',!!st.rounded,'Sudut membulat'):''}</div>`)+
  fsec('Bentuk',`<div class="frow">${shapeSelect(s)}</div>`)}
 else if(fmtTab==='text'){const T=TS(n,c);
  body=(multi?'':fsec('Label',fld(d.list?'Satu baris per item (baris pertama = judul)':'Teks',ta('label',n.label,d.list?6:3))))+
  fsec('Huruf',frow('Font',opt('st.ff',st.ff||'inter',Object.entries(FONTS).map(([k,v])=>[k,v[0]]),'Font'))+frow('Ukuran',inp('st.fs',st.fs||13,'number','min="6" max="96" aria-label="Ukuran huruf"')+bgrp([['b','','bold','Tebal (Ctrl+B)',!!st.b],['i','','italic','Miring (Ctrl+I)',!!st.i],['u','','under','Garis bawah (Ctrl+U)',!!st.u]]))+frow('Warna',col('st.tc',T.col.startsWith('#')?T.col:'#06222e','Warna teks')))+
  fsec('Perataan',frow('Horizontal',bgrp([['ta','l','tl','Rata kiri',st.ta==='l'],['ta','c','tc','Rata tengah',!st.ta||st.ta==='c'],['ta','r','tr','Rata kanan',st.ta==='r']]))+frow('Vertikal',bgrp([['va','t','vt','Atas',st.va==='t'],['va','m','vm','Tengah',!st.va||st.va==='m'],['va','b','vb','Bawah',st.va==='b']]))+
   frow('Posisi',opt('st.lp',st.lp||'',{'':'Bawaan bentuk',in:'Di dalam',below:'Di bawah',above:'Di atas'},'Posisi label')))}
 else{const A=[['al','Rata kiri'],['ac','Rata tengah'],['ar','Rata kanan'],['at','Rata atas'],['am','Rata tengah vertikal'],['ab','Rata bawah'],['dh','Distribusi horizontal'],['dv','Distribusi vertikal']];
  body=(multi?'':fsec('Posisi & ukuran',`<div class="g4">${fld('X',inp('x',Math.round(n.x),'number'))}${fld('Y',inp('y',Math.round(n.y),'number'))}${fld('Lebar',inp('w',Math.round(n.w),'number','min="4"'))}${fld('Tinggi',inp('h',Math.round(n.h),'number','min="4"'))}</div>`))+
  fsec('Rotasi',frow('Sudut',inp('rot',n.rot||0,'number','min="0" max="359" step="15" aria-label="Sudut rotasi"')+bgrp([['rot90','','rot','Putar 90° (Ctrl+R)'],['flipH','','flipH','Balik horizontal',!!n.flipH],['flipV','','flipV','Balik vertikal',!!n.flipV]])))+
  (multi?fsec('Ratakan & distribusikan',`<div class="algn">${A.map(([k,t])=>`<button class="ib" data-act="align" data-v="${k}" title="${t}" aria-label="${t}" data-ic="${k}"></button>`).join('')}<button class="ib" data-act="align" data-v="ss" title="Samakan ukuran" aria-label="Samakan ukuran" data-ic="size"></button></div>`):'')+
  fsec('Urutan & grup',`<div class="abtn"><button class="btn sm" data-act="front" data-ic="front">Ke depan</button><button class="btn sm" data-act="back" data-ic="back">Ke belakang</button><button class="btn sm" data-act="group" data-ic="group"${multi?'':' disabled'}>Kelompokkan</button><button class="btn sm" data-act="ungroup" data-ic="ungroup"${ns.some(x=>x.gid)?'':' disabled'}>Pisahkan</button><button class="btn sm" data-act="lock" data-ic="${ns.every(x=>x.locked)?'unlock':'lock'}">${ns.every(x=>x.locked)?'Buka kunci':'Kunci'}</button><button class="btn sm" data-act="dup" data-ic="dup">Duplikat</button></div><button class="btn sm" data-act="del" data-ic="trash">Hapus</button>`)}
 return head+tabs+body}
function fmtEdges(es){const e=es[0],a=node(e.from),b=node(e.to),c=isHex(e.color)?e.color:EDGEC();
 return `<div class="ih"><span class="kchip" style="--k:${isHex(e.color)?e.color:'#3a5664'}">${es.length>1?es.length+' konektor':'Konektor'}</span><code>${es.length>1?'':esc(lb(a))+' → '+esc(lb(b))}</code></div>`+
 (es.length>1?'':fsec('Label',`<label class="fld">${inp('e.label',e.label,'text','aria-label="Label konektor" placeholder="Tanpa label"')}</label>`+frow('Ukuran',inp('e.fs',e.fs||11,'number','min="8" max="40" aria-label="Ukuran label"'))))+
 fsec('Garis',frow('Rute',bgrp([['eroute','orth','rorth','Siku',e.route==='orth'],['eroute','straight','rstraight','Lurus',e.route==='straight'],['eroute','curved','rcurved','Lengkung',e.route==='curved']]))+frow('Pola',opt('e.dash',e.dash,DASH,'Pola garis'))+
  frow('Warna',col('e.color',hex6(c),'Warna konektor')+'<button class="btn sm" data-act="ecolor0">Bawaan</button>')+frow('Tebal',rng('e.width',e.width||1.5,.5,8,.5,'','Tebal konektor')))+
 fsec('Ujung',frow('Awal',opt('e.start',e.start,ARW,'Ujung awal'))+frow('Akhir',opt('e.end',e.end,ARW,'Ujung akhir'))+`<div class="abtn"><button class="btn sm" data-act="eflip" data-ic="swap">Balik arah</button><button class="btn sm" data-act="epath" data-ic="rorth">Atur ulang jalur</button></div>`)+
 fsec('Relasi',`<div class="frow">${relSelect(e.rel)}</div><p class="hint">Relasi ER, UML, dan BPMN otomatis mengatur ujung panah dan pola garis.</p><button class="btn sm" data-act="del" data-ic="trash">Hapus konektor</button>`)}
function fmtPage(){const P=pg(),ns=P.nodes.filter(SEMK).length;
 return `<div class="ih"><span class="kchip" style="--k:var(--ink)">Halaman</span><code>${esc(P.name)}</code></div>`+
 fsec('Halaman',`<label class="fld"><span>Nama halaman</span>${inp('pg.name',P.name)}</label>`+frow('Latar',col('pg.bg',P.bg||(isDark()?'#071d27':'#fbfdfe'),'Warna latar halaman')+'<button class="btn sm" data-act="pgbg0">Bawaan</button>'))+
 fsec('Kanvas',`<div class="frow">${ck('opt.grid',gridOn,'Grid')}${ck('opt.snap',snapOn,'Snap')}${ck('opt.mini',showMini,'Outline')}</div>`+frow('Ukuran grid',opt('opt.gsize',G,[[5,'5 px'],[10,'10 px'],[20,'20 px'],[40,'40 px']],'Ukuran grid')))+
 fsec('Konektor baru',frow('Rute',opt('opt.defRoute',defRoute,ROUTES,'Rute konektor baru'))+frow('Ujung',opt('opt.defEnd',defEnd,ARW,'Ujung konektor baru')))+
 fsec('Tampilan',frow('Tema',opt('opt.theme',uiTheme,Object.fromEntries(Object.entries(THEMES).map(([k,v])=>[k,v[1]])),'Tema')))+
 `<div class="stats"><div><b>${P.nodes.length}</b><span>bentuk</span></div><div><b>${P.edges.length}</b><span>konektor</span></div><div><b>${ns}</b><span>semantik</span></div></div>
 <div class="row wrap"><button class="btn sm" data-act="tpl" data-ic="tpl">Template</button><button class="btn sm" data-act="layout" data-ic="layout">Rapikan</button><button class="btn sm" data-act="selall">Pilih semua</button></div>
 <h4 class="sub" style="font:600 13px 'Space Grotesk',Inter,sans-serif;color:var(--mute);margin:16px 0 6px">Cara cepat</h4><ul class="tips"><li>Seret bentuk dari pustaka kiri, atau klik untuk menaruhnya di tengah.</li><li>Arahkan kursor ke bentuk lalu tarik panah merah mudanya ke bentuk lain; lepaskan di area kosong untuk memilih bentuk baru.</li><li>Klik ganda kanvas untuk sisipan cepat, klik ganda bentuk untuk mengedit teks.</li><li>Seret titik tengah konektor siku untuk mengatur jalurnya; seret ujungnya untuk menyambung ulang.</li></ul>`}

/* ---------- data tab ---------- */
function semOf(n){const P=pg();return{id:n.id,type:n.kind,label:n.label,properties:n.props,metadata:n.meta,relationships:P.edges.filter(e=>e.from===n.id||e.to===n.id).map(e=>{const o=node(e.from===n.id?e.to:e.from);return{direction:e.from===n.id?'out':'in',relation:e.rel,with:lb(o),...(e.label?{label:e.label}:{})}})}}
function datNode(n){const K=KINDS[n.kind]||KINDS.shape,P=pg(),known=new Set(K.p.map(p=>p[0])),extra=Object.keys(n.props).filter(k=>!known.has(k)),rels=P.edges.filter(e=>e.from===n.id||e.to===n.id);
 const links=[n.meta.doc,n.meta.code].filter(u=>/^https:\/\/\S+$/.test(u||''));
 return `<div class="ih"><span class="kchip" style="--k:${kcol(K)}">${esc(K.n)}</span><code title="ID elemen">${esc(n.id)}</code></div>
 ${fld('Tipe semantik',kindSelect(n.kind))}${SEMK(n)?'':'<p class="hint">Elemen visual: tidak ikut validasi dan ekspor kode. Pilih tipe semantik lain agar menjadi komponen model.</p>'}
 <details open><summary>Properti</summary>${K.p.length?K.p.map(([k,l,ph,m])=>fld(esc(l),m?ta('props.'+k,n.props[k]||'',4,ph):inp('props.'+k,n.props[k]||'','text',`placeholder="${esc(ph)}"`))).join(''):'<p class="muted sm">Tipe ini tidak punya properti bawaan. Tambahkan properti sendiri di bawah.</p>'}
  ${extra.map(k=>`<div class="cp">${fld(esc(k),inp('props.'+k,n.props[k]))}<button class="ib" data-act="rmprop" data-k="${esc(k)}" aria-label="Hapus properti ${esc(k)}" title="Hapus properti" data-ic="x"></button></div>`).join('')}
  <div class="addp"><input id="npK" placeholder="Properti baru" aria-label="Nama properti baru"><input id="npV" placeholder="Nilai" aria-label="Nilai properti baru"><button class="btn sm" data-act="addprop">Tambah</button></div></details>
 <details open><summary>Metadata &amp; traceability</summary><div class="g2">${fld('Owner',inp('meta.owner',n.meta.owner,'text','placeholder="Tim / orang"'))}${fld('Status',opt('meta.status',n.meta.status,STATUS))}</div>
  ${fld('Requirement',inp('meta.req',n.meta.req,'text','placeholder="REQ-001 …"'))}${fld('Deskripsi',ta('meta.desc',n.meta.desc,3))}
  ${fld('Dokumen referensi (URL)',inp('meta.doc',n.meta.doc,'url','placeholder="https://"'))}${fld('Kode / repo (URL)',inp('meta.code',n.meta.code,'url','placeholder="https://github.com/…"'))}
  ${links.length?`<div class="lk">${links.map(u=>`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(u.replace(/^https:\/\//,'').slice(0,48))}</a>`).join('')}</div>`:''}</details>
 <details${rels.length?' open':''}><summary>Relasi (${rels.length})</summary>${rels.length?rels.map(e=>{const out=e.from===n.id,o=node(out?e.to:e.from);return `<button class="rel" data-sel="${esc(e.id)}"><span>${out?'→':'←'}</span><span>${esc(lb(o))}</span><em>${esc(RELS[e.rel]||e.rel)}${e.label?' · '+esc(e.label):''}</em></button>`}).join(''):'<p class="muted sm">Belum ada relasi. Tarik panah dari bentuk ini ke bentuk lain.</p>'}</details>
 <details><summary>JSON semantik</summary><pre class="code">${esc(JSON.stringify(semOf(n),null,2))}</pre></details>`}
function datEdge(e){const a=node(e.from),b=node(e.to);return `<div class="ih"><span class="kchip" style="--k:${isHex(e.color)?e.color:'#3a5664'}">Konektor</span><code>${esc(e.id)}</code></div>
 <p class="ft"><b>${esc(lb(a))}</b> → <b>${esc(lb(b))}</b></p>${fld('Relasi semantik',relSelect(e.rel))}${fld('Label',inp('e.label',e.label))}
 <div class="row wrap"><button class="btn sm" data-sel="${esc(e.from)}">Pilih sumber</button><button class="btn sm" data-sel="${esc(e.to)}">Pilih tujuan</button><button class="btn sm" data-act="eflip">Balik arah</button></div>`}
function datMulti(ns,es){return `<div class="ih"><span class="kchip" style="--k:#ff2e7e">${ns.length+es.length} dipilih</span></div><p class="muted sm">${ns.length} bentuk, ${es.length} konektor. Isian di bawah berlaku untuk semua bentuk terpilih.</p>
 ${ns.length?`${fld('Status',opt('meta.status','',{'':'—',...STATUS}))}${fld('Owner',inp('meta.owner','','text','placeholder="Isi untuk semua"'))}${fld('Tipe semantik',`<select data-f="kind"><option value="">—</option>${kindSelect('').replace(/^<select[^>]*>|<\/select>$/g,'')}</select>`)}`:''}<button class="btn sm" data-act="del">Hapus pilihan</button>`}
function datDoc(){const P=pg(),all=D.pages.reduce((s,p)=>s+p.nodes.length,0);return `<div class="ih"><span class="kchip" style="--k:var(--ink)">Diagram</span></div>
 ${fld('Nama diagram',inp('doc.name',D.name))}${fld('Deskripsi',ta('doc.desc',D.desc||'',3,'Tujuan dan cakupan diagram'))}
 <div class="stats"><div><b>${D.pages.length}</b><span>halaman</span></div><div><b>${all}</b><span>bentuk total</span></div><div><b>${P.nodes.filter(SEMK).length}</b><span>semantik di sini</span></div></div>
 <p class="hint">Pilih satu bentuk untuk mengisi tipe semantik, properti, owner, status, requirement, dan tautan dokumen atau kode. Data ini dipakai validasi, Copilot, serta ekspor SQL, OpenAPI, dan dokumentasi.</p>`}
function syncQuick(ns,es){const n=ns[0];if(n){const c=ncolRaw(n);$('#qFillB').style.background=c.fill==='none'?'transparent':c.fill;$('#qLineB').style.background=c.stroke==='none'?'transparent':c.stroke;if(isHex(c.fill))$('#qFill').value=hex6(c.fill);if(isHex(c.stroke))$('#qLine').value=hex6(c.stroke)}
 else if(es[0]){const c=isHex(es[0].color)?es[0].color:EDGEC();$('#qLineB').style.background=c;$('#qLine').value=hex6(c)}
 const sh=!!n&&ns.every(x=>x.style.shadow);$('#qShadow').classList.toggle('on',sh);$('#qShadow').setAttribute('aria-pressed',sh);
 const any=ns.length+es.length>0;['#btnDel','#btnFront','#btnBack'].forEach(s=>$(s).disabled=!any||!!PROP);if(es.length&&!ns.length)setIcon($('#qRoute'),{orth:'rorth',straight:'rstraight',curved:'rcurved'}[es[0].route]||'rorth')}
function renderInspector(){if(!D)return;const F=$('#fmt'),T=$('#dat');if(PROP){const m='<p class="muted">Pratinjau usulan Copilot sedang aktif. Terapkan atau tolak usulan di atas kanvas.</p>';F.innerHTML=m;T.innerHTML=m;return}
 const ns=selN(),es=selE();F.innerHTML=ns.length?fmtNodes(ns):es.length?fmtEdges(es):fmtPage();T.innerHTML=ns.length===1&&!es.length?datNode(ns[0]):es.length===1&&!ns.length?datEdge(es[0]):ns.length+es.length>1?datMulti(ns,es):datDoc();hydrateIcons(F);hydrateIcons(T);syncQuick(ns,es)}

/* ---------- field application ---------- */
function applyField(f,v){const ns=selN(),es=selE();
 if(f==='doc.name'){D.name=String(v).slice(0,120)||'Diagram tanpa judul';$('#docName').value=D.name;return}if(f==='doc.desc'){D.desc=String(v).slice(0,2000);return}
 if(f==='pg.name'){pg().name=String(v).slice(0,60)||'Halaman';renderPages();return}if(f==='pg.bg'){if(isHex(v))pg().bg=v;return}
 if(f==='opt.grid'){setGrid(!!v);return}if(f==='opt.snap'){snapOn=!!v;return}if(f==='opt.mini'){setMini(!!v);return}if(f==='opt.gsize'){G=clamp(+v||10,2,100);applyView();return}
 if(f==='opt.defRoute'){if(ROUTES[v])defRoute=v;setIcon($('#qRoute'),{orth:'rorth',straight:'rstraight',curved:'rcurved'}[defRoute]);return}if(f==='opt.defEnd'){if(ARW[v])defEnd=v;return}if(f==='opt.theme'){setTheme(v);return}
 if(f.startsWith('e.')){const k=f.slice(2);for(const e of es){
  if(k==='width')e.width=clamp(parseFloat(v)||1.5,.5,8);else if(k==='fs'){const x=parseFloat(v);if(x)e.fs=clamp(x,8,40)}else if(k==='color'){if(isHex(v))e.color=v}
  else if(k==='rel'){if(!RELS[v])continue;e.rel=v;const r=RSTY[v];if(r)for(const kk of['start','end','dash','route'])if(r[kk]!=null)e[kk]=r[kk]}
  else if(k==='route'){if(ROUTES[v]){e.route=v;delete e.mid;delete e.midAx}}else if(k==='label')e.label=String(v).slice(0,300);else if(k==='dash')e.dash=v==='dot'?'dot':v?'dash':'';else if((k==='start'||k==='end')&&ARW[v])e[k]=v}return}
 if(f==='meta.status'&&!v)return;if(f==='meta.owner'&&ns.length>1&&!v)return;if(f==='kind'&&!v)return;
 for(const n of ns){const auto=()=>{if(SH[shapeOf(n)]&&SH[shapeOf(n)].auto)autoSize(n)};
  if(['x','y','w','h'].includes(f)){const num=parseFloat(v);if(Number.isFinite(num))n[f]=f==='w'||f==='h'?Math.max(4,num):num;continue}
  if(f==='rot'){const r=((Math.round(+v||0)%360)+360)%360;if(r)n.rot=r;else delete n.rot;continue}
  if(f==='kind'){if(KINDS[v]&&v!==n.kind){const old=shapeOf(n);n.kind=v;if(old===KINDS[v].s)delete n.shape;else n.shape=old}continue}
  if(f==='shape'){if(SH[v]){if(v===(KINDS[n.kind]||{}).s)delete n.shape;else n.shape=v;auto()}continue}
  if(f==='label'){n.label=String(v).slice(0,3000);auto();continue}
  if(f.startsWith('st.')){const k=f.slice(3),S=n.style;
   if(k==='fillNone'){if(v)S.fill='none';else delete S.fill;continue}if(k==='strokeNone'){if(v)S.stroke='none';else delete S.stroke;continue}
   if(k==='grad'){if(v){const fl=ncol(n).fill;S.fill2=fl==='#ffffff'||fl==='none'?'#dbeafe':'#ffffff'}else{delete S.fill2;delete S.gd}continue}
   if(k==='shadow'||k==='rounded'){if(v)S[k]=1;else delete S[k];continue}
   if(k==='sw'){S.sw=clamp(+v||1.5,.5,12);continue}if(k==='fs'){const x=parseFloat(v);if(x){S.fs=clamp(x,6,96);auto()}continue}
   if(k==='op'){const x=Math.round(+v);if(!(x<100))delete S.op;else S.op=clamp(x,5,100);continue}
   if(k==='dash'){if(v)S.dash=v==='dot'?'dot':'dash';else delete S.dash;continue}if(k==='ff'){if(FONTS[v]&&v!=='inter')S.ff=v;else delete S.ff;auto();continue}
   if(k==='lp'){if(['below','above','in'].includes(v))S.lp=v;else delete S.lp;continue}if(k==='gd'){if(v==='h')S.gd='h';else delete S.gd;continue}
   if(['fill','fill2','stroke','tc'].includes(k)&&isHex(v))S[k]=v;continue}
  const[a,b]=f.split('.');if((a==='props'||a==='meta')&&b)n[a][b]=String(v).slice(0,4000)}}
function fieldName(f){return({label:'label','e.label':'label konektor',kind:'tipe semantik',shape:'bentuk','e.rel':'relasi',rot:'rotasi','pg.name':'nama halaman','pg.bg':'latar halaman'}[f])||(f.startsWith('props.')?'properti '+f.slice(6):f.startsWith('meta.')?'metadata '+f.slice(5):f.startsWith('e.')?'gaya konektor':['x','y','w','h'].includes(f)?'posisi/ukuran':'gaya')}
const RP=$('#rp');let iDirty=false;
const docField=f=>/^(doc|opt)\./.test(f);
RP.addEventListener('input',e=>{const t=e.target,f=t.dataset&&t.dataset.f;if(!f||t.type==='checkbox'||t.tagName==='SELECT'||PROP)return;
 if(t.type==='range'){const v=t.nextElementSibling;if(v&&v.classList.contains('v'))v.textContent=t.value+(t.dataset.suf||'')}
 if(!iDirty&&!docField(f)){pushUndo(snap());iDirty=true}applyField(f,t.value);if(docField(f))return;if(f.startsWith('e.'))fastEdges(selE());else if(f.startsWith('pg.'))renderScene();else fastNodes(selN().map(n=>n.id));renderOverlay();scheduleValidate();markDirty()});
RP.addEventListener('change',e=>{const t=e.target,f=t.dataset&&t.dataset.f;if(!f||PROP)return;const v=t.type==='checkbox'?t.checked:t.value;
 if(t.type==='checkbox'||t.tagName==='SELECT'){if(!docField(f))pushUndo(snap());applyField(f,v)}iDirty=false;D.updated=Date.now();
 if(docField(f)){markDirty();if(f==='doc.name'||f==='doc.desc')audit('Mengubah info diagram');return}
 audit('Mengubah '+fieldName(f));renderScene();renderOverlay();renderLeft();scheduleValidate();markDirty();updUR();
 if(t.tagName==='SELECT'||t.type==='checkbox'||t.type==='color'||['rot','st.fs'].includes(f))renderInspector()});
RP.addEventListener('focusout',e=>{if(e.target.dataset&&e.target.dataset.f)iDirty=false});
RP.addEventListener('click',e=>{const b=e.target.closest('[data-act],[data-sel],[data-ft]');if(!b||!RP.contains(b)||b.closest('#cop'))return;if(b.dataset.ft){fmtTab=b.dataset.ft;renderInspector();return}if(b.dataset.sel){showIds([b.dataset.sel]);return}
 const a=b.dataset.act,v=b.dataset.v;
 switch(a){case 'qs':applyQS(QS[+v]);break;case 'b':case 'i':case 'u':toggleStyle(a);break;
  case 'ta':setStyle({ta:v},'Mengubah perataan teks');break;case 'va':setStyle({va:v},'Mengubah perataan teks');break;
  case 'rot90':rotSel(90);break;case 'flipH':flipSel('h');break;case 'flipV':flipSel('v');break;case 'front':zorder(1);break;case 'back':zorder(-1);break;
  case 'group':groupSel();break;case 'ungroup':ungroupSel();break;case 'lock':lockSel();break;case 'dup':dupSel();break;case 'align':align(v);break;
  case 'eroute':setEdges({route:v});break;case 'eflip':reverseSel();break;case 'epath':setEdges({mid:null,midAx:null,sa:null,ta:null},'Mengatur ulang jalur');break;case 'ecolor0':setEdges({color:''},'Mengembalikan warna konektor');break;
  case 'del':delSel();break;case 'pgbg0':if(pg().bg){pushUndo(snap());delete pg().bg;changed('Mengembalikan latar halaman')}break;
  case 'layout':autoArrange();break;case 'selall':selectAll();break;case 'tpl':openTemplates();break;
  case 'addprop':{const k=$('#npK').value.trim().replace(/[^\w.-]/g,'_').slice(0,40),val=$('#npV').value;if(!k){toast('Isi nama properti dulu');$('#npK').focus();return}pushUndo(snap());for(const n of selN())n.props[k]=val;changed('Menambah properti '+k);setRT('dat');break}
  case 'rmprop':pushUndo(snap());for(const n of selN())delete n.props[b.dataset.k];changed('Menghapus properti '+b.dataset.k);break}});
$('#docName').addEventListener('change',e=>{D.name=e.target.value.trim().slice(0,120)||'Diagram tanpa judul';e.target.value=D.name;audit('Mengganti nama diagram');markDirty();if(!sel.size)renderInspector()});
$('#docName').addEventListener('keydown',e=>{if(e.key==='Enter')e.target.blur()});
async function renameDoc(){const v=await ask('Ganti nama diagram','Nama diagram',D.name);if(v==null)return;D.name=v.trim().slice(0,120)||'Diagram tanpa judul';$('#docName').value=D.name;audit('Mengganti nama diagram');markDirty();renderInspector()}
