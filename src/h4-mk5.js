/* ===================== H4. decision making & negotiation (MK5) plus other MBA course frameworks ===================== */
TCAT.push(['dn','Keputusan & negosiasi (MK5)'],['ana','Analitik bisnis']);
TPL.push(
/* ---------- Keputusan (MK5) ---------- */
 mT('dmmodel','dn','Model pengambilan keputusan 6 langkah','Klasifikasi masalah sampai kontrol keputusan',()=>{const b=mChev('Model Pengambilan Keputusan','Enam langkah; hasil kontrol menjadi umpan balik ke langkah sebelumnya',[
  ['1. Klasifikasi & definisikan masalah','Terprogram atau tidak? Rumuskan kesenjangan antara kondisi aktual dan yang diinginkan'],['2. Tetapkan tujuan & kriteria','Kriteria wajib dan diinginkan; bobot kriteria, misalnya metode Kepner-Tregoe'],
  ['3. Hasilkan alternatif kreatif','Brainstorming, nominal grouping, Delphi, synectics'],['4. Analisis & pilih alternatif','Pohon keputusan, matriks berbobot, analisis biaya-manfaat'],['5. Rencanakan & jalankan','Siapa, apa, kapan; komunikasikan keputusan'],['6. Kontrol keputusan','Checkpoint disusun saat perencanaan untuk memantau hasil']],{w:185,dh:110,ch:84,fs:12});
  b.n('fb','g_round',40,300,'Umpan balik: bila kontrol menunjukkan keputusan tidak berjalan, kembali ke langkah sebelumnya',{w:1110,h:44,st:cs('slate',{fs:13})});return b.done()}),
 mT('dmclass','dn','Klasifikasi keputusan','Struktur, kondisi, level, dan tipe keputusan',()=>mGrid('Klasifikasi Keputusan','Empat dimensi untuk mengelompokkan sebuah keputusan',2,400,180,[
  ['Struktur','blue','• Terprogram: rutin, berulang, ada aturannya\n• Tidak terprogram: baru, signifikan, tidak rutin'],['Kondisi','amber','• Kepastian: hasil tiap alternatif diketahui\n• Risiko: peluang hasil dapat diperkirakan\n• Ketidakpastian: peluang tidak diketahui'],
  ['Level','green','• Individu: cepat, untuk keputusan rutin\n• Kelompok: lebih banyak informasi dan penerimaan'],['Tipe','violet','• Rasional: mengikuti semua langkah model\n• Bounded rationality: informasi dan waktu terbatas, cukup memuaskan (satisficing)']]).done()),
 mT('dmstyle','dn','Gaya pengambilan keputusan','Reflexive, consistent, reflective',()=>mGrid('Gaya Pengambilan Keputusan',null,3,300,200,[
  ['Reflexive','pink','Cepat dan tegas, tanpa mengumpulkan semua informasi.\nRisiko: pemborosan dan pekerjaan berulang karena keputusan kurang matang.'],
  ['Consistent','green','Seimbang antara kecepatan dan ketelitian; mempertimbangkan informasi dan alternatif secukupnya.\nUmumnya paling efektif.'],
  ['Reflective','blue','Teliti, mengumpulkan banyak informasi dan alternatif.\nRisiko: menunda, kehilangan peluang, membuang waktu dan sumber daya.']]).done()),
 mT('dmcont','dn','Kontinum teknik kuantitatif–kualitatif','Kapan memakai teknik kuantitatif atau kualitatif',()=>mTab('Kontinum Teknik Keputusan',null,[200,330,330],[
  ['Aspek','Teknik kualitatif','Teknik kuantitatif'],['Dasar keputusan','Pengalaman dan penilaian subjektif','Objektif, terutama berbasis matematika'],['Jenis keputusan','Terprogram, tidak signifikan','Tidak terprogram, signifikan'],
  ['Kondisi','Kepastian','Risiko dan ketidakpastian'],['Langkah model','Boleh melewati beberapa langkah','Mengikuti semua langkah'],['Level','Umumnya individu','Umumnya kelompok']])),
 mT('sys12','dn','System 1 vs System 2','Dua cara berpikir dan sumber kesalahan keputusan',()=>mTab('System 1 dan System 2','Kerangka dual-process (Kahneman)',[200,330,330],[
  ['','System 1 (intuitif)','System 2 (reflektif)'],['Sifat','Otomatis, cepat, asosiatif','Terkendali, serial, butuh usaha'],['Proses','Tidak transparan, berbasis pola','Sadar, menerapkan aturan dan logika'],
  ['Kekuatan','Respons cepat dalam situasi familiar','Akurat untuk masalah analitis'],['Kelemahan','Rentan heuristik dan bias','Lambat, mudah lelah'],['Contoh','Menjawab spontan soal widget: 100 menit','Menghitung ulang: 5 menit']],
  {fc:(i,j)=>i&&j?(j===1?C.amber:C.blue):null})),
 mT('heur','dn','Heuristik & bias keputusan','Availability, representativeness, anchoring, dan bias lain',()=>mTab('Heuristik dan Bias dalam Keputusan','Tiga heuristik Tversky–Kahneman beserta bias yang sering menyertai',[210,330,330],[
  ['Heuristik / bias','Pengertian','Contoh bisnis dan cara menangkal'],['Availability','Peluang dinilai dari mudahnya contoh diingat','Takut naik pesawat, tidak takut motor. Tangkal: lihat data dasar (base rate)'],
  ['Representativeness','Peluang dinilai dari kemiripan dengan stereotip','Kandidat dianggap sukses karena mirip karyawan sukses lama. Tangkal: kriteria seleksi terstruktur'],
  ['Anchoring & adjustment','Perkiraan bertolak dari angka awal, penyesuaian kurang','Target tahun lalu dijadikan patokan. Tangkal: buat beberapa jangkar independen'],
  ['Confirmation bias','Mencari informasi yang mendukung keyakinan','Hanya membaca riset yang setuju. Tangkal: tunjuk devil\'s advocate'],['Overconfidence','Terlalu yakin pada perkiraan sendiri','Jadwal proyek terlalu optimistis. Tangkal: pre-mortem, rentang perkiraan']])),
 mT('kt','dn','Matriks keputusan berbobot','Kriteria berbobot × skor alternatif (Kepner-Tregoe)',()=>mTab('Matriks Keputusan Berbobot — Pemilihan Vendor','Skor 1–10; nilai = bobot × skor',[200,110,170,170,170],[
  ['Kriteria','Bobot','Vendor A','Vendor B','Vendor C'],['Harga','40%','8 → 3,2','6 → 2,4','9 → 3,6'],['Kualitas','30%','6 → 1,8','9 → 2,7','5 → 1,5'],['Layanan purna jual','20%','7 → 1,4','8 → 1,6','6 → 1,2'],
  ['Waktu kirim','10%','9 → 0,9','7 → 0,7','6 → 0,6'],['Total','100%','7,3','7,4 (terpilih)','6,9']],{center:true,fc:(i,j)=>i===5&&j===3?C.green:i===5?C.slate:null,
  note:'Kriteria wajib (must) disaring lebih dulu: alternatif yang tidak memenuhinya gugur sebelum dinilai.'})),
 mT('smart','dn','Metode SMART','Simple Multi-Attribute Rating Technique, langkah demi langkah',()=>{const b=mChev('Metode SMART (Simple Multi-Attribute Rating Technique)',null,[
  ['1. Pemutus & tujuan','Siapa yang memutuskan dan apa sasarannya'],['2. Daftar alternatif','Semua pilihan yang layak'],['3. Atribut (kriteria)','Susun pohon nilai; atribut terukur dan tidak tumpang tindih'],['4. Skor nilai','Nilai tiap alternatif per atribut, skala 0–100'],
  ['5. Bobot atribut','Swing weighting, dinormalisasi hingga jumlahnya 1'],['6. Nilai agregat','Σ bobot × skor; pilih nilai tertinggi'],['7. Analisis sensitivitas','Uji apakah pilihan berubah bila bobot digeser']],{w:165,dh:110,ch:84,fs:12});
  b.n('cf','g_rect',40,300,'Nilai agregat alternatif j:  V(j) = Σ wᵢ · vᵢ(j),  dengan Σ wᵢ = 1',{w:1155,h:44,st:{...cs('violet'),b:1,fs:14}});return b.done()}),
 mT('ahp','dn','Hierarki AHP','Tujuan, kriteria, alternatif dengan bobot prioritas',()=>{const b=TB(),y0=mHead(b,900,'Analytic Hierarchy Process — Pemilihan Lokasi Gudang','Bobot dari perbandingan berpasangan; rasio konsistensi (CR) sebaiknya < 0,10');
  b.n('g','g_round',380,y0,'Tujuan:\nPilih lokasi gudang terbaik',{w:240,h:70,st:{...MDARK,fs:14}});
  [['c0','Biaya\n0,45'],['c1','Akses\n0,30'],['c2','Keamanan\n0,25']].forEach(([id,l],i)=>{b.n(id,'g_round',100+i*300,y0+150,l,{w:200,h:64,st:cs('blue',{b:1})});b.e('g',id)});
  [['a0','Bekasi\n0,360'],['a1','Karawang\n0,325'],['a2','Cikarang\n0,315']].forEach(([id,l],i)=>{b.n(id,'g_round',100+i*300,y0+330,l,{w:200,h:64,st:cs(i===0?'green':'amber',{b:1})});for(let k=0;k<3;k++)b.e('c'+k,id,{r:'link',end:'none'})});
  b.n('n','g_note',780,y0+20,'Bobot lokal per kriteria:\nBiaya 0,5 / 0,3 / 0,2\nAkses 0,2 / 0,3 / 0,5\nKeamanan 0,3 / 0,4 / 0,3\n→ Bekasi unggul (0,360)',{w:240,h:130});return b.done()}),
 mT('payoff','dn','Keputusan di bawah ketidakpastian','Tabel payoff: maximax, maximin, minimax regret, Laplace',()=>mTab('Keputusan di Bawah Ketidakpastian — Ekspansi Pabrik','Payoff dalam Rp juta; peluang kondisi pasar tidak diketahui',[220,140,140,150,150,150],[
  ['Alternatif','Pasar baik','Pasar buruk','Maximax','Maximin','Regret maks.'],['Pabrik besar','200','−180','200 ✓','−180','180'],['Pabrik kecil','100','−20','100','−20','100 ✓'],['Tidak ekspansi','0','0','0','0 ✓','200']],
  {center:true,fc:(i,j,t)=>/✓/.test(t)?C.green:null,note:'Optimis (maximax) → pabrik besar · Pesimis (maximin) → tidak ekspansi · Minimax regret → pabrik kecil · Laplace (rata-rata sama): besar 10, kecil 40, tidak 0 → pabrik kecil'})),
 mT('groupdm','dn','Teknik keputusan kelompok','Brainstorming, nominal group, Delphi, devil\'s advocate',()=>mGrid('Teknik Pengambilan Keputusan Kelompok',null,2,420,170,[
  ['Brainstorming','blue','Hasilkan ide sebanyak mungkin tanpa menilai dulu; penilaian dilakukan setelah sesi.'],['Nominal group technique','green','Tiap anggota menulis ide sendiri, presentasi bergiliran, diskusi, lalu voting tertutup.'],
  ['Delphi','amber','Pakar memberi pendapat secara anonim dalam beberapa putaran sampai muncul konsensus.'],['Devil\'s advocate','pink','Satu orang ditugaskan menentang usulan untuk menguji asumsi dan mencegah groupthink.']]).done()),

/* ---------- Negosiasi (MK5) ---------- */
 mT('zopa','dn','BATNA, reservation point & ZOPA','Zona kesepakatan antara batas penjual dan pembeli',()=>{const b=TB(),y0=mHead(b,1000,'BATNA, Reservation Point, dan ZOPA — Jual Beli Rumah','Harga dalam Rp juta. Kesepakatan hanya mungkin di dalam ZOPA');
  const X=v=>Math.round(80+(v-700)*2.4),Y=y0+170;b.n('ax','g_aline',X(700),Y,'',{w:X(1100)-X(700),h:20,st:{sw:2}});
  [700,750,800,850,900,950,1000,1050,1100].forEach(v=>b.t('v'+v,X(v)-30,Y+24,60,22,String(v),{ta:'c',fs:12,tc:'#5a7886'}));
  b.n('z','g_rect',X(800),Y-60,'ZOPA  800 – 950',{w:X(950)-X(800),h:50,st:{...cs('green'),b:1,fs:14}});
  const M=(id,v,l,c,up)=>{b.n(id,'o_mile',X(v)-12,Y-2,'',{w:24,h:24,st:{fill:C[c][1],stroke:C[c][1]}});b.t(id+'l',X(v)-90,up?Y-130:Y+56,180,60,l,{ta:'c',fs:12.5,b:1,tc:C[c][1]})};
  M('so',1050,'Tawaran awal penjual\n(jangkar) 1.050','pink',true);M('sr',800,'Reservation point penjual\n800 (BATNA: tawaran lain 790)','pink',false);
  M('bo',750,'Tawaran awal pembeli\n750','blue',true);M('br',950,'Reservation point pembeli\n950 (BATNA: rumah lain setara 940)','blue',false);
  b.n('n','g_note',80,Y+140,'BATNA = alternatif terbaik bila tidak sepakat; menentukan titik mundur. Perbaiki BATNA sebelum berunding dan jangan buka reservation point Anda.',{w:700,h:70});return b.done()}),
 mT('distint','dn','Negosiasi distributif vs integratif','Membagi kue vs memperbesar kue',()=>mTab('Negosiasi Distributif vs Integratif',null,[200,330,330],[
  ['Aspek','Distributif (win-lose)','Integratif (win-win)'],['Tujuan','Mengklaim bagian kue sebesar mungkin','Memperbesar kue lalu membaginya'],['Isu','Biasanya satu isu (misalnya harga)','Banyak isu yang bisa dipertukarkan'],
  ['Informasi','Disembunyikan, strategis','Dibagikan: kepentingan dan prioritas'],['Hubungan','Jangka pendek','Jangka panjang'],['Taktik','Jangkar, konsesi bertahap, batas waktu','Logrolling, bridging, opsi paket, kriteria objektif']],
  {fc:(i,j)=>i&&j?(j===1?C.orange:C.green):null})),
 mT('pruitt','dn','Teknik negosiasi integratif','Expanding the pie, logrolling, kompensasi, cost cutting, bridging',()=>mGrid('Teknik Mencapai Kesepakatan Integratif','Contoh: negosiasi kontrak pasokan antara pabrik dan distributor',3,300,170,[
  ['Memperbesar kue','blue','Tambah sumber daya: kontrak 2 tahun memberi volume lebih besar untuk kedua pihak.'],['Logrolling','green','Tukar isu berbeda prioritas: distributor dapat diskon, pabrik dapat pembayaran lebih cepat.'],
  ['Kompensasi nonspesifik','amber','Satu pihak mendapat yang diminta, pihak lain dibayar dengan bentuk lain (misalnya promosi bersama).'],['Pemotongan biaya','pink','Kurangi biaya pihak yang mengalah: pabrik menanggung ongkos kirim.'],
  ['Bridging','violet','Cari opsi baru yang memenuhi kepentingan inti kedua pihak: sistem konsinyasi.']]).done()),
 mT('tki','dn','Gaya konflik Thomas-Kilmann','Ketegasan × kerja sama: lima gaya negosiasi',()=>{const b=TB(),y0=mHead(b,900,'Gaya Menangani Konflik Thomas-Kilmann','Sumbu: ketegasan (memenuhi kepentingan sendiri) × kerja sama (memenuhi kepentingan pihak lain)'),x0=130,W=640,H=420;
  b.n('fr','g_rect',x0,y0,'',{w:W,h:H,st:{fill:'none',stroke:'#c7d6dd'}});
  const S=(id,x,y,l,c)=>b.n(id,'g_round',x0+x-110,y0+y-40,l,{w:220,h:80,st:cs(c,{b:1,fs:13})});
  S('cp',90+40,70,'Bersaing (competing)\nmenang-kalah','pink');S('cl',W-130,70,'Berkolaborasi (collaborating)\nmenang-menang','green');S('co',W/2,H/2,'Berkompromi (compromising)\nsama-sama mengalah','amber');
  S('av',130,H-70,'Menghindar (avoiding)\nkalah-kalah','slate');S('ac',W-130,H-70,'Mengakomodasi (accommodating)\nkalah-menang','blue');
  const rot=(id,cx,cy,w,l)=>{b.t(id,cx-w/2,cy-14,w,28,l,{ta:'c',va:'m',b:1,fs:14});b.get(id).rot=270};rot('ay',x0-40,y0+H/2,300,'Ketegasan →');
  b.t('ax',x0,y0+H+10,W,28,'Kerja sama →',{ta:'c',b:1,fs:14});return b.done()}),
 mT('negdil','dn','Dilema negosiator','Menciptakan vs mengklaim nilai (Lax & Sebenius)',()=>mTab('Dilema Negosiator — Create or Claim',null,[220,300,300],[
  ['A \\ B','B menciptakan nilai','B mengklaim nilai'],['A menciptakan nilai','Baik / Baik\nkesepakatan integratif','Buruk sekali / Hebat\nA dieksploitasi'],['A mengklaim nilai','Hebat / Buruk sekali\nB dieksploitasi','Biasa / Biasa\nnilai tertinggal di meja']],
  {center:true,fc:(i,j)=>i===1&&j===1?C.green:i===2&&j===2?C.amber:i&&j?C.pink:null,note:'Strategi yang disarankan: bangun kepercayaan, bagikan informasi secara bertahap dan timbal balik, dan lindungi diri dengan BATNA yang kuat.'})),
 mT('gty','dn','Negosiasi berprinsip (Getting to Yes)','Empat prinsip Fisher & Ury',()=>mGrid('Negosiasi Berprinsip — Getting to Yes','Fisher dan Ury, Harvard Negotiation Project',2,420,170,[
  ['1. Pisahkan orang dari masalah','blue','Tangani hubungan dan emosi secara terpisah dari substansi; lunak pada orang, tegas pada masalah.'],['2. Fokus pada kepentingan, bukan posisi','green','Tanyakan “mengapa” di balik tuntutan; kepentingan yang sama bisa dipenuhi lewat banyak posisi.'],
  ['3. Ciptakan opsi untuk keuntungan bersama','amber','Pisahkan sesi mencari opsi dari sesi memutuskan; cari opsi yang murah bagi Anda tetapi bernilai bagi lawan.'],['4. Gunakan kriteria objektif','violet','Harga pasar, preseden, standar profesional, atau penilaian pihak ketiga.']]).done()),
 mT('negprep','dn','Lembar persiapan negosiasi','Isu, prioritas, BATNA, target, tawaran awal',()=>mTab('Lembar Persiapan Negosiasi — Kontrak Kerja',null,[220,330,330],[
  ['Komponen','Pihak kami','Perkiraan pihak lawan'],['Isu yang dirundingkan','Gaji, bonus, kerja jarak jauh, tanggal mulai','Gaji, tanggal mulai, masa ikatan'],['Kepentingan','Penghasilan stabil, fleksibilitas','Biaya terkendali, mulai cepat'],
  ['Prioritas','1 gaji · 2 jarak jauh · 3 bonus · 4 tanggal','1 tanggal mulai · 2 gaji · 3 masa ikatan'],['BATNA','Tawaran lain Rp 22 juta/bulan','Kandidat kedua, mulai 2 bulan lagi'],['Reservation point','Rp 23 juta + 2 hari jarak jauh','Sekitar Rp 26 juta'],
  ['Target','Rp 26 juta + 3 hari jarak jauh','Rp 23 juta'],['Tawaran awal','Rp 28 juta','Rp 21 juta'],['Konsesi yang disiapkan','Tanggal mulai lebih cepat','Bonus kinerja, kerja jarak jauh']])),
 mT('negproc','dn','Tahapan proses negosiasi','Persiapan, pembukaan, tawar-menawar, penutupan, implementasi',()=>mChev('Tahapan Proses Negosiasi',null,[
  ['1. Persiapan','Kenali isu, kepentingan, BATNA, reservation point, dan target'],['2. Membangun hubungan','Pahami pihak lawan, bangun kepercayaan, sepakati agenda'],['3. Pembukaan','Sampaikan tawaran awal yang beralasan (jangkar)'],
  ['4. Tawar menawar','Konsesi bertahap, pertukaran isu, cari opsi integratif'],['5. Penutupan','Rangkum kesepakatan, tulis, dan tanda tangani'],['6. Implementasi','Pantau pelaksanaan dan tindak lanjut']],{w:200,dh:110,ch:76,fs:12.5}).done()),
 mT('multiparty','dn','Negosiasi multipihak','Pihak, koalisi, dan tahapan perundingan',()=>{const b=TB(),y0=mHead(b,900,'Negosiasi Multipihak — Proyek Kawasan Industri','Koalisi terbentuk antara pihak dengan kepentingan yang sejalan');
  b.n('m','g_circle',380,y0+140,'Fasilitator /\nketua rapat',{w:150,h:150,st:{...MDARK,fs:14}});
  [['p0',140,y0,'Pemerintah daerah','blue'],['p1',640,y0,'Investor','green'],['p2',40,y0+330,'Warga sekitar','amber'],['p3',380,y0+400,'Serikat pekerja','pink'],['p4',720,y0+330,'LSM lingkungan','violet']]
   .forEach(([id,x,y,l,c])=>{b.n(id,'g_round',x,y,l,{w:190,h:64,st:cs(c,{b:1})});b.e('m',id,{r:'link',end:'none'})});
  b.e('p0','p1',{dash:'dash',l:'Koalisi',end:'none'}).e('p2','p4',{dash:'dash',l:'Koalisi',end:'none'});
  b.n('n','g_note',960,y0+60,'Tahapan:\n1. Pra-negosiasi: siapa terlibat, aturan, peran\n2. Negosiasi formal: agenda, kepentingan, opsi\n3. Kesepakatan: ringkas, setujui, dan pantau',{w:260,h:150});return b.done()}),

/* ---------- Kepemimpinan & perilaku organisasi (MK1) ---------- */
 mT('disc','hr','Profil DISC','Dominant, Influencing, Steady, Compliant',()=>mGrid('Profil Perilaku DISC',null,2,380,180,[
  ['D · Dominant (merah)','pink','Tegas, berorientasi hasil.\nCara berinteraksi: langsung ke inti, fokus pada hasil, jangan bertele-tele.'],['I · Influencing (kuning)','amber','Antusias, persuasif, suka bersosialisasi.\nCara berinteraksi: beri ruang bercerita, sisakan waktu sosial, tulis detailnya.'],
  ['C · Compliant (biru)','blue','Teliti, analitis, taat aturan.\nCara berinteraksi: siapkan data akurat, pro-kontra, hindari kejutan.'],['S · Steady (hijau)','green','Sabar, pendengar yang baik, loyal.\nCara berinteraksi: beri waktu beradaptasi, jelaskan tujuan dan peran.']],
  {y:'Tempo',yl:['Cepat / terbuka','Tenang / tertutup'],x:'Fokus',xl:['Tugas','Orang']}).done()),
 mT('tuckman','hr','Tahap perkembangan tim (Tuckman)','Forming, storming, norming, performing, adjourning',()=>mChev('Tahap Perkembangan Tim (Tuckman)',null,[
  ['Forming','Saling mengenal, peran belum jelas.\nPemimpin: beri arahan dan tujuan'],['Storming','Muncul konflik dan perbedaan.\nPemimpin: fasilitasi, tegaskan norma'],['Norming','Norma dan kepercayaan terbentuk.\nPemimpin: dukung, delegasikan'],
  ['Performing','Tim mandiri dan produktif.\nPemimpin: beri otonomi'],['Adjourning','Tugas selesai, tim dibubarkan.\nPemimpin: apresiasi dan evaluasi']],{w:220}).done()),
 mT('johari','hr','Jendela Johari','Area terbuka, buta, tersembunyi, tak dikenal',()=>mGrid('Jendela Johari',null,2,330,170,[
  ['Terbuka (open)','green','Diketahui diri sendiri dan orang lain. Perluas lewat keterbukaan dan umpan balik.'],['Buta (blind)','amber','Diketahui orang lain, tidak oleh diri sendiri. Kurangi dengan meminta umpan balik.'],
  ['Tersembunyi (hidden)','blue','Diketahui diri sendiri, tidak oleh orang lain. Kurangi dengan berbagi (self-disclosure).'],['Tak dikenal (unknown)','slate','Tidak diketahui siapa pun. Temukan lewat pengalaman baru dan refleksi.']],
  {y:'Orang lain',yl:['Tahu','Tidak tahu'],x:'Diri sendiri',xl:['Tahu','Tidak tahu'],top:true}).done()),
 mT('ikigai','hr','Ikigai','Empat lingkaran: suka, mahir, dibutuhkan, dibayar',()=>{const b=TB(),y0=mHead(b,900,'Ikigai — Alasan untuk Hidup','Ikigai hanya ada di titik temu keempat lingkaran'),cx=380,cy=y0+300,R=170,o=110;
  [['a','Yang Anda sukai',0,-o,'pink'],['b','Yang Anda kuasai',-o,0,'blue'],['c','Yang dibutuhkan dunia',o,0,'green'],['d','Yang bisa dibayar',0,o,'amber']].forEach(([id,l,dx,dy,c])=>{b.n(id,'g_circle',cx+dx-R,cy+dy-R,'',{w:R*2,h:R*2,st:{fill:'none',stroke:C[c][1],sw:3}});
   b.t(id+'l',cx+dx*2.1-105,cy+dy*2.05-14,210,28,l,{ta:'c',b:1,fs:14,tc:C[c][1]})});
  [['Passion',-60,-60],['Mission',60,-60],['Profession',-60,60],['Vocation',60,60]].forEach(([l,dx,dy],i)=>b.t('o'+i,cx+dx-50,cy+dy-12,100,24,l,{ta:'c',fs:13}));
  b.n('ik','g_circle',cx-38,cy-38,'IKIGAI',{w:76,h:76,st:{...MDARK,fs:12}});return b.done()}),
 mT('ceoexc','hr','CEO Excellence (McKinsey)','Enam tanggung jawab utama pemimpin puncak',()=>mGrid('CEO Excellence — Enam Dimensi (McKinsey)',null,3,300,150,[
  ['Menetapkan arah','blue','Visi · strategi · alokasi sumber daya'],['Menyelaraskan organisasi','green','Budaya · desain organisasi · manajemen talenta'],['Menggerakkan lewat para pemimpin','amber','Komposisi tim · kerja tim · ritme operasi'],
  ['Melibatkan dewan','violet','Hubungan · kapabilitas · rapat dewan'],['Terhubung dengan pemangku kepentingan','teal','Tujuan inti · interaksi · momen krisis'],['Mengelola efektivitas pribadi','pink','Waktu & energi · model kepemimpinan · perspektif']]).done()),

/* ---------- Keuangan (MK2) ---------- */
 mT('capbud','strat','Alur penganggaran modal','Arus kas, WACC, NPV/IRR, keputusan investasi',()=>mChev('Alur Penganggaran Modal (Capital Budgeting)',null,[
  ['1. Identifikasi proyek','Usulan investasi: ekspansi, penggantian, proyek baru'],['2. Estimasi arus kas','Investasi awal, arus kas operasi inkremental, nilai sisa, modal kerja'],['3. Tentukan biaya modal','WACC sebagai tingkat diskonto, sesuaikan dengan risiko proyek'],
  ['4. Evaluasi','NPV > 0 diterima · IRR > WACC · payback · profitability index'],['5. Putuskan & post-audit','Pilih proyek, pantau realisasi dibanding proyeksi']],{w:220}).done()),
 mT('wacc','strat','Struktur WACC','Biaya utang, saham preferen, dan ekuitas berbobot',()=>mTree('Weighted Average Cost of Capital (WACC)',`WACC|≈ 9,5%
  Utang|bobot 40%
    Biaya utang sebelum pajak|rd = 8%
    Setelah pajak (T = 22%)|8% × (1 − 0,22) = 6,24%
  Saham preferen|bobot 10%
    Biaya saham preferen|rp = 9%
  Ekuitas biasa|bobot 50%
    Biaya ekuitas (CAPM)|rs = 5% + 1,2 × 6% = 12,2%`,{w:220,sub:'WACC = wd·rd·(1 − T) + wp·rp + ws·rs = 0,4·6,24% + 0,1·9% + 0,5·12,2% ≈ 9,5%'})),
 mT('ccc','strat','Siklus konversi kas','CCC = DIO + DSO − DPO',()=>{const b=TB(),y0=mHead(b,900,'Siklus Konversi Kas (Cash Conversion Cycle)','CCC = DIO + DSO − DPO = 45 + 30 − 35 = 40 hari'),D=8,x0=60;
  b.n('dio','o_bar',x0,y0+40,'Persediaan (DIO) 45 hari',{w:45*D,h:40,st:cs('amber',{b:1})});b.n('dso','o_bar',x0+45*D,y0+40,'Piutang (DSO) 30 hari',{w:30*D,h:40,st:cs('blue',{b:1})});
  b.n('dpo','o_bar',x0,y0+110,'Utang usaha (DPO) 35 hari',{w:35*D,h:40,st:cs('violet',{b:1})});b.n('cc','o_bar',x0+35*D,y0+180,'CCC 40 hari: kas tertahan',{w:40*D,h:40,st:cs('pink',{b:1})});
  [['Beli bahan',0],['Bayar pemasok',35],['Jual barang',45],['Terima kas',75]].forEach(([l,d],i)=>{b.n('m'+i,'o_mile',x0+d*D-12,y0+250,'',{w:24,h:24});b.t('ml'+i,x0+d*D-60,y0+280,120,40,l+'\nhari '+d,{ta:'c',fs:12})});
  b.n('n','g_note',x0+640,y0+40,'Memperpendek CCC: percepat penagihan (DSO ↓), kurangi persediaan (DIO ↓), negosiasikan termin pemasok (DPO ↑).',{w:260,h:120});return b.done()}),

/* ---------- Pemasaran (MK3) ---------- */
 mT('cbbe','mkt','Piramida ekuitas merek (Keller CBBE)','Salience, performance, imagery, judgments, feelings, resonance',()=>mStack('Piramida Ekuitas Merek Berbasis Pelanggan (Keller)','Dibangun dari bawah: identitas → makna → respons → hubungan',[
  ['Resonansi','Hubungan: loyalitas, keterikatan, komunitas, keterlibatan aktif','pink'],['Penilaian & perasaan','Respons: kualitas, kredibilitas · kehangatan, rasa aman, kebanggaan','amber'],
  ['Kinerja & citra','Makna: fungsi, keandalan, harga · kepribadian, nilai, pengalaman','blue'],['Kesadaran merek (salience)','Identitas: seberapa mudah merek diingat dan dikenali','green']],{pyr:true,w:560,min:220}).done()),

/* ---------- Operasi (MK4) ---------- */
 mT('scor','ops','Model SCOR','Plan, source, make, deliver, return, enable',()=>{const b=mChev('Model SCOR — Rantai Pasok','Versi klasik SCOR; Plan mengoordinasikan seluruh proses dari pemasok sampai pelanggan',[
  ['Source','Pengadaan bahan, pemilihan pemasok, penerimaan'],['Make','Produksi, pengujian, pengemasan'],['Deliver','Pesanan, gudang, distribusi'],['Return','Pengembalian barang dari pelanggan dan ke pemasok']],{w:240,dh:80});
  b.n('plan','g_rect',40,300,'PLAN — rencana permintaan, pasokan, kapasitas',{w:960,h:44,st:{...cs('violet'),b:1}});b.n('en','g_rect',40,354,'ENABLE — aturan bisnis, kinerja, data, risiko, kepatuhan',{w:960,h:44,st:{...cs('slate'),b:1}});return b.done()}),
 mT('waste','ops','8 pemborosan lean (TIMWOODS)','Transport, inventory, motion, waiting, overproduction, overprocessing, defects, skills',()=>mGrid('8 Pemborosan Lean (TIMWOODS)',null,4,240,140,[
  ['Transportasi','blue','Memindahkan barang yang tidak perlu'],['Persediaan','green','Stok berlebih menahan kas dan menyembunyikan masalah'],['Gerakan','amber','Gerakan pekerja yang tidak menambah nilai'],['Menunggu','pink','Menunggu bahan, mesin, atau persetujuan'],
  ['Produksi berlebih','violet','Membuat lebih banyak atau lebih cepat dari permintaan'],['Proses berlebih','teal','Pekerjaan melebihi yang dibutuhkan pelanggan'],['Cacat','orange','Produk salah yang harus diperbaiki atau dibuang'],['Keterampilan tak terpakai','slate','Ide dan kemampuan karyawan tidak dimanfaatkan']]).done()),
 mT('comppri','ops','Prioritas kompetitif operasi','Biaya, kualitas, waktu, fleksibilitas',()=>mGrid('Prioritas Kompetitif Strategi Operasi',null,2,400,160,[
  ['Biaya','green','Biaya per unit rendah: skala ekonomi, efisiensi, otomasi'],['Kualitas','blue','Kualitas desain dan konsistensi produk'],['Waktu (delivery)','amber','Pengiriman cepat dan tepat waktu'],['Fleksibilitas','violet','Variasi produk dan perubahan volume']]).done()),

/* ---------- Analitik bisnis (MK6) ---------- */
 mT('analev','ana','Empat level analitik','Deskriptif, diagnostik, prediktif, preskriptif',()=>mChev('Empat Level Analitik Bisnis','Nilai dan kompleksitas meningkat dari kiri ke kanan',[
  ['Deskriptif','Apa yang terjadi?\nDasbor, laporan, KPI'],['Diagnostik','Mengapa terjadi?\nDrill-down, korelasi, analisis akar masalah'],['Prediktif','Apa yang akan terjadi?\nRegresi, peramalan, machine learning'],['Preskriptif','Apa yang sebaiknya dilakukan?\nOptimasi, simulasi, rekomendasi']],{w:250}).done()),
 mT('crisp','ana','Siklus CRISP-DM','Proses standar proyek data mining dan analitik',()=>mCycle('Siklus CRISP-DM',null,['Pemahaman bisnis','Pemahaman data','Persiapan data','Pemodelan','Evaluasi','Penerapan (deployment)'],'Data',{r:200}).done()),
 mT('aigov','ana','Tata kelola AI','Prinsip, peran, dan siklus pengawasan AI',()=>mBlocks('Kerangka Tata Kelola AI di Perusahaan',null,[
  ['Prinsip',0,0,320,190,'blue','• Adil dan tidak diskriminatif\n• Transparan dan dapat dijelaskan\n• Privasi dan keamanan data\n• Akuntabilitas manusia'],['Peran',340,0,320,190,'green','• Dewan/komite AI\n• Pemilik model (bisnis)\n• Tim data & TI\n• Fungsi risiko, hukum, audit'],
  ['Siklus pengawasan',680,0,320,190,'amber','1. Inventarisasi kasus penggunaan\n2. Penilaian risiko\n3. Uji sebelum rilis\n4. Pemantauan & audit berkala']],{tw:1000}).done())
);

