/* ===================== C. catalog: kinds, relations, stencils, libraries ===================== */
const KINDS={
 /* system architecture (semantic) */
 actor:{n:'Pengguna / Aktor',c:'arch',s:'actor',w:70,h:96,f:'#ffffff',k:'#06222e',p:[['role','Peran','Pengguna']]},
 client:{n:'Aplikasi Klien',c:'arch',s:'round',w:150,h:64,f:'#e3f0ff',k:'#2a6bb3',p:[['platform','Platform','Web / Mobile'],['framework','Framework','Next.js']]},
 gateway:{n:'API Gateway',c:'arch',s:'hex',w:160,h:64,f:'#ffe4ef',k:'#c0245c',p:[['protocol','Protokol','HTTPS'],['authentication','Autentikasi','JWT'],['replicas','Replika','1']]},
 service:{n:'Service',c:'arch',s:'rect',w:170,h:70,f:'#e4f6ec',k:'#1f7a4d',p:[['runtime','Runtime','Node.js'],['endpoints','Endpoint, satu per baris','GET /items',1],['authentication','Autentikasi','JWT'],['replicas','Replika','1']]},
 database:{n:'Database',c:'arch',s:'cyl',w:140,h:88,f:'#fff1d6',k:'#b26a00',p:[['engine','Engine','PostgreSQL'],['entities','Entitas, satu tabel per baris','items(id, name, created_at)',1],['replicas','Replika','1']]},
 cache:{n:'Cache',c:'arch',s:'cyl',w:120,h:72,f:'#ffe9e1',k:'#c2410c',p:[['engine','Engine','Redis'],['ttl','TTL','300 s']]},
 queue:{n:'Message Queue',c:'arch',s:'hcyl',w:160,h:60,f:'#efe8ff',k:'#6b46c1',p:[['engine','Engine','RabbitMQ'],['topics','Topik','events']]},
 storage:{n:'Object Storage',c:'arch',s:'bucket',w:140,h:70,f:'#eef2f6',k:'#475569',p:[['provider','Provider','S3-compatible'],['bucket','Bucket','uploads']]},
 auth:{n:'Identity Provider',c:'arch',s:'shield',w:160,h:76,f:'#e2f6f5',k:'#0f766e',p:[['protocol','Protokol','OAuth2 / OIDC'],['provider','Provider','Keycloak']]},
 external:{n:'Sistem Eksternal',c:'arch',s:'cloud',w:170,h:92,f:'#f3f4f6',k:'#4b5563',p:[['vendor','Vendor',''],['contract','Kontrak / SLA','']]},
 monitor:{n:'Observability',c:'arch',s:'round',w:160,h:64,f:'#f6f0dc',k:'#7c6a2e',p:[['tools','Tools','Prometheus, Grafana, Loki']]},
 /* flowchart */
 start:{n:'Mulai',c:'flow',s:'pill',w:140,h:50,f:'#1f7a4d',k:'#1f7a4d',t:'#ffffff',p:[]},
 end:{n:'Selesai',c:'flow',s:'pill',w:140,h:50,f:'#ffffff',k:'#06222e',sw:3,p:[]},
 process:{n:'Proses',c:'flow',s:'rect',w:160,h:60,f:'#ffffff',k:'#06222e',p:[['role','Pelaksana','']]},
 decision:{n:'Keputusan',c:'flow',s:'diamond',w:160,h:96,f:'#fff6cf',k:'#a16207',p:[['rule','Kriteria','']]},
 io:{n:'Input / Output',c:'flow',s:'para',w:160,h:60,f:'#e3f0ff',k:'#2a6bb3',p:[['data','Data','']]},
 document:{n:'Dokumen',c:'flow',s:'doc',w:150,h:70,f:'#ffffff',k:'#475569',p:[['template','Template','']]},
 /* business process (BPMN) */
 task:{n:'Aktivitas',c:'bp',s:'bTask',w:160,h:70,f:'#eaf3ff',k:'#1e5aa8',p:[['role','Pelaksana / role',''],['sla','SLA','1 hari kerja']]},
 event:{n:'Event',c:'bp',s:'evStart',w:48,h:48,f:'#ffffff',k:'#15803d',p:[['trigger','Pemicu','']]},
 dataobj:{n:'Objek data',c:'bp',s:'dataObj',w:46,h:58,f:'#ffffff',k:'#475569',p:[['state','Status data','']]},
 /* entity relationship */
 entity:{n:'Entitas / tabel',c:'er',s:'erTable',w:200,h:120,f:'#ffffff',k:'#2a6bb3',p:[['schema','Skema','public']]},
 erattr:{n:'Atribut (Chen)',c:'er',s:'ellipse',w:110,h:50,f:'#ffffff',k:'#2a6bb3',p:[['type','Tipe data','VARCHAR(100)']]},
 errel:{n:'Relasi (Chen)',c:'er',s:'diamond',w:130,h:70,f:'#fff6cf',k:'#a16207',p:[['card','Kardinalitas','1:N']]},
 /* UML */
 class:{n:'Kelas',c:'uml',s:'umlClass',w:180,h:110,f:'#ffffff',k:'#6b46c1',p:[['stereotype','Stereotip',''],['package','Paket','']]},
 usecase:{n:'Use case',c:'uml',s:'ellipse',w:160,h:70,f:'#ffffff',k:'#6b46c1',p:[['actor','Aktor utama',''],['priority','Prioritas','Sedang']]},
 component:{n:'Komponen',c:'uml',s:'umlComp',w:170,h:70,f:'#ffffff',k:'#6b46c1',p:[['tech','Teknologi',''],['iface','Antarmuka','']]},
 package:{n:'Paket',c:'uml',s:'folder',w:180,h:110,f:'#ffffff',k:'#6b46c1',p:[]},
 lifeline:{n:'Lifeline',c:'uml',s:'lifeline',w:120,h:380,f:'#ffffff',k:'#6b46c1',p:[['type','Tipe','objek']]},
 state:{n:'State',c:'uml',s:'round',w:150,h:60,f:'#f3eeff',k:'#6b46c1',p:[['entry','Aksi entry',''],['exit','Aksi exit','']]},
 unode:{n:'Node deployment',c:'uml',s:'cube',w:170,h:100,f:'#ffffff',k:'#6b46c1',p:[['env','Lingkungan','Produksi'],['os','Sistem operasi','Linux']]},
 /* network + cloud */
 netdev:{n:'Perangkat jaringan',c:'net',s:'i_router',w:60,h:60,f:'#ffffff',k:'#1e5aa8',p:[['ip','Alamat IP',''],['model','Model / tipe',''],['vlan','VLAN','']]},
 cloudsvc:{n:'Layanan cloud',c:'cloud',s:'i_cloud',w:60,h:60,f:'#ffffff',k:'#c2410c',p:[['provider','Provider','AWS / GCP / Azure'],['region','Region',''],['sku','Tier / SKU','']]},
 /* organisation + mind map */
 person:{n:'Orang',c:'org',s:'card2',w:180,h:70,f:'#ffffff',k:'#2a6bb3',p:[['title','Jabatan',''],['email','Email',''],['unit','Unit','']]},
 unit:{n:'Unit / divisi',c:'org',s:'round',w:170,h:60,f:'#e3f0ff',k:'#2a6bb3',p:[['head','Kepala unit',''],['size','Jumlah staf','']]},
 topic:{n:'Topik',c:'mind',s:'pill',w:150,h:46,f:'#ffe4ef',k:'#c0245c',p:[]},
 /* visual only */
 ui:{n:'Elemen UI',c:'ui',s:'uiBtn',w:120,h:40,f:'#ffffff',k:'#94a3b8',t:'#0f172a',p:[]},
 shape:{n:'Bentuk',c:'gen',s:'rect',w:120,h:60,f:'#ffffff',k:'#06222e',p:[]},
 image:{n:'Gambar',c:'gen',s:'img',w:160,h:120,f:'none',k:'none',p:[]},
 group:{n:'Lane / batas sistem',c:'gen',s:'group',w:560,h:220,f:'none',k:'#7da1b3',p:[['scope','Cakupan','']]},
 note:{n:'Catatan',c:'gen',s:'note',w:170,h:90,f:'#fff6a6',k:'#c9a400',p:[]},
 text:{n:'Teks',c:'gen',s:'none',w:160,h:40,f:'none',k:'none',p:[]}
};
const CATS=[['arch','Arsitektur sistem'],['flow','Flowchart'],['bp','Proses bisnis (BPMN)'],['er','Entity relationship'],['uml','UML'],['net','Jaringan'],['cloud','Cloud & DevOps'],['org','Organisasi'],['mind','Mind map'],['ui','Mockup UI'],['gen','Umum']];
const RELS={flow:'alur',yes:'Ya',no:'Tidak',https:'HTTPS',calls:'memanggil',reads:'membaca',writes:'menulis',readwrite:'baca/tulis',publishes:'publish',consumes:'consume',auth:'autentikasi',logs:'log & metrik',uses:'menggunakan',depends:'bergantung',
 onemany:'1 : N',oneone:'1 : 1',manymany:'N : M',inherits:'mewarisi',implements:'mengimplementasi',composes:'komposisi',aggregates:'agregasi',associates:'asosiasi',
 msg:'pesan',reply:'balasan',msgflow:'message flow',assoc:'asosiasi data',transition:'transisi',reports:'membawahi',branch:'cabang',connects:'terhubung',link:'tautan'};
