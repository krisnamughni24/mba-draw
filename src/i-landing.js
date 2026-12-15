/* ===================== I. landing page (shown before the editor) ===================== */
const LP=$('#landing');
const LP_HERO=[['ms','Arsitektur'],['bmc','Bisnis'],['bpln','Proses'],['erd','ERD'],['mind','Mind map']];
const LP_CHIPS=[0,4,2,3,1,5];
let lpHeroI=0,lpHeroT=null,lpCat='all',lpChip=0,lpPage=null,lpGenT=null;
const lpOn=()=>!!LP&&!LP.hidden;
const lpReduce=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;

/* render any page {nodes,edges} to a standalone SVG string with the real shape engine */
function pageThumb(p,pad=24){let s='';const sNM=NM;try{EXP=true;NM=new Map(p.nodes.map(n=>[n.id,n]));MKS.clear();GRD.clear();let g='',n='',e='';
 for(const x of p.nodes){const v=nodeSVG(x);if(isCont(x))g+=v;else n+=v}for(const x of p.edges)e+=edgeSVG(x);const defs=markerDefs()+gradDefs();
 const b=bbox(p.nodes)||{x0:0,y0:0,x1:100,y1:100};s=`<svg viewBox="${f1(b.x0-pad)} ${f1(b.y0-pad)} ${f1(b.x1-b.x0+pad*2)} ${f1(b.y1-b.y0+pad*2)}" preserveAspectRatio="xMidYMid meet" font-family='${FF}' aria-hidden="true"><defs>${defs}</defs>${g}${e}${n}</svg>`}
 catch(err){s=''}finally{EXP=false;NM=sNM;MKS.clear();GRD.clear()}return s}
const lpTpl=id=>TPL.find(t=>t.id===id);

function lpHero(i,anim){lpHeroI=i;const t=lpTpl(LP_HERO[i][0]),pv=$('#lpHeroPv');if(!t)return;
 const put=()=>{pv.innerHTML=tplThumb(t);$('#lpHeroCap').textContent=t.n+' — MBA Draw';pv.classList.remove('fade')};
 $$('#lpHeroTabs button').forEach((b,j)=>{b.classList.toggle('on',j===i);b.setAttribute('aria-selected',String(j===i))});
 if(anim&&!lpReduce()){pv.classList.add('fade');setTimeout(put,300)}else put()}
function lpHeroAuto(){clearInterval(lpHeroT);if(lpReduce())return;lpHeroT=setInterval(()=>{if(lpOn()&&!document.hidden)lpHero((lpHeroI+1)%LP_HERO.length,true)},5500)}
function lpGrid(){const L=TPL.filter(t=>lpCat==='all'||t.c===lpCat).slice(0,8);
 $('#lpTg').innerHTML=L.map(t=>`<button class="lpt" type="button" data-lptpl="${t.id}" aria-label="Buka template ${esc(t.n)}"><div class="pv">${tplThumb(t)}</div><b>${esc(t.n)}</b><span>${esc(t.d)}</span></button>`).join('');
 $$('#lpTc button').forEach(b=>{const on=b.dataset.lpc===lpCat;b.classList.toggle('on',on);b.setAttribute('aria-selected',String(on))})}
function lpGen(){const q=$('#lpQ').value.trim(),out=$('#lpOut'),cap=$('#lpOutCap'),use=$('#lpUse');lpPage=null;
 if(!q){out.innerHTML='<p class="empty">Tulis deskripsi di sebelah kiri atau pilih salah satu contoh.</p>';cap.textContent='Belum ada hasil';use.disabled=true;return}
 let r=null;try{r=localGen2(q)}catch(e){r=null}
 if(r&&r.page&&r.page.nodes&&r.page.nodes.length){lpPage={nodes:r.page.nodes,edges:r.page.edges||[],title:r.page.title||shortT(q)};
  out.innerHTML=pageThumb(lpPage);cap.innerHTML=`<span><b>${lpPage.nodes.length}</b> bentuk · <b>${lpPage.edges.length}</b> konektor, disusun dari teks Anda</span>`}
 else if(r&&r.tpl&&lpTpl(r.tpl)){const t=lpTpl(r.tpl),p=t.f();lpPage={nodes:p.nodes,edges:p.edges,title:t.n};
  out.innerHTML=pageThumb(lpPage);cap.innerHTML=`<span>Template terdekat: <b>${esc(t.n)}</b></span>`}
 else{out.innerHTML='<p class="empty">Copilot Lokal belum mengenali strukturnya. Coba format langkah bernomor, <code>A -&gt; B</code>, atau <code>Tabel(kolom)</code>.</p>';cap.textContent='Belum ada hasil'}
 use.disabled=!lpPage}
function lpChips(){$('#lpChips').innerHTML=LP_CHIPS.map((k,j)=>`<button type="button" data-lpchip="${j}" class="${j===lpChip?'on':''}">${esc(LCHIPS[k][0])}</button>`).join('')}
function lpPickChip(j){lpChip=j;$('#lpQ').value=LCHIPS[LP_CHIPS[j]][1];lpChips();lpGen()}
function lpThemeBtn(){const b=$('#lpTheme');if(!b)return;const[i,t]=THEMES[uiTheme];setIcon(b,i);b.title='Tema: '+t.toLowerCase();b.setAttribute('aria-label','Ganti tema, sekarang: '+t)}
function lpCont(){const has=(MY.length>0||touched)&&D&&!PROP;$('#lpStartT').textContent=has?'Lanjutkan diagram terakhir':'Mulai menggambar';$('#lpNew').hidden=!has;
 $('#lpStart').title=has?'Buka “'+(D.name||'Diagram')+'”':'Buka editor dengan contoh diagram'}
