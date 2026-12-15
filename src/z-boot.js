/* ===================== Z. help, tour, observers, boot ===================== */
function openHelp(){modal(`<h2>Bantuan</h2><div class="help"><section><h3>Dasar</h3><ul><li>Seret bentuk dari pustaka ke kanvas, atau klik untuk menaruhnya di tengah. Cari bentuk lewat kotak pencarian di atas pustaka.</li><li>Arahkan kursor ke bentuk lalu tarik salah satu panahnya ke bentuk lain. Lepas di area kosong untuk memilih bentuk baru yang langsung terhubung.</li><li>Saat menyambung, titik biru (×) menandai titik sambung tetap. Seret ujung konektor untuk menyambung ulang, dan seret kotak di tengahnya untuk mengatur jalur.</li><li>Klik ganda bentuk atau konektor untuk mengubah teks; klik ganda area kosong untuk sisipan cepat.</li><li>Menu Susun berisi kelompokkan, kunci, putar, balik, ratakan, distribusi, dan tata letak otomatis.</li></ul>
 <h3>Bentuk, template, dan tema</h3><ul><li>${STN} bentuk dalam ${LIBS.length} pustaka: Umum, Bentuk dasar, Panah, Flowchart, Arsitektur, Entity Relation, UML, BPMN, Jaringan, Cloud, Mockup UI, Bisnis, dan Mind map. Atur lewat “Bentuk lainnya”.</li><li>Galeri berisi ${TPL.length} template: SWOT, BMC, Porter, PDCA, bagan organisasi, kanban, roadmap, BPMN, ERD, UML, jaringan, cloud, wireframe, mind map, dan lainnya.</li><li>Tombol tema di kanan atas mengganti tampilan Terang, Gelap, atau Ikuti sistem.</li></ul>
 <h3>Copilot</h3><ul><li>Buat: diagram baru dari deskripsi, termasuk ERD, sequence, mind map, dan bagan organisasi. Ubah: usulan perubahan. Tinjau: design review. Jelaskan: tanya jawab dan konversi.</li><li>Setiap usulan tampil sebagai pratinjau berwarna dengan hasil validasi sebelum Anda terapkan.</li></ul></section>
 <section><h3>Pintasan utama</h3><table>${KEYS.slice(0,16).map(([k,t])=>`<tr><td>${esc(k)}</td><td>${esc(t)}</td></tr>`).join('')}</table><p class="muted sm" style="margin-top:8px"><button class="btn sm" id="hKeys">Semua pintasan</button></p></section></div>
 <p class="credit">MBA-Draw.io · Dikembangkan oleh 008 - Krisna Mughni, Full-cycle Developer.</p><div class="mact"><button class="btn" id="hTour">Mulai tur</button><button class="btn pri" data-close>Tutup</button></div>`,'lg')}
const TOUR=[['#mbar','Menu ala draw.io','Berkas, Edit, Tampilan, Susun, Ekstra, dan Bantuan berisi semua perintah: impor dan ekspor, kelompokkan, kunci, putar, ratakan, dan tata letak otomatis.'],
 ['#lib','Pustaka bentuk',`${STN} bentuk dalam ${LIBS.length} pustaka. Klik judul pustaka untuk membukanya, seret bentuk ke kanvas, atau cari dengan kata kunci seperti “server” atau “tabel”.`],
 ['#btnTpl','Galeri template',`${TPL.length} template siap pakai: SWOT, Business Model Canvas, BPMN, ERD, UML, jaringan, cloud, wireframe, mind map, dan lainnya.`],
 ['#stage','Kanvas','Arahkan kursor ke bentuk lalu tarik panahnya untuk menghubungkan. Klik ganda untuk mengubah teks atau menyisipkan bentuk. Ctrl/⌘ + scroll untuk zoom.'],
 ['#rp','Format, Data, Copilot','Atur gaya, teks, posisi, dan rotasi di tab Format; properti semantik dan traceability di tab Data; serta minta Copilot membuat atau meninjau diagram.'],
 ['#btnTheme','Tema terang dan gelap','Pilih tampilan Terang, Gelap, atau Ikuti sistem. Ekspor gambar tetap berlatar terang.'],
 ['#bp','Halaman dan validasi','Kelola halaman diagram. Mesin aturan memeriksa diagram setiap kali berubah; riwayat dan versi juga tersimpan di sini.'],
 ['#btnExport','Ekspor','PNG, SVG, PDF, draw.io, JSON, Mermaid, SQL, OpenAPI, Markdown, atau paket ZIP lengkap.']];
