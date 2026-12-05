/* ===================== H2. local Copilot knowledge base: text parsers, dictionary, extra templates ===================== */
/* Works without Claude (e.g. hosted on Vercel): turns structured text into real diagrams. */
const ARROW=/\s*(?:-->|->|→|=>|⟶)\s*/;
const KDICT=[[/\b(payment gateway|pembayaran|midtrans|xendit|dukcapil|bpjs)\b/i,'external'],[/\b(database|basis data|db|postgres(?:ql)?|mysql|mongo(?:db)?|oracle|sql server|mariadb|firestore|supabase|sqlite)\b/i,'database'],[/\b(cache|redis|memcached?)\b/i,'cache'],
 [/\b(queue|antrean|antrian|kafka|rabbitmq|pub\/?sub|sqs|event bus|message broker|broker)\b/i,'queue'],[/\b(storage|penyimpanan berkas|s3|bucket|blob|minio)\b/i,'storage'],
 [/\b(auth|sso|oauth2?|keycloak|identity|iam|otp|login service)\b/i,'auth'],[/\b(monitoring|observability|grafana|prometheus|logging|sentry|elk|loki)\b/i,'monitor'],
 [/\b(api gateway|gateway|load balancer|nginx|ingress|bff|reverse proxy)\b/i,'gateway'],[/\b(service|layanan|svc|microservice|backend|server|api|worker)\b/i,'service'],
 [/\b(web|mobile|android|ios|aplikasi|app|frontend|front-end|browser|dashboard|portal|klien|client|spa|pwa)\b/i,'client'],
 [/\b(pengguna|user|pelanggan|customer|admin|siswa|mahasiswa|peserta|pegawai|staf|warga|aktor|actor|pasien|nasabah|guru|dosen|operator|petugas)\b/i,'actor'],
 [/\b(payment|pembayaran|midtrans|xendit|whatsapp|email|sms|eksternal|external|pihak ketiga|third.?party|maps|bank|dukcapil|bpjs)\b/i,'external']];
const kindOf=l=>{for(const[re,k]of KDICT)if(re.test(l))return k;return null};
const cleanS=s=>String(s||'').replace(/^\s*(?:\d{1,2}[.)]|[-*•+]|[a-z][.)])\s+/i,'').replace(/\s+/g,' ').trim();
const shortT=q=>{const t=String(q).split('\n')[0].replace(/[:：]\s*$/,'').trim();return cap(t.length>56?t.slice(0,54).trim()+'…':t)||'Diagram'};
function titleLine(q){const L=String(q).split('\n');const t=L[0].trim();return /[:：]\s*$/.test(t)&&!/^\s*\d/.test(t)?{title:t.replace(/[:：]\s*$/,''),rest:L.slice(1).join('\n')}:{title:'',rest:q}}

/* ---- sequence: "A -> B: pesan" (dashed --> = balasan) ---- */
function parseSeq(q){const L=q.split(/\n|;(?=\s*[^;]+(?:->|→|-->)[^;]+:)/).map(s=>s.trim()).filter(Boolean),msgs=[];
 for(const l of L){const m=l.match(/^(.+?)\s*(-->|->|→|=>)\s*(.+?)\s*:\s*(.+)$/);if(m)msgs.push({a:cleanS(m[1]),r:m[2]==='-->'?'reply':'msg',b:m[3].trim(),t:m[4].trim()})}
 if(msgs.length<2)return null;const kw=/sequence|urutan|diagram pesan|interaksi|alur login|komunikasi/i.test(q),back=msgs.some(x=>msgs.some(y=>y.a===x.b&&y.b===x.a));if(!kw&&!back)return null;
 const ids=new Map(),nodes=[],edges=[];const pid=n=>{if(!ids.has(n)){ids.set(n,'p'+ids.size);nodes.push({id:ids.get(n),kind:'lifeline',label:n})}return ids.get(n)};
 for(const m of msgs.slice(0,60))edges.push({from:pid(m.a),to:pid(m.b),rel:m.r,label:m.t});
 return{diagram:'sequence',nodes,edges,title:titleLine(q).title||'Sequence diagram',summary:`${nodes.length} partisipan dan ${edges.length} pesan disusun dari baris "A -> B: pesan".`}}