/* Copilot Lokal keywords */
KW2.push([/model (pengambilan )?keputusan|langkah keputusan|decision.?making model/i,'dmmodel'],[/klasifikasi keputusan|terprogram|programmed decision/i,'dmclass'],[/gaya (pengambilan )?keputusan|reflexive|reflective/i,'dmstyle'],
 [/kontinum|kuantitatif.*kualitatif/i,'dmcont'],[/system ?1|system ?2|dual.?process|kahneman/i,'sys12'],[/heuristi|bias kognitif|anchoring|availability/i,'heur'],[/matriks keputusan|weighted decision|kepner/i,'kt'],[/\bsmart\b.*(method|metode)|multi.?attribute/i,'smart'],
 [/\bahp\b|analytic hierarchy|perbandingan berpasangan/i,'ahp'],[/payoff|maximax|maximin|minimax|ketidakpastian/i,'payoff'],[/delphi|nominal group|keputusan kelompok|devil/i,'groupdm'],[/batna|zopa|reservation (point|price)/i,'zopa'],
 [/distributif|integratif|win.?win/i,'distint'],[/logrolling|bridging|expanding the pie|memperbesar kue/i,'pruitt'],[/thomas.?kilmann|gaya konflik|conflict style/i,'tki'],[/dilema negosiator|negotiator'?s dilemma|create.*claim/i,'negdil'],
 [/getting to yes|negosiasi berprinsip|fisher/i,'gty'],[/persiapan negosiasi|negotiation (plan|prep)/i,'negprep'],[/tahap(an)? negosiasi|proses negosiasi/i,'negproc'],[/multipihak|multiparty|koalisi/i,'multiparty'],
 [/\bdisc\b/i,'disc'],[/tuckman|forming|storming/i,'tuckman'],[/johari/i,'johari'],[/ikigai/i,'ikigai'],[/ceo excellence/i,'ceoexc'],[/capital budgeting|penganggaran modal|\bnpv\b|\birr\b/i,'capbud'],[/\bwacc\b|biaya modal/i,'wacc'],
 [/cash conversion|siklus konversi kas|\bccc\b/i,'ccc'],[/\bcbbe\b|ekuitas merek|brand equity|keller/i,'cbbe'],[/\bscor\b/i,'scor'],[/pemborosan|timwoods|7 waste|8 waste|muda\b/i,'waste'],[/prioritas kompetitif|competitive priorit/i,'comppri'],
 [/level analitik|deskriptif.*preskriptif|analytics maturity/i,'analev'],[/crisp.?dm/i,'crisp'],[/tata kelola ai|ai governance/i,'aigov']);
