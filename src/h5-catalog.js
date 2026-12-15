/* ===================== H5. MK5 course material templates + gallery categories by diagram type ===================== */
const mRep=(id,t)=>{const i=TPL.findIndex(x=>x.id===id);if(i>=0)TPL[i]=t;else TPL.push(t)};

/* ---------- MK5: decision making (from the course question bank, weeks 1–6) ---------- */
mRep('dmclass',mT('dmclass','dn','Klasifikasi keputusan','Struktur, kondisi, level, dan tipe keputusan',()=>mGrid('Klasifikasi Keputusan','Empat dimensi untuk mengelompokkan sebuah keputusan',2,400,180,[
 ['Struktur','blue','• Terprogram: rutin, berulang, tidak signifikan, cepat diputuskan\n• Tidak terprogram: baru, signifikan, tidak rutin'],['Kondisi','amber','• Kepastian: hasil tiap alternatif diketahui\n• Risiko: peluang hasil dapat diperkirakan\n• Ketidakpastian: hasil sulit diprediksi'],
 ['Level','green','• Personal\n• Manajerial\n• Multipihak (multiparty)'],['Tipe','violet','• Rasional: mengikuti semua langkah model\n• Bounded rationality: informasi dan waktu terbatas, cukup memuaskan (satisficing)']]).done()));
mRep('kt',mT('kt','dn','Kepner-Tregoe: Decision Analysis','Saring MUST, nilai WANT berbobot (contoh spray gun)',()=>mTab('Kepner-Tregoe Decision Analysis — Memilih Spray Gun','Skor = bobot (1–10) × rating (0–10). Alternatif yang gagal satu MUST langsung no go',[230,90,150,150,150],[
 ['Kriteria','Bobot','Paint Right','New Spray','Gun Ho'],['MUST: mengontrol laju aliran & penampilan cat','—','Go','Go','No go'],['WANT: mudah diservis','7','2 → 14','9 → 63','—'],['WANT: tahan lama','6','8 → 48','6 → 36','—'],
 ['WANT: murah','4','3 → 12','7 → 28','—'],['WANT: pengalaman personel','4','9 → 36','2 → 8','—'],['Total skor','','110','135','tidak dinilai']],
 {center:true,fc:(i,j,t)=>t==='No go'?C.pink:t==='Go'?C.green:i===6&&j===3?C.green:i===6?C.slate:null,note:'Langkah berikutnya: risk assessment untuk alternatif teratas (probabilitas dan keseriusan 0–10) sebelum memutuskan. New Spray unggul sementara.'})));
mRep('smart',mT('smart','dn','Metode SMART (8 tahap)','Simple Multi-Attribute Rating Technique (Edwards, 1971)',()=>mChev('Metode SMART — Delapan Tahap','Penyederhanaan MAUT; kompensatori, sederhana, dan transparan',[
 ['1. Identifikasi pengambil keputusan','Contoh: pemilik bisnis'],['2. Identifikasi alternatif','Tujuh lokasi kantor/restoran di Bandung'],['3. Identifikasi atribut','Value tree; seimbangkan kelengkapan dan jumlah minimum'],['4. Nilai kinerja alternatif','Direct rating 0–100 atau value function (bisection)'],
 ['5. Tentukan bobot','Swing weighting, lalu normalisasi'],['6. Agregasi manfaat','Σ bobot × nilai tiap alternatif'],['7. Keputusan sementara','Manfaat vs biaya; efficient frontier'],['8. Analisis sensitivitas','Uji stabilitas pilihan saat bobot diubah']],{per:4,w:250,dh:70,rh:180,ch:72,fs:12.5}).done()));