const RSTY={onemany:{start:'erMandOne',end:'erZeroMany'},oneone:{start:'erMandOne',end:'erMandOne'},manymany:{start:'erZeroMany',end:'erZeroMany'},
 inherits:{end:'tri'},implements:{end:'tri',dash:'dash'},composes:{start:'diam',end:'none'},aggregates:{start:'diamO',end:'none'},associates:{end:'none'},depends:{end:'open',dash:'dash'},
 msg:{route:'straight'},reply:{route:'straight',end:'open',dash:'dash'},msgflow:{start:'circO',end:'tri',dash:'dash'},assoc:{end:'none',dash:'dot'},
 reports:{end:'none'},branch:{end:'none',route:'curved'},connects:{end:'none',route:'straight'},link:{end:'none'},logs:{dash:'dash'}};
const RELG=[['Umum',['flow','yes','no','uses','depends','link']],['Arsitektur',['https','calls','reads','writes','readwrite','publishes','consumes','auth','logs']],['ER',['onemany','oneone','manymany']],['UML',['inherits','implements','composes','aggregates','associates','msg','reply','transition']],['BPMN',['msgflow','assoc']],['Lainnya',['reports','branch','connects']]];
const STATUS={planned:'Direncanakan',active:'Aktif',review:'Ditinjau',deprecated:'Usang'};
const SEV={critical:'Kritis',warning:'Peringatan',suggestion:'Saran'};
const ROUTES={orth:'Siku',straight:'Lurus',curved:'Lengkung'},DASH={'':'Penuh',dash:'Putus-putus',dot:'Titik-titik'};
const ARW={arrow:'Panah',open:'Panah terbuka',tri:'Segitiga (pewarisan)',diam:'Belah ketupat penuh',diamO:'Belah ketupat kosong',circ:'Bulatan',circO:'Bulatan kosong',
 erMandOne:'ER: tepat satu',erZeroOne:'ER: nol atau satu',erMany:'ER: banyak',erOneMany:'ER: satu atau banyak',erZeroMany:'ER: nol atau banyak',none:'Tanpa'};
const VISK=new Set(['note','text','group','shape','ui','image']);
const SEMK=n=>!!n&&!VISK.has(n.kind);
const STEREO=/^(«.*»|<<.*>>)$/;
const lb=n=>{if(!n)return '?';const L=String(n.label||'').split('\n').map(s=>s.trim()).filter(s=>s&&!STEREO.test(s));return L[0]||(KINDS[n.kind]||KINDS.process).n};
const authOk=n=>{const a=String(n.props.authentication||'').trim().toLowerCase();return !!a&&!['none','-','tidak ada','tanpa','no'].includes(a)};
const countSev=F=>{const c={critical:0,warning:0,suggestion:0};for(const f of F)c[f.sev]++;return c};

/* ---------- icon names ---------- */
const ICN={server:'Server',desktop:'Komputer',laptop:'Laptop',phone:'Ponsel',tablet:'Tablet',router:'Router',switch:'Switch',firewall:'Firewall',cloud:'Awan',wifi:'Wi-Fi / AP',printer:'Printer',storage:'Penyimpanan',user:'Pengguna',users:'Grup pengguna',lb:'Load balancer',mail:'Email',globe:'Internet',chip:'Prosesor',lock:'Kunci',vm:'Mesin virtual',container:'Container',cluster:'Klaster',func:'Fungsi',cdn:'CDN',dns:'DNS',api:'API',queue:'Antrean',bolt:'Event',dwh:'Data warehouse',chart:'Grafik',monitor:'Monitoring',key:'Kunci rahasia',shieldu:'IAM',bucket:'Bucket',bell:'Notifikasi',code:'Kode',cicd:'CI/CD',ai:'AI / ML',card:'Kartu',doc:'Dokumen',folder:'Map',clock:'Jam',shield:'Keamanan',search:'Pencarian',cam:'Kamera',iot:'IoT',net:'Jaringan',wan:'WAN',rack:'Rak',person:'Orang',cart:'Keranjang',money:'Uang',target:'Target',idea:'Ide',flag:'Bendera',home:'Rumah',chat:'Obrolan',trophy:'Trofi',cal:'Kalender',gear:'Pengaturan'};