/* ---- ERD: "Pelanggan(id, nama, email); Pesanan(id, pelanggan_id, total)" ---- */
function parseERD(q){const T=[],re=/([A-Za-zÀ-ÿ_][\wÀ-ÿ ]{0,40}?)\s*\(([^()]{2,600})\)/g;let m;while((m=re.exec(q))){const cols=m[2].split(/[,;\n]/).map(s=>s.trim()).filter(Boolean);if(cols.length<1)continue;T.push({name:sqlName(m[1].trim().split(/\s+/).pop()),raw:m[1].trim(),cols})}
 const kwE=/\berd\b|tabel|entitas|database|basis data|skema/i.test(q);if(!T.length||(!kwE&&(T.length<2||!T.some(t=>t.cols.some(c=>/^id\b|_id\b/i.test(c))))))return null;const names=new Set(T.map(t=>t.name));
 const find=base=>{if(names.has(base))return base;for(const n of names)if(base===n+'s'||n===base+'s'||base.endsWith('_'+n)||base.endsWith(n))return n;return null};
 const nodes=[],edges=[];
 for(const t of T){const rows=[];for(const c0 of t.cols){const p=c0.split(/[:\s]+/).filter(Boolean),c=sqlName(p[0]),ty=(p.slice(1).join(' ')||'').toUpperCase()||(c==='id'?'INT':inferType(c));const pk=c==='id'||/\bpk\b/i.test(c0),fkT=c.endsWith('_id')&&c!=='id'?find(c.slice(0,-3)):null;
   rows.push(`${pk&&fkT?'PK,FK ':pk?'PK ':fkT?'FK ':''}${c} ${ty.replace(/^INTEGER$/,'INT')}`);if(fkT&&fkT!==t.name)edges.push({from:'t_'+fkT,to:'t_'+t.name,rel:'onemany'})}
  if(!rows.some(r=>/^PK/.test(r)))rows.unshift('PK id INT');nodes.push({id:'t_'+t.name,kind:'entity',label:t.name+'\n'+rows.join('\n')})}
 return{diagram:'erd',nodes,edges,title:titleLine(q).title||'ERD',summary:`${nodes.length} tabel dan ${edges.length} relasi. Kolom "x_id" dikenali sebagai foreign key ke tabel x.`}}

/* ---- outline (indentation): organisation chart or mind map ---- */
const ORGRE=/organisasi|struktur|bagan|jabatan|ketua|direktur|kepala|manajer|manager|wakil|sekretaris|bendahara|koordinator|divisi|bidang|panitia|kasi|\bsie\b|ceo|cto|cfo|komandan|pimpinan/i;
function parseOutline(q,force){const{title,rest}=titleLine(q),L=rest.split('\n').filter(l=>l.trim());if(L.length<3)return null;
 const it=L.map(l=>{const m=l.replace(/\t/g,'    ').match(/^(\s*)(.*)$/);return{ind:m[1].length,text:cleanS(m[2])}}).filter(x=>x.text);const lv=[...new Set(it.map(x=>x.ind))].sort((a,b)=>a-b);if(lv.length<2&&!force)return null;
 const org=force==='org'||(force!=='mind'&&ORGRE.test(q)),nodes=[],edges=[],stack=[];
 it.slice(0,80).forEach((x,i)=>{const d=lv.indexOf(x.ind);let label=x.text,kind=org?'person':'topic';
  if(org){const a=label.match(/^(.+?)\s*[:：]\s*(.+)$/),b=label.match(/^(.+?)\s+[-–]\s+(.+)$/);if(a)label=a[2]+'\n'+a[1];else if(b)label=b[1]+'\n'+b[2];if(/^(divisi|bidang|bagian|seksi|sie|departemen|unit|tim|biro)\b/i.test(x.text)&&!a&&!b)kind='unit'}
  const id='o'+i;nodes.push({id,kind,label,lvl:d});while(stack.length&&stack[stack.length-1].d>=d)stack.pop();if(stack.length)edges.push({from:stack[stack.length-1].id,to:id,rel:org?'reports':'branch'});stack.push({id,d})});
 return{diagram:org?'orgchart':'mindmap',nodes,edges,title:title||(org?'Bagan organisasi':'Mind map'),summary:`${nodes.length} ${org?'posisi':'topik'} dari daftar berjenjang (indentasi = tingkat).`,_root:org?null:nodes[0]&&nodes[0].id}}