TPL.push(
 mT('dmapproach','dn','Pendekatan deskriptif, normatif, preskriptif','Tiga cara memandang pengambilan keputusan',()=>mGrid('Tiga Pendekatan Pengambilan Keputusan',null,3,300,190,[
  ['Deskriptif','amber','Apa yang sebenarnya dilakukan orang: heuristik, bias, bounded rationality.'],['Normatif','blue','Apa yang seharusnya dilakukan menurut teori pilihan rasional.'],['Preskriptif','green','Apa yang bisa dan sebaiknya dilakukan: model proses yang sistematis dan panduan agar lebih rasional.']]).done()),
 mT('creative','dn','Proses kreatif','Persiapan, inkubasi & iluminasi, evaluasi',()=>{const b=mChev('Proses Kreatif','Kreativitas menghasilkan ide baru; inovasi adalah penerapannya',[
  ['1. Persiapan','Pahami masalah, kumpulkan informasi, tetapkan tujuan'],['2. Inkubasi & iluminasi','Beri jeda; ide muncul tiba-tiba'],['3. Evaluasi','Uji kelayakan ide sebelum diterapkan']],{w:300}).done();return b}),
 mT('ktproc','dn','Proses Kepner-Tregoe','Situation Analysis → Problem, Decision, Potential Problem Analysis',()=>{const b=TB(),y0=mHead(b,900,'Pendekatan Rasional Kepner-Tregoe','Situation Analysis memilah kekhawatiran lalu mengarahkan ke salah satu dari tiga proses');
  b.n('sa','g_round',360,y0,'Situation Analysis\n“Di mana posisi kita?”',{w:260,h:72,st:{...MDARK,fs:14}});
  [['pa','Problem Analysis (PA)\nMasa lalu: apa yang salah dan mengapa?','pink','Penyimpangan, penyebab belum diketahui'],['da','Decision Analysis (DA)\nSaat ini: bagaimana memilih?','blue','Perlu memilih di antara alternatif'],['ppa','Potential Problem Analysis (PPA)\nMasa depan: apa yang bisa salah?','green','Melindungi rencana atau tindakan']]
   .forEach(([id,l,c,w],i)=>{b.n(id,'g_round',60+i*320,y0+170,l,{w:280,h:84,st:cs(c,{b:1,fs:13})});b.t(id+'w',60+i*320,y0+264,280,40,'Dipakai bila: '+w,{ta:'c',fs:12.5,tc:'#5a7886'});b.e('sa',id)});
  b.n('n','g_note',60,y0+330,'Model 6 langkah problem solving: langkah 2 = PA · langkah 3–4 = DA · langkah 5–6 (analisis hasil, perbaikan proses) = PPA',{w:880,h:56});return b.done()}),
 mT('ktsa','dn','Kepner-Tregoe: Situation Analysis','Prioritas masalah dengan timing, trend, impact (H/M/L)',()=>mTab('Kepner-Tregoe Situation Analysis — Contoh “Really Bad Day”','Tahapan: identifikasi kekhawatiran → tetapkan prioritas (H/M/L) → rencanakan langkah (PA/DA/PPA) → rencanakan keterlibatan',[230,100,100,100,220,110],[
  ['Kekhawatiran','Timing','Trend','Impact','Proses berikutnya','Prioritas'],['Digigit anjing','H','H','H','Decision Analysis','1'],['Rumah terbakar','H','H','H','Decision Analysis','2'],['Tornado mendekat','M','H','H','DA atau PPA','3'],['Tas kerja rusak','M','M','H','PPA','4'],['Masalah mobil','L','L','M','—','5']],
  {center:true,fc:(i,j,t)=>i&&j>=1&&j<=3?(t==='H'?C.pink:t==='M'?C.amber:C.green):null,note:'Timing: seberapa mendesak, ada tenggat? · Trend: makin memburuk? · Impact: seberapa serius efeknya pada orang, produk, atau organisasi?'})),
 mT('ktpa','dn','Kepner-Tregoe: Problem Analysis (IS / IS NOT)','Mencari penyebab dari pembeda IS dan IS NOT',()=>mTab('Kepner-Tregoe Problem Analysis — Ruam Merah pada Pramugari','Cocok untuk troubleshooting ketika penyebab belum diketahui',[160,220,200,200,230],[
  ['Dimensi','IS (terjadi)','IS NOT (tidak terjadi)','Pembeda','Kemungkinan penyebab'],['Apa','Ruam merah pada kulit pramugari','—','—','—'],['Di mana','Pesawat baru','Pesawat lama','Perbedaan material','Material pesawat baru'],
  ['Kapan / rute','Rute di atas laut/perairan','Rute daratan','Perbedaan prosedur dan tugas','Prosedur atau tugas khusus rute laut'],['Seberapa luas','Hanya sebagian pramugari','Seluruh awak','Perbedaan tugas','Kontak dengan material tertentu']],
  {note:'Kesimpulan: kemungkinan akar masalah adalah material atau merek baru yang berbeda dari model lama. Uji setiap kemungkinan penyebab terhadap fakta IS / IS NOT sebelum bertindak.'})),
 mT('rca','dn','Gejala, penyebab langsung, akar masalah','Tindakan containment, korektif, dan preventif',()=>mStack('Root Cause Analysis — Gunung Es Masalah','“A problem clearly defined is a problem half solved.” (Charles Kettering)',[
  ['Gejala yang terlihat','Tindakan containment: hentikan dampak sementara','blue'],['Penyebab langsung','Tindakan korektif: perbaiki penyebab yang memicu masalah','amber'],['Akar masalah','Tindakan preventif: cegah masalah terulang. Alat: 5 Whys, diagram tulang ikan','pink']],{pyr:true,w:560,min:260,h:80}).done()),
 mT('aftvft','dn','Alternative- vs value-focused thinking','Urutan langkah AFT dan VFT (Keeney)',()=>{const b=TB(),y0=mHead(b,1000,'Alternative-Focused vs Value-Focused Thinking','VFT dimulai dari nilai, baru menciptakan alternatif (Keeney, 1996)');
  const row=(k,y,lab,S,c)=>{b.t(k+'l',40,y+12,170,44,lab,{b:1,fs:14,va:'m'});S.forEach((s,i)=>b.n(k+i,'o_step',220+i*190,y,s,{w:190,h:66,st:cs(i===1||i===2?c:'slate',{b:1,fs:12.5})}))};
  row('a',y0,'AFT\n(constrained thinking)',['Kenali masalah','Identifikasi alternatif','Tentukan nilai','Evaluasi alternatif','Pilih'],'amber');
  row('v',y0+110,'VFT',['Kenali masalah','Tentukan nilai','Ciptakan alternatif','Evaluasi alternatif','Pilih'],'green');
  b.n('n','g_note',220,y0+210,'Contoh: John hanya membandingkan Karimun, Savvy, dan New Aerio (AFT). Dengan VFT, John lebih dulu merumuskan apa yang ia inginkan dari mobil, lalu mencari alternatif yang sesuai.',{w:950,h:64});return b.done()}),
 mT('proact','dn','PrOACT-URL (Smart Choices)','Delapan elemen keputusan yang baik',()=>mChev('Smart Choices — PrOACT-URL','Hammond, Keeney, dan Raiffa',[
  ['Problem','Rumuskan masalah dengan tepat'],['Objectives','Tentukan tujuan yang ingin dicapai'],['Alternatives','Ciptakan alternatif yang lebih baik'],['Consequences','Pahami konsekuensi tiap alternatif'],
  ['Tradeoffs','Timbang tujuan yang saling bertentangan'],['Uncertainty','Hadapi ketidakpastian'],['Risk tolerance','Pertimbangkan sikap terhadap risiko'],['Linked decisions','Perhatikan keputusan yang saling terkait']],{per:4,w:250,dh:60,rh:160}).done()),
 mT('fundmeans','dn','Fundamental vs means objectives','Jaringan means-ends (Keeney, 1999)',()=>{const b=TB(),y0=mHead(b,900,'Fundamental vs Means Objectives — Internet Commerce','Contoh dari Keeney (1999), Management Science 45');
  b.n('mo','o_swot',40,y0,'Means objectives',{w:380,h:240,st:cs('amber',{b:1,fs:15})});b.t('mot',56,y0+46,350,180,'• Minimalkan penipuan\n• Pastikan pengiriman andal\n• Maksimalkan akses informasi produk\n• Pastikan keamanan sistem\n• Batasi pembelian impulsif',{fs:13});
  b.n('fo','o_swot',560,y0,'Fundamental objectives',{w:400,h:240,st:cs('green',{b:1,fs:15})});b.t('fot',576,y0+46,370,180,'• Maksimalkan kualitas produk\n• Minimalkan biaya\n• Minimalkan waktu menerima produk\n• Maksimalkan kenikmatan berbelanja\n• Privasi · keamanan · kemudahan',{fs:13});
  b.e('mo','fo',{l:'“Mengapa ini penting?”',w:2});b.n('n','g_note',40,y0+270,'Fundamental objectives adalah tujuan akhir dalam konteks keputusan; means objectives adalah sarana mencapainya. Turun dalam hierarki fundamental: “Apa maksudnya?”; dari fundamental ke means: “Bagaimana mencapainya?”',{w:920,h:70});return b.done()}),
 mT('vftcar','dn','Peta VFT: tujuan, sarana, atribut','Hierarki nilai kasus memilih mobil',()=>mTree('Peta Value-Focused Thinking — Memiliki Mobil Baru',`Fundamental objective|Maksimalkan kualitas hidup
  Means objective|Minimalkan biaya pemeliharaan
    Biaya perbaikan dan perawatan
      Atribut|Biaya pemeliharaan & perbaikan tahunan
  Means objective|Minimalkan jumlah masalah
    Masalah mekanis dan hal kebetulan
      Atribut|Jumlah masalah mekanis & kecelakaan per tahun
  Means objective|Maksimalkan waktu bersama keluarga
  Means objective|Maksimalkan kenikmatan hidup`,{w:230,h:70,sub:'Fundamental objective → means objectives → atribut pengukur; alternatif disusun setelah nilai jelas'})),
 mT('smartvt','dn','SMART: value tree lokasi kantor','Atribut manfaat dan biaya',()=>mTree('Value Tree SMART — Memilih Lokasi Kantor',`Lokasi kantor
  Manfaat
    Turnover
      Kedekatan dengan pelanggan
      Visibilitas
      Citra (image)
    Kondisi kerja
      Ukuran ruang
      Kenyamanan
      Parkir mobil
  Biaya
    Sewa
    Kebersihan
    Listrik`,{stack:true,w:200,h:52,sub:'Atribut di level terendah dinilai dan diberi bobot; biaya dipisahkan untuk analisis manfaat vs biaya'})),
 mT('smartcase','dn','SMART: perhitungan nilai agregat','Bobot ternormalisasi × nilai atribut',()=>mTab('SMART — Nilai Agregat Lokasi Kantor','Bobot swing dinormalisasi: 100, 80, 70, 30, 20, 10 (total 310)',[200,110,160,160,160],[
  ['Atribut','Bobot','Dago','Soekarno Hatta','Buah Batu'],['Kedekatan pelanggan','0,32','40 → 12,8','70 → 22,4','20 → 6,4'],['Visibilitas','0,26','60 → 15,6','50 → 13,0','80 → 20,8'],['Citra','0,23','90 → 20,7','30 → 6,9','10 → 2,3'],
  ['Ukuran ruang','0,10','100 → 10,0','55 → 5,5','30 → 3,0'],['Kenyamanan','0,06','60 → 3,6','30 → 1,8','100 → 6,0'],['Parkir mobil','0,03','70 → 2,1','90 → 2,7','30 → 0,9'],['Nilai agregat','1,00','64,8','52,3','39,4']],
  {center:true,fc:(i,j)=>i===7&&j===2?C.green:i===7?C.slate:null,note:'Langkah berikutnya: bandingkan manfaat dengan total biaya tahunan. Lokasi di efficient frontier dipilih menurut nilai rupiah yang rela dibayar per poin manfaat.'})),
 mT('dtroll','dn','Pohon keputusan: rolling back','Simpul keputusan, simpul peluang, expected value',()=>{const b=TB(),y0=mHead(b,900,'Pohon Keputusan — Rolling Back Expected Value','□ simpul keputusan (dapat dikendalikan) · ○ simpul peluang (hanya probabilitas yang diketahui)');
  b.n('d','g_rect',40,y0+200,'Pilih\nstrategi',{w:110,h:70,st:{...cs('blue'),b:1}});
  b.n('c1','g_circle',280,y0+40,'EV 140',{w:90,h:90,st:cs('amber',{b:1})});b.n('c2','g_circle',280,y0+250,'EV 132',{w:90,h:90,st:cs('amber',{b:1})});b.n('s','g_round',280,y0+430,'Jual: pasti 120',{w:170,h:52,st:cs('slate')});
  const R=(id,y,l,c)=>b.n(id,'g_round',520,y,l,{w:230,h:52,st:cs(c)});R('r1',y0,'Permintaan tinggi (0,6) → 300','green');R('r2',y0+110,'Permintaan rendah (0,4) → −100','pink');R('r3',y0+220,'Permintaan tinggi (0,6) → 180','green');R('r4',y0+320,'Permintaan rendah (0,4) → 60','pink');
  b.e('d','c1',{l:'Ekspansi'}).e('d','c2',{l:'Tunggu'}).e('d','s',{l:'Jual'}).e('c1','r1').e('c1','r2').e('c2','r3').e('c2','r4');
  b.n('n','g_note',790,y0+160,'EV(Ekspansi) = 0,6·300 + 0,4·(−100) = 140\nEV(Tunggu) = 0,6·180 + 0,4·60 = 132\nJual = 120\n→ Pilih Ekspansi',{w:320,h:130});return b.done()}),
 mT('senstools','dn','Alat analisis sensitivitas','Plot graph, spider graph, tornado diagram',()=>mGrid('Alat Grafik Analisis Sensitivitas','Mempelajari bagaimana asumsi tentang masa depan (parameter) memengaruhi keputusan yang direkomendasikan',3,300,170,[
  ['Plot graph','blue','Pengaruh perubahan probabilitas (prior) terhadap pilihan terbaik.'],['Spider graph','green','Perubahan expected payoff bila satu parameter (biaya atau pendapatan) berubah hingga ±10%.'],['Tornado diagram','amber','Mengurutkan parameter dari yang paling besar pengaruhnya terhadap hasil.']]).done())
);