/* ---------- shape names (format panel) ---------- */
const SHN=[
 ['Dasar',[['rect','Persegi'],['round','Persegi membulat'],['pill','Kapsul'],['ellipse','Elips'],['diamond','Belah ketupat'],['triangle','Segitiga'],['rtri','Segitiga siku'],['para','Jajaran genjang'],['trap','Trapesium'],['pent','Segi lima'],['hex','Segi enam'],['hept','Segi tujuh'],['oct','Segi delapan'],['star4','Bintang 4'],['star5','Bintang 5'],['star6','Bintang 6'],['cross','Plus'],['cyl','Silinder'],['hcyl','Silinder mendatar'],['cube','Kubus'],['donut','Donat'],['halfc','Setengah lingkaran'],['frame','Bingkai'],['lshape','Bentuk L'],['tee','Bentuk T'],['heart','Hati'],['moon','Bulan sabit'],['bolt','Petir'],['cloud','Awan'],['thought','Balon pikiran'],['callout','Balon teks'],['calloutR','Balon membulat'],['banner','Spanduk'],['tag','Label'],['note','Catatan'],['doc','Dokumen'],['mdoc','Multi dokumen'],['folder','Map'],['card','Kartu'],['tape','Pita'],['shield','Perisai'],['bucket','Wadah'],['funnel','Corong'],['pyramid','Piramida'],['drect','Persegi ganda'],['dellipse','Elips ganda'],['ddiamond','Belah ketupat ganda'],['none','Tanpa bentuk']]],
 ['Flowchart',[['process','Subrutin'],['istore','Penyimpanan internal'],['minput','Input manual'],['mop','Operasi manual'],['delay','Tunda'],['display','Tampilan'],['stored','Data tersimpan'],['seqdata','Data berurutan'],['offpage','Konektor antarhalaman'],['merge','Gabung'],['collate','Collate'],['sort','Urutkan'],['sumj','Summing junction'],['orc','Atau'],['loop','Batas perulangan'],['annot','Anotasi']]],
 ['Panah & garis',[['arrowR','Panah kanan'],['arrowL','Panah kiri'],['arrowU','Panah atas'],['arrowD','Panah bawah'],['arrowLR','Panah dua arah'],['arrowUD','Panah atas-bawah'],['arrowQ','Panah empat arah'],['notched','Panah bertakik'],['uturn','Panah putar balik'],['bent','Panah belok'],['striped','Panah bergaris'],['step','Langkah'],['chevron','Chevron'],['homeplate','Pentagon panah'],['hline','Garis'],['vline','Garis vertikal'],['aline','Garis panah'],['dline','Garis panah dua arah'],['under','Garis bawah']]],
 ['UML & ER',[['umlClass','Kelas UML'],['erTable','Tabel ER'],['table','Tabel'],['list','Daftar'],['umlComp','Komponen'],['umlFrame','Frame UML'],['lifeline','Lifeline'],['actor','Aktor'],['stick','Aktor (stick)'],['initial','State awal'],['final','State akhir'],['bar','Fork / join']]],
 ['BPMN',[['bTask','Tugas'],['bUser','Tugas pengguna'],['bService','Tugas layanan'],['bSend','Tugas kirim'],['bReceive','Tugas terima'],['bScript','Tugas skrip'],['bRule','Aturan bisnis'],['bSub','Subproses'],['evStart','Event mulai'],['evStartMsg','Mulai (pesan)'],['evStartTimer','Mulai (timer)'],['evInter','Event antara'],['evInterMsg','Antara (pesan)'],['evInterTimer','Antara (timer)'],['evSignal','Sinyal'],['evEnd','Event selesai'],['evEndMsg','Selesai (pesan)'],['evEndErr','Selesai (error)'],['evEndTerm','Terminasi'],['gwX','Gateway XOR'],['gwP','Gateway paralel'],['gwO','Gateway inklusif'],['gwE','Gateway event'],['gwC','Gateway kompleks'],['gwN','Gateway'],['dataObj','Objek data'],['cylB','Penyimpanan data']]],
 ['Wadah',[['container','Kontainer'],['pool','Pool / lane'],['group','Grup']]],
 ['Mockup',[['uiBrowser','Browser'],['uiPhone','Ponsel'],['uiWin','Jendela'],['uiModal','Dialog'],['uiCard','Kartu UI'],['uiBtn','Tombol'],['uiInput','Input'],['uiText','Area teks'],['uiSearch','Pencarian'],['uiSelect','Dropdown'],['uiCheck','Centang'],['uiRadio','Radio'],['uiToggle','Sakelar'],['uiSlider','Slider'],['uiProgress','Progress'],['uiTabs','Tab'],['uiNav','Navigasi'],['uiAvatar','Avatar'],['uiImage','Gambar'],['uiLines','Paragraf'],['uiAlert','Alert'],['uiPager','Paginasi'],['uiVideo','Video'],['uiChart','Grafik'],['uiIconBtn','Tombol ikon'],['card2','Kartu orang'],['kpi','Kartu KPI']]],
 ['Ikon',Object.entries(ICN).map(([k,v])=>['i_'+k,v])]];
const SHNAME=Object.fromEntries(SHN.flatMap(([,a])=>a));