/* ---- mind map from "Topik: a, b (b1, b2), c" ---- */
function parseMindList(q){if(!/mind ?map|peta pikiran|brainstorm|curah gagasan|ide /i.test(q)&&(/\n/.test(q.trim())||!/,.*,/.test(q)))return null;const m=q.match(/^(?:.*?(?:mind ?map|peta pikiran|brainstorm(?:ing)?)\s*(?:tentang|untuk|:)?\s*)?([^:\n]{2,60}):\s*(.+)$/is);if(!m||!/,/.test(m[2]))return null;
 const nodes=[{id:'r',kind:'topic',label:m[1].replace(/^(mind ?map|peta pikiran)\s*/i,'').trim()}],edges=[];let i=0;
 for(const part of m[2].split(/,(?![^()]*\))/).map(s=>s.trim()).filter(Boolean).slice(0,12)){const pm=part.match(/^(.+?)\s*\((.+)\)\s*$/),id='t'+(i++);nodes.push({id,kind:'topic',label:(pm?pm[1]:part).trim()});edges.push({from:'r',to:id,rel:'branch'});
  if(pm)pm[2].split(/[,;]/).map(s=>s.trim()).filter(Boolean).slice(0,8).forEach(s=>{const c='t'+(i++);nodes.push({id:c,kind:'topic',label:s});edges.push({from:id,to:c,rel:'branch'})})}
 return nodes.length>2?{diagram:'mindmap',nodes,edges,title:nodes[0].label,summary:`Mind map dengan ${nodes.length-1} cabang.`,_root:'r'}:null}

/* ---- numbered steps with "jika … → …, jika tidak → …" ---- */
function stepKind(t){return /dokumen|surat|laporan|formulir|cetak|berita acara|nota|kuitansi/i.test(t)?'document':/\b(input|masukkan|unggah|upload|isi data|terima data|scan)\b/i.test(t)?'io':'process'}
function parseSteps(q){const{title,rest}=titleLine(q);let s=rest.replace(/\s(\d{1,2})[.)]\s+/g,'\n$1. ');let L=s.split('\n').map(cleanS).filter(Boolean);if(L.length<3)L=rest.split(/\s*;\s*/).map(cleanS).filter(Boolean);
 let ttl=title;if(L.length&&/[:：]$/.test(L[0])){ttl=ttl||L[0].replace(/[:：]$/,'');L.shift()}const hasIf=L.some(l=>/^(jika|apabila|kalau|bila|if)\b|\?$/i.test(l));if(L.length<3&&!(L.length>=2&&hasIf))return null;if(L.length<3&&!/alur|proses|langkah|prosedur|sop|flow/i.test(q))return null;
 const nodes=[{id:'s',kind:'start',label:'Mulai'}],edges=[],step=[];let k=0,ends=0;const add=(kind,label)=>{const id='n'+(k++);nodes.push({id,kind,label:label.slice(0,120)});return id};
 const pend=[];// edges waiting for the next step: {from,rel,label}
 const link=to=>{while(pend.length){const p=pend.shift();edges.push({from:p.from,to,rel:p.rel||'flow',label:p.label||''})}};pend.push({from:'s'});
 const endNode=lab=>{const id='e'+(ends++);nodes.push({id,kind:'end',label:lab||'Selesai'});return id};
 L.slice(0,40).forEach((t,i)=>{const m=t.match(/^(?:jika|apabila|kalau|bila|if)\s+(.+?)\s*(?:→|->|=>|,|\bmaka\b|\bthen\b)\s*(.*)$/i);
  if(m||/\?$/.test(t)){const cond=m?m[1]:t.replace(/\?$/,''),restT=m?m[2]:'';const parts=restT.split(/\s*[,;]?\s*(?:(?:jika|kalau|apabila|bila)\s+(?:tidak|tdk|belum)|else|selain itu|bila tidak)\s*(?:→|->|=>|,|maka)?\s*/i);
   const yes=cleanS((parts[0]||'').replace(ARROW,' ')),no=cleanS((parts[1]||'').replace(ARROW,' '));const d=add('decision',cap(cond.replace(/\s*\?$/,''))+'?');link(d);step.push(d);
   if(yes){const y=add(stepKind(yes),cap(yes));edges.push({from:d,to:y,rel:'yes',label:'Ya'});pend.push({from:y})}else pend.push({from:d,rel:'yes',label:'Ya'});
   const back=no.match(/kembali ke (?:langkah |tahap )?(\d+)/i);
   if(back&&step[+back[1]-1])edges.push({from:d,to:step[+back[1]-1],rel:'no',label:'Tidak'});
   else if(no){const n=add(stepKind(no),cap(no));edges.push({from:d,to:n,rel:'no',label:'Tidak'});if(/selesai|berhenti|tolak|ditolak|batal|gagal/i.test(no))edges.push({from:n,to:endNode('Selesai'),rel:'flow'});else pend.push({from:n})}
   else if(i>0&&step[i-1])edges.push({from:d,to:step[i-1],rel:'no',label:'Tidak'});else edges.push({from:d,to:endNode('Selesai'),rel:'no',label:'Tidak'})}
  else{const id=add(stepKind(t),cap(t));link(id);step.push(id);pend.push({from:id})}});
 const e=endNode('Selesai');link(e);
 return{diagram:'flowchart',nodes,edges,title:ttl||'Flowchart',summary:`${step.length} langkah${nodes.some(n=>n.kind==='decision')?' dengan percabangan Ya/Tidak':''}. Tulis "Jika … → …, jika tidak → …" untuk membuat keputusan.`}}