/* ---------- gallery categories by diagram type and use ---------- */
TCAT.length=0;TCAT.push(['flow','Flowchart, proses & SOP'],['org','Struktur organisasi & hierarki'],['grid','Matriks, kuadran & kisi'],['canvas','Kanvas, papan & dasbor'],['table','Tabel & lembar kerja'],['stage','Siklus & tahapan'],
 ['tree','Pohon, sebab-akibat & keputusan'],['map','Peta hubungan & konsep'],['time','Linimasa & jadwal'],['stack','Corong & piramida'],['sw','Perangkat lunak & data'],['infra','Jaringan & cloud'],['ui','Wireframe']);
(()=>{const M={flow:'flow bpln bpmn sop userflow onboard disposisi sppd p2p o2c pbj cuti reimburse vsm',org:'org panitia ptorg holding mnc kementerian pemda wbs',
 grid:'swot eis stake ansoff risk pestel bcg gemk tows errc genstrat ninebox johari disc tki permap mix7p empathy dmclass dmstyle groupdm gty pruitt rb gcg waste comppri ceoexc dmapproach senstools',
 canvas:'bmc lean vpc charter kanban retro bsc okr kpidash threelines aigov',table:'raci logframe doa vrio cjm sipoc kt ktsa ktpa payoff dmcont sys12 heur distint negdil negprep smartcase',
 stage:'pdca h2r perf asn crisp dmaic kotter adkar stp plc tuckman negproc capbud perencanaan iso31000 dmmodel smart analev scor vchain cicd proact creative aftvft',
 tree:'fish fivewhy dtree dtroll dupont wacc pohonkinerja ahp smap ktproc vftcar smartvt',map:'mind venn golden ikigai mck7s porter multiparty zopa fundmeans',time:'road gantt ccc',stack:'funnel kirk cbbe rca',
 sw:'t3 ms erd cls uc seq stm c4 erdsch',infra:'net cloud',ui:'wfweb wfmob'},by={};
 for(const[c,ids]of Object.entries(M))for(const id of ids.split(' '))by[id]=c;
 for(const t of TPL)t.c=by[t.id]||'map'})();

KW2.push([/kepner|tregoe|must.*want|spray gun/i,'kt'],[/situation analysis|timing.*trend.*impact/i,'ktsa'],[/problem analysis|is\s*\/\s*is not/i,'ktpa'],[/potential problem|\bppa\b/i,'ktproc'],[/root cause|akar masalah|containment|gunung es/i,'rca'],
 [/deskriptif.*normatif|normative|prescriptive/i,'dmapproach'],[/proses kreatif|creative process|inkubasi/i,'creative'],[/value.?focused|alternative.?focused|\bvft\b|\baft\b/i,'aftvft'],[/proact|smart choices/i,'proact'],
 [/fundamental objective|means objective|means.?ends/i,'fundmeans'],[/value tree|pohon nilai/i,'smartvt'],[/rolling back|backward induction|expected value|\bemv\b/i,'dtroll'],[/tornado|spider graph|sensitivitas|sensitivity/i,'senstools']);