/* ---------- stencils + libraries ---------- */
const ST={},LIBS=[];
function LIB(id,name,desc,items){const ids=[];for(const[sid,nm,kind,shape,w,h,l,st,o]of items){if(ST[sid])console.warn('duplicate stencil id',sid);ST[sid]={id:sid,lib:id,name:nm,kind,shape:shape||undefined,w,h,...(l!=null?{l}:{}),...(st?{st}:{}),...(o||{})};ids.push(sid)}LIBS.push({id,name,desc,ids})}
const C={blue:['#e3f0ff','#2a6bb3'],green:['#e4f6ec','#1f7a4d'],amber:['#fff6cf','#a16207'],orange:['#ffe9e1','#c2410c'],pink:['#ffe4ef','#c0245c'],violet:['#efe8ff','#6b46c1'],slate:['#eef2f6','#475569'],teal:['#e2f6f5','#0f766e']};
const cs=(k,o)=>({fill:C[k][0],stroke:C[k][1],...(o||{})});
const icS=c=>({stroke:c});
LIB('umum','Umum','Bentuk paling sering dipakai, teks, garis, wadah, tabel',[
 ['g_text','Teks','text','none',120,40,'Teks',null,{k:'text label tulisan'}],
 ['g_head','Judul','text','none',260,46,'Judul',{fs:24,b:1,ff:'grotesk'},{k:'heading title'}],
 ['g_rect','Persegi panjang','shape','rect',120,60,'',null,{k:'rectangle box kotak'}],
 ['g_round','Persegi membulat','shape','round',120,60,'',null,{k:'rounded rectangle'}],
 ['g_square','Persegi','shape','rect',80,80,'',null,{k:'square'}],
 ['g_ellipse','Elips','shape','ellipse',120,80,'',null,{k:'ellipse oval'}],
 ['g_circle','Lingkaran','shape','ellipse',80,80,'',null,{k:'circle bulat'}],
 ['g_diamond','Belah ketupat','shape','diamond',100,100,'',null,{k:'rhombus diamond'}],
 ['g_tri','Segitiga','shape','triangle',90,80,'',null,{k:'triangle'}],
 ['g_hex','Segi enam','shape','hex',120,80,'',null,{k:'hexagon'}],
 ['g_para','Jajaran genjang','shape','para',120,60,'',null,{k:'parallelogram'}],
 ['g_trap','Trapesium','shape','trap',120,60,'',null,{k:'trapezoid'}],
 ['g_cyl','Silinder','shape','cyl',70,90,'',null,{k:'cylinder database'}],
 ['g_cloud','Awan','shape','cloud',130,80,'',null,{k:'cloud'}],
 ['g_doc','Dokumen','shape','doc',120,80,'',null,{k:'document'}],
 ['g_note','Catatan tempel','note','note',160,90,'Catatan',null,{k:'note sticky'}],
 ['g_callout','Balon teks','shape','callout',140,90,'',null,{k:'callout speech bubble'}],
 ['g_actor','Aktor','actor','stick',40,80,'Aktor',null,{k:'actor person stick figure'}],
 ['g_cube','Kubus','shape','cube',100,90,'',null,{k:'cube 3d box'}],
 ['g_step','Langkah','shape','step',120,60,'',null,{k:'step process arrow'}],
 ['g_card','Kartu','shape','card',90,110,'',null,{k:'card'}],
 ['g_tape','Pita','shape','tape',120,70,'',null,{k:'tape'}],
 ['g_folder','Map','shape','folder',120,90,'',null,{k:'folder'}],
 ['g_hline','Garis','shape','hline',160,20,'',null,{k:'line horizontal'}],
 ['g_dash','Garis putus-putus','shape','hline',160,20,'',{dash:'dash'},{k:'dashed line'}],
 ['g_aline','Garis panah','shape','aline',160,20,'',null,{k:'arrow line'}],
 ['g_dline','Garis panah dua arah','shape','dline',160,20,'',null,{k:'double arrow line'}],
 ['g_vline','Garis vertikal','shape','vline',20,160,'',null,{k:'vertical line'}],
 ['g_container','Kontainer','group','container',320,200,'Kontainer',null,{k:'container swimlane'}],
 ['g_group','Grup / batas','group','group',320,200,'Grup',null,{k:'group boundary'}],
 ['g_table','Tabel','shape','table',260,90,'Kolom A | Kolom B | Kolom C\n1 | 2 | 3\n4 | 5 | 6',null,{k:'table grid'}],
 ['g_list','Daftar','shape','list',180,110,'Daftar\nItem pertama\nItem kedua\nItem ketiga',null,{k:'list'}],
 ['g_img','Gambar…','image','img',160,120,'',null,{k:'image picture foto',act:'img'}],
 ['g_link','Tautan','text','none',110,30,'Tautan',{tc:'#2563eb',u:1},{k:'link hyperlink'}]]);
LIB('dasar','Bentuk dasar','Poligon, bintang, balon, bentuk ganda',[
 ['b_pent','Segi lima','shape','pent',90,86,''],['b_hept','Segi tujuh','shape','hept',90,90,''],['b_oct','Segi delapan','shape','oct',90,90,'',null,{k:'octagon stop'}],
 ['b_rtri','Segitiga siku','shape','rtri',90,80,'',null,{k:'right triangle'}],['b_star4','Bintang 4','shape','star4',80,80,'',null,{k:'star'}],['b_star5','Bintang 5','shape','star5',86,82,'',null,{k:'star'}],['b_star6','Bintang 6','shape','star6',86,86,'',null,{k:'star'}],
 ['b_cross','Plus','shape','cross',80,80,'',null,{k:'plus cross'}],['b_donut','Donat','shape','donut',90,90,'',null,{k:'donut ring'}],['b_halfc','Setengah lingkaran','shape','halfc',100,50,''],
 ['b_frame','Bingkai','shape','frame',110,90,'',null,{k:'frame'}],['b_lshape','Bentuk L','shape','lshape',90,90,''],['b_tee','Bentuk T','shape','tee',90,90,''],
 ['b_heart','Hati','shape','heart',90,80,'',cs('pink'),{k:'heart love'}],['b_moon','Bulan sabit','shape','moon',70,90,''],['b_bolt','Petir','shape','bolt',60,90,'',cs('amber'),{k:'lightning'}],
 ['b_banner','Spanduk','shape','banner',160,70,'',null,{k:'banner ribbon'}],['b_tag','Label harga','shape','tag',120,60,'',null,{k:'tag label'}],['b_pill','Kapsul','shape','pill',130,50,'',null,{k:'pill capsule'}],
 ['b_drect','Persegi ganda','shape','drect',120,70,'',null,{k:'double rectangle'}],['b_dellipse','Elips ganda','shape','dellipse',120,80,''],['b_ddiamond','Belah ketupat ganda','shape','ddiamond',110,90,''],
 ['b_chev','Chevron','shape','chevron',120,60,'',null,{k:'chevron'}],['b_home','Pentagon panah','shape','homeplate',120,60,''],
 ['b_thought','Balon pikiran','shape','thought',140,100,'',null,{k:'thought bubble'}],['b_callR','Balon membulat','shape','calloutR',150,90,'',null,{k:'speech bubble'}],
 ['b_funnel','Corong','shape','funnel',100,100,'',null,{k:'funnel'}],['b_pyr','Piramida','shape','pyramid',120,100,'',null,{k:'pyramid'}],['b_shield','Perisai','shape','shield',80,96,'',null,{k:'shield'}],
 ['b_hcyl','Silinder mendatar','shape','hcyl',130,60,''],['b_mdoc','Dokumen bertumpuk','shape','mdoc',130,90,''],['b_under','Teks bergaris bawah','shape','under',150,36,'Teks bergaris']]);
LIB('panah','Panah','Panah blok dan garis berpanah',[
 ['a_r','Panah kanan','shape','arrowR',120,60,'',null,{k:'arrow right'}],['a_l','Panah kiri','shape','arrowL',120,60,'',null,{k:'arrow left'}],['a_u','Panah atas','shape','arrowU',60,120,'',null,{k:'arrow up'}],['a_d','Panah bawah','shape','arrowD',60,120,'',null,{k:'arrow down'}],
 ['a_lr','Panah dua arah','shape','arrowLR',140,60,''],['a_ud','Panah atas-bawah','shape','arrowUD',60,140,''],['a_q','Panah empat arah','shape','arrowQ',100,100,''],['a_notch','Panah bertakik','shape','notched',130,60,''],
 ['a_uturn','Panah putar balik','shape','uturn',100,100,'',null,{k:'u-turn'}],['a_bent','Panah belok','shape','bent',100,90,''],['a_strip','Panah bergaris','shape','striped',130,60,''],['a_step','Langkah proses','shape','step',140,56,''],
 ['a_dash','Panah putus-putus','shape','aline',160,20,'',{dash:'dash'}],['a_dot','Panah titik-titik','shape','aline',160,20,'',{dash:'dot'}]]);