function lpRender(){lpThemeBtn();if(!lpOn())return;lpHero(lpHeroI);lpGrid();if(lpPage)$('#lpOut').innerHTML=pageThumb(lpPage);else if(!$('#lpOut').firstChild)lpGen()}
function lpInert(on){for(const el of document.body.children)if(el!==LP&&el.id!=='toast'&&!/^(SCRIPT|STYLE)$/.test(el.tagName))el.inert=on}

function lpShow(push){if(!LP)return;if(PROP){toast('Selesaikan dulu usulan yang sedang dipratinjau');return}
 if(editing)commitEdit();hideMenu();if(!$('#modal').hidden)closeModal();$('#tour').hidden=true;flushSave();
 LP.hidden=false;lpInert(true);LP.scrollTop=0;lpCont();lpRender();lpHeroAuto();
 if(push){try{history.pushState(null,'',location.pathname+location.search)}catch(e){}}
 if(push)setTimeout(()=>{try{$('#lpStart').focus({preventScroll:true})}catch(e){}},30)}
function lpLoadPage(p,name){if(PROP)return;touched=true;flushSave();
 D=normDoc({name,pages:[{name,nodes:p.nodes,edges:p.edges}]});cur=0;sel=new Set();U=[];R=[];audit('Diagram dibuat dari halaman depan');
 renderAll();validateNow();requestAnimationFrame(()=>fit());markDirty()}
function lpEnter(act,arg){if(!lpOn())return;
 if(act==='import')$('#fileIn').click();
 LP.hidden=true;lpInert(false);clearInterval(lpHeroT);document.documentElement.scrollTop=0;document.body.scrollTop=0;
 try{if(location.hash!=='#app')history.pushState(null,'','#app')}catch(e){}
 requestAnimationFrame(()=>{if(!fitted)fitted=fit()});
 if(act==='new')newDoc();
 else if(act==='gallery')setTimeout(openTemplates,60);
 else if(act==='tpl'){const t=lpTpl(arg);if(t){lpLoadPage(guideOn()?withGuide(t,t.f()):t.f(),t.n);toast('Template “'+t.n+'” dibuka sebagai diagram baru')}}
 else if(act==='page'&&lpPage){lpLoadPage(lpPage,lpPage.title||'Diagram dari Copilot');toast('Diagram dari Copilot dibuka di editor')}
 if(act!=='new'&&act!=='gallery'&&!LS.get('mbadraw.tour2'))setTimeout(tourStart,700)}

/* ---- wiring ---- */
if(LP){
 $('#lpHeroTabs').innerHTML=LP_HERO.map(([id,l],j)=>`<button type="button" role="tab" data-lph="${j}">${esc(l)}</button>`).join('');
 const cnt=c=>TPL.filter(t=>c==='all'||t.c===c).length;
 $('#lpTc').innerHTML=[['all','Semua'],...TCAT].map(([c,t])=>`<button type="button" role="tab" data-lpc="${c}">${esc(t)}<span>${cnt(c)}</span></button>`).join('');
 $('#lpS1').textContent=STN;$('#lpS2').textContent=LIBS.length;$('#lpS3').textContent=TPL.length;
 $('#lpF1').textContent=STN+' bentuk dalam '+LIBS.length+' pustaka';$('#lpAllT').textContent='Lihat semua '+TPL.length+' template';
 hydrateIcons(LP);lpChips();$('#lpQ').value=LCHIPS[LP_CHIPS[0]][1];
 LP.addEventListener('click',e=>{const a=e.target.closest('[data-lpact]');if(a){e.preventDefault();lpEnter(a.dataset.lpact);return}
  const g=e.target.closest('[data-lpgo]');if(g){e.preventDefault();const id=g.dataset.lpgo,el=id==='top'?null:document.getElementById(id);LP.scrollTo({top:el?Math.max(0,el.offsetTop-64):0,behavior:lpReduce()?'auto':'smooth'});return}
  const t=e.target.closest('[data-lptpl]');if(t){lpEnter('tpl',t.dataset.lptpl);return}
  const h=e.target.closest('[data-lph]');if(h){lpHero(+h.dataset.lph,true);lpHeroAuto();return}
  const c=e.target.closest('[data-lpc]');if(c){lpCat=c.dataset.lpc;lpGrid();return}
  const ch=e.target.closest('[data-lpchip]');if(ch){lpPickChip(+ch.dataset.lpchip);return}});
 $('#lpTheme').addEventListener('click',()=>setTheme({system:'light',light:'dark',dark:'system'}[uiTheme]||'system'));
 $('#lpGen').addEventListener('click',lpGen);$('#lpUse').addEventListener('click',()=>lpEnter('page'));
 $('#lpQ').addEventListener('input',()=>{$$('#lpChips button').forEach(b=>b.classList.remove('on'));clearTimeout(lpGenT);lpGenT=setTimeout(lpGen,450)});
 $('#lpQ').addEventListener('keydown',e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();lpGen()}});
 LP.addEventListener('scroll',()=>LP.classList.toggle('scrolled',LP.scrollTop>8),{passive:true});
 addEventListener('popstate',()=>{if(location.hash==='#app'){if(lpOn())lpEnter('open')}else if(!lpOn())lpShow(false)});
 const br=$('.rail .brand');if(br){br.tabIndex=0;br.setAttribute('role','link');br.title='Halaman depan';br.style.cursor='pointer';
  br.addEventListener('click',()=>lpShow(true));br.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();lpShow(true)}})}
}
