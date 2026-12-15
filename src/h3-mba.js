/* ===================== H3. management, business, corporate & government templates ===================== */
TCAT.push(['strat','Strategi & MBA'],['mkt','Pemasaran & pelanggan'],['ops','Operasi, mutu & proyek'],['hr','SDM & perubahan'],['corp','Korporasi, BUMN & tata kelola'],['gov','Pemerintahan & ASN'],['adm','Administrasi perkantoran']);
const MPAL=['blue','green','amber','pink','violet','teal','orange','slate'];
const MDARK={fill:'#06222e',stroke:'#06222e',tc:'#ffffff',b:1};
const MSUB={fs:13,tc:'#5a7886'};
const mNL=s=>String(s).replace(/\s*\|\s*/g,'\n');
function mHead(b,w,title,sub){b.t('tt',40,0,w,40,title,TITLE);if(sub)b.t('st',40,42,w,24,sub,MSUB);return sub?92:68}

/* labelled boxes with bullet text: [label, x, y, w, h, colour, text] relative to the content origin */
function mBlocks(title,sub,B,o={}){const b=TB(),y0=mHead(b,o.tw||900,title,sub);
 B.forEach(([l,x,y,w,h,c,t],i)=>{const id='k'+i;b.n(id,'o_swot',40+x,y0+y,l,{w,h,st:cs(c,{fs:o.fs||14,b:1})});if(t)b.t(id+'t',52+x,y0+y+42,w-24,h-52,t,{fs:o.bfs||13})});return b}

/* equal cells in a grid, optional axis titles and row/column labels */
function mGrid(title,sub,cols,cw,ch,cells,ax){const b=TB(),G0=16;let y0=mHead(b,Math.max(560,cols*(cw+G0)),title,sub);const x0=ax?130:40;if(ax&&ax.top)y0+=34;
 const rows=Math.ceil(cells.length/cols),W=cols*(cw+G0)-G0,H=rows*(ch+G0)-G0;
 cells.forEach(([l,c,t],i)=>{const x=x0+(i%cols)*(cw+G0),y=y0+Math.floor(i/cols)*(ch+G0);b.n('g'+i,'o_swot',x,y,l,{w:cw,h:ch,st:cs(c,{fs:14,b:1})});if(t)b.t('g'+i+'t',x+14,y+42,cw-28,ch-50,t,{fs:13})});
 if(ax){const rot=(id,cx,cy,w,l,st)=>{b.t(id,cx-w/2,cy-14,w,28,l,{ta:'c',va:'m',...st});b.get(id).rot=270};
  if(ax.y)rot('ay',x0-92,y0+H/2,Math.min(H,320),ax.y,{b:1,fs:14});
  (ax.yl||[]).forEach((l,i)=>rot('yl'+i,x0-44,y0+i*(ch+G0)+ch/2,ch,l,{fs:13,tc:'#5a7886'}));
  (ax.xl||[]).forEach((l,i)=>b.t('xl'+i,x0+i*(cw+G0),ax.top?y0-32:y0+H+8,cw,26,l,{ta:'c',fs:13,tc:'#5a7886'}));
  if(ax.x)b.t('ax',x0,y0+H+(ax.top?10:38),W,28,ax.x,{ta:'c',b:1,fs:14})}
 return b}

/* table built from cells so text wraps; rows[0] is the header */
function mTab(title,sub,cw,rows,o={}){const b=TB(),W=cw.reduce((a,c)=>a+c,0);let y=mHead(b,Math.max(600,W),title,sub);
 rows.forEach((r,i)=>{const hd=i===0,ln=Math.max(...r.map((t,j)=>mNL(t).split('\n').reduce((s,p)=>s+Math.max(1,Math.ceil(p.length*7.1/(cw[j]-22))),0))),h=Math.max(hd?40:46,ln*18+20);let x=40;
  r.forEach((t,j)=>{const fc=o.fc&&o.fc(i,j,t),first=j===0&&o.first!==false;
   b.n(`c${i}_${j}`,'g_rect',x,y,mNL(t),{w:cw[j],h,st:hd?{...MDARK,fs:13}:{fill:fc?fc[0]:first?'#eef2f6':'#ffffff',stroke:fc?fc[1]:'#c7d6dd',fs:13,ta:first||!o.center?'l':'c',b:first?1:0}});x+=cw[j]});y+=h});
 if(o.note)b.n('nt','g_note',40,y+20,o.note,{w:Math.min(W,780),h:72});return b.done()}

/* chevron stages with a description under each */
function mChev(title,sub,S,o={}){const b=TB(),per=o.per||S.length,W=o.w||190,y0=mHead(b,900,title,sub);
 S.forEach(([l,d],i)=>{const r=Math.floor(i/per),c=i%per,x=40+c*W,y=y0+r*(o.rh||250);b.n('c'+i,'o_step',x,y,mNL(l),{w:W,h:o.ch||66,st:cs(o.colour?o.colour(i):MPAL[i%MPAL.length],{b:1,fs:o.fs||13})});if(d)b.t('d'+i,x+12,y+(o.ch||66)+12,W-30,o.dh||150,mNL(d),{fs:12.5})});return b}

/* stages placed on a circle and linked in order */
function mCycle(title,sub,S,centre,o={}){const b=TB(),n=S.length,R=o.r||230,W=o.w||180,H=o.h||74,rx=R+(n>6?150:20),ry=R+(n>6?40:0),y0=mHead(b,900,title,sub),cx=40+W/2+rx,cy=y0+H/2+ry+10;
 S.forEach((l,i)=>{const a=-Math.PI/2+i*2*Math.PI/n;b.n('y'+i,'g_round',Math.round(cx+rx*Math.cos(a)-W/2),Math.round(cy+ry*Math.sin(a)-H/2),mNL(l),{w:W,h:H,st:cs(MPAL[i%MPAL.length],{b:1,fs:13})})});
 S.forEach((_,i)=>b.e('y'+i,'y'+((i+1)%n),{ro:'curved',w:2}));
 if(centre)b.n('ctr','g_circle',cx-85,cy-85,mNL(centre),{w:170,h:170,st:{...MDARK,fs:14}});return b}

/* hierarchy from an indented outline (two spaces per level, "|" = new line) */
function mTree(title,txt,o={}){const b=TB(),st=[],info=[];let k=0;
 const mk=(id,d,lab,w)=>{const c=(o.cols||MPAL)[Math.min(d,(o.cols||MPAL).length-1)],sty=d===0?{...MDARK,fs:14}:cs(c,{fs:13,b:d===1?1:0});b.n(id,o.unit?'o_unit':'g_round',0,0,lab,{w,h:o.h||64,st:sty})};
 txt.split('\n').filter(l=>l.trim()).forEach(l=>{const d=Math.floor(l.match(/^ */)[0].length/2),lab=mNL(l.trim()),id='t'+(k++);
  while(st.length&&st[st.length-1].d>=d)st.pop();const p=st.length?st[st.length-1].id:null;info.push({id,d,lab,p});st.push({id,d})});
 const W=o.w||180,H=o.h||64;
 if(!o.stack){info.forEach(x=>{mk(x.id,x.d,x.lab,W);if(x.p)b.e(x.p,x.id,{r:o.unit?'reports':'link'})});
  return b.done('tree',api=>{const bb=bbox(api.nodes);api.t('tt',bb.x0,bb.y0-(o.sub?96:70),760,40,title,TITLE);if(o.sub)api.t('st',bb.x0,bb.y0-54,760,24,o.sub,MSUB);if(o.post)o.post(api)})}
 /* stacked: level 1 in a row, deeper levels listed under their level-1 branch */
 const IN=34,GX=22,GY=14,top=info.filter(x=>x.d===1),y0=mHead(b,Math.max(760,top.length*(W+GX)),title,o.sub),rowW=top.length*(W+GX)-GX,y1=y0+H+56;
 info.forEach(x=>mk(x.id,x.d,x.lab,x.d>=2?W-(x.d-1)*IN:W));
 const root=b.get(info[0].id);root.x=Math.round(40+rowW/2-W/2);root.y=y0;
 let col=-1,y=0;info.slice(1).forEach(x=>{const n=b.get(x.id);if(x.d===1){col++;n.x=40+col*(W+GX);n.y=y1;y=y1+H+GY}else{n.x=40+col*(W+GX)+(x.d-1)*IN;n.y=y;y+=H+GY}
  if(x.p)b.e(x.p,x.id,x.d>=2?{r:o.unit?'reports':'link',sa:{x:.08,y:1},ta:{x:0,y:.5}}:{r:o.unit?'reports':'link'})});
 if(o.post)o.post(b);return b.done()}

/* swimlanes: L = lane names; S = [key, lane, column, label, type]; E = [from, to, label] */
function mLanes(title,sub,L,S,E,o={}){const b=TB(),LH=o.lh||150,CW=o.cw||178,X0=110,cols=Math.max(...S.map(s=>s[2]))+1,W=X0-40+CW*cols+20,y0=mHead(b,900,title,sub);
 L.forEach((l,i)=>b.n('L'+i,'p_lane',40,y0+i*LH,l,{w:W,h:LH}));
 const SID={s:'p_start',e:'p_end',t:'p_task',u:'p_user',d:'p_gwX',doc:'p_data',sv:'p_svc'};
 S.forEach(([k,li,col,lab,ty='t'])=>{b.n(k,SID[ty],0,0,mNL(lab),ty==='t'||ty==='u'||ty==='sv'?{w:150,h:66,p:{role:L[li]}}:{});const n=b.get(k);n.x=Math.round(X0+col*CW+(CW-n.w)/2);n.y=Math.round(y0+li*LH+(LH-n.h)/2)});
 E.forEach(([a,c,l])=>b.e(a,c,l?{r:/^(ya|setuju|lengkap|sesuai|cocok|lolos)/i.test(l)?'yes':/^(tidak|ditolak|kurang|revisi|belum)/i.test(l)?'no':'flow',l}:{}));return b.done()}