LIB('flow','Flowchart','Simbol flowchart standar ANSI/ISO',[
 ['f_start','Terminator: mulai','start','pill',140,50,'Mulai',null,{k:'start terminator begin'}],['f_end','Terminator: selesai','end','pill',140,50,'Selesai',null,{k:'end stop terminator'}],
 ['f_proc','Proses','process','rect',140,60,'Proses',null,{k:'process step'}],['f_dec','Keputusan','decision','diamond',140,90,'Keputusan?',null,{k:'decision if condition'}],
 ['f_io','Data (input/output)','io','para',150,60,'Data',null,{k:'data input output'}],['f_doc','Dokumen','document','doc',140,70,'Dokumen',null,{k:'document'}],['f_mdoc','Multi dokumen','document','mdoc',150,80,'Dokumen',null,{k:'multiple documents'}],
 ['f_pre','Proses terdefinisi','process','process',150,60,'Subrutin',null,{k:'predefined process subroutine'}],['f_istore','Penyimpanan internal','io','istore',110,80,'Memori',null,{k:'internal storage'}],
 ['f_minput','Input manual','io','minput',140,60,'Input manual',null,{k:'manual input'}],['f_mop','Operasi manual','process','mop',140,60,'Operasi manual',null,{k:'manual operation'}],
 ['f_prep','Persiapan','process','hex',150,60,'Persiapan',null,{k:'preparation'}],['f_delay','Tunda','process','delay',120,60,'Tunda',null,{k:'delay wait'}],
 ['f_disp','Tampilan','io','display',140,60,'Tampilan',null,{k:'display'}],['f_stored','Data tersimpan','io','stored',140,60,'Data tersimpan',null,{k:'stored data'}],
 ['f_db','Basis data','io','cyl',80,90,'Database',null,{k:'database'}],['f_seq','Data berurutan','io','seqdata',80,80,'',null,{k:'sequential data'}],
 ['f_card','Kartu berlubang','io','card',110,70,'Kartu',null,{k:'punched card'}],['f_tape','Pita berlubang','io','tape',130,70,'Pita',null,{k:'punched tape'}],
 ['f_loop','Batas perulangan','process','loop',140,60,'Ulangi',null,{k:'loop limit'}],['f_conn','Konektor','shape','ellipse',50,50,'A',null,{k:'connector on-page'}],
 ['f_off','Konektor antarhalaman','shape','offpage',60,60,'1',null,{k:'off-page connector'}],['f_merge','Gabung','shape','merge',70,60,'',null,{k:'merge'}],['f_extract','Ekstrak','shape','triangle',70,60,'',null,{k:'extract'}],
 ['f_collate','Collate','shape','collate',60,70,'',null,{k:'collate'}],['f_sort','Urutkan','shape','sort',70,70,'',null,{k:'sort'}],['f_sum','Summing junction','shape','sumj',50,50,'',null,{k:'summing junction'}],
 ['f_or','Atau','shape','orc',50,50,'',null,{k:'or'}],['f_annot','Anotasi','note','annot',140,60,'Anotasi',{fill:'none',stroke:'#475569'},{k:'annotation comment'}]]);
LIB('arch','Arsitektur sistem','Komponen semantik dengan properti, validasi, dan ekspor kode',[
 ['k_actor','Pengguna / aktor','actor',null,70,96,'Pengguna',null,{k:'user actor'}],['k_client','Aplikasi klien','client',null,150,64,'Aplikasi Klien',null,{k:'client app frontend web mobile'}],
 ['k_gw','API Gateway','gateway',null,160,64,'API Gateway',null,{k:'gateway api'}],['k_svc','Service','service',null,170,70,'Service',null,{k:'service microservice backend'}],
 ['k_db','Database','database',null,140,88,'Database',null,{k:'database sql'}],['k_cache','Cache','cache',null,120,72,'Cache',null,{k:'cache redis'}],
 ['k_queue','Message queue','queue',null,160,60,'Message Queue',null,{k:'queue kafka rabbitmq'}],['k_store','Object storage','storage',null,140,70,'Object Storage',null,{k:'storage s3 bucket'}],
 ['k_auth','Identity provider','auth',null,160,76,'Identity Provider',null,{k:'auth identity oauth sso'}],['k_ext','Sistem eksternal','external',null,170,92,'Sistem Eksternal',null,{k:'external third party'}],
 ['k_mon','Observability','monitor',null,160,64,'Observability',null,{k:'monitoring logging'}],['k_bound','Batas sistem','group','group',560,260,'Batas sistem',null,{k:'boundary group'}]]);
LIB('er','Entity relation','Tabel ER (crow\'s foot) dan notasi Chen',[
 ['e_table','Tabel entitas','entity','erTable',200,140,'pelanggan\nPK id INT\nnama VARCHAR(100)\nemail VARCHAR(120)\ndibuat_pada TIMESTAMP',null,{k:'table entity erd'}],
 ['e_table2','Tabel dengan FK','entity','erTable',200,140,'pesanan\nPK id INT\nFK pelanggan_id INT\ntotal DECIMAL(12,2)\nstatus VARCHAR(20)',null,{k:'table foreign key'}],
 ['e_jtable','Tabel penghubung','entity','erTable',200,90,'produk_kategori\nPK,FK produk_id INT\nPK,FK kategori_id INT',cs('violet'),{k:'junction many to many'}],
 ['e_ent','Entitas (Chen)','entity','rect',140,60,'Pelanggan',null,{k:'entity chen'}],['e_weak','Entitas lemah','entity','drect',150,64,'Detail Pesanan',null,{k:'weak entity'}],
 ['e_attr','Atribut','erattr','ellipse',110,50,'nama',null,{k:'attribute'}],['e_key','Atribut kunci','erattr','ellipse',110,50,'id',{u:1},{k:'key attribute primary'}],
 ['e_multi','Atribut multinilai','erattr','dellipse',120,54,'telepon',null,{k:'multivalued attribute'}],['e_der','Atribut turunan','erattr','ellipse',110,50,'umur',{dash:'dash'},{k:'derived attribute'}],
 ['e_rel','Relasi','errel','diamond',130,70,'memesan',null,{k:'relationship'}],['e_irel','Relasi identifikasi','errel','ddiamond',140,76,'memiliki',null,{k:'identifying relationship'}],
 ['e_grid','Tabel data','shape','table',280,90,'id | nama | email\n1 | Ana | ana@contoh.id\n2 | Budi | budi@contoh.id',null,{k:'data table grid'}]]);