/* ---- arrow chains: "Web -> API Gateway -> Service -> PostgreSQL" ---- */
function parseChain(q){const{title,rest}=titleLine(q),L=rest.split(/\n|;/).map(s=>s.trim()).filter(l=>ARROW.test(l));if(!L.length)return null;
 const ids=new Map(),nodes=[],edges=[];let archy=0;const nid=t=>{const key=t.toLowerCase();if(!ids.has(key)){const k=kindOf(t);if(k)archy++;ids.set(key,'c'+ids.size);nodes.push({id:ids.get(key),label:t,k})}return ids.get(key)};
 for(const l of L){const lab=(l.match(/:\s*([^:]+)$/)||[])[1],segs=l.replace(/:\s*[^:]+$/,'').split(ARROW).map(cleanS).filter(Boolean);for(let i=1;i<segs.length;i++)edges.push({from:nid(segs[i-1]),to:nid(segs[i]),label:i===segs.length-1&&lab?lab.trim():''})}
 if(nodes.length<2)return null;const arch=archy>=Math.ceil(nodes.length/2)||/arsitektur|architecture|sistem|aplikasi|platform|infrastruktur/i.test(q);
 if(arch){nodes.forEach(n=>{n.kind=n.k||'service'});const rel=(a,b)=>defRel({kind:a.kind},{kind:b.kind});const M=new Map(nodes.map(n=>[n.id,n]));edges.forEach(e=>{e.rel=rel(M.get(e.from),M.get(e.to));if(!e.label&&e.rel==='https')e.label='HTTPS'});
  return{diagram:'architecture',nodes,edges,title:title||'Arsitektur sistem',summary:`${nodes.length} komponen; tipe dikenali dari nama (database, cache, gateway, klien, dll.).`}}
 nodes.forEach(n=>{n.kind=stepKind(n.label)});const ins=new Set(edges.map(e=>e.to)),outs=new Set(edges.map(e=>e.from));nodes.push({id:'s',kind:'start',label:'Mulai'},{id:'e',kind:'end',label:'Selesai'});
 nodes.filter(n=>n.id!=='s'&&n.id!=='e'&&!ins.has(n.id)).forEach(n=>edges.push({from:'s',to:n.id}));nodes.filter(n=>n.id!=='s'&&n.id!=='e'&&!outs.has(n.id)).forEach(n=>edges.push({from:n.id,to:'e'}));
 return{diagram:'flowchart',nodes,edges,title:title||'Alur proses',summary:`${nodes.length-2} langkah dari rangkaian "A -> B -> C".`}}

/* ---- keyword dictionary → templates (Indonesian + English synonyms) ---- */
const KW2=[[/kepanitiaan|panitia|struktur acara|susunan panitia/i,'panitia'],[/\braci\b|matriks tanggung ?jawab|pembagian peran/i,'raci'],[/stakeholder|pemangku kepentingan|power.?interest/i,'stake'],[/logframe|kerangka logis|logical framework/i,'logframe'],
 [/\bsop\b|standar operasional|prosedur (layanan|peminjaman|pengajuan)/i,'sop'],[/pestel|pestle|\bpest\b|analisis makro/i,'pestel'],[/\bokr\b|objective.?key result|sasaran dan hasil kunci/i,'okr'],[/risiko|risk (matrix|register)|matriks risiko|manajemen risiko/i,'risk'],
 [/ansoff|strategi pertumbuhan|matriks produk.?pasar/i,'ansoff'],[/\bc4\b|context diagram|diagram konteks|system context/i,'c4'],[/ci\/?cd|pipeline (deploy|rilis)|devops pipeline|continuous (integration|delivery)/i,'cicd'],
 [/user ?flow|alur (pendaftaran|registrasi|onboarding)|sign ?up flow/i,'userflow'],[/sekolah|akademik|nilai siswa/i,'erdsch'],[/eisenhower|prioritas tugas|urgent|mendesak/i,'eis'],[/pdca|plan.?do.?check|siklus perbaikan/i,'pdca'],[/retro(spektif)?|evaluasi sprint|start.?stop.?continue/i,'retro']];