/* bars on a month grid: T = [label, start, length (0 = milestone), colour] */
function mGantt(title,sub,M,T){const b=TB(),X0=320,CW=86,y0=mHead(b,900,title,sub);
 b.n('mh','g_rect',40,y0,'Kegiatan',{w:X0-40,h:34,st:{...MDARK,fs:13,ta:'l'}});M.forEach((m,i)=>b.n('m'+i,'g_rect',X0+i*CW,y0,m,{w:CW,h:34,st:{...MDARK,fs:12}}));
 T.forEach(([l,s,d,c],i)=>{const y=y0+44+i*44;b.t('r'+i,48,y,X0-60,34,l,{va:'m',fs:13,b:/^\S+\s/.test(l)&&/^[A-Z0-9]\./.test(l)?1:0});
  if(d)b.n('b'+i,'o_bar',X0+s*CW+4,y+3,'',{w:d*CW-8,h:28,st:cs(c||'blue')});else b.n('b'+i,'o_mile',X0+s*CW-14,y+3,'',{w:28,h:28})});
 b.n('gl','g_dash',X0,y0+44+T.length*44,'',{w:CW*M.length,h:12,st:{stroke:'#c7d6dd',dash:'dash'}});return b.done()}

/* stacked bands for funnels (narrowing) or pyramids (widening) */
function mStack(title,sub,S,o={}){const b=TB(),y0=mHead(b,900,title,sub),N=S.length,Wmax=o.w||620,Wmin=o.min||220,H=o.h||70,cx=40+Wmax/2;
 S.forEach(([l,note,c],i)=>{const f=N>1?i/(N-1):0,w=Math.round(o.pyr?Wmin+(Wmax-Wmin)*f:Wmax-(Wmax-Wmin)*f);b.n('s'+i,'g_round',cx-w/2,y0+i*(H+8),mNL(l),{w,h:H,st:cs(c||MPAL[i%MPAL.length],{b:1,fs:14})});if(note)b.t('n'+i,40+Wmax+30,y0+i*(H+8)+6,330,H-6,mNL(note),{fs:12.5,va:'m'})});return b}