LIB('uml','UML','Kelas, use case, sequence, state, komponen, deployment',[
 ['u_class','Kelas','class','umlClass',180,120,'Pelanggan\n--\n- id: int\n- nama: String\n--\n+ daftar(): void\n+ ubahEmail(e: String): void',null,{k:'class'}],
 ['u_iface','Antarmuka','class','umlClass',200,80,'«interface»\nPembayaran\n--\n+ bayar(jumlah: double): boolean',null,{k:'interface',p:{stereotype:'interface'}}],
 ['u_abs','Kelas abstrak','class','umlClass',180,100,'«abstract»\nBentuk\n--\n# warna: String\n--\n+ luas(): double',null,{k:'abstract class',p:{stereotype:'abstract'}}],
 ['u_enum','Enumerasi','class','umlClass',180,110,'«enumeration»\nStatusPesanan\n--\nBARU\nDIPROSES\nSELESAI',null,{k:'enum enumeration',p:{stereotype:'enumeration'}}],
 ['u_obj','Objek','class','rect',160,56,'p1 : Pelanggan',{u:1},{k:'object instance'}],['u_pkg','Paket','package','folder',180,110,'paket',null,{k:'package'}],
 ['u_comp','Komponen','component','umlComp',170,70,'Komponen',null,{k:'component'}],['u_node','Node deployment','unode','cube',170,100,'Server Aplikasi',null,{k:'node deployment'}],
 ['u_actor','Aktor','actor','stick',40,80,'Aktor',null,{k:'actor'}],['u_uc','Use case','usecase','ellipse',160,70,'Use case',null,{k:'use case'}],
 ['u_sys','Batas sistem','group','container',360,300,'Sistem',{stroke:'#6b46c1'},{k:'system boundary'}],['u_frame','Frame / fragmen','group','umlFrame',360,200,'alt',{stroke:'#6b46c1'},{k:'frame fragment alt loop opt'}],
 ['u_life','Lifeline','lifeline','lifeline',120,380,':Objek',null,{k:'lifeline sequence'}],['u_act','Batang aktivasi','shape','rect',16,80,'',cs('violet'),{k:'activation bar'}],
 ['u_init','State awal','start','initial',30,30,'',{fill:'#06222e',stroke:'#06222e'},{k:'initial state'}],['u_final','State akhir','end','final',32,32,'',{fill:'#ffffff',stroke:'#06222e'},{k:'final state'}],
 ['u_state','State','state','round',150,60,'State',null,{k:'state'}],['u_choice','Pilihan','decision','diamond',40,40,'',cs('violet'),{k:'choice'}],
 ['u_fork','Fork / join','shape','bar',120,8,'',{fill:'#06222e',stroke:'#06222e'},{k:'fork join bar'}],['u_note','Catatan UML','note','note',160,80,'Catatan',null,{k:'note comment'}]]);
const EVS={fill:'#ffffff',stroke:'#15803d'},EVI={fill:'#ffffff',stroke:'#a16207'},EVE={fill:'#ffffff',stroke:'#be123c'};
LIB('bpmn','BPMN 2.0','Event, aktivitas, gateway, data, pool dan lane',[
 ['p_start','Event mulai','event','evStart',48,48,'',EVS,{k:'start event'}],['p_startM','Mulai (pesan)','event','evStartMsg',48,48,'',EVS,{k:'message start'}],['p_startT','Mulai (timer)','event','evStartTimer',48,48,'',EVS,{k:'timer start'}],
 ['p_inter','Event antara','event','evInter',48,48,'',EVI,{k:'intermediate event'}],['p_interM','Antara (pesan)','event','evInterMsg',48,48,'',EVI,{k:'message intermediate'}],['p_interT','Antara (timer)','event','evInterTimer',48,48,'',EVI,{k:'timer intermediate'}],
 ['p_signal','Sinyal','event','evSignal',48,48,'',EVI,{k:'signal'}],['p_end','Event selesai','event','evEnd',48,48,'',EVE,{k:'end event'}],['p_endM','Selesai (pesan)','event','evEndMsg',48,48,'',EVE,{k:'message end'}],
 ['p_endE','Selesai (error)','event','evEndErr',48,48,'',EVE,{k:'error end'}],['p_endT','Terminasi','event','evEndTerm',48,48,'',EVE,{k:'terminate'}],
 ['p_task','Tugas','task','bTask',150,70,'Tugas',null,{k:'task activity'}],['p_user','Tugas pengguna','task','bUser',150,70,'Tugas pengguna',null,{k:'user task'}],['p_svc','Tugas layanan','task','bService',150,70,'Tugas layanan',null,{k:'service task'}],
 ['p_send','Tugas kirim','task','bSend',150,70,'Kirim',null,{k:'send task'}],['p_recv','Tugas terima','task','bReceive',150,70,'Terima',null,{k:'receive task'}],['p_script','Tugas skrip','task','bScript',150,70,'Skrip',null,{k:'script task'}],
 ['p_rule','Aturan bisnis','task','bRule',150,70,'Aturan bisnis',null,{k:'business rule task'}],['p_sub','Subproses','task','bSub',160,80,'Subproses',null,{k:'subprocess'}],
 ['p_gwX','Gateway eksklusif (XOR)','decision','gwX',56,56,'',null,{k:'exclusive gateway xor'}],['p_gwP','Gateway paralel (AND)','decision','gwP',56,56,'',null,{k:'parallel gateway and'}],
 ['p_gwO','Gateway inklusif (OR)','decision','gwO',56,56,'',null,{k:'inclusive gateway or'}],['p_gwE','Gateway berbasis event','decision','gwE',56,56,'',null,{k:'event based gateway'}],['p_gwC','Gateway kompleks','decision','gwC',56,56,'',null,{k:'complex gateway'}],
 ['p_data','Objek data','dataobj','dataObj',46,58,'',null,{k:'data object'}],['p_store','Penyimpanan data','dataobj','cylB',60,60,'Data store',null,{k:'data store'}],
 ['p_pool','Pool','group','pool',760,200,'Pool',{stroke:'#1e5aa8'},{k:'pool'}],['p_lane','Lane','group','pool',720,160,'Lane',{stroke:'#7da1b3'},{k:'lane swimlane'}],
 ['p_group','Grup','group','group',260,180,'',null,{k:'group'}],['p_annot','Anotasi teks','note','annot',140,60,'Anotasi',{fill:'none',stroke:'#475569'},{k:'text annotation'}]]);
