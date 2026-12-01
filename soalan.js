/* ================= Bank soalan Ujian Diagnostik T4 (Pra & Pasca) =================
   DRAF – sila sahkan ketepatan matematik dan istilah (buku teks KSSM Tingkatan 4) sebelum digunakan.
   Setiap bab: 5 soalan aneka pilihan. Soalan pra dan pasca SAMA (susunan soalan dan pilihan dirawak).
   Format: { id, q:[BM, EN], o:[pilihan...], a: indeks jawapan betul }. Pilihan: 'teks sama' atau [BM, EN].
   PENTING: jangan ubah susunan/ID soalan selepas rintis bermula. */
(function(){
  window.HAP_DIAG={
    versi:'T4-1.0',
    tajuk:['Fungsi dan Persamaan Kuadratik dalam Satu Pemboleh Ubah','Asas Nombor','Penaakulan Logik','Operasi Set','Rangkaian dalam Teori Graf','Ketaksamaan Linear dalam Dua Pemboleh Ubah','Graf Gerakan','Sukatan Serakan Data Tak Terkumpul','Kebarangkalian Peristiwa Bergabung','Matematik Pengguna: Pengurusan Kewangan'],
    tajukEn:['Quadratic Functions and Equations in One Variable','Number Bases','Logical Reasoning','Operations on Sets','Network in Graph Theory','Linear Inequalities in Two Variables','Graphs of Motion','Measures of Dispersion for Ungrouped Data','Probability of Combined Events','Consumer Mathematics: Financial Management'],
    bab:{
    1:[
      {id:'T4B1S1',q:['Yang manakah fungsi kuadratik?','Which is a quadratic function?'],o:['f(x) = 2x² − 3x + 1','f(x) = 3x + 1','f(x) = 1/x²','f(x) = x³ − x'],a:0},
      {id:'T4B1S2',q:['Cari punca-punca bagi x² − 5x + 6 = 0.','Find the roots of x² − 5x + 6 = 0.'],o:[['2 dan 3','2 and 3'],['−2 dan −3','−2 and −3'],['1 dan 6','1 and 6'],['−1 dan 6','−1 and 6']],a:0},
      {id:'T4B1S3',q:['Bagi f(x) = −x² + 4, pekali x² adalah negatif. Graf f(x) berbentuk','For f(x) = −x² + 4, the coefficient of x² is negative. The graph of f(x) is shaped'],o:[['∩ dengan titik maksimum','∩ with a maximum point'],['∪ dengan titik minimum','∪ with a minimum point'],['∩ dengan titik minimum','∩ with a minimum point'],['garis lurus','a straight line']],a:0},
      {id:'T4B1S4',q:['Nyatakan paksi simetri bagi graf y = x² − 6x + 5.','State the axis of symmetry of the graph y = x² − 6x + 5.'],o:['x = 3','x = −3','x = 6','x = 5'],a:0},
      {id:'T4B1S5',q:['Tulis 2x(x − 3) = 5 dalam bentuk am ax² + bx + c = 0.','Write 2x(x − 3) = 5 in the general form ax² + bx + c = 0.'],o:['2x² − 6x − 5 = 0','2x² − 3x − 5 = 0','2x² − 6x + 5 = 0','x² − 6x − 5 = 0'],a:0}
    ],
    2:[
      {id:'T4B2S1',q:['Nyatakan nilai digit 3 dalam nombor 2314₅.','State the value of the digit 3 in the number 2314₅.'],o:['75','15','3','125'],a:0},
      {id:'T4B2S2',q:['Tukarkan 13₁₀ kepada nombor dalam asas dua.','Convert 13₁₀ to a number in base two.'],o:['1101₂','1011₂','1110₂','111₂'],a:0},
      {id:'T4B2S3',q:['Tukarkan 213₄ kepada nombor dalam asas sepuluh.','Convert 213₄ to a number in base ten.'],o:['39','213','27','57'],a:0},
      {id:'T4B2S4',q:['101₂ + 11₂ =','101₂ + 11₂ ='],o:['1000₂','112₂','111₂','1010₂'],a:0},
      {id:'T4B2S5',q:['Tukarkan 52₈ kepada nombor dalam asas dua.','Convert 52₈ to a number in base two.'],o:['101010₂','10110₂','110100₂','101100₂'],a:0}
    ],
    3:[
      {id:'T4B3S1',q:['Yang manakah suatu pernyataan?','Which is a statement?'],o:[['7 ialah nombor perdana.','7 is a prime number.'],['Tutup pintu itu.','Close the door.'],['x + 2 = 5','x + 2 = 5'],['Alangkah cantiknya bunga itu!','How beautiful that flower is!']],a:0},
      {id:'T4B3S2',q:['Nyatakan penafian bagi pernyataan "5 ialah nombor genap".','State the negation of the statement "5 is an even number".'],o:[['5 bukan nombor genap.','5 is not an even number.'],['5 ialah nombor ganjil dan genap.','5 is an odd and even number.'],['Semua nombor genap ialah 5.','All even numbers are 5.'],['5 ialah nombor perdana.','5 is a prime number.']],a:0},
      {id:'T4B3S3',q:['Nyatakan akas bagi implikasi "Jika x = 3, maka x² = 9".','State the converse of the implication "If x = 3, then x² = 9".'],o:[['Jika x² = 9, maka x = 3.','If x² = 9, then x = 3.'],['Jika x ≠ 3, maka x² ≠ 9.','If x ≠ 3, then x² ≠ 9.'],['Jika x² ≠ 9, maka x ≠ 3.','If x² ≠ 9, then x ≠ 3.'],['x = 3 jika dan hanya jika x² = 9.','x = 3 if and only if x² = 9.']],a:0},
      {id:'T4B3S4',q:['Tentukan nilai kebenaran bagi pernyataan majmuk "4 > 2 dan 3 < 1".','Determine the truth value of the compound statement "4 > 2 and 3 < 1".'],o:[['Palsu','False'],['Benar','True'],['Benar dan palsu','True and false'],['Tidak dapat ditentukan','Cannot be determined']],a:0},
      {id:'T4B3S5',q:['Premis 1: Jika hujan turun, maka jalan basah. Premis 2: Hujan turun. Apakah kesimpulannya?','Premise 1: If it rains, then the road is wet. Premise 2: It rains. What is the conclusion?'],o:[['Jalan basah.','The road is wet.'],['Hujan tidak turun.','It does not rain.'],['Jalan tidak basah.','The road is not wet.'],['Jika jalan basah, maka hujan turun.','If the road is wet, then it rains.']],a:0}
    ],
    4:[
      {id:'T4B4S1',q:['Diberi A = {1, 2, 3, 4} dan B = {3, 4, 5}. Cari A ∩ B.','Given A = {1, 2, 3, 4} and B = {3, 4, 5}. Find A ∩ B.'],o:['{3, 4}','{1, 2, 3, 4, 5}','{1, 2}','{5}'],a:0},
      {id:'T4B4S2',q:['Diberi A = {1, 2, 3, 4} dan B = {3, 4, 5}. Cari A ∪ B.','Given A = {1, 2, 3, 4} and B = {3, 4, 5}. Find A ∪ B.'],o:['{1, 2, 3, 4, 5}','{3, 4}','{1, 2, 5}','{1, 2, 3, 3, 4, 4, 5}'],a:0},
      {id:'T4B4S3',q:['Diberi ξ = {1, 2, 3, 4, 5, 6, 7, 8} dan A = {2, 4, 6, 8}. Cari A\'.','Given ξ = {1, 2, 3, 4, 5, 6, 7, 8} and A = {2, 4, 6, 8}. Find A\'.'],o:['{1, 3, 5, 7}','{2, 4, 6, 8}','{1, 2, 3, 4, 5, 6, 7, 8}','{ }'],a:0},
      {id:'T4B4S4',q:['Diberi n(A) = 12, n(B) = 9 dan n(A ∩ B) = 4. Cari n(A ∪ B).','Given n(A) = 12, n(B) = 9 and n(A ∩ B) = 4. Find n(A ∪ B).'],o:['17','21','25','13'],a:0},
      {id:'T4B4S5',q:['Diberi n(ξ) = 40 dan n(A ∪ B) = 32. Cari n[(A ∪ B)\'].','Given n(ξ) = 40 and n(A ∪ B) = 32. Find n[(A ∪ B)\'].'],o:['8','32','72','40'],a:0}
    ],
    5:[
      {id:'T4B5S1',q:['Suatu graf mempunyai 4 bucu dan 5 tepi. Hitung hasil tambah darjah semua bucu.','A graph has 4 vertices and 5 edges. Calculate the sum of the degrees of all vertices.'],o:['10','9','5','20'],a:0},
      {id:'T4B5S2',q:['Satu gelung pada suatu bucu menyumbang berapa darjah kepada bucu itu?','A loop at a vertex contributes how many degrees to that vertex?'],o:['2','1','0','4'],a:0},
      {id:'T4B5S3',q:['Apakah ciri-ciri graf mudah?','What are the characteristics of a simple graph?'],o:[['Tiada gelung dan tiada berbilang tepi','No loops and no multiple edges'],['Setiap tepi mempunyai arah','Every edge has a direction'],['Setiap tepi mempunyai nilai','Every edge has a value'],['Semua bucu mempunyai darjah yang sama','All vertices have the same degree']],a:0},
      {id:'T4B5S4',q:['Suatu pokok mempunyai 6 bucu. Berapakah bilangan tepinya?','A tree has 6 vertices. How many edges does it have?'],o:['5','6','7','12'],a:0},
      {id:'T4B5S5',q:['Graf yang setiap tepinya diberi nilai seperti jarak, masa atau kos dipanggil','A graph in which every edge is given a value such as distance, time or cost is called'],o:[['graf berpemberat','a weighted graph'],['graf terarah','a directed graph'],['graf mudah','a simple graph'],['subgraf','a subgraph']],a:0}
    ],
    6:[
      {id:'T4B6S1',q:['Titik manakah yang memuaskan ketaksamaan y > 2x + 1?','Which point satisfies the inequality y > 2x + 1?'],o:['(0, 3)','(1, 2)','(2, 4)','(0, 0)'],a:0},
      {id:'T4B6S2',q:['Bagi rantau y < 3x + 2, bagaimanakah garis sempadan y = 3x + 2 dilukis?','For the region y < 3x + 2, how is the boundary line y = 3x + 2 drawn?'],o:[['Garis putus-putus','A dashed line'],['Garis padu','A solid line'],['Garis padu yang tebal','A thick solid line'],['Tidak perlu dilukis','It need not be drawn']],a:0},
      {id:'T4B6S3',q:['Rantau berlorek terletak di atas garis y = x dan termasuk garis itu. Ketaksamaan yang mewakili rantau itu ialah','The shaded region lies above the line y = x and includes the line. The inequality representing the region is'],o:['y ≥ x','y > x','y ≤ x','y < x'],a:0},
      {id:'T4B6S4',q:['Jumlah bilangan pen, x, dan buku, y, yang dibeli sekurang-kurangnya 10. Tulis ketaksamaan linear.','The total number of pens, x, and books, y, bought is at least 10. Write the linear inequality.'],o:['x + y ≥ 10','x + y ≤ 10','x + y > 10','x + y < 10'],a:0},
      {id:'T4B6S5',q:['Bilangan murid lelaki, x, tidak melebihi dua kali bilangan murid perempuan, y. Tulis ketaksamaan linear.','The number of boys, x, does not exceed twice the number of girls, y. Write the linear inequality.'],o:['x ≤ 2y','x ≥ 2y','2x ≤ y','x < 2y'],a:0}
    ],
    7:[
      {id:'T4B7S1',q:['Dalam graf jarak-masa, kecerunan graf mewakili','In a distance-time graph, the gradient of the graph represents'],o:[['laju','speed'],['jarak','distance'],['pecutan','acceleration'],['masa','time']],a:0},
      {id:'T4B7S2',q:['Dalam graf laju-masa, luas di bawah graf mewakili','In a speed-time graph, the area under the graph represents'],o:[['jarak yang dilalui','the distance travelled'],['laju purata','the average speed'],['pecutan','the acceleration'],['masa yang diambil','the time taken']],a:0},
      {id:'T4B7S3',q:['Sebuah kereta bergerak sejauh 120 km dalam masa 1.5 jam. Hitung laju puratanya.','A car travels 120 km in 1.5 hours. Calculate its average speed.'],o:['80 km/j','180 km/j','60 km/j','90 km/j'],a:0},
      {id:'T4B7S4',q:['Laju sebuah objek bertambah secara seragam daripada 0 m/s kepada 20 m/s dalam 5 saat. Hitung pecutannya.','The speed of an object increases uniformly from 0 m/s to 20 m/s in 5 seconds. Calculate its acceleration.'],o:['4 m/s²','100 m/s²','25 m/s²','0.25 m/s²'],a:0},
      {id:'T4B7S5',q:['Dalam graf jarak-masa, bahagian graf yang mengufuk bermaksud objek itu','In a distance-time graph, a horizontal section of the graph means the object is'],o:[['pegun','stationary'],['bergerak dengan laju seragam','moving at a uniform speed'],['memecut','accelerating'],['kembali ke tempat asal','returning to the starting point']],a:0}
    ],
    8:[
      {id:'T4B8S1',q:['Cari julat bagi data 3, 7, 2, 9, 5.','Find the range of the data 3, 7, 2, 9, 5.'],o:['7','9','5','26'],a:0},
      {id:'T4B8S2',q:['Hitung varians bagi data 2, 4, 6, 8, 10.','Calculate the variance of the data 2, 4, 6, 8, 10.'],o:['8','40','6','√8'],a:0},
      {id:'T4B8S3',q:['Varians suatu set data ialah 25. Cari sisihan piawai.','The variance of a set of data is 25. Find the standard deviation.'],o:['5','625','12.5','25'],a:0},
      {id:'T4B8S4',q:['Cari julat antara kuartil bagi data 1, 3, 4, 6, 7, 9, 10.','Find the interquartile range of the data 1, 3, 4, 6, 7, 9, 10.'],o:['6','9','3','5'],a:0},
      {id:'T4B8S5',q:['Setiap nilai dalam suatu set data didarab dengan 2. Apakah kesan terhadap sisihan piawai?','Each value in a set of data is multiplied by 2. What is the effect on the standard deviation?'],o:[['Menjadi 2 kali ganda','It becomes 2 times'],['Menjadi 4 kali ganda','It becomes 4 times'],['Tidak berubah','It does not change'],['Bertambah 2','It increases by 2']],a:0}
    ],
    9:[
      {id:'T4B9S1',q:['Sekeping duit syiling dilambung dua kali. Cari kebarangkalian mendapat dua kepala.','A coin is tossed twice. Find the probability of getting two heads.'],o:['1/4','1/2','1/3','3/4'],a:0},
      {id:'T4B9S2',q:['Sebiji dadu dilambung dan sekeping duit syiling dilambung serentak. Berapakah bilangan unsur dalam ruang sampel?','A die and a coin are tossed together. How many elements are in the sample space?'],o:['12','8','6','36'],a:0},
      {id:'T4B9S3',q:['A dan B ialah dua peristiwa tidak bersandar dengan P(A) = 0.3 dan P(B) = 0.5. Cari P(A dan B).','A and B are two independent events with P(A) = 0.3 and P(B) = 0.5. Find P(A and B).'],o:['0.15','0.8','0.2','0.35'],a:0},
      {id:'T4B9S4',q:['A dan B ialah dua peristiwa saling eksklusif dengan P(A) = 0.2 dan P(B) = 0.45. Cari P(A atau B).','A and B are two mutually exclusive events with P(A) = 0.2 and P(B) = 0.45. Find P(A or B).'],o:['0.65','0.09','0.25','0.56'],a:0},
      {id:'T4B9S5',q:['Diberi P(A) = 0.5, P(B) = 0.4 dan P(A ∩ B) = 0.2. Cari P(A ∪ B).','Given P(A) = 0.5, P(B) = 0.4 and P(A ∩ B) = 0.2. Find P(A ∪ B).'],o:['0.7','0.9','1.1','0.2'],a:0}
    ],
    10:[
      {id:'T4B10S1',q:['Apakah langkah pertama dalam proses pengurusan kewangan?','What is the first step in the financial management process?'],o:[['Menetapkan matlamat','Setting goals'],['Melaksanakan pelan kewangan','Implementing the financial plan'],['Mengkaji semula dan menyemak kemajuan','Reviewing and revising progress'],['Mewujudkan pelan kewangan','Creating a financial plan']],a:0},
      {id:'T4B10S2',q:['Dalam matlamat kewangan SMART, huruf "S" bermaksud','In a SMART financial goal, the letter "S" stands for'],o:[['Spesifik','Specific'],['Simpanan','Savings'],['Sederhana','Simple'],['Segera','Speedy']],a:0},
      {id:'T4B10S3',q:['Pendapatan bulanan RM3 000. Perbelanjaan tetap RM1 500 dan perbelanjaan tidak tetap RM900. Cari aliran tunai bulanan.','Monthly income is RM3 000. Fixed expenses are RM1 500 and variable expenses are RM900. Find the monthly cash flow.'],o:[['Lebihan RM600','Surplus of RM600'],['Defisit RM600','Deficit of RM600'],['Lebihan RM1 500','Surplus of RM1 500'],['Lebihan RM2 100','Surplus of RM2 100']],a:0},
      {id:'T4B10S4',q:['Puan Siti menyimpan 10% daripada pendapatan bulanannya RM2 500. Berapakah simpanannya sebulan?','Puan Siti saves 10% of her monthly income of RM2 500. How much does she save per month?'],o:['RM250','RM25','RM2 250','RM500'],a:0},
      {id:'T4B10S5',q:['Ali mahu mengumpul RM6 000 dalam masa 2 tahun. Berapakah jumlah yang perlu disimpan setiap bulan?','Ali wants to save RM6 000 in 2 years. How much must he save each month?'],o:['RM250','RM500','RM3 000','RM120'],a:0}
    ]
    }
  };
})();