const mT=(id,c,n,d,f)=>({id,c,n,d,f});
TPL.push(
/* ---------- Strategi & MBA ---------- */
 mT('bsc','strat','Balanced Scorecard','Empat perspektif: keuangan, pelanggan, proses, pembelajaran',()=>mGrid('Balanced Scorecard — PT Nusantara Retail','Sasaran · ukuran (KPI) · target · inisiatif untuk tiap perspektif',2,430,230,[
  ['Perspektif keuangan','green','Sasaran: tumbuhkan pendapatan berkelanjutan\nKPI: pertumbuhan pendapatan, margin EBITDA\nTarget: +15% YoY, EBITDA 18%\nInisiatif: optimasi harga, efisiensi biaya'],
  ['Perspektif pelanggan','blue','Sasaran: pelanggan setia dan puas\nKPI: NPS, tingkat retensi\nTarget: NPS ≥ 45, retensi 80%\nInisiatif: program loyalitas, layanan omnichannel'],
  ['Perspektif proses bisnis internal','amber','Sasaran: operasi cepat dan andal\nKPI: ketepatan kirim, stok habis\nTarget: 97% tepat waktu, stockout < 2%\nInisiatif: otomasi gudang, perbaikan S&OP'],
  ['Perspektif pembelajaran & pertumbuhan','violet','Sasaran: SDM kompeten dan budaya digital\nKPI: jam pelatihan, indeks keterlibatan\nTarget: 40 jam/orang, engagement 75%\nInisiatif: akademi digital, manajemen talenta']]).done()),
 mT('smap','strat','Peta strategi (strategy map)','Hubungan sebab-akibat antarsasaran BSC',()=>{const b=TB(),y0=mHead(b,900,'Peta Strategi — Balanced Scorecard','Sasaran di lapisan bawah mendorong sasaran di lapisan atasnya');
  [['Keuangan','green'],['Pelanggan','blue'],['Proses internal','amber'],['Pembelajaran & pertumbuhan','violet']].forEach(([l,c],i)=>b.n('L'+i,'p_lane',40,y0+i*140,l,{w:1000,h:130,st:{fill:C[c][0],stroke:C[c][1]}}));
  const N=(id,r,x,l,c)=>b.n(id,'g_round',x,y0+r*140+33,l,{w:190,h:64,st:cs(c,{fs:13})});
  N('f1',0,260,'Meningkatkan nilai pemegang saham','green');N('f2',0,520,'Menumbuhkan pendapatan','green');N('f3',0,780,'Menekan biaya per unit','green');
  N('c1',1,260,'Harga kompetitif','blue');N('c2',1,520,'Layanan cepat dan ramah','blue');N('c3',1,780,'Produk berkualitas','blue');
  N('p1',2,260,'Rantai pasok efisien','amber');N('p2',2,520,'Layanan pelanggan unggul','amber');N('p3',2,780,'Inovasi produk','amber');
  N('l1',3,260,'Kompetensi karyawan','violet');N('l2',3,520,'Sistem informasi terintegrasi','violet');N('l3',3,780,'Budaya kinerja','violet');
  for(const[a,c]of[['f2','f1'],['f3','f1'],['c1','f2'],['c2','f2'],['c3','f2'],['p1','f3'],['p1','c1'],['p2','c2'],['p3','c3'],['l1','p2'],['l2','p1'],['l2','p2'],['l3','p3']])b.e(a,c,{r:'flow'});return b.done()}),
 mT('vchain','strat','Rantai nilai Porter','Aktivitas primer dan pendukung yang menciptakan margin',()=>{const b=TB(),y0=mHead(b,1000,'Rantai Nilai (Value Chain) — Perusahaan Manufaktur','Aktivitas pendukung menopang seluruh aktivitas primer');
  [['Infrastruktur perusahaan: manajemen umum, keuangan, hukum, perencanaan'],['Manajemen SDM: rekrutmen, pelatihan, remunerasi'],['Pengembangan teknologi: R&D, otomasi, sistem informasi'],['Pengadaan: pembelian bahan baku, mesin, dan jasa']]
   .forEach(([l],i)=>b.n('s'+i,'g_rect',40,y0+i*52,l,{w:950,h:46,st:{...cs('slate'),ta:'l',fs:13}}));
  [['Logistik masuk','Penerimaan, penyimpanan, dan pengendalian bahan baku'],['Operasi','Produksi, perakitan, kendali mutu, pengemasan'],['Logistik keluar','Gudang barang jadi, distribusi, pengiriman'],['Pemasaran & penjualan','Riset pasar, promosi, saluran, penetapan harga'],['Layanan','Instalasi, garansi, purnajual, suku cadang']]
   .forEach(([l,d],i)=>{b.n('p'+i,'g_rect',40+i*190,y0+226,l,{w:190,h:60,st:cs('blue',{b:1,fs:13})});b.t('pd'+i,48+i*190,y0+294,174,80,d,{fs:12.5})});
  b.n('m','o_step',990,y0,'Margin',{w:140,h:376,st:{...cs('green'),b:1,fs:15}});b.t('lp',40,y0+378,400,24,'Aktivitas primer',{b:1,fs:13});b.t('ls',40,y0-26,400,24,'Aktivitas pendukung',{b:1,fs:13});return b.done()}),
 mT('bcg','strat','Matriks BCG','Portofolio produk: pertumbuhan × pangsa pasar',()=>mGrid('Matriks BCG — Portofolio Produk',null,2,320,200,[
  ['Bintang (Stars)','amber','Pertumbuhan tinggi, pangsa tinggi\n• Minuman siap saji\nStrategi: investasi untuk tumbuh'],['Tanda tanya (Question marks)','violet','Pertumbuhan tinggi, pangsa rendah\n• Produk plant-based\nStrategi: investasi selektif atau lepas'],
  ['Sapi perah (Cash cows)','green','Pertumbuhan rendah, pangsa tinggi\n• Kopi bubuk klasik\nStrategi: pertahankan, panen kas'],['Anjing (Dogs)','slate','Pertumbuhan rendah, pangsa rendah\n• Permen kopi\nStrategi: divestasi atau reposisi']],
  {y:'Pertumbuhan pasar ↑',yl:['Tinggi','Rendah'],x:'Pangsa pasar relatif',xl:['Tinggi','Rendah']}).done()),
 mT('gemk','strat','Matriks GE–McKinsey','Daya tarik industri × kekuatan unit bisnis (3×3)',()=>{const g=['green','green','amber','green','amber','pink','amber','pink','pink'],t=['Investasi & tumbuh','Investasi & tumbuh','Selektif','Investasi & tumbuh','Selektif','Panen / divestasi','Selektif','Panen / divestasi','Panen / divestasi'];
  const b=mGrid('Matriks GE–McKinsey — Unit Bisnis',null,3,220,150,g.map((c,i)=>[t[i],c,i===0?'• Divisi Logistik':i===4?'• Divisi Properti':i===8?'• Divisi Percetakan':'']),{y:'Daya tarik industri ↑',yl:['Tinggi','Sedang','Rendah'],x:'Kekuatan unit bisnis',xl:['Kuat','Sedang','Lemah']});return b.done()}),
 mT('vrio','strat','Analisis VRIO','Sumber daya: bernilai, langka, sulit ditiru, terorganisasi',()=>mTab('Analisis VRIO — Sumber Daya Perusahaan',null,[250,110,110,130,130,260],[
  ['Sumber daya / kapabilitas','Bernilai?','Langka?','Sulit ditiru?','Terorganisasi?','Implikasi kompetitif'],
  ['Jaringan distribusi 3.000 outlet','Ya','Ya','Ya','Ya','Keunggulan kompetitif berkelanjutan'],['Merek yang dikenal luas','Ya','Ya','Ya','Belum','Keunggulan belum dimanfaatkan'],
  ['Teknologi produksi standar','Ya','Tidak','—','—','Paritas kompetitif'],['Tim riset produk','Ya','Ya','Tidak','Ya','Keunggulan sementara'],['Lokasi kantor pusat','Tidak','—','—','—','Kerugian kompetitif']],
  {center:true,fc:(i,j,t)=>i&&j===5?(/berkelanjutan/.test(t)?C.green:/sementara|belum/i.test(t)?C.amber:/Kerugian/.test(t)?C.pink:C.slate):null})),
 mT('tows','strat','Matriks TOWS','Strategi SO, WO, ST, WT dari hasil SWOT',()=>{const b=TB(),y0=mHead(b,900,'Matriks TOWS — Perumusan Strategi','Silangkan faktor internal (S, W) dengan faktor eksternal (O, T)'),c=(id,x,y,w,h,l,st)=>b.n(id,'g_rect',40+x,y0+y,l,{w,h,st:{fs:13,ta:'l',va:'t',...st}});
  c('x',0,0,230,120,'Faktor internal →\nFaktor eksternal ↓',{...MDARK,ta:'c',va:'m'});
  c('s',230,0,340,120,'KEKUATAN (S)\n• Merek dikenal\n• Jaringan outlet luas',cs('green',{b:0}));c('w',570,0,340,120,'KELEMAHAN (W)\n• Biaya logistik tinggi\n• Kanal digital lemah',cs('orange'));
  c('o',0,120,230,170,'PELUANG (O)\n• Pasar e-commerce tumbuh\n• Insentif UMKM',cs('blue'));c('t',0,290,230,170,'ANCAMAN (T)\n• Pesaing harga murah\n• Kenaikan bahan baku',cs('pink'));
  c('so',230,120,340,170,'Strategi SO (pakai kekuatan untuk menangkap peluang)\n• Buka toko resmi di marketplace dengan merek utama',{fill:'#ffffff',stroke:'#c7d6dd'});
  c('wo',570,120,340,170,'Strategi WO (atasi kelemahan dengan peluang)\n• Kemitraan logistik dan kanal digital bersama mitra',{fill:'#ffffff',stroke:'#c7d6dd'});
  c('st2',230,290,340,170,'Strategi ST (pakai kekuatan untuk menangkal ancaman)\n• Program loyalitas lintas outlet',{fill:'#ffffff',stroke:'#c7d6dd'});
  c('wt',570,290,340,170,'Strategi WT (kurangi kelemahan dan hindari ancaman)\n• Kontrak jangka panjang bahan baku, efisiensi rute',{fill:'#ffffff',stroke:'#c7d6dd'});return b.done()}),
 mT('errc','strat','Kisi ERRC (Blue Ocean)','Hapuskan, kurangi, tingkatkan, ciptakan',()=>mGrid('Kisi ERRC — Strategi Samudra Biru','Contoh: kafe kerja (co-working café)',2,380,190,[
  ['Hapuskan (Eliminate)','pink','• Pelayan di meja\n• Menu panjang yang jarang dipesan'],['Tingkatkan (Raise)','green','• Kecepatan Wi-Fi dan colokan listrik\n• Kenyamanan kursi kerja'],
  ['Kurangi (Reduce)','amber','• Dekorasi mewah\n• Jam buka larut malam'],['Ciptakan (Create)','blue','• Ruang rapat per jam\n• Paket langganan bulanan untuk pekerja lepas']]).done()),
 mT('mck7s','strat','Kerangka McKinsey 7S','Tujuh elemen organisasi yang saling terkait',()=>{const b=TB(),y0=mHead(b,900,'Kerangka McKinsey 7S','Nilai bersama menjadi pusat; elemen keras (biru) dan lunak (hijau)'),cx=420,cy=y0+280,R=230;
  b.n('sv','g_circle',cx-85,cy-85,'Nilai bersama\n(Shared values)',{w:170,h:170,st:{...MDARK,fs:14}});
  [['Strategi','blue'],['Struktur','blue'],['Sistem','blue'],['Gaya kepemimpinan','green'],['Staf','green'],['Keterampilan','green']].forEach(([l,c],i)=>{const a=-Math.PI/2+i*Math.PI/3;b.n('e'+i,'g_circle',Math.round(cx+R*Math.cos(a)-70),Math.round(cy+R*Math.sin(a)-70),l,{w:140,h:140,st:cs(c,{b:1,fs:14})})});
  for(let i=0;i<6;i++){b.e('sv','e'+i,{r:'assoc',end:'none',ro:'straight'});b.e('e'+i,'e'+((i+1)%6),{r:'assoc',end:'none',ro:'straight'})}return b.done()}),
 mT('lean','strat','Lean Canvas','Model bisnis satu halaman untuk startup',()=>mBlocks('Lean Canvas — Aplikasi Katering Kantor',null,[
  ['Masalah',0,0,220,440,'pink','1. Karyawan sulit cari makan siang sehat\n2. Kantin kantor monoton\n3. Pesan antar mahal per porsi'],['Solusi',220,0,220,220,'blue','Langganan katering harian dengan menu berganti'],
  ['Metrik kunci',220,220,220,220,'blue','• Pelanggan aktif\n• Porsi per hari\n• Tingkat churn'],['Proposisi nilai unik',440,0,220,440,'amber','Makan siang sehat, tepat waktu, harga setara kantin'],
  ['Keunggulan tak adil',660,0,220,220,'green','Kontrak eksklusif dengan gedung perkantoran'],['Saluran',660,220,220,220,'green','• Tim HR kantor\n• Aplikasi\n• Pengelola gedung'],
  ['Segmen pelanggan',880,0,220,440,'violet','• Karyawan kantor 25–40 tahun\n• Perusahaan dengan 50+ karyawan'],['Struktur biaya',0,450,550,150,'orange','• Bahan baku dan dapur\n• Kurir\n• Pemasaran B2B'],['Arus pendapatan',550,450,550,150,'teal','• Langganan bulanan per karyawan\n• Paket rapat dan acara']],{tw:1100}).done()),
 mT('golden','strat','Golden Circle','Why, How, What (Simon Sinek)',()=>{const b=TB(),y0=mHead(b,900,'Golden Circle','Mulai dari alasan (Why), lalu cara (How), lalu produk (What)'),cx=300,cy=y0+260;
  b.n('wt','g_circle',cx-240,cy-240,'',{w:480,h:480,st:cs('blue')});b.n('hw','g_circle',cx-160,cy-160,'',{w:320,h:320,st:cs('green')});b.n('wy','g_circle',cx-80,cy-80,'WHY',{w:160,h:160,st:{...cs('pink'),b:1,fs:20}});
  b.t('lhw',cx-70,cy-150,140,26,'HOW',{ta:'c',b:1,fs:18});b.t('lwt',cx-70,cy-232,140,26,'WHAT',{ta:'c',b:1,fs:18});
  b.n('n1','g_note',600,y0+40,'WHY — keyakinan: setiap UMKM berhak punya pembukuan yang rapi.',{w:320,h:90});b.n('n2','g_note',600,y0+190,'HOW — aplikasi sederhana, bahasa sehari-hari, pendampingan komunitas.',{w:320,h:90});b.n('n3','g_note',600,y0+340,'WHAT — aplikasi kasir dan laporan keuangan untuk warung.',{w:320,h:90});return b.done()}),
 mT('genstrat','strat','Strategi generik Porter','Keunggulan biaya, diferensiasi, dan fokus',()=>mGrid('Strategi Generik Porter',null,2,330,190,[
  ['Kepemimpinan biaya','green','Cakupan luas, biaya terendah\n• Contoh: maskapai berbiaya rendah'],['Diferensiasi','blue','Cakupan luas, keunikan produk\n• Contoh: ponsel premium'],
  ['Fokus biaya','amber','Ceruk pasar, biaya rendah\n• Contoh: toko grosir di kawasan industri'],['Fokus diferensiasi','pink','Ceruk pasar, keunikan\n• Contoh: kopi spesialti lokal']],
  {y:'Cakupan pasar',yl:['Luas','Sempit'],x:'Sumber keunggulan bersaing',xl:['Biaya rendah','Keunikan'],top:true}).done()),
 mT('kpidash','strat','Dasbor KPI eksekutif','Kartu KPI keuangan, pelanggan, operasi, SDM',()=>{const b=TB(),y0=mHead(b,900,'Dasbor KPI Eksekutif — Kuartal III','Ringkasan kinerja untuk rapat direksi');
  [['Pendapatan\nRp 412 M\n+12% vs Q2','green'],['Margin EBITDA\n17,8%\n+0,6 poin','green'],['Arus kas operasi\nRp 58 M\n−4% vs target','orange'],['NPS pelanggan\n48\n+5 poin','blue'],['Ketepatan kirim\n95,2%\ntarget 97%','amber'],['Turnover karyawan\n8,1%\nturun dari 9,4%','violet']]
   .forEach(([l,c],i)=>b.n('k'+i,'o_kpi',40+(i%3)*250,y0+Math.floor(i/3)*140,l,{w:230,h:120,st:{stroke:C[c][1]}}));
  b.n('n','g_note',40,y0+290,'Catatan: arus kas di bawah target karena piutang proyek pemerintah belum tertagih.',{w:730,h:60});return b.done()}),
 mT('dupont','strat','Analisis DuPont (ROE)','ROE = margin laba × perputaran aset × leverage',()=>mTree('Analisis DuPont — Return on Equity',`ROE|18,0%
  Margin laba bersih|8,0%
    Laba bersih|Rp 40 M
    Penjualan|Rp 500 M
  Perputaran aset|1,25×
    Penjualan|Rp 500 M
    Total aset|Rp 400 M
  Pengganda ekuitas|1,8×
    Total aset|Rp 400 M
    Ekuitas|Rp 222 M`,{w:170,sub:'ROE = margin laba bersih × perputaran aset × pengganda ekuitas'})),
 mT('dtree','strat','Pohon keputusan','Pilihan, peluang, dan nilai harapan (EV)',()=>{const b=TB(),y0=mHead(b,900,'Pohon Keputusan — Ekspansi Pabrik','Nilai harapan (EV) = Σ peluang × hasil');
  b.n('d','g_rect',40,y0+230,'Keputusan:\nekspansi?',{w:130,h:70,st:{...cs('blue'),b:1}});
  b.n('c1','g_circle',300,y0+90,'EV\nRp 26 M',{w:96,h:96,st:cs('amber',{b:1})});b.n('c2','g_circle',300,y0+360,'EV\nRp 12 M',{w:96,h:96,st:cs('amber',{b:1})});
  const R=(id,y,l,c)=>b.n(id,'g_round',560,y,l,{w:230,h:56,st:cs(c)});R('r1',y0,'Permintaan tinggi (p = 0,6)\nRp 50 M','green');R('r2',y0+130,'Permintaan rendah (p = 0,4)\n−Rp 10 M','pink');R('r3',y0+330,'Permintaan tinggi (p = 0,6)\nRp 15 M','green');R('r4',y0+430,'Permintaan rendah (p = 0,4)\nRp 7,5 M','pink');
  b.e('d','c1',{l:'Bangun pabrik baru'}).e('d','c2',{l:'Perluas pabrik lama'}).e('c1','r1').e('c1','r2').e('c2','r3').e('c2','r4');
  b.n('n','g_note',820,y0+230,'Pilih ekspansi dengan pabrik baru: EV Rp 26 M > Rp 12 M.',{w:220,h:90});return b.done()}),

/* ---------- Pemasaran & pelanggan ---------- */
 mT('mix7p','mkt','Bauran pemasaran 7P','Product, price, place, promotion, people, process, physical evidence',()=>mGrid('Bauran Pemasaran 7P — Klinik Gigi',null,4,240,170,[
  ['Product','blue','Perawatan gigi umum, ortodonti, estetika'],['Price','green','Paket keluarga, cicilan 0%'],['Place','amber','3 cabang dekat perumahan + reservasi online'],['Promotion','pink','Konten edukasi, program referral'],
  ['People','violet','Dokter bersertifikat, staf ramah'],['Process','teal','Reservasi via aplikasi, antrean < 15 menit'],['Physical evidence','orange','Ruang tunggu bersih, sertifikat terpajang']]).done()),
 mT('vpc','mkt','Value Proposition Canvas','Peta nilai vs profil pelanggan',()=>mBlocks('Value Proposition Canvas — Aplikasi Kasir UMKM',null,[
  ['Produk & layanan',0,0,260,440,'blue','• Aplikasi kasir\n• Laporan laba harian\n• Pendampingan komunitas'],['Pencipta manfaat (gain creators)',260,0,260,220,'green','• Laporan otomatis\n• Akses modal dari data transaksi'],
  ['Pereda masalah (pain relievers)',260,220,260,220,'pink','• Tanpa pencatatan manual\n• Stok terpantau'],['Manfaat (gains)',600,0,260,220,'green','• Tahu untung rugi\n• Layak kredit'],
  ['Masalah (pains)',600,220,260,220,'pink','• Catatan hilang\n• Uang tercampur\n• Stok sering habis'],['Pekerjaan pelanggan (customer jobs)',860,0,260,440,'amber','• Melayani pembeli\n• Mengelola stok\n• Menghitung keuntungan']],{tw:1100}).done()),
 mT('stp','mkt','Segmentasi, targeting, positioning','Tiga tahap strategi pemasaran (STP)',()=>mChev('Strategi STP — Merek Minuman Sehat',null,[
  ['Segmentasi','Geografis: kota besar\nDemografis: 20–35 tahun\nPsikografis: peduli kesehatan\nPerilaku: olahraga rutin'],['Targeting','Segmen utama: pekerja muda aktif di kota besar\nUkuran: ±4 juta orang\nAlasan: daya beli dan pertumbuhan tinggi'],
  ['Positioning','“Minuman sehat praktis untuk gaya hidup aktif”\nPembeda: rendah gula, bahan lokal']],{w:300,dh:160}).done()),
 mT('funnel','mkt','Corong penjualan','Tahap dari kesadaran sampai loyalitas, dengan konversi',()=>mStack('Corong Penjualan — Kanal Digital','Angka per bulan beserta tingkat konversi antartahap',[
  ['Kesadaran (awareness)|120.000 pengunjung','Iklan media sosial, SEO, konten','blue'],['Minat (interest)|18.000 prospek','Konversi 15% · unduh e-book, ikut webinar','teal'],['Pertimbangan|4.500 permintaan demo','Konversi 25% · demo, studi kasus','green'],
  ['Pembelian|900 pelanggan baru','Konversi 20% · uji coba gratis, diskon awal','amber'],['Loyalitas|630 perpanjangan','Retensi 70% · onboarding, program loyalitas','pink']]).done()),
 mT('cjm','mkt','Peta perjalanan pelanggan','Tahap, touchpoint, emosi, hambatan, peluang',()=>mTab('Customer Journey Map — Pembukaan Rekening Digital',null,[170,170,170,170,170,170],[
  ['','Sadar','Pertimbangan','Daftar','Penggunaan awal','Loyal'],['Tujuan pelanggan','Tahu ada bank digital','Bandingkan biaya','Buka rekening cepat','Transfer pertama','Pakai rutin'],
  ['Touchpoint','Iklan, teman','Situs, ulasan','Aplikasi, e-KYC','Aplikasi, notifikasi','Aplikasi, CS'],['Emosi','Penasaran','Ragu','Cemas saat verifikasi','Lega','Puas'],
  ['Hambatan','Belum percaya','Biaya tidak jelas','Foto KTP gagal','Limit kecil','Promo berkurang'],['Peluang','Testimoni nyata','Tabel biaya sederhana','Panduan foto langsung','Naikkan limit bertahap','Program poin']],
  {center:true,fc:(i,j)=>i===3&&j?(j===3?C.pink:j>=4?C.green:C.amber):null})),
 mT('empathy','mkt','Peta empati','Apa yang dikatakan, dipikirkan, dilakukan, dirasakan pelanggan',()=>mGrid('Peta Empati — Pemilik Warung','Persona: Bu Sari, 45 tahun, pemilik warung sembako',3,280,170,[
  ['Mengatakan','blue','“Saya tidak sempat mencatat.”'],['Memikirkan','violet','Khawatir uang dagangan tercampur uang rumah'],['Melakukan','green','Mencatat di buku tulis, belanja stok tiap pagi'],
  ['Merasakan','amber','Lelah, cemas menjelang tagihan'],['Masalah (pains)','pink','Catatan hilang, stok habis mendadak'],['Harapan (gains)','teal','Tahu untung harian, bisa dapat pinjaman usaha']]).done()),
 mT('plc','mkt','Siklus hidup produk','Perkenalan, pertumbuhan, kedewasaan, penurunan',()=>mChev('Siklus Hidup Produk',null,[
  ['Perkenalan','Penjualan rendah, biaya promosi tinggi\nStrategi: bangun kesadaran, uji pasar'],['Pertumbuhan','Penjualan naik cepat, pesaing masuk\nStrategi: perluas distribusi, perkuat merek'],
  ['Kedewasaan','Penjualan puncak, persaingan harga\nStrategi: diferensiasi, efisiensi biaya'],['Penurunan','Penjualan menurun\nStrategi: panen, reposisi, atau hentikan']],{w:240}).done()),
 mT('permap','mkt','Peta persepsi (positioning)','Posisi merek pada dua dimensi',()=>{const b=TB(),y0=mHead(b,900,'Peta Persepsi — Pasar Kopi Siap Minum','Posisi merek menurut harga dan kualitas yang dirasakan');
  b.n('h','g_aline',40,y0+250,'',{w:640,h:20,st:{sw:2}});b.n('v','g_vline',350,y0,'',{w:20,h:520,st:{sw:2}});
  b.t('x1',40,y0+272,150,24,'Harga rendah',{fs:13,tc:'#5a7886'});b.t('x2',560,y0+272,120,24,'Harga tinggi',{ta:'r',fs:13,tc:'#5a7886'});b.t('y1',372,y0,200,24,'Kualitas tinggi',{fs:13,tc:'#5a7886'});b.t('y2',372,y0+496,200,24,'Kualitas rendah',{fs:13,tc:'#5a7886'});
  [['Merek A',470,y0+50,'mm_sp'],['Merek B',150,y0+120,'mm_sb'],['Kami',230,y0+40,'mm_sg'],['Merek C',120,y0+340,'mm_sy'],['Merek D',500,y0+330,'mm_so']].forEach(([l,x,y,s],i)=>b.n('m'+i,s,x,y,l,{w:96,h:72,st:{fs:16}}));
  b.n('n','g_note',720,y0+60,'Celah pasar: kualitas tinggi dengan harga terjangkau.',{w:220,h:80});return b.done()}),

/* ---------- Operasi, mutu & proyek ---------- */
 mT('sipoc','ops','Diagram SIPOC','Supplier, input, process, output, customer',()=>mTab('SIPOC — Proses Penggajian Bulanan',null,[200,200,240,200,200],[
  ['Supplier','Input','Process','Output','Customer'],['Unit kerja','Data kehadiran','1. Rekap kehadiran dan lembur','Slip gaji','Karyawan'],['Bagian SDM','Data mutasi dan promosi','2. Hitung gaji, tunjangan, potongan','Transfer gaji','Bagian keuangan'],
  ['Sistem HRIS','Tabel gaji','3. Verifikasi dan persetujuan','Laporan PPh 21','Kantor pajak'],['Bank','Rekening karyawan','4. Transfer dan distribusi slip','Laporan BPJS','BPJS']],{first:false})),
 mT('dmaic','ops','Siklus DMAIC (Six Sigma)','Define, measure, analyze, improve, control',()=>mChev('DMAIC — Mengurangi Keluhan Pengiriman',null,[
  ['Define','Masalah: 6% pesanan terlambat\nTarget: < 2% dalam 6 bulan\nAlat: project charter, SIPOC'],['Measure','Ukur waktu tiap tahap\nData 3 bulan terakhir\nAlat: peta proses, lembar periksa'],
  ['Analyze','Cari akar masalah\nAlat: tulang ikan, 5 Why, Pareto'],['Improve','Uji solusi: jadwal kurir dinamis\nAlat: pilot, DOE'],['Control','Standarkan dan pantau\nAlat: SOP, control chart, dasbor']]).done()),
 mT('vsm','ops','Value stream map','Alur proses, persediaan, dan waktu tunggu',()=>{const b=TB(),y0=mHead(b,1000,'Value Stream Map — Produksi Kemasan','CT = cycle time · C/O = changeover');
  b.n('sup','k_ext',40,y0,'Pemasok kertas',{w:150,h:70});b.n('cus','k_ext',940,y0,'Pelanggan',{w:150,h:70});b.n('pc','g_rect',450,y0,'Kendali produksi (PPIC)',{w:220,h:60,st:cs('slate',{b:1})});
  const P=[['Potong','CT 40 dtk\nC/O 20 mnt\nOperator 2'],['Cetak','CT 55 dtk\nC/O 45 mnt\nOperator 3'],['Lipat & lem','CT 35 dtk\nC/O 10 mnt\nOperator 2'],['Kemas','CT 25 dtk\nC/O 5 mnt\nOperator 1']];
  P.forEach(([l,d],i)=>{const x=150+i*230;b.n('p'+i,'g_rect',x,y0+170,l,{w:160,h:44,st:{...cs('blue'),b:1}});b.n('d'+i,'g_rect',x,y0+214,d,{w:160,h:76,st:{fill:'#ffffff',stroke:'#2a6bb3',fs:12,ta:'l'}});
   if(i<3)b.n('i'+i,'g_tri',x+178,y0+190,`${[3,2,4][i]} hari`,{w:40,h:36,st:{...cs('amber'),lp:'below',fs:12}})});
  b.e('sup','p0',{l:'Truk mingguan'}).e('p3','cus',{l:'Kirim harian'}).e('pc','sup',{dash:'dash',l:'Pesanan'}).e('pc','p0',{dash:'dash'});
  b.t('tl',150,y0+340,860,40,'Lead time 9 hari · waktu proses 155 detik · rasio nilai tambah 0,02%',{b:1,fs:14});return b.done()}),
 mT('fivewhy','ops','Analisis 5 Why','Menelusuri akar masalah dengan bertanya “mengapa”',()=>mTree('Analisis 5 Why — Mesin Produksi Berhenti',`Masalah: mesin produksi berhenti
  Mengapa? Sekring putus karena beban berlebih
    Mengapa? Bantalan (bearing) kurang pelumas
      Mengapa? Pompa pelumas tidak berfungsi
        Mengapa? Saringan pompa tersumbat kotoran
          Akar masalah: tidak ada jadwal pembersihan saringan|Tindakan: masukkan ke jadwal perawatan preventif`,{w:280,h:70,cols:['pink','amber','amber','amber','green']})),
 mT('p2p','ops','Procure-to-pay','Permintaan pembelian sampai pembayaran pemasok',()=>mLanes('Proses Procure-to-Pay',null,['Unit peminta','Pengadaan','Gudang','Keuangan (AP)'],[
  ['s',0,0,'','s'],['pr',0,1,'Buat permintaan pembelian (PR)'],['ap',0,2,'Atasan menyetujui PR?','d'],['po',1,3,'Terbitkan PO ke pemasok'],['gr',2,4,'Terima barang (GR)'],
  ['iv',3,4,'Terima faktur pemasok'],['m',3,5,'Cocok 3 arah (PO-GR-faktur)?','d'],['py',3,6,'Bayar pemasok'],['e',3,7,'','e'],['rv',1,5,'Selesaikan selisih dengan pemasok']],
  [['s','pr'],['pr','ap'],['ap','po','Ya'],['ap','pr','Revisi'],['po','gr'],['gr','iv'],['iv','m'],['m','py','Cocok'],['m','rv','Tidak'],['rv','iv'],['py','e']])),
 mT('o2c','ops','Order-to-cash','Pesanan pelanggan sampai kas diterima',()=>mLanes('Proses Order-to-Cash',null,['Pelanggan','Penjualan','Gudang & logistik','Keuangan (AR)'],[
  ['s',0,0,'','s'],['po',0,1,'Kirim pesanan'],['so',1,2,'Buat sales order'],['cl',1,3,'Limit kredit cukup?','d'],['hd',1,4,'Minta pembayaran di muka'],['pk',2,4,'Ambil, kemas, kirim'],
  ['iv',3,5,'Terbitkan faktur'],['pay',0,6,'Bayar faktur'],['rc',3,7,'Rekonsiliasi penerimaan kas'],['e',3,8,'','e']],
  [['s','po'],['po','so'],['so','cl'],['cl','pk','Ya'],['cl','hd','Tidak'],['hd','pk'],['pk','iv'],['iv','pay'],['pay','rc'],['rc','e']])),
 mT('gantt','ops','Gantt chart proyek','Jadwal kegiatan per bulan dengan milestone',()=>mGantt('Gantt Chart — Implementasi Sistem ERP','Jadwal Januari–Agustus',['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu'],[
  ['A. Persiapan proyek',0,1,'slate'],['Analisis kebutuhan bisnis',0,2,'blue'],['Desain solusi',1,2,'blue'],['Persetujuan desain',3,0],['B. Konfigurasi & kustomisasi',3,2,'green'],['Migrasi data',4,2,'green'],
  ['Uji penerimaan pengguna (UAT)',5,1,'amber'],['Pelatihan pengguna',5,2,'violet'],['Go-live',7,0],['Pendampingan pasca go-live',7,1,'teal']])),
 mT('wbs','ops','Work breakdown structure','Pemecahan lingkup proyek menjadi paket kerja',()=>mTree('Work Breakdown Structure — Pembangunan Kantor Cabang',`Kantor cabang baru
  1. Manajemen proyek
    1.1 Perencanaan
    1.2 Pengendalian & pelaporan
  2. Desain
    2.1 Desain arsitektur
    2.2 Desain interior
  3. Konstruksi
    3.1 Pekerjaan sipil
    3.2 Mekanikal & elektrikal
  4. Pengadaan & instalasi
    4.1 Furnitur
    4.2 Perangkat TI
  5. Serah terima
    5.1 Uji fungsi
    5.2 Dokumen serah terima`,{stack:true,w:170,h:56})),
 mT('charter','ops','Project charter','Lingkup, tujuan, pemangku kepentingan, risiko proyek',()=>mBlocks('Project Charter — Digitalisasi Layanan Pelanggan',null,[
  ['Latar belakang',0,0,360,170,'slate','Keluhan antrean di kantor cabang naik 30% dalam setahun.'],['Tujuan & ukuran keberhasilan',360,0,360,170,'green','• 60% transaksi lewat aplikasi\n• Waktu layanan < 10 menit'],
  ['Lingkup',720,0,360,170,'blue','Termasuk: aplikasi, antrean online\nTidak termasuk: sistem inti bank'],['Pemangku kepentingan',0,180,360,170,'violet','Sponsor: Direktur Operasi\nPM: Kepala Divisi Digital\nPengguna: 40 cabang'],
  ['Jadwal & milestone',360,180,360,170,'amber','• Desain: Maret\n• Pilot 5 cabang: Juni\n• Rilis nasional: Oktober'],['Anggaran & risiko',720,180,360,170,'pink','Anggaran: Rp 6,5 M\nRisiko: adopsi rendah, integrasi tertunda']],{tw:1080}).done()),

/* ---------- SDM & perubahan ---------- */
 mT('kotter','hr','8 langkah perubahan Kotter','Model manajemen perubahan organisasi',()=>mChev('8 Langkah Perubahan Kotter',null,[
  ['1. Ciptakan rasa urgensi','Tunjukkan data pasar dan risiko bila tidak berubah'],['2. Bentuk koalisi pemandu','Libatkan pimpinan dan tokoh berpengaruh'],['3. Susun visi strategis','Rumuskan arah dan inisiatif utama'],['4. Galang dukungan luas','Komunikasikan visi berulang lewat banyak kanal'],
  ['5. Singkirkan hambatan','Ubah proses dan struktur yang menghalangi'],['6. Raih kemenangan cepat','Rayakan hasil jangka pendek yang terlihat'],['7. Pertahankan percepatan','Gunakan kredibilitas untuk perubahan lebih besar'],['8. Lembagakan perubahan','Tanamkan dalam budaya, SOP, dan kaderisasi']],{per:4,w:250,dh:90,rh:190}).done()),
 mT('adkar','hr','Model ADKAR','Awareness, desire, knowledge, ability, reinforcement',()=>mChev('Model ADKAR — Perubahan Individu',null,[
  ['Awareness|Kesadaran','Mengapa perubahan perlu?\nKomunikasi alasan bisnis'],['Desire|Keinginan','Mau ikut berubah\nLibatkan, jelaskan manfaat pribadi'],['Knowledge|Pengetahuan','Tahu caranya\nPelatihan, panduan'],
  ['Ability|Kemampuan','Mampu menerapkan\nPraktik, coaching, waktu belajar'],['Reinforcement|Penguatan','Perubahan bertahan\nApresiasi, ukur, koreksi']],{w:210,ch:76}).done()),
 mT('h2r','hr','Siklus SDM (hire-to-retire)','Perencanaan, rekrutmen, pengembangan, sampai pensiun',()=>mCycle('Siklus Manajemen SDM (Hire-to-Retire)',null,['Perencanaan tenaga kerja','Rekrutmen & seleksi','Onboarding','Pengembangan & pelatihan','Manajemen kinerja','Kompensasi & benefit','Karier & suksesi','Pemutusan & pensiun'],'Strategi SDM').done()),
 mT('perf','hr','Siklus manajemen kinerja','Penetapan sasaran sampai rencana pengembangan',()=>mCycle('Siklus Manajemen Kinerja Karyawan',null,['Penetapan sasaran (KPI)','Pemantauan & coaching','Review tengah tahun','Penilaian akhir tahun','Kalibrasi','Umpan balik & rencana pengembangan'],'Kinerja tahunan',{r:210}).done()),
 mT('onboard','hr','Alur onboarding karyawan','Dari penerimaan tawaran sampai evaluasi masa percobaan',()=>pageOf(parseSteps('Alur onboarding karyawan baru:\n1. Kandidat menerima surat penawaran\n2. SDM menyiapkan kontrak dan data karyawan\n3. TI menyiapkan akun, email, dan perangkat\n4. Hari pertama: orientasi perusahaan dan budaya kerja\n5. Pengenalan tim dan penunjukan buddy\n6. Rencana kerja 30-60-90 hari bersama atasan\n7. Evaluasi akhir masa percobaan\n8. Jika lulus → angkat sebagai karyawan tetap, jika tidak → perpanjang atau akhiri kontrak'))),
 mT('ninebox','hr','Matriks 9-box talenta','Kinerja × potensi untuk manajemen talenta',()=>{const g=[['Berlian kasar','amber','Potensi tinggi, kinerja rendah'],['Bintang masa depan','green','Potensi tinggi, kinerja sedang'],['Bintang','green','Potensi tinggi, kinerja tinggi → suksesor'],
  ['Inkonsisten','orange','Potensi sedang, kinerja rendah'],['Pemain inti','blue','Potensi sedang, kinerja sedang'],['Kinerja tinggi','green','Potensi sedang, kinerja tinggi'],['Perlu tindakan','pink','Potensi rendah, kinerja rendah'],['Pekerja efektif','slate','Potensi rendah, kinerja sedang'],['Profesional andal','blue','Potensi rendah, kinerja tinggi']];
  return mGrid('Matriks 9-Box Talenta',null,3,230,140,g,{y:'Potensi ↑',yl:['Tinggi','Sedang','Rendah'],x:'Kinerja →',xl:['Rendah','Sedang','Tinggi']}).done()}),
 mT('kirk','hr','Evaluasi pelatihan Kirkpatrick','Empat level: reaksi, pembelajaran, perilaku, hasil',()=>mStack('Model Evaluasi Pelatihan Kirkpatrick','Semakin ke atas, semakin bernilai dan semakin sulit diukur',[
  ['Level 4 · Hasil','Dampak ke organisasi: produktivitas, penjualan, keluhan turun','green'],['Level 3 · Perilaku','Penerapan di tempat kerja: observasi atasan 3 bulan setelah pelatihan','blue'],
  ['Level 2 · Pembelajaran','Peningkatan pengetahuan dan keterampilan: pre-test dan post-test','amber'],['Level 1 · Reaksi','Kepuasan peserta: survei di akhir sesi','pink']],{pyr:true,w:560,min:240}).done()),

/* ---------- Korporasi, BUMN & tata kelola ---------- */
 mT('ptorg','corp','Struktur organ perseroan (PT)','RUPS, dewan komisaris, direksi, komite, SPI',()=>mTree('Struktur Organ Perseroan Terbatas',`Rapat Umum Pemegang Saham (RUPS)
  Dewan Komisaris
    Komite Audit
    Komite Nominasi & Remunerasi
    Komite Pemantau Risiko
  Direksi|Direktur Utama
    Sekretaris Perusahaan
    Satuan Pengawasan Intern (SPI)
    Direktur Keuangan & Manajemen Risiko
    Direktur Operasi
    Direktur SDM & Umum
    Direktur Bisnis & Pemasaran`,{stack:true,unit:true,w:200,sub:'Organ perseroan: RUPS, Direksi, dan Dewan Komisaris (UU No. 40 Tahun 2007)'})),
 mT('holding','corp','Struktur holding BUMN','Induk holding, anak usaha, dan cucu usaha',()=>mTree('Struktur Holding BUMN (ilustrasi)',`Negara Republik Indonesia|Pemegang saham
  PT Induk Holding (Persero)|Perusahaan induk
    PT Anak Usaha A Tbk|Pembangkitan
      PT Cucu Usaha A1|Jasa O&M
    PT Anak Usaha B|Distribusi
      PT Cucu Usaha B1|Logistik
    PT Anak Usaha C|Energi terbarukan`,{unit:true,w:210,sub:'Ilustrasi umum; susunan pemegang saham tiap holding mengikuti peraturan yang berlaku',
  post:api=>{const ns=api.nodes,root=ns.find(n=>/^Negara/.test(n.label)),a=ns.find(n=>/Anak Usaha A/.test(n.label));if(root&&a)api.edges.push(mkEdge(root.id,a.id,{rel:'link',label:'Seri A Dwiwarna',dash:'dash'}))}})),
 mT('mnc','corp','Organisasi matriks multinasional','Fungsi global × wilayah regional',()=>{const b=TB(),y0=mHead(b,1000,'Organisasi Matriks — Perusahaan Multinasional','Garis tegas: lapor ke kepala wilayah · garis putus-putus: lapor fungsional ke kepala fungsi global'),R=['Asia Tenggara','Asia Timur','Eropa','Amerika'],F=['Keuangan','Pemasaran','Rantai pasok'];
  b.n('ceo','o_head',490,y0,'Global CEO\nKantor pusat',{w:200});
  R.forEach((r,j)=>b.n('r'+j,'o_unit',260+j*210,y0+130,'Kepala wilayah\n'+r,{w:190,h:60,st:cs('blue',{b:1})}));
  F.forEach((f,i)=>{b.n('f'+i,'o_unit',40,y0+230+i*110,'Kepala '+f+' global',{w:190,h:60,st:cs('amber',{b:1})});
   R.forEach((r,j)=>{b.n(`c${i}${j}`,'o_person',260+j*210,y0+230+i*110,`Manajer ${f}\n${r}`,{w:190,h:60});b.e('r'+j,`c${i}${j}`,{r:'reports'});b.e('f'+i,`c${i}${j}`,{r:'reports',dash:'dash'})})});
  R.forEach((_,j)=>b.e('ceo','r'+j,{r:'reports'}));F.forEach((_,i)=>b.e('ceo','f'+i,{r:'reports'}));return b.done()}),
 mT('threelines','corp','Three Lines Model (IIA)','Badan tata kelola, manajemen, audit internal, asurans eksternal',()=>{const b=TB(),y0=mHead(b,1000,'Three Lines Model — Tata Kelola dan Manajemen Risiko','Mengacu pada model The Institute of Internal Auditors (IIA, 2020)');
  b.n('gb','o_swot',40,y0,'Badan tata kelola (Dewan Komisaris / Dewan Pengawas)',{w:880,h:90,st:cs('slate',{b:1,fs:14})});b.t('gbt',56,y0+44,840,40,'Akuntabel kepada pemangku kepentingan atas pengawasan organisasi',{fs:13});
  b.n('mg','o_swot',40,y0+120,'Manajemen (Direksi)',{w:580,h:230,st:cs('blue',{b:1,fs:14})});
  b.n('l1','g_round',60,y0+170,'Peran lini pertama\nMenyediakan produk/layanan dan mengelola risiko sehari-hari',{w:260,h:150,st:cs('green',{fs:13})});
  b.n('l2','g_round',340,y0+170,'Peran lini kedua\nKeahlian, dukungan, pemantauan risiko, kepatuhan',{w:260,h:150,st:cs('amber',{fs:13})});
  b.n('ia','o_swot',640,y0+120,'Audit internal',{w:280,h:230,st:cs('violet',{b:1,fs:14})});b.n('l3','g_round',660,y0+170,'Peran lini ketiga\nAsurans dan saran yang independen dan objektif',{w:240,h:150,st:cs('violet',{fs:13})});
  b.n('ex','g_rect',950,y0,'Penyedia asurans eksternal\n(auditor eksternal, regulator)',{w:180,h:350,st:cs('pink',{b:1,fs:13})});
  b.e('gb','mg',{l:'Delegasi, arahan, sumber daya'}).e('mg','gb',{l:'Akuntabilitas, pelaporan'}).e('gb','ia',{l:'Pengawasan'}).e('ia','gb',{l:'Independen, melapor'});return b.done()}),
 mT('doa','corp','Matriks delegasi wewenang (DoA)','Batas persetujuan per jabatan dan nilai transaksi',()=>mTab('Matriks Delegasi Wewenang (Delegation of Authority)','U = mengusulkan · R = mereview · S = menyetujui · I = diinformasikan',[260,120,120,120,120,140],[
  ['Jenis transaksi','Manajer','Kepala Divisi','Direktur','Direktur Utama','Dewan Komisaris'],['Pengadaan ≤ Rp 500 juta','U','S','I','—','—'],['Pengadaan Rp 500 juta–5 M','U','R','S','I','—'],['Pengadaan > Rp 5 M','U','R','R','S','I'],
  ['Penghapusan aset','U','R','R','S','S'],['Rekrutmen staf','U','S','I','—','—'],['Pengangkatan pejabat eselon/kepala divisi','—','U','R','S','I'],['Pinjaman jangka panjang','—','U','R','R','S']],
  {center:true,fc:(i,j,t)=>i&&j?(t==='S'?C.green:t==='R'?C.amber:t==='U'?C.blue:null):null})),
 mT('gcg','corp','Prinsip GCG (TARIF)','Transparansi, akuntabilitas, responsibilitas, independensi, kewajaran',()=>mGrid('Prinsip Good Corporate Governance (TARIF)',null,5,200,230,[
  ['Transparansi','blue','Keterbukaan informasi material, akurat, dan tepat waktu'],['Akuntabilitas','green','Kejelasan fungsi dan pertanggungjawaban organ perusahaan'],['Responsibilitas','amber','Kepatuhan pada peraturan dan tanggung jawab sosial'],
  ['Independensi','violet','Bebas dari benturan kepentingan dan tekanan pihak mana pun'],['Kewajaran','pink','Perlakuan adil kepada seluruh pemangku kepentingan']]).done()),
 mT('iso31000','corp','Proses manajemen risiko (ISO 31000)','Konteks, penilaian, perlakuan, pemantauan',()=>{const b=mChev('Proses Manajemen Risiko — ISO 31000','Komunikasi & konsultasi serta pemantauan & tinjauan berjalan di setiap tahap',[
  ['Ruang lingkup, konteks, kriteria','Tetapkan sasaran, batas, dan selera risiko'],['Identifikasi risiko','Daftar peristiwa yang dapat mengganggu sasaran'],['Analisis risiko','Nilai kemungkinan dan dampak'],['Evaluasi risiko','Bandingkan dengan kriteria, tentukan prioritas'],['Perlakuan risiko','Hindari, kurangi, alihkan, atau terima'],['Pencatatan & pelaporan','Register risiko dan laporan berkala']],{w:180,dh:90});
  b.n('cc','g_rect',40,330,'Komunikasi & konsultasi',{w:1080,h:40,st:cs('teal',{b:1})});b.n('mr','g_rect',40,380,'Pemantauan & tinjauan',{w:1080,h:40,st:cs('violet',{b:1})});return b.done()}),

/* ---------- Pemerintahan & ASN ---------- */
 mT('kementerian','gov','Struktur organisasi kementerian','Menteri, eselon I, dan staf ahli',()=>mTree('Struktur Organisasi Kementerian (ilustrasi)',`Menteri
  Wakil Menteri
  Staf Ahli Menteri
  Sekretariat Jenderal
    Biro Perencanaan
    Biro Keuangan & BMN
    Biro SDM & Organisasi
    Biro Hukum
  Inspektorat Jenderal
  Direktorat Jenderal A
    Sekretariat Ditjen
    Direktorat A1
    Direktorat A2
  Direktorat Jenderal B
  Badan Pengembangan SDM
  Pusat Data & Informasi`,{stack:true,unit:true,w:180,sub:'Contoh susunan; nomenklatur tiap kementerian ditetapkan dalam peraturan presiden dan peraturan menteri'})),
 mT('pemda','gov','Struktur perangkat daerah','Kepala daerah, sekretariat, inspektorat, dinas, badan, kecamatan',()=>mTree('Struktur Perangkat Daerah Kabupaten/Kota (ilustrasi)',`Bupati / Wali Kota
  Wakil Bupati / Wakil Wali Kota
  Sekretariat Daerah
    Asisten Pemerintahan & Kesra
    Asisten Perekonomian & Pembangunan
    Asisten Administrasi Umum
  Sekretariat DPRD
  Inspektorat
  Dinas
    Dinas Pendidikan
    Dinas Kesehatan
    Dinas PUPR
  Badan
    Bappeda
    BPKAD
    BKPSDM
  Kecamatan
    Kelurahan`,{stack:true,unit:true,w:190,sub:'Mengacu pada jenis perangkat daerah dalam PP No. 18 Tahun 2016; nomenklatur tiap daerah dapat berbeda'})),
 mT('perencanaan','gov','Siklus perencanaan & penganggaran','Dari RPJPN sampai pelaporan kinerja',()=>mChev('Alur Perencanaan dan Penganggaran Pemerintah Pusat','Sistem Perencanaan Pembangunan Nasional dan siklus APBN',[
  ['RPJPN|20 tahun','Visi dan arah pembangunan jangka panjang'],['RPJMN|5 tahun','Penjabaran visi-misi presiden'],['Renstra K/L|5 tahun','Tujuan, sasaran, program K/L'],['RKP|tahunan','Prioritas pembangunan dan pagu indikatif'],
  ['Renja K/L|tahunan','Program dan kegiatan K/L tahun berjalan'],['RKA-K/L','Rincian anggaran per output'],['DIPA','Dokumen pelaksanaan anggaran'],['Pelaksanaan & pelaporan','LK K/L dan Laporan Kinerja (LKj)']],{per:4,w:250,dh:70,rh:170,ch:72}).done()),
 mT('pohonkinerja','gov','Pohon kinerja (cascading SAKIP)','Sasaran strategis diturunkan sampai output kegiatan',()=>mTree('Pohon Kinerja — Cascading SAKIP',`Sasaran strategis:|Kualitas pelayanan publik meningkat|IKU: indeks kepuasan masyarakat ≥ 85
  Sasaran program:|Layanan perizinan cepat|IK: waktu proses ≤ 3 hari
    Sasaran kegiatan:|Perizinan daring terintegrasi|Output: 1 sistem
    Sasaran kegiatan:|SDM layanan kompeten|Output: 60 petugas terlatih
  Sasaran program:|Pengaduan tertangani|IK: 95% selesai ≤ 14 hari
    Sasaran kegiatan:|Kanal pengaduan terpadu|Output: 1 kanal SP4N-LAPOR!`,{w:230,h:90,sub:'Sistem Akuntabilitas Kinerja Instansi Pemerintah: setiap level menyumbang ke level di atasnya'})),
 mT('pbj','gov','Alur pengadaan barang/jasa pemerintah','PA/KPA, PPK, pokja pemilihan, penyedia',()=>mLanes('Alur Pengadaan Barang/Jasa Pemerintah (melalui penyedia)','Gambaran umum; rincian mengikuti Perpres tentang pengadaan barang/jasa pemerintah yang berlaku',['PA / KPA','PPK','Pokja Pemilihan (UKPBJ)','Penyedia'],[
  ['s',0,0,'','s'],['rup',0,1,'Perencanaan pengadaan & RUP'],['hps',1,2,'Susun HPS, spesifikasi, rancangan kontrak'],['umm',2,3,'Umumkan tender di SPSE'],['pen',3,4,'Daftar & ajukan penawaran'],
  ['ev',2,5,'Evaluasi & tetapkan pemenang'],['kon',1,6,'SPPBJ & tanda tangan kontrak'],['lak',3,7,'Laksanakan pekerjaan'],['bast',1,8,'Pemeriksaan & serah terima'],['e',0,8,'','e']],
  [['s','rup'],['rup','hps'],['hps','umm'],['umm','pen'],['pen','ev'],['ev','kon'],['kon','lak'],['lak','bast'],['bast','e']],{cw:170})),
 mT('disposisi','gov','Alur surat masuk & disposisi','Penerimaan, agenda, disposisi, tindak lanjut, arsip',()=>pageOf(parseSteps('Alur surat masuk dan disposisi:\n1. Petugas TU menerima surat masuk\n2. Catat di buku agenda atau aplikasi persuratan\n3. Teruskan ke pimpinan\n4. Pimpinan memberi disposisi\n5. Jika perlu tindak lanjut → unit kerja menindaklanjuti dan membuat jawaban, jika tidak → surat cukup diketahui\n6. Pimpinan memeriksa dan menandatangani jawaban\n7. Kirim surat keluar dan arsipkan'))),
 mT('sppd','gov','Alur perjalanan dinas','Surat tugas, SPPD, pelaksanaan, pertanggungjawaban',()=>pageOf(parseSteps('Alur perjalanan dinas:\n1. Pimpinan menerbitkan surat tugas\n2. Bagian keuangan menerbitkan SPPD dan menghitung biaya\n3. Jika uang muka diperlukan → cairkan uang muka, jika tidak → pegawai menalangi biaya\n4. Pegawai melaksanakan perjalanan dinas\n5. Minta tanda tangan dan stempel di SPPD pada instansi tujuan\n6. Susun laporan perjalanan dinas\n7. Serahkan bukti pengeluaran untuk pertanggungjawaban\n8. Bagian keuangan memverifikasi dan menyelesaikan pembayaran'))),
 mT('rb','gov','Area perubahan reformasi birokrasi','Delapan area perubahan reformasi birokrasi',()=>mGrid('Delapan Area Perubahan Reformasi Birokrasi',null,4,240,140,[
  ['1. Manajemen perubahan','blue','Pola pikir dan budaya kerja'],['2. Deregulasi kebijakan','green','Penataan peraturan perundang-undangan'],['3. Penataan organisasi','amber','Organisasi tepat fungsi dan ukuran'],['4. Penataan tata laksana','pink','Proses bisnis dan e-government'],
  ['5. Penataan SDM aparatur','violet','Sistem merit dan manajemen ASN'],['6. Penguatan akuntabilitas','teal','Akuntabilitas kinerja (SAKIP)'],['7. Penguatan pengawasan','orange','SPIP, zona integritas, WBK/WBBM'],['8. Kualitas pelayanan publik','slate','Standar pelayanan dan kepuasan masyarakat']]).done()),
 mT('asn','gov','Siklus manajemen ASN','Perencanaan kebutuhan sampai pensiun',()=>mCycle('Siklus Manajemen ASN',null,['Perencanaan kebutuhan','Pengadaan','Pengembangan kompetensi','Manajemen talenta & karier','Pengelolaan kinerja','Penghargaan & disiplin','Pemberhentian','Jaminan pensiun & hari tua'],'Sistem merit').done()),

/* ---------- Administrasi perkantoran ---------- */
 mT('cuti','adm','Alur pengajuan cuti','Pegawai, atasan, dan bagian SDM',()=>mLanes('Alur Pengajuan Cuti Pegawai',null,['Pegawai','Atasan langsung','Bagian SDM'],[
  ['s',0,0,'','s'],['aj',0,1,'Ajukan cuti di aplikasi'],['ck',2,2,'Cek sisa hak cuti'],['ok1',2,3,'Hak cuti cukup?','d'],['tl',0,4,'Revisi atau batalkan'],['at',1,4,'Atasan menyetujui?','d'],
  ['rk',2,5,'Catat dan potong saldo cuti'],['nf',0,6,'Terima notifikasi persetujuan'],['e',0,7,'','e']],
  [['s','aj'],['aj','ck'],['ck','ok1'],['ok1','at','Ya'],['ok1','tl','Tidak'],['at','rk','Setuju'],['at','tl','Ditolak'],['rk','nf'],['nf','e'],['tl','e']])),
 mT('reimburse','adm','Alur reimbursement biaya','Pengajuan klaim sampai transfer',()=>mLanes('Alur Reimbursement Biaya Operasional',null,['Karyawan','Atasan','Keuangan'],[
  ['s',0,0,'','s'],['up',0,1,'Unggah klaim dan bukti'],['ap',1,2,'Atasan menyetujui?','d'],['rv',0,3,'Perbaiki klaim'],['vf',2,3,'Verifikasi bukti dan kebijakan'],['ok',2,4,'Sesuai kebijakan?','d'],
  ['tf',2,5,'Transfer ke rekening karyawan'],['e',0,6,'','e']],
  [['s','up'],['up','ap'],['ap','vf','Ya'],['ap','rv','Revisi'],['rv','ap'],['vf','ok'],['ok','tf','Sesuai'],['ok','rv','Tidak'],['tf','e']]))
);