const NET=[['router','Router'],['switch','Switch'],['firewall','Firewall'],['server','Server'],['rack','Rak server'],['desktop','Komputer'],['laptop','Laptop'],['phone','Ponsel'],['tablet','Tablet'],['wifi','Access point'],['printer','Printer'],['storage','Penyimpanan (NAS)'],['lb','Load balancer'],['globe','Internet'],['wan','WAN / MPLS'],['iot','Perangkat IoT'],['cam','Kamera CCTV'],['lock','VPN'],['net','Topologi']];
LIB('net','Jaringan','Perangkat jaringan, endpoint, zona',[
 ...NET.map(([k,n])=>['n_'+k,n,'netdev','i_'+k,60,60,n,k==='firewall'?icS('#c2410c'):k==='lock'?icS('#0f766e'):null,{k:k+' network jaringan'}]),
 ['n_user','Pengguna','actor','i_user',60,60,'Pengguna',icS('#06222e'),{k:'user'}],['n_users','Grup pengguna','actor','i_users',60,60,'Pengguna',icS('#06222e'),{k:'users group'}],
 ['n_cloud','Awan internet','external','cloud',160,90,'Internet',null,{k:'internet cloud'}],['n_zone','Zona jaringan','group','group',400,260,'DMZ',{stroke:'#c2410c'},{k:'zone vlan dmz subnet'}]]);
const CLD=[['vm','Mesin virtual'],['container','Container'],['cluster','Klaster Kubernetes'],['func','Fungsi serverless'],['api','API terkelola'],['cdn','CDN'],['dns','DNS'],['lb','Load balancer'],['bucket','Object storage'],['storage','Database terkelola'],['dwh','Data warehouse'],['queue','Antrean pesan'],['bolt','Event bus'],['chip','Compute'],['ai','Layanan AI / ML'],['monitor','Monitoring'],['chart','Analitik'],['key','Secrets / KMS'],['shieldu','IAM'],['bell','Notifikasi'],['mail','Layanan email'],['code','Repositori kode'],['cicd','Pipeline CI/CD'],['cloud','Cloud']];
LIB('cloud','Cloud & DevOps','Layanan cloud generik, region, VPC',[
 ...CLD.map(([k,n],i)=>['c_'+k,n,'cloudsvc','i_'+k,60,60,n,icS(['#c2410c','#2a6bb3','#1f7a4d','#6b46c1','#c0245c','#0f766e'][i%6]),{k:k+' cloud aws gcp azure'}]),
 ['c_region','Region / VPC','group','group',480,300,'VPC',{stroke:'#c2410c'},{k:'region vpc'}],['c_az','Availability zone','group','container',240,220,'Zona A',{stroke:'#2a6bb3',fill:'#f4f9ff'},{k:'availability zone subnet'}]]);
const UIB={fill:'#2563eb',stroke:'#2563eb',tc:'#ffffff'};
LIB('ui','Mockup UI','Wireframe web dan mobile: jendela, form, kontrol',[
 ['m_browser','Jendela browser','ui','uiBrowser',480,320,'https://contoh.id',{stroke:'#94a3b8'},{k:'browser window web'}],['m_phone','Bingkai ponsel','ui','uiPhone',230,440,'',{stroke:'#334155',fill:'#ffffff'},{k:'phone mobile frame'}],
 ['m_win','Jendela aplikasi','ui','uiWin',420,280,'Aplikasi',null,{k:'window desktop app'}],['m_modal','Dialog','ui','uiModal',320,190,'Konfirmasi\nApakah Anda yakin ingin melanjutkan?',null,{k:'modal dialog popup'}],
 ['m_card','Kartu','ui','uiCard',220,140,'Judul kartu\nDeskripsi singkat isi kartu.',null,{k:'card'}],['m_nav','Bilah navigasi','ui','uiNav',480,48,'Logo | Beranda | Produk | Kontak',null,{k:'navbar header menu'}],
 ['m_tabs','Tab','ui','uiTabs',320,40,'Ringkasan | Detail | Riwayat',{fill:'none'},{k:'tabs'}],['m_btn','Tombol','ui','uiBtn',120,40,'Simpan',UIB,{k:'button primary'}],
 ['m_btn2','Tombol sekunder','ui','uiBtn',120,40,'Batal',null,{k:'button secondary'}],['m_input','Kolom input','ui','uiInput',220,40,'Email',{tc:'#64748b'},{k:'input text field'}],
 ['m_pass','Kolom kata sandi','ui','uiInput',220,40,'••••••••',{tc:'#64748b'},{k:'password field'}],['m_text','Area teks','ui','uiText',240,100,'Tulis pesan…',{tc:'#64748b'},{k:'textarea'}],
 ['m_search','Kolom pencarian','ui','uiSearch',240,40,'Cari…',{tc:'#64748b'},{k:'search'}],['m_select','Dropdown','ui','uiSelect',200,40,'Pilih opsi',null,{k:'select dropdown combo'}],
 ['m_check','Kotak centang','ui','uiCheck',160,24,'Ingat saya',{stroke:'#2563eb'},{k:'checkbox'}],['m_radio','Tombol radio','ui','uiRadio',160,24,'Opsi A',{stroke:'#2563eb'},{k:'radio'}],
 ['m_toggle','Sakelar','ui','uiToggle',160,28,'Notifikasi',{stroke:'#2563eb'},{k:'toggle switch'}],['m_slider','Slider','ui','uiSlider',200,24,'',{stroke:'#2563eb'},{k:'slider range'}],
 ['m_prog','Progress bar','ui','uiProgress',200,20,'65%',{stroke:'#2563eb',fill:'#e2e8f0'},{k:'progress bar'}],['m_avatar','Avatar','ui','uiAvatar',56,56,'',{fill:'#e2e8f0',stroke:'#94a3b8'},{k:'avatar profile'}],
 ['m_img','Placeholder gambar','ui','uiImage',200,130,'',{fill:'#f1f5f9'},{k:'image placeholder'}],['m_lines','Paragraf','ui','uiLines',220,70,'',{stroke:'#64748b'},{k:'paragraph text lines'}],
 ['m_alert','Notifikasi / alert','ui','uiAlert',300,48,'Data berhasil disimpan',{fill:'#ecfdf3',stroke:'#16a34a'},{k:'alert toast notification'}],['m_pager','Paginasi','ui','uiPager',200,36,'‹ 1 2 3 ›',{stroke:'#2563eb'},{k:'pagination'}],
 ['m_video','Pemutar video','ui','uiVideo',280,160,'',{fill:'#0f172a',stroke:'#0f172a'},{k:'video player'}],['m_chart','Grafik batang','ui','uiChart',240,150,'',{stroke:'#2563eb'},{k:'chart bar graph'}],
 ['m_fab','Tombol ikon','ui','uiIconBtn',48,48,'',UIB,{k:'fab icon button'}],['m_h1','Judul halaman','text','none',260,40,'Judul Halaman',{fs:22,b:1},{k:'heading h1'}],
 ['m_link','Tautan','text','none',110,24,'Lupa sandi?',{tc:'#2563eb',u:1},{k:'link'}],['m_table','Tabel data','ui','table',300,90,'Nama | Status | Aksi\nAna | Aktif | Ubah\nBudi | Nonaktif | Ubah',null,{k:'data table'}],
 ['m_kpi','Kartu KPI','ui','kpi',200,110,'Pendapatan\nRp 128 jt\n+12% dari bulan lalu',null,{k:'kpi metric stat card'}]]);