function finishLocal(spec){const page=specToPage(spec);if(spec._root&&page.nodes.length){const r=page.nodes[spec.nodes.findIndex(n=>n.id===spec._root)];if(r){Object.assign(r.style,{fill:'#06222e',stroke:'#06222e',tc:'#ffffff',b:1,fs:15});r.shape='ellipse';r.w=170;r.h=80}}
 if(spec.diagram==='orgchart')page.nodes.forEach((n,i)=>{const s=spec.nodes[i];if(n.kind==='person'){n.w=190;n.h=n.label.includes('\n')?70:52;if(s&&s.lvl===0)n.style.stroke='#c0245c'}});
 if(spec._root||spec.diagram==='orgchart')runLayout(spec._root?'mind':'tree',page.nodes,page.edges);return page}
function localGen2(q){const t=String(q).trim();
 const LL=t.split('\n').filter(l=>l.trim()),chainy=LL.filter(l=>ARROW.test(l)).length>=Math.max(1,Math.ceil((LL.length-1)/2))&&!/\b(jika|apabila|kalau)\b/i.test(t);
 for(const p of[parseSeq,parseERD,parseOutline,parseMindList,...(chainy?[parseChain]:[]),parseSteps,parseChain]){let r=null;try{r=p(t)}catch(e){r=null}if(r&&r.nodes&&r.nodes.length>=2)return{page:finishLocal(r)}}
 const s=t.toLowerCase();for(const[re,id]of KW2)if(re.test(s)&&TPL.some(x=>x.id===id))return{tpl:id,title:shortT(t),summary:'Template paling cocok dari kamus kata kunci. Tulis isinya dengan format terstruktur (lihat contoh) agar Copilot Lokal menyusun diagram sesuai isi Anda.'};
 return localGen(t)}

/* ---- example chips shown when Copilot runs locally ---- */
const LCHIPS=[['Flowchart dari langkah','SOP peminjaman ruang rapat:\n1. Isi formulir peminjaman\n2. Cek jadwal ruang\n3. Jika ruang tersedia → setujui peminjaman, jika tidak → tawarkan jadwal lain\n4. Kirim konfirmasi ke pemohon\n5. Serahkan kunci ruang'],
 ['Bagan organisasi','Struktur Senat:\nKetua Senat\n  Wakil Ketua\n  Sekretaris\n  Bendahara\n  Bidang Riset, Pendidikan, dan Teknologi\n    Kasi Riset\n    Kasi Pendidikan\n    Kasi Teknologi\n  Bidang SDM\n    Kasi Pembinaan\n    Kasi Kesejahteraan'],
 ['ERD dari tabel','ERD perpustakaan: Anggota(id, nama, email); Buku(id, judul, penulis, stok); Peminjaman(id, anggota_id, buku_id, tanggal_pinjam, tanggal_kembali)'],
 ['Sequence','Sequence login OTP:\nPengguna -> Aplikasi: masukkan nomor HP\nAplikasi -> Auth Service: minta OTP\nAuth Service -> SMS Gateway: kirim OTP\nPengguna -> Aplikasi: masukkan OTP\nAplikasi -> Auth Service: verifikasi OTP\nAuth Service --> Aplikasi: token sesi'],
 ['Arsitektur','Arsitektur aplikasi absensi:\nAplikasi Mobile -> API Gateway -> Absensi Service -> PostgreSQL\nAbsensi Service -> Redis Cache\nAPI Gateway -> Auth Service\nDashboard Web -> API Gateway'],
 ['Mind map','Mind map strategi pemasaran: Produk (fitur, kualitas), Harga (diskon, paket), Promosi (media sosial, influencer, iklan), Tempat (online, mitra)'],
 ['Template: SWOT','Analisis SWOT kafe kopi'],['Template: RACI','Matriks RACI program kerja'],['Template: PESTEL','Analisis PESTEL industri EV'],['Template: OKR','OKR tim produk kuartal ini']];

/* ---- extra templates (P3MD/organisation, business/MBA, software) ---- */
function kbPage(items,links){const nodes=[],map=new Map();for(const[id,sid,x,y,label,o]of items){const n=fromStencil(sid,0,0,{label,...(o||{})});n.x=x;n.y=y;if(o&&o.w)n.w=o.w;if(o&&o.h)n.h=o.h;if(o&&o.st)Object.assign(n.style,o.st);map.set(id,n.id);nodes.push(n)}
 const edges=(links||[]).filter(([a,b])=>map.has(a)&&map.has(b)).map(([a,b,rel,lab])=>mkEdge(map.get(a),map.get(b),{rel:rel||'flow',label:lab||''}));return{nodes,edges}}