/* Copilot Lokal keywords for the new templates */
KW2.push([/balanced score ?card|\bbsc\b|empat perspektif/i,'bsc'],[/strategy map|peta strategi/i,'smap'],[/value chain|rantai nilai/i,'vchain'],[/\bbcg\b|boston|cash cow|sapi perah/i,'bcg'],[/ge.?mc ?kinsey|daya tarik industri/i,'gemk'],
 [/\bvrio\b/i,'vrio'],[/\btows\b/i,'tows'],[/\berrc\b|blue ocean|samudra biru/i,'errc'],[/\b7 ?s\b|mckinsey 7/i,'mck7s'],[/lean canvas/i,'lean'],[/golden circle|start with why/i,'golden'],[/strategi generik|generic strateg|cost leadership/i,'genstrat'],
 [/dasbor kpi|dashboard kpi|kpi eksekutif/i,'kpidash'],[/dupont|return on equity|\broe\b/i,'dupont'],[/pohon keputusan|decision tree|nilai harapan/i,'dtree'],[/\b[47] ?p\b|bauran pemasaran|marketing mix/i,'mix7p'],[/value proposition|proposisi nilai/i,'vpc'],
 [/\bstp\b|segmentasi|targeting|positioning/i,'stp'],[/funnel|corong|aida/i,'funnel'],[/customer journey|perjalanan pelanggan/i,'cjm'],[/empathy map|peta empati/i,'empathy'],[/siklus hidup produk|product life ?cycle|\bplc\b/i,'plc'],[/peta persepsi|perceptual map/i,'permap'],
 [/\bsipoc\b/i,'sipoc'],[/dmaic|six sigma/i,'dmaic'],[/value stream|\bvsm\b/i,'vsm'],[/5 ?why|lima mengapa/i,'fivewhy'],[/procure.?to.?pay|\bp2p\b|purchase order/i,'p2p'],[/order.?to.?cash|\bo2c\b/i,'o2c'],
 [/gantt|jadwal proyek|timeline proyek/i,'gantt'],[/\bwbs\b|work breakdown/i,'wbs'],[/project charter|piagam proyek/i,'charter'],[/kotter/i,'kotter'],[/adkar/i,'adkar'],[/hire.?to.?retire|siklus sdm|manajemen sdm/i,'h2r'],
 [/manajemen kinerja|penilaian kinerja|performance review/i,'perf'],[/onboarding/i,'onboard'],[/9.?box|nine.?box|talenta/i,'ninebox'],[/kirkpatrick|evaluasi pelatihan/i,'kirk'],[/\brups\b|dewan komisaris|organ perseroan|struktur pt\b/i,'ptorg'],
 [/holding|anak usaha|anak perusahaan|\bbumn\b/i,'holding'],[/multinasional|matriks organisasi|matrix organi/i,'mnc'],[/three lines|tiga lini/i,'threelines'],[/delegasi wewenang|\bdoa\b|otorisasi persetujuan/i,'doa'],[/\bgcg\b|tata kelola perusahaan|good corporate/i,'gcg'],
 [/iso 31000|manajemen risiko/i,'iso31000'],[/kementerian|eselon i\b/i,'kementerian'],[/perangkat daerah|pemda|pemerintah daerah|\bopd\b/i,'pemda'],[/rpjmn|renstra|renja|rka.?k\/?l|dipa|penganggaran/i,'perencanaan'],
 [/pohon kinerja|cascading|\bsakip\b/i,'pohonkinerja'],[/pengadaan barang|\bpbj\b|\bppk\b|tender|lelang/i,'pbj'],[/disposisi|surat masuk|persuratan/i,'disposisi'],[/perjalanan dinas|\bsppd\b|\bspd\b/i,'sppd'],
 [/reformasi birokrasi|area perubahan/i,'rb'],[/manajemen asn|\basn\b|\bpns\b/i,'asn'],[/\bcuti\b/i,'cuti'],[/reimburse|penggantian biaya|klaim biaya/i,'reimburse']);