const BIZ=[['target','Target','#c0245c'],['idea','Ide','#a16207'],['money','Keuangan','#1f7a4d'],['cart','Penjualan','#2a6bb3'],['trophy','Pencapaian','#a16207'],['flag','Tujuan','#c0245c'],['cal','Jadwal','#2a6bb3'],['chat','Diskusi','#6b46c1'],['person','Orang','#06222e'],['users','Tim','#06222e'],['home','Kantor','#475569'],['gear','Operasional','#475569'],['clock','Waktu','#0f766e'],['doc','Dokumen','#475569'],['folder','Arsip','#a16207'],['search','Riset','#2a6bb3'],['shield','Keamanan','#0f766e'],['mail','Email','#2a6bb3'],['chart','Analitik','#1f7a4d'],['globe','Global','#2a6bb3']];
LIB('bisnis','Bisnis & organisasi','Bagan organisasi, strategi, timeline, KPI, ikon',[
 ['o_person','Kartu orang','person','card2',180,70,'Nama Lengkap\nJabatan',null,{k:'person org chart employee'}],['o_head','Kartu pimpinan','person','card2',200,76,'Nama Pimpinan\nDirektur Utama',{stroke:'#c0245c'},{k:'leader ceo director'}],
 ['o_unit','Unit / divisi','unit','round',170,60,'Divisi',null,{k:'unit department division'}],['o_kpi','Kartu KPI','shape','kpi',200,110,'Kepuasan pelanggan\n4,6 / 5\n+0,3 vs kuartal lalu',null,{k:'kpi metric'}],
 ['o_swot','Kuadran','group','container',260,200,'Kekuatan (S)',cs('green'),{k:'swot quadrant'}],['o_funnel','Corong penjualan','shape','funnel',120,120,'',cs('blue'),{k:'funnel sales'}],
 ['o_pyr','Piramida hierarki','shape','pyramid',140,120,'',cs('amber'),{k:'pyramid hierarchy'}],['o_step','Tahap (chevron)','shape','chevron',140,56,'Tahap 1',cs('blue'),{k:'stage phase step'}],
 ['o_mile','Milestone','shape','diamond',28,28,'Milestone',{lp:'below',fill:'#ff2e7e',stroke:'#ff2e7e'},{k:'milestone'}],['o_bar','Bar timeline','shape','round',200,30,'Fase',{fill:'#dbeafe',stroke:'#2563eb'},{k:'timeline gantt bar'}],
 ['o_call','Sorotan','shape','calloutR',160,90,'Insight utama',cs('pink'),{k:'callout highlight'}],
 ...BIZ.map(([k,n,c])=>['oi_'+k,n,'shape','i_'+k,56,56,n,icS(c),{k:k+' icon ikon'}])]);
const STK=(id,n,f,s)=>[id,n,'note','rect',140,120,'Tulis ide…',{fill:f,stroke:s,shadow:1,ff:'hand',fs:20,ta:'c'},{k:'sticky note post-it'}];
LIB('mind','Mind map & brainstorming','Topik, cabang, sticky note',[
 ['mm_center','Ide utama','topic','ellipse',180,90,'Ide utama',{fill:'#06222e',stroke:'#06222e',tc:'#ffffff',fs:16,b:1},{k:'central topic root'}],
 ['mm_main','Topik (merah muda)','topic','pill',150,46,'Topik',cs('pink'),{k:'topic'}],['mm_main2','Topik (biru)','topic','pill',150,46,'Topik',cs('blue'),{k:'topic'}],
 ['mm_main3','Topik (hijau)','topic','pill',150,46,'Topik',cs('green'),{k:'topic'}],['mm_main4','Topik (kuning)','topic','pill',150,46,'Topik',cs('amber'),{k:'topic'}],
 ['mm_sub','Subtopik','topic','under',130,32,'Subtopik',{fill:'none',stroke:'#c0245c'},{k:'subtopic branch'}],['mm_cloud','Gagasan (awan)','topic','cloud',150,90,'Gagasan',cs('violet'),{k:'idea cloud'}],
 STK('mm_sy','Sticky kuning','#fff6a6','#e0c341'),STK('mm_sp','Sticky merah muda','#ffd6e7','#e58bb3'),STK('mm_sb','Sticky biru','#d6ecff','#7fb2e0'),
 STK('mm_sg','Sticky hijau','#d9f7e3','#79c795'),STK('mm_so','Sticky oranye','#ffe3c7','#eaa063'),
 ['mm_num','Penanda nomor','shape','ellipse',36,36,'1',{fill:'#ff2e7e',stroke:'#ff2e7e',tc:'#ffffff',b:1},{k:'number badge'}]]);
for(const s of Object.values(ST)){const K=KINDS[s.kind];s.kw=[s.name,s.k||'',K?K.n:'',s.shape||'',s.shape&&SHNAME[s.shape]||'',LIBS.find(l=>l.id===s.lib).name].join(' ').toLowerCase()}
const STN=Object.keys(ST).length;
const KSTENCIL={actor:'k_actor',client:'k_client',gateway:'k_gw',service:'k_svc',database:'k_db',cache:'k_cache',queue:'k_queue',storage:'k_store',auth:'k_auth',external:'k_ext',monitor:'k_mon',start:'f_start',end:'f_end',process:'f_proc',decision:'f_dec',io:'f_io',document:'f_doc',task:'p_task',event:'p_start',dataobj:'p_data',entity:'e_table',erattr:'e_attr',errel:'e_rel',class:'u_class',usecase:'u_uc',component:'u_comp',package:'u_pkg',lifeline:'u_life',state:'u_state',unode:'u_node',netdev:'n_router',cloudsvc:'c_vm',person:'o_person',unit:'o_unit',topic:'mm_main',ui:'m_btn',shape:'g_rect',image:'g_img',group:'g_group',note:'g_note',text:'g_text'};
const QS=[['#ffffff','#06222e','#06222e'],['#e3f0ff','#2a6bb3','#06222e'],['#e4f6ec','#1f7a4d','#06222e'],['#fff6cf','#a16207','#06222e'],['#ffe9e1','#c2410c','#06222e'],['#ffe4ef','#c0245c','#06222e'],
 ['#efe8ff','#6b46c1','#06222e'],['#eef2f6','#475569','#06222e'],['#2a6bb3','#2a6bb3','#ffffff'],['#1f7a4d','#1f7a4d','#ffffff'],['#c0245c','#c0245c','#ffffff'],['#06222e','#06222e','#ffffff']];