const HDK={fs:22,b:1,ff:'grotesk'},pageOf=spec=>{const p=finishLocal(spec);return{nodes:p.nodes,edges:p.edges}};
const QUADK=(x,y,w,h,t,c,body)=>[[t+'q','o_swot',x,y,t,{w,h,st:{fill:C[c][0],stroke:C[c][1]}}],[t+'b','g_text',x+16,y+44,body,{w:w-32,h:h-60,st:{ta:'l',va:'t',fs:13}}]];
TPL.push(
 {id:'panitia',c:'org',n:'Struktur kepanitiaan',d:'Ketua, sekretaris, bendahara, koordinator, dan seksi',f:()=>pageOf(parseOutline('Struktur kepanitiaan:\nKetua Panitia\n  Sekretaris\n  Bendahara\n  Koordinator Acara\n    Sie Acara\n    Sie Dokumentasi\n    Sie Humas\n  Koordinator Umum\n    Sie Logistik\n    Sie Konsumsi\n    Sie Keamanan','org'))},
 {id:'raci',c:'org',n:'Matriks RACI',d:'Siapa Responsible, Accountable, Consulted, Informed',f:()=>kbPage([['t','g_head',40,20,'Matriks RACI — Program Kerja',{w:520,st:HDK}],
   ['m','g_table',40,80,'Kegiatan | Ketua | Sekretaris | Bendahara | Koordinator\nSusun proposal | A | R | C | C\nAnggaran kegiatan | A | I | R | C\nPerizinan & surat | A | R | I | C\nPelaksanaan acara | A | I | C | R\nLaporan pertanggungjawaban | A | R | R | C',{w:720,h:210}],
   ['n','g_note',40,320,'R = Responsible (mengerjakan) · A = Accountable (penanggung jawab akhir) · C = Consulted (dimintai masukan) · I = Informed (diberi kabar)',{w:720,h:60}]])},
 {id:'stake',c:'org',n:'Peta stakeholder',d:'Pengaruh vs kepentingan pemangku kepentingan',f:()=>kbPage([['t','g_head',40,10,'Peta Stakeholder (Pengaruh × Kepentingan)',{w:620,st:HDK}],
   ...QUADK(40,70,330,220,'Jaga kepuasan','amber','Pengaruh tinggi, kepentingan rendah\n• Pimpinan lembaga\n• Sponsor potensial'),...QUADK(390,70,330,220,'Kelola erat','pink','Pengaruh tinggi, kepentingan tinggi\n• Pembina program\n• Mitra utama'),
   ...QUADK(40,310,330,220,'Pantau','slate','Pengaruh rendah, kepentingan rendah\n• Masyarakat umum'),...QUADK(390,310,330,220,'Informasikan','blue','Pengaruh rendah, kepentingan tinggi\n• Peserta program\n• Alumni'),
   ['y','g_text',-60,280,'PENGARUH ↑',{w:110,st:{b:1}}],['x','g_text',330,540,'KEPENTINGAN →',{w:140,st:{b:1}}]])},
 {id:'logframe',c:'org',n:'Kerangka logis (logframe)',d:'Tujuan, hasil, keluaran, kegiatan beserta indikator',f:()=>kbPage([['t','g_head',40,20,'Kerangka Logis Program',{w:520,st:HDK}],
   ['m','g_table',40,80,'Hierarki | Indikator | Sumber verifikasi | Asumsi\nTujuan: kapasitas kepemimpinan meningkat | 80% peserta lulus asesmen | Laporan asesmen | Dukungan lembaga berlanjut\nHasil: program pelatihan berjalan | 12 sesi terlaksana | Daftar hadir | Jadwal tidak bentrok\nKeluaran: modul & mentor siap | 6 modul, 10 mentor | Dokumen modul | Mentor bersedia\nKegiatan: rekrut, latih, evaluasi | Anggaran terserap 90% | Laporan keuangan | Dana cair tepat waktu',{w:900,h:210}]])},
 {id:'sop',c:'flow',n:'SOP layanan',d:'Prosedur bernomor dengan keputusan Ya/Tidak',f:()=>pageOf(parseSteps(LCHIPS[0][1]))},
 {id:'userflow',c:'flow',n:'Alur pendaftaran pengguna',d:'User flow registrasi dengan verifikasi',f:()=>pageOf(parseSteps('Alur pendaftaran pengguna:\n1. Buka halaman daftar\n2. Isi data diri\n3. Jika email sudah terdaftar → arahkan ke halaman masuk, jika tidak → kirim kode verifikasi\n4. Masukkan kode verifikasi\n5. Jika kode benar → aktifkan akun, jika tidak → kembali ke langkah 4\n6. Tampilkan dasbor'))},
 {id:'pestel',c:'biz',n:'Analisis PESTEL',d:'Politik, ekonomi, sosial, teknologi, lingkungan, hukum',f:()=>kbPage([['t','g_head',40,10,'Analisis PESTEL',{w:420,st:HDK}],
   ...QUADK(40,70,300,190,'Politik','pink','• Insentif pemerintah\n• Regulasi daerah'),...QUADK(360,70,300,190,'Ekonomi','amber','• Daya beli\n• Suku bunga & inflasi'),...QUADK(680,70,300,190,'Sosial','green','• Gaya hidup digital\n• Demografi muda'),
   ...QUADK(40,280,300,190,'Teknologi','blue','• Adopsi AI & cloud\n• Infrastruktur internet'),...QUADK(360,280,300,190,'Lingkungan','teal','• Isu emisi karbon\n• Pengelolaan limbah'),...QUADK(680,280,300,190,'Hukum','violet','• Perlindungan data pribadi\n• Perizinan usaha')])},
 {id:'okr',c:'biz',n:'OKR',d:'Objective dengan key result dan inisiatif',f:()=>kbPage([['o','o_head',300,30,'Objective\nJadi platform belajar pilihan mahasiswa',{w:320,h:76}],
   ['k1','o_person',40,170,'KR 1\n10.000 pengguna aktif bulanan',{w:250}],['k2','o_person',330,170,'KR 2\nRetensi 30 hari ≥ 45%',{w:250}],['k3','o_person',620,170,'KR 3\nNPS ≥ 50',{w:250}],
   ['i1','g_note',40,280,'Inisiatif: program duta kampus',{w:250,h:70}],['i2','g_note',330,280,'Inisiatif: notifikasi belajar harian',{w:250,h:70}],['i3','g_note',620,280,'Inisiatif: perbaiki 10 keluhan teratas',{w:250,h:70}]],
   [['o','k1','reports'],['o','k2','reports'],['o','k3','reports'],['k1','i1','link'],['k2','i2','link'],['k3','i3','link']])},
 {id:'risk',c:'biz',n:'Matriks risiko',d:'Dampak × kemungkinan dengan contoh risiko',f:()=>{const cells=[],col=(i,j)=>i+j>=5?['#fde2e1','#e5484d']:i+j>=3?['#fff1d6','#d99106']:['#e4f6ec','#1f7a4d'],L=['Rendah','Sedang','Tinggi'];
   for(let i=0;i<3;i++)for(let j=0;j<3;j++)cells.push(['c'+i+j,'g_rect',120+j*200,80+(2-i)*130,'',{w:200,h:130,st:{fill:col(i,j)[0],stroke:'#ffffff',sw:2}}]);
   return kbPage([['t','g_head',120,10,'Matriks Risiko Proyek',{w:420,st:HDK}],...cells,...L.map((l,i)=>['y'+i,'g_text',20,120+(2-i)*130,l,{w:90}]),...L.map((l,j)=>['x'+j,'g_text',170+j*200,480,l,{w:100}]),
    ['ya','g_text',20,30,'Kemungkinan ↑',{w:120,st:{b:1}}],['xa','g_text',640,480,'Dampak →',{w:100,st:{b:1}}],
    ['r1','mm_sy',540,100,'Server down saat acara',{w:150,h:90}],['r2','mm_sb',340,240,'Anggaran terlambat cair',{w:150,h:90}],['r3','mm_sg',140,360,'Peserta kurang dari target',{w:150,h:90}]])}},
 {id:'ansoff',c:'biz',n:'Matriks Ansoff',d:'Empat strategi pertumbuhan produk-pasar',f:()=>kbPage([['t','g_head',40,10,'Matriks Ansoff',{w:400,st:HDK}],
   ...QUADK(40,70,330,200,'Penetrasi pasar','green','Produk lama, pasar lama\n• Promo loyalitas'),...QUADK(390,70,330,200,'Pengembangan produk','blue','Produk baru, pasar lama\n• Fitur premium'),
   ...QUADK(40,290,330,200,'Pengembangan pasar','amber','Produk lama, pasar baru\n• Ekspansi kota lain'),...QUADK(390,290,330,200,'Diversifikasi','pink','Produk baru, pasar baru\n• Lini bisnis baru')])},
 {id:'c4',c:'sw',n:'Diagram konteks (C4)',d:'Sistem, pengguna, dan sistem eksternal',f:()=>pageOf(parseChain('Diagram konteks sistem:\nPengguna -> Aplikasi Web\nAplikasi Web -> API Gateway\nAPI Gateway -> Layanan Pesanan -> PostgreSQL\nLayanan Pesanan -> Payment Gateway\nLayanan Pesanan -> Email Notifikasi'))},
 {id:'cicd',c:'sw',n:'Pipeline CI/CD',d:'Commit sampai deploy produksi',f:()=>{const S=['Commit','Build','Uji otomatis','Pindai keamanan','Deploy staging','Deploy produksi'];
   return kbPage([['t','g_head',40,10,'Pipeline CI/CD',{w:400,st:HDK}],...S.map((s,i)=>['s'+i,'o_step',40+i*170,80,s,{w:170,h:60,st:{fill:i===5?'#e4f6ec':'#e3f0ff',stroke:i===5?'#1f7a4d':'#2a6bb3'}}]),
    ['n1','g_note',40,180,'Gagal di tahap mana pun → pipeline berhenti dan pengembang diberi notifikasi.',{w:500,h:60}],['n2','g_note',560,180,'Deploy produksi butuh persetujuan manual.',{w:300,h:60}]])}},
 {id:'erdsch',c:'sw',n:'ERD sekolah',d:'Siswa, kelas, guru, mapel, dan nilai',f:()=>pageOf(parseERD('ERD sekolah: Guru(id, nama, nip); Kelas(id, nama, wali_guru_id); Siswa(id, nama, nis, kelas_id); Mapel(id, nama); Nilai(id, siswa_id, mapel_id, skor)'))});