function visEl(el){if(!el)return false;const r=el.getBoundingClientRect();return r.width>8&&r.height>8&&r.right>4&&r.left<innerWidth-4&&r.bottom>4&&r.top<innerHeight-4}
function tourStart(){hideMenu();closeModal();ti=0;$('#tour').hidden=false;tourShow(1)}
function tourEnd(){$('#tour').hidden=true;LS.set('mbadraw.tour2','1')}
function tourStep(d){ti+=d;if(ti<0)ti=0;tourShow(d)}
function tourShow(d){while(ti>=0&&ti<TOUR.length&&!visEl($(TOUR[ti][0])))ti+=d<0?-1:1;if(ti<0){ti=0;while(ti<TOUR.length&&!visEl($(TOUR[ti][0])))ti++}if(ti>=TOUR.length)return tourEnd();
 const[s,t,dd]=TOUR[ti],r=$(s).getBoundingClientRect(),sp=$('#spot');Object.assign(sp.style,{left:r.left-4+'px',top:r.top-4+'px',width:r.width+8+'px',height:r.height+8+'px'});
 $('#tT').textContent=t;$('#tD').textContent=dd;$('#tN').textContent=`${ti+1} dari ${TOUR.length}`;$('#tNext').textContent=ti>=TOUR.length-1?'Selesai':'Lanjut';$('#tPrev').disabled=ti===0;
 const c=$('#tcard'),cw=c.offsetWidth||340,ch=c.offsetHeight||190,m=14;let x,y;
 if(r.width>innerWidth*.45&&r.height>innerHeight*.35){x=r.left+24;y=r.bottom-ch-24}else if(r.right+cw+m<innerWidth){x=r.right+m;y=r.top}else if(r.left-cw-m>0){x=r.left-cw-m;y=r.top}else if(r.bottom+ch+m<innerHeight){x=r.left;y=r.bottom+m}else{x=r.left;y=r.top-ch-m}
 c.style.left=clamp(x,12,innerWidth-cw-12)+'px';c.style.top=clamp(y,12,innerHeight-ch-12)+'px'}
$('#tSkip').addEventListener('click',tourEnd);$('#tNext').addEventListener('click',()=>tourStep(1));$('#tPrev').addEventListener('click',()=>tourStep(-1));

/* ---------- observers ---------- */
const reTheme=()=>{TILEC.clear();lpRender();if(!D)return;renderScene();renderOverlay();renderLib();if(!sel.size)renderInspector()};
mq.addEventListener('change',()=>{if(uiTheme==='system')reTheme()});
new MutationObserver(()=>{if(uiTheme==='system')reTheme()}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
new ResizeObserver(()=>{if(!fitted&&D)fitted=fit();else if(editing)positionEditor();renderMini()}).observe(stage);
addEventListener('resize',()=>{if(!$('#tour').hidden)tourShow(1);hideMenu()});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{WC.clear();TILEC.clear();if(!D)return;sel=new Set([...sel]);renderScene();renderOverlay();renderLib()});
addEventListener('pagehide',saveNow);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')saveNow()});

/* ---------- boot ---------- */
hydrateIcons();setTheme(LS.get('mbadraw.theme')||'system',true);
libOpen=(()=>{const v=safeParse(LS.get('mbadraw.libopen')||'');return v&&typeof v==='object'?v:{umum:1,flow:1}})();
if(LS.get('mbadraw.libview')==='list'){$('#libView').classList.add('on');$('#libView').setAttribute('aria-pressed','true')}
if(narrow()){for(const b of[$('#tgLib'),$('#tgFmt')]){b.classList.remove('on');b.setAttribute('aria-pressed','false')}}
D=normDoc(sampleDoc());cur=0;sel=new Set();
if(innerHeight<820||innerWidth<700)bpOpen=false;setBp('val',bpOpen);renderLib();setCM('gen');setRT('fmt');renderAll();validateNow();requestAnimationFrame(()=>{fitted=fit()});
setSt('Contoh, belum disimpan');initCaps();if(location.hash==='#app'){LP.hidden=true;if(!LS.get('mbadraw.tour2'))setTimeout(tourStart,900)}else lpShow(false);