/* ---- extra review rules + fixes ---- */
function kbRules(P,add){const N=P.nodes,E=P.edges,M=new Map(N.map(n=>[n.id,n]));
 const mm=E.filter(e=>e.rel==='manymany'&&M.get(e.from)&&M.get(e.to)&&M.get(e.from).kind==='entity'&&M.get(e.to).kind==='entity');
 for(const e of mm)add('suggestion','junction','Relasi N:M butuh tabel penghubung',`Pecah "${lb(M.get(e.from))}" ↔ "${lb(M.get(e.to))}" menjadi dua relasi 1:N lewat tabel penghubung.`,[e.id],'junction');
 const ppl=N.filter(n=>n.kind==='person'||n.kind==='unit');if(ppl.length>=3){const has=new Set(E.filter(e=>e.rel==='reports').map(e=>e.to)),roots=ppl.filter(n=>!has.has(n.id));if(roots.length>1)add('suggestion','roots','Lebih dari satu pucuk pimpinan',`${roots.length} posisi tidak punya atasan: ${roots.slice(0,3).map(lb).join(', ')}${roots.length>3?', …':''}.`,roots.map(n=>n.id))}
 const pools=N.filter(n=>shapeOf(n)==='pool');if(pools.length>=2)for(const p of pools)if(!N.some(n=>n!==p&&!isCont(n)&&n.x>=p.x&&n.y>=p.y&&n.x+n.w<=p.x+p.w&&n.y+n.h<=p.y+p.h))add('suggestion','lane','Lane kosong',`Lane "${lb(p)}" belum berisi aktivitas.`,[p.id]);
 const tp=N.filter(n=>n.kind==='topic');if(tp.length>=4){const deg=new Map(tp.map(n=>[n.id,0]));E.forEach(e=>{if(deg.has(e.from))deg.set(e.from,deg.get(e.from)+1);if(deg.has(e.to))deg.set(e.to,deg.get(e.to)+1)});if(![...deg.values()].some(v=>v>=2))add('suggestion','mindroot','Mind map tanpa ide utama','Hubungkan cabang ke satu topik utama di tengah.',[])}}
function kbFix(f,P){if(f.fix!=='junction')return false;const e=edge(f.ids[0]);if(!e)return true;const a=node(e.from),b=node(e.to);if(!a||!b)return true;
 const an=lb(a).toLowerCase().replace(/\W+/g,'_'),bn=lb(b).toLowerCase().replace(/\W+/g,'_'),j=mkNode('entity',0,0,{shape:'erTable',label:`${an}_${bn}\nPK,FK ${an}_id INT\nPK,FK ${bn}_id INT`,style:{fill:'#efe8ff',stroke:'#6b46c1'}});
 autoSize(j);j.x=Math.round(((a.x+b.x)/2)/G)*G;j.y=Math.round((Math.max(a.y+a.h,b.y+b.h)+60)/G)*G;P.nodes.push(j);P.edges=P.edges.filter(x=>x.id!==e.id);P.edges.push(mkEdge(a.id,j.id,{rel:'onemany'}),mkEdge(b.id,j.id,{rel:'onemany'}));sel=new Set([j.id]);return true}
