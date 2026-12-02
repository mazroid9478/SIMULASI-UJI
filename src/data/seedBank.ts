import { ExamPackage, Indicator, Question } from '../types/cbt';

export const SEED_EXAMS: ExamPackage[] = [
  {
    id: 'exam-asas-informatika-x-sem1',
    title: 'ASAS Informatika Kelas X Semester 1 (Lengkap 5 KD)',
    subject: 'Informatika X · Semua KD',
    description:
      'Simulasi Asesmen Sumatif Akhir Semester (ASAS) Informatika Kelas X Wajib mencakup seluruh 15 indikator kisi-kisi (KD 1.1 s.d. 5.1) dengan randomisasi proporsional per indikator.',
    durationMinutes: 45,
    passingScore: 75,
    questionCount: 30,
    shuffleQuestions: true,
    shuffleOptions: true,
    isPublished: true,
    authorId: 'system-seed',
    authorName: 'Tim Kurikulum Informatika X',
    isBuiltIn: true,
  },
  {
    id: 'exam-inf-kd1-generik',
    title: 'KD 1.1: Informatika, Industri 4.0/5.0, IoT, AI & Big Data',
    subject: 'KD 1.1 Informatika',
    description:
      'Latihan fokus 5 indikator KD 1.1 meliputi hakikat Informatika, keterampilan generik, Revolusi Industri 4.0 & Society 5.0, Internet of Things, Artificial Intelligence, dan Big Data.',
    durationMinutes: 25,
    passingScore: 75,
    questionCount: 15,
    shuffleQuestions: true,
    shuffleOptions: true,
    isPublished: true,
    authorId: 'system-seed',
    authorName: 'Tim Kurikulum Informatika X',
    isBuiltIn: true,
  },
  {
    id: 'exam-inf-kd2-3-bk-office',
    title: 'KD 2.1 & 3.1: Berpikir Komputasional & Microsoft Office',
    subject: 'KD 2.1 & 3.1 BK-TIK',
    description:
      'Latihan gabungan logika berpikir komputasional (dekomposisi, abstraksi, pengenalan pola, algoritma) serta aplikasi perkantoran Word, Excel (IF, VLOOKUP, Absolut), dan PowerPoint.',
    durationMinutes: 30,
    passingScore: 75,
    questionCount: 18,
    shuffleQuestions: true,
    shuffleOptions: true,
    isPublished: true,
    authorId: 'system-seed',
    authorName: 'Tim Kurikulum Informatika X',
    isBuiltIn: true,
  },
  {
    id: 'exam-inf-kd4-siskom',
    title: 'KD 4.1: Sistem Komputer (Komponen, Cara Kerja & Antarmuka)',
    subject: 'KD 4.1 Sistem Komputer',
    description:
      'Evaluasi mendalam Hardware, Software, Brainware, siklus Input–Process–Output, siklus CPU Fetch–Decode–Execute, memori RAM/ROM, serta antarmuka GUI, CLI, dan VUI.',
    durationMinutes: 25,
    passingScore: 75,
    questionCount: 15,
    shuffleQuestions: true,
    shuffleOptions: true,
    isPublished: true,
    authorId: 'system-seed',
    authorName: 'Tim Kurikulum Informatika X',
    isBuiltIn: true,
  },
  {
    id: 'exam-inf-kd5-jaringan',
    title: 'KD 5.1: Jaringan Komputer, HTTP/HTTPS, IP Address & PAN-WAN',
    subject: 'KD 5.1 Jaringan',
    description:
      'Latihan protokol HTTP vs HTTPS (SSL/TLS, port 80/443), validitas IPv4/IPv6, IP Privat vs Publik, DNS, DHCP, serta klasifikasi jaringan PAN, LAN, MAN, dan WAN.',
    durationMinutes: 25,
    passingScore: 75,
    questionCount: 16,
    shuffleQuestions: true,
    shuffleOptions: true,
    isPublished: true,
    authorId: 'system-seed',
    authorName: 'Tim Kurikulum Informatika X',
    isBuiltIn: true,
  },
];

const MASTER_INDICATORS: Indicator[] = [
  // KD 1.1
  {
    id: 'ind-inf-11-informatika',
    examId: 'exam-asas-informatika-x-sem1',
    code: '1.1.1-A',
    topic: 'KD 1.1 · Tentang Informatika & Keterampilan Generik',
    description:
      'Membedakan hakikat ilmu Informatika dari sekadar literasi komputer serta menerapkan kolaborasi tim dalam proyek komputasi.',
    cognitiveLevel: 'L1 (Pemahaman)',
    targetCount: 2,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'ind-inf-11-infra',
    examId: 'exam-asas-informatika-x-sem1',
    code: '1.1.1-B',
    topic: 'KD 1.1 · Infrastruktur Digital 4.0 & Society 5.0',
    description:
      'Menganalisis perbedaan fokus Industri 4.0 (otomatisasi mesin) dan Society 5.0 (human-centered) serta peran jaringan latensi rendah 5G.',
    cognitiveLevel: 'L3 (Penalaran)',
    targetCount: 2,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'ind-inf-11-iot',
    examId: 'exam-asas-informatika-x-sem1',
    code: '1.1.1-C',
    topic: 'KD 1.1 · Internet of Things (IoT)',
    description:
      'Mengidentifikasi komponen sensor, koneksi internet, dan aktuator otomatis pada penerapan IoT di rumah pintar, pertanian, dan kesehatan.',
    cognitiveLevel: 'L2 (Penerapan)',
    targetCount: 2,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'ind-inf-11-ai',
    examId: 'exam-asas-informatika-x-sem1',
    code: '1.1.1-D',
    topic: 'KD 1.1 · Artificial Intelligence (AI) & Etika',
    description:
      'Menentukan cabang AI (Machine Learning, Computer Vision) pada kasus nyata serta memahami risiko plagiarisme dan halusinasi AI generatif.',
    cognitiveLevel: 'L2 (Penerapan)',
    targetCount: 2,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'ind-inf-11-bigdata',
    examId: 'exam-asas-informatika-x-sem1',
    code: '1.1.1-E',
    topic: 'KD 1.1 · Big Data (3V) & Sinergi AI',
    description:
      'Menganalisis karakteristik 3V Big Data (Volume, Velocity, Variety) dan perannya sebagai bahan latih bagi sistem kecerdasan buatan.',
    cognitiveLevel: 'L3 (Penalaran)',
    targetCount: 2,
    isPublished: true,
    authorId: 'system-seed',
  },

  // KD 2.1
  {
    id: 'ind-inf-21-bk',
    examId: 'exam-asas-informatika-x-sem1',
    code: '2.1.1-A',
    topic: 'KD 2.1 · Hakikat Berpikir Komputasional',
    description:
      'Menjelaskan tujuan berpikir komputasional untuk memecahkan masalah kompleks secara efektif, efisien, dan sistematis.',
    cognitiveLevel: 'L1 (Pemahaman)',
    targetCount: 2,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'ind-inf-21-konsep',
    examId: 'exam-asas-informatika-x-sem1',
    code: '2.1.1-B',
    topic: 'KD 2.1 · Konsep Dekomposisi, Abstraksi, Pola & Algoritma',
    description:
      'Menerapkan empat pilar berpikir komputasional (dekomposisi, pengenalan pola, abstraksi, dan perancangan algoritma) pada studi kasus.',
    cognitiveLevel: 'L2 (Penerapan)',
    targetCount: 2,
    isPublished: true,
    authorId: 'system-seed',
  },

  // KD 3.1
  {
    id: 'ind-inf-31-word',
    examId: 'exam-asas-informatika-x-sem1',
    code: '3.1.1-A',
    topic: 'KD 3.1 · Microsoft Word & Integrasi Mail Merge',
    description:
      'Menggunakan fitur Styles (Heading), Daftar Isi otomatis, Track Changes & Comment, serta Mail Merge dan Paste Link.',
    cognitiveLevel: 'L2 (Penerapan)',
    targetCount: 2,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'ind-inf-31-excel-ppt',
    examId: 'exam-asas-informatika-x-sem1',
    code: '3.1.1-B',
    topic: 'KD 3.1 · Microsoft Excel & PowerPoint',
    description:
      'Menerapkan referensi absolut ($), fungsi IF, VLOOKUP, COUNTIF, AVERAGE, Line Chart di Excel serta Slide Master, Transition, dan Hyperlink di PowerPoint.',
    cognitiveLevel: 'L3 (Penalaran)',
    targetCount: 2,
    isPublished: true,
    authorId: 'system-seed',
  },

  // KD 4.1
  {
    id: 'ind-inf-41-komponen',
    examId: 'exam-asas-informatika-x-sem1',
    code: '4.1.1-A',
    topic: 'KD 4.1 · Komponen Sistem Komputer (HW, SW, Brainware)',
    description:
      'Mengklasifikasikan perangkat Input/Output, fungsi RAM (volatile) vs ROM, CPU (ALU/CU), Sistem Operasi, Device Driver, dan peran Brainware.',
    cognitiveLevel: 'L1 (Pemahaman)',
    targetCount: 2,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'ind-inf-41-carakerja',
    examId: 'exam-asas-informatika-x-sem1',
    code: '4.1.1-B',
    topic: 'KD 4.1 · Cara Kerja Komputer & Siklus CPU',
    description:
      'Mengurutkan alur Input–Process–Output, siklus instruksi Fetch–Decode–Execute, serta dampak memori virtual (swap) pada performa komputer.',
    cognitiveLevel: 'L2 (Penerapan)',
    targetCount: 2,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'ind-inf-41-antarmuka',
    examId: 'exam-asas-informatika-x-sem1',
    code: '4.1.1-C',
    topic: 'KD 4.1 · Antarmuka Pengguna (GUI, CLI, VUI, Touchscreen)',
    description:
      'Membandingkan keunggulan dan penggunaan antarmuka grafis (GUI), berbasis teks (CLI), perintah suara (VUI), dan layar sentuh.',
    cognitiveLevel: 'L2 (Penerapan)',
    targetCount: 2,
    isPublished: true,
    authorId: 'system-seed',
  },

  // KD 5.1
  {
    id: 'ind-inf-51-http-https',
    examId: 'exam-asas-informatika-x-sem1',
    code: '5.1.1-A',
    topic: 'KD 5.1 · Layanan Web HTTP & Keamanan HTTPS',
    description:
      'Membedakan protokol HTTP (plain text, port 80) dan HTTPS (enkripsi SSL/TLS, autentikasi, port 443) saat berselancar di jaringan publik.',
    cognitiveLevel: 'L2 (Penerapan)',
    targetCount: 2,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'ind-inf-51-ip',
    examId: 'exam-asas-informatika-x-sem1',
    code: '5.1.2-A',
    topic: 'KD 5.1 · Alamat IP (IPv4, IPv6, Privat/Publik, DNS/DHCP)',
    description:
      'Memvalidasi format IPv4 (0–255 per oktet), mengidentifikasi IP Conflict, membedakan IP Privat & Publik, serta fungsi DNS dan DHCP.',
    cognitiveLevel: 'L3 (Penalaran)',
    targetCount: 2,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'ind-inf-51-jaringan',
    examId: 'exam-asas-informatika-x-sem1',
    code: '5.1.2-B',
    topic: 'KD 5.1 · Jenis Jaringan Komputer (PAN, LAN, MAN, WAN)',
    description:
      'Mengklasifikasikan jaringan berdasarkan cakupan geografis (PAN, LAN, MAN, WAN), peran Router, serta perbedaan Internet dan Intranet.',
    cognitiveLevel: 'L2 (Penerapan)',
    targetCount: 2,
    isPublished: true,
    authorId: 'system-seed',
  },
];

const MASTER_QUESTIONS: Question[] = [
  // =========================================================
  // KD 1.1: TENTANG INFORMATIKA (1.1.1-A)
  // =========================================================
  {
    id: 'q-inf-01',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-11-informatika',
    indicatorCode: '1.1.1-A',
    stem: 'Informatika berbeda dengan sekadar literasi komputer (sekadar bisa menggunakan aplikasi). Pernyataan yang paling tepat menggambarkan hakikat ilmu Informatika adalah...',
    options: [
      'Fokus utama Informatika adalah memperbaiki kerusakan fisik pada layar dan keyboard komputer.',
      'Informatika mempelajari prinsip-prinsip keilmuan, rekayasa sistem komputasi, serta cara berpikir untuk menciptakan solusi teknologi.',
      'Informatika hanya mempelajari cara mengetik cepat dan membuat tabel di aplikasi perkantoran.',
      'Ilmu Informatika hanya berguna bagi orang yang ingin bekerja sebagai teknisi jaringan kabel.',
      'Informatika berfokus pada cara merakit komputer gaming dengan biaya semurah mungkin.',
    ],
    correctIndex: 1,
    errorTips:
      'Jangan tertukar antara "literasi digital/penggunaan aplikasi" (memakai alat yang sudah ada) dengan "ilmu Informatika" (memahami konsep keilmuan dan rekayasa untuk menciptakan solusi komputasi).',
    explanation:
      'Informatika mencakup dasar keilmuan komputasi, perancangan algoritma, rekayasa perangkat lunak/sistem, dan cara berpikir komputasional untuk menciptakan solusi teknologi, bukan sekadar mengoperasikan aplikasi atau memperbaiki perangkat keras.',
    difficulty: 'Mudah',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-02',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-11-informatika',
    indicatorCode: '1.1.1-A',
    stem: 'Dalam mengerjakan proyek pengembangan aplikasi sekolah, tim siswa dibagi menjadi bagian desain antarmuka, pemrograman, dan pengujian. Agar proyek selesai tepat waktu tanpa tumpang tindih pekerjaan, keterampilan generik informatika yang paling krusial diterapkan oleh tim tersebut adalah...',
    options: [
      'Kemampuan menghafal seluruh sintaks bahasa pemrograman secara individu.',
      'Kolaborasi tim dan komunikasi efektif dalam pembagian tugas serta penyampaian progres.',
      'Kemampuan merakit komponen perangkat keras komputer dengan cepat.',
      'Keahlian mendesain poster promosi menggunakan perangkat lunak pengolah grafis.',
      'Penguasaan penuh terhadap sejarah perkembangan komputer generasi pertama.',
    ],
    correctIndex: 1,
    errorTips:
      'Perhatikan kata kunci "keterampilan generik" dan "proyek tim". Kemampuan teknis individu (menghafal sintaks/merakit PC) tidak menyelesaikan koordinasi antardivisi.',
    explanation:
      'Keterampilan generik dalam informatika menekankan kolaborasi tim dan komunikasi efektif (presentasi, pembagian peran, sinkronisasi progres) agar kerja kelompok berjalan selaras.',
    difficulty: 'Sedang',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-03',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-11-informatika',
    indicatorCode: '1.1.1-A',
    stem: 'Perbedaan mendasar antara sekadar memiliki kemampuan literasi komputer dengan menguasai ilmu Informatika adalah...',
    options: [
      'Literasi komputer membuat perangkat keras, sedangkan Informatika hanya memakai aplikasi.',
      'Literasi komputer berfokus pada cara menggunakan aplikasi yang sudah ada, sedangkan Informatika mempelajari cara kerja dan penciptaan sistem komputasi.',
      'Literasi komputer hanya dipelajari di perguruan tinggi, sedangkan Informatika hanya di sekolah dasar.',
      'Literasi komputer memerlukan jaringan internet, sedangkan Informatika tidak memerlukan komputer sama sekali.',
      'Tidak ada perbedaan karena keduanya merupakan istilah yang bermakna sama persis.',
    ],
    correctIndex: 1,
    errorTips:
      'Siswa sering menganggap literasi komputer dan Informatika itu sama. Literasi berada pada tataran pengguna (user), sedangkan Informatika mendalami penciptaan dan logika sistemnya.',
    explanation:
      'Literasi komputer melatih kecakapan memakai aplikasi siap pakai, sedangkan Informatika membekali peserta didik dengan fondasi keilmuan komputasi untuk merancang, memahami, dan membangun sistem baru.',
    difficulty: 'Mudah',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },

  // =========================================================
  // KD 1.1: INFRASTRUKTUR DIGITAL 4.0 & 5.0 (1.1.1-B)
  // =========================================================
  {
    id: 'q-inf-04',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-11-infra',
    indicatorCode: '1.1.1-B',
    stem: 'Apa karakteristik utama yang membedakan konsep Masyarakat 5.0 (Society 5.0) dibandingkan dengan Revolusi Industri 4.0?',
    options: [
      'Berfokus sepenuhnya pada otomatisasi mesin-mesin berat di pabrik.',
      'Berpusat pada manusia (human-centered) dengan mengintegrasikan ruang maya dan fisik menggunakan AI dan IoT.',
      'Menghilangkan sama sekali peran manusia dalam seluruh lini produksi.',
      'Hanya mengandalkan penyimpanan komputasi awan (cloud storage) tanpa perangkat keras.',
    ],
    correctIndex: 1,
    errorTips:
      'Perhatikan kata kunci "Society" (masyarakat). Industri 4.0 berpusat pada efisiensi produksi/pabrik, sedangkan Society 5.0 berpusat pada kesejahteraan manusia.',
    explanation:
      'Society 5.0 menempatkan manusia sebagai pusat inovasi (human-centered) dengan menggabungkan ruang siber dan fisik lewat AI, IoT, dan Big Data guna memecahkan masalah sosial.',
    difficulty: 'Mudah',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-05',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-11-infra',
    indicatorCode: '1.1.1-B',
    stem: 'Sebuah pabrik otomotif mengganti seluruh operator manusia di lini perakitan dengan lengan robot otomatis yang saling terhubung melalui sensor internet. Sementara itu, pemerintah kota setempat meluncurkan aplikasi transportasi terintegrasi berbasis AI untuk membantu lansia dan penyandang disabilitas bepergian dengan aman. Perbedaan mendasar dari dua penerapan teknologi tersebut adalah...',
    options: [
      'Pabrik menerapkan Society 5.0 karena menggunakan robot, sedangkan pemerintah kota menerapkan Industri 4.0.',
      'Pabrik menerapkan Industri 4.0 yang berfokus pada efisiensi produksi mesin, sedangkan pemerintah kota menerapkan Society 5.0 yang berpusat pada kesejahteraan manusia.',
      'Keduanya merupakan contoh Society 5.0 karena sama-sama menggunakan koneksi internet berkecepatan tinggi.',
      'Keduanya merupakan contoh Revolusi Industri 3.0 karena masih melibatkan peran manusia sebagai pengguna.',
      'Pemerintah kota menerapkan Industri 4.0 karena menggunakan kecerdasan buatan untuk layanan publik.',
    ],
    correctIndex: 1,
    errorTips:
      'Jangan terkecoh oleh kata "robot" atau "AI". Keduanya dipakai di Industri 4.0 maupun Society 5.0—pembedanya adalah tujuan utamanya (efisiensi manufaktur vs penyelesaian masalah sosial manusia).',
    explanation:
      'Otomatisasi pabrik otomotif bertujuan meningkatkan efisiensi produksi (ciri Industri 4.0), sedangkan layanan transportasi AI untuk lansia dan disabilitas berpusat pada kesejahteraan sosial (ciri Society 5.0).',
    difficulty: 'Sulit',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-06',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-11-infra',
    indicatorCode: '1.1.1-B',
    stem: 'Mengapa infrastruktur jaringan internet berkecepatan tinggi dengan latensi sangat rendah (seperti 5G) menjadi syarat mutlak bagi keberhasilan mobil otonom (tanpa pengemudi)?',
    options: [
      'Agar penumpang di dalam mobil dapat menonton film resolusi tinggi tanpa hambatan.',
      'Karena mobil otonom membutuhkan pertukaran data sensor dan pengambilan keputusan AI dalam hitungan milidetik untuk menghindari kecelakaan.',
      'Supaya baterai mobil listrik dapat terisi ulang secara nirkabel melalui gelombang sinyal 5G.',
      'Karena mesin mobil otonom tidak akan bisa menyala jika tidak terhubung ke media sosial.',
      'Agar peta digital di layar mobil memiliki warna yang lebih cerah dan tajam.',
    ],
    correctIndex: 1,
    errorTips:
      'Latensi berarti jeda waktu pengiriman data. Untuk kendaraan berkecepatan tinggi, keterlambatan sekian detik saja berakibat tabrakan.',
    explanation:
      'Jaringan 5G memiliki latensi ultra-rendah (milidetik) dan bandwidth tinggi sehingga data sensor radar/kamera kendaraan otonom dapat diproses real-time demi keselamatan berkendara.',
    difficulty: 'Sedang',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-07',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-11-infra',
    indicatorCode: '1.1.1-B',
    stem: 'Salah satu tantangan sosial di negara maju seperti Jepang yang melatarbelakangi lahirnya konsep Society 5.0 adalah...',
    options: [
      'Kelebihan jumlah tenaga kerja muda sehingga banyak pabrik kekurangan mesin.',
      'Penurunan jumlah penduduk usia produktif dan meningkatnya populasi lansia yang membutuhkan bantuan teknologi cerdas.',
      'Ketidakmampuan masyarakat dalam mengoperasikan perangkat telepon genggam dasar.',
      'Tidak tersedianya jaringan listrik yang stabil di wilayah perkotaan besar.',
      'Penolakan masyarakat terhadap penggunaan internet di sektor pendidikan.',
    ],
    correctIndex: 1,
    errorTips:
      'Society 5.0 dicetuskan pemerintah Jepang untuk menjawab persoalan demografi (penuaan populasi / aging population), bukan kekurangan listrik atau mesin.',
    explanation:
      'Penuaan populasi dan menyusutnya angkatan kerja usia produktif mendorong Jepang merancang Society 5.0 agar teknologi cerdas membantu kebutuhan lansia dan layanan sosial.',
    difficulty: 'Sedang',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },

  // =========================================================
  // KD 1.1: INTERNET OF THINGS / IoT (1.1.1-C)
  // =========================================================
  {
    id: 'q-inf-08',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-11-iot',
    indicatorCode: '1.1.1-C',
    stem: 'Perangkat di bawah ini yang paling tepat mengilustrasikan konsep Internet of Things (IoT) dalam kehidupan sehari-hari adalah...',
    options: [
      'Lampu rumah pintar (smart bulb) yang dapat dikendalikan dari jarak jauh melalui aplikasi di smartphone.',
      'Komputer desktop yang digunakan untuk mengetik dokumen tanpa koneksi internet.',
      'Flashdisk yang digunakan untuk memindahkan data antar laptop.',
      'Kabel HDMI yang menghubungkan laptop ke layar monitor.',
    ],
    correctIndex: 0,
    errorTips:
      'IoT wajib memiliki unsur "Things" (benda fisik) yang terhubung ke "Internet" agar bisa dikontrol atau bertukar data secara jarak jauh.',
    explanation:
      'Lampu pintar terhubung ke jaringan internet/Wi-Fi sehingga statusnya dapat dipantau dan dikendalikan dari smartphone kapan saja—ciri khas perangkat IoT.',
    difficulty: 'Mudah',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-09',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-11-iot',
    indicatorCode: '1.1.1-C',
    stem: 'Sebuah perkebunan teh memasang sensor kelembapan tanah yang terhubung ke mikrokontroler dan jaringan internet. Ketika kelembapan tanah turun di bawah 40%, sistem secara otomatis menyalakan penyiram air tanpa campur tangan petani, lalu mengirimkan laporan ke ponsel petani. Komponen utama yang menjadikan sistem ini sebagai Internet of Things (IoT) adalah...',
    options: [
      'Penggunaan air secara otomatis untuk menyiram tanaman teh di perkebunan.',
      'Kemampuan sensor mengumpulkan data fisik dan mengirimkannya melalui jaringan internet untuk memicu aksi otomatis.',
      'Penggunaan ponsel pintar oleh petani untuk menelepon pekerja kebun agar menyiram tanaman.',
      'Penyimpanan data kelembapan tanah secara manual ke dalam buku catatan harian.',
      'Pemasangan pipa air bertekanan tinggi di seluruh area perkebunan teh.',
    ],
    correctIndex: 1,
    errorTips:
      'Pompa air atau pipa air hanyalah perangkat mekanis biasa; yang menjadikannya IoT adalah integrasi sensor + mikrokontroler + konektivitas internet + aksi/notifikasi otomatis.',
    explanation:
      'Inti kerja IoT adalah sensor mendeteksi data lingkungan, mengirimkannya lewat internet, lalu memicu aktuator otomatis sekaligus melaporkan data ke pengguna.',
    difficulty: 'Sedang',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-10',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-11-iot',
    indicatorCode: '1.1.1-C',
    stem: 'Seorang pasien penyakit jantung mengenakan jam tangan pintar (smartwatch) yang terus memantau detak jantungnya. Jika terdeteksi detak jantung yang tidak normal secara tiba-tiba, jam tangan tersebut otomatis mengirimkan lokasi GPS pasien dan peringatan darurat ke rumah sakit terdekat. Manfaat utama IoT pada kasus ini adalah...',
    options: [
      'Menggantikan sepenuhnya peran dokter spesialis jantung di rumah sakit.',
      'Pemantauan kondisi vital secara real-time dan respons medis darurat yang lebih cepat.',
      'Mengurangi biaya pembelian obat-obatan rutin bagi pasien penyakit jantung.',
      'Menghilangkan kebutuhan pasien untuk melakukan pemeriksaan laboratorium.',
      'Meningkatkan kapasitas daya tahan fisik pasien saat berolahraga berat.',
    ],
    correctIndex: 1,
    errorTips:
      'Teknologi IoT kesehatan berfungsi sebagai alat bantu pemantauan dan peringatan dini, bukan untuk menggantikan dokter atau meniadakan pemeriksaan medis.',
    explanation:
      'IoT medis memungkinkan pemantauan tanda vital berkelanjutan (real-time) dan pengiriman sinyal bahaya beserta koordinat lokasi agar tim medis bertindak lebih cepat.',
    difficulty: 'Sedang',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-11',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-11-iot',
    indicatorCode: '1.1.1-C',
    stem: 'Komponen utama pada perangkat IoT yang berfungsi mendeteksi perubahan kondisi fisik lingkungan sekitar (seperti suhu ruangan, gerakan manusia, atau intensitas cahaya) untuk diubah menjadi sinyal data adalah...',
    options: ['Monitor', 'Sensor', 'Printer', 'Keyboard', 'Proyektor'],
    correctIndex: 1,
    errorTips:
      'Keyboard adalah input manual manusia, sedangkan pada sistem otomatis IoT penangkap kondisi fisik lingkungan disebut sensor.',
    explanation:
      'Sensor mengubah besaran fisik di lingkungan (suhu, kelembapan, cahaya, gerak) menjadi sinyal elektrik/digital agar dapat diproses mikrokontroler.',
    difficulty: 'Mudah',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },

  // =========================================================
  // KD 1.1: ARTIFICIAL INTELLIGENCE / AI (1.1.1-D)
  // =========================================================
  {
    id: 'q-inf-12',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-11-ai',
    indicatorCode: '1.1.1-D',
    stem: 'Fitur rekomendasi video pada aplikasi YouTube atau TikTok yang mampu mempelajari kebiasaan tontonan pengguna lalu menyajikan konten serupa secara otomatis merupakan contoh penerapan teknologi...',
    options: [
      'Artificial Intelligence (AI)',
      'Local Area Network (LAN)',
      'Operating System (OS)',
      'Command Line Interface (CLI)',
      'Database Management',
    ],
    correctIndex: 0,
    errorTips:
      'Perhatikan frasa "mempelajari kebiasaan" dan "menyajikan secara otomatis"—itu merupakan ciri sistem cerdas AI, bukan sekadar jaringan atau sistem operasi.',
    explanation:
      'Sistem rekomendasi mempelajari pola histori tontonan pengguna menggunakan algoritma AI/Machine Learning untuk memprediksi konten paling relevan.',
    difficulty: 'Mudah',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-13',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-11-ai',
    indicatorCode: '1.1.1-D',
    stem: 'Sebuah rumah sakit menggunakan sistem AI untuk mendeteksi gejala awal kanker paru-paru dari ribuan hasil foto rontgen pasien. Awalnya, tingkat akurasi sistem hanya 65%, namun setelah dilatih ulang dengan ratusan ribu data rontgen tambahan yang sudah diverifikasi dokter, akurasinya meningkat menjadi 96%. Cabang teknologi AI yang bekerja dalam skenario ini adalah...',
    options: [
      'Natural Language Processing (NLP)',
      'Machine Learning (Pembelajaran Mesin)',
      'Robotic Process Automation (RPA)',
      'Virtual Reality (VR)',
      'Cloud Computing (Komputasi Awan)',
    ],
    correctIndex: 1,
    errorTips:
      'NLP berkaitan dengan teks/bahasa manusia, sedangkan kemampuan model meningkatkan akurasi dari ribuan data latih adalah ciri Machine Learning.',
    explanation:
      'Machine Learning memungkinkan sistem AI belajar pola dari kumpulan data pelatihan terverifikasi sehingga akurasinya meningkat tanpa diprogram ulang satu per satu secara manual.',
    difficulty: 'Sedang',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-14',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-11-ai',
    indicatorCode: '1.1.1-D',
    stem: 'Seorang siswa menggunakan asisten AI generatif untuk membuat esai tugas sekolah, lalu langsung mengumpulkannya tanpa memeriksa fakta maupun mencantumkan bahwa teks tersebut dibuat oleh AI. Risiko utama dari tindakan tersebut terkait literasi digital dan AI adalah...',
    options: [
      'Komputer siswa akan otomatis terkena virus berbahaya dari server AI.',
      'Terjadinya plagiarisme akademik dan potensi informasi keliru akibat halusinasi AI.',
      'Kapasitas penyimpanan harddisk komputer menjadi penuh secara permanen.',
      'Koneksi internet di sekolah akan terputus karena penggunaan AI berlebihan.',
      'Akun media sosial siswa akan diblokir oleh penyedia layanan internet.',
    ],
    correctIndex: 1,
    errorTips:
      'AI generatif tidak menyebarkan virus lewat teks, tetapi dapat menghasilkan fakta palsu (halusinasi) serta melanggar etika akademik bila diklaim sebagai karya sendiri.',
    explanation:
      'Mengumpulkan teks buatan AI tanpa verifikasi dan sitasi menimbulkan plagiarisme akademik serta risiko memuat informasi keliru akibat halusinasi AI.',
    difficulty: 'Sedang',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-15',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-11-ai',
    indicatorCode: '1.1.1-D',
    stem: 'Aplikasi pemindai keamanan di bandara menggunakan kamera pintar untuk mencocokkan wajah penumpang secara langsung dengan basis data paspor. Teknologi AI yang bekerja pada kasus tersebut adalah...',
    options: [
      'Text-to-Speech',
      'Computer Vision / Face Recognition',
      'Autonomous Driving',
      'Spam Filtering',
      'Spreadsheet Automation',
    ],
    correctIndex: 1,
    errorTips:
      'Bedakan cabang AI berdasarkan jenis inputnya: audio/teks (Speech/NLP) vs citra visual/kamera (Computer Vision).',
    explanation:
      'Computer Vision dan Face Recognition memproses input gambar atau video dari kamera untuk mengenali serta mencocokkan ciri biometrik wajah secara otomatis.',
    difficulty: 'Mudah',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },

  // =========================================================
  // KD 1.1: BIG DATA (1.1.1-E)
  // =========================================================
  {
    id: 'q-inf-16',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-11-bigdata',
    indicatorCode: '1.1.1-E',
    stem: 'Bagaimana hubungan yang tepat antara Big Data dan Artificial Intelligence (AI)?',
    options: [
      'AI adalah tempat penyimpanan utama untuk seluruh data yang berukuran besar.',
      'Big Data tidak membutuhkan algoritma kecerdasan buatan untuk dapat dianalisis.',
      'AI dan Big Data adalah dua teknologi yang sama sekali tidak memiliki kaitan.',
      'Big Data menyediakan volume data masif yang menjadi bahan bakar bagi AI untuk belajar dan mengenali pola.',
    ],
    correctIndex: 3,
    errorTips:
      'AI bukan tempat penyimpanan (storage); sebaliknya AI membutuhkan dataset besar dari Big Data sebagai bahan latih untuk mengenali pola.',
    explanation:
      'AI memerlukan kumpulan data masif dan beragam (Big Data) agar model Machine Learning-nya dapat dilatih menghasilkan prediksi yang akurat.',
    difficulty: 'Mudah',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-17',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-11-bigdata',
    indicatorCode: '1.1.1-E',
    stem: 'Sebuah platform e-commerce raksasa memproses jutaan transaksi setiap jam dalam berbagai format, mulai dari teks ulasan produk, foto barang, video unboxing, hingga riwayat klik pengguna. Karakteristik Big Data (3V) yang paling menonjol dari fenomena keragaman jenis data tersebut adalah...',
    options: [
      'Volume (ukuran data yang sangat besar).',
      'Velocity (kecepatan aliran dan pemrosesan data).',
      'Variety (keragaman tipe dan format data terstruktur maupun tidak terstruktur).',
      'Veracity (tingkat keakuratan dan kevalidan sumber data).',
      'Value (nilai manfaat ekonomi yang dihasilkan dari data).',
    ],
    correctIndex: 2,
    errorTips:
      'Fokus pada kata kunci soal: "berbagai format (teks, foto, video, riwayat klik)". Volume = ukuran besar, Velocity = kecepatan aliran, Variety = keragaman format.',
    explanation:
      'Variety merujuk pada beragamnya jenis dan format data dalam Big Data, mencakup data terstruktur (angka tabel transaksi) hingga tidak terstruktur (foto, video, teks ulasan).',
    difficulty: 'Sedang',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-18',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-11-bigdata',
    indicatorCode: '1.1.1-E',
    stem: 'Setiap detik, jutaan pengguna mengunggah foto, menulis komentar, menekan tombol suka (like), dan menonton siaran langsung di media sosial. Karakteristik Big Data yang menggambarkan tingginya kecepatan pertumbuhan dan aliran data tersebut adalah...',
    options: ['Volume', 'Velocity', 'Variety', 'Validity', 'Visibility'],
    correctIndex: 1,
    errorTips:
      'Kata "setiap detik" dan "kecepatan aliran data" selalu mengacu pada Velocity (kecepatan), bukan Volume (kapasitas total).',
    explanation:
      'Velocity menggambarkan seberapa cepat data dihasilkan, mengalir, dan harus diproses secara real-time oleh sistem Big Data.',
    difficulty: 'Mudah',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-19',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-11-bigdata',
    indicatorCode: '1.1.1-E',
    stem: 'Dalam konsep Smart City (Kota Pintar), kamera CCTV di setiap persimpangan jalan merekam kepadatan lalu lintas secara real-time. Data video berjumlah sangat besar tersebut dikirim ke server pusat untuk dianalisis guna mengatur durasi lampu merah secara otomatis agar tidak terjadi kemacetan. Urutan peran teknologi yang tepat dalam kasus tersebut adalah...',
    options: [
      'CCTV sebagai Big Data, pengaturan lampu merah sebagai IoT, dan jaringan kabel sebagai AI.',
      'CCTV sebagai sensor IoT, kumpulan rekaman video sebagai Big Data, dan sistem pengatur durasi lampu otomatis sebagai AI.',
      'Kamera CCTV sebagai AI, lampu lalu lintas sebagai Big Data, dan jalan raya sebagai IoT.',
      'Server pusat sebagai IoT, durasi lampu merah sebagai Big Data, dan pengendara sebagai AI.',
      'Pengaturan lampu merah sebagai Big Data, kamera CCTV sebagai AI, dan jaringan internet sebagai IoT.',
    ],
    correctIndex: 1,
    errorTips:
      'Pahami alur datanya: Perangkat penangkap di lapangan = IoT; Kumpulan data masif = Big Data; Pengambil keputusan cerdas = AI.',
    explanation:
      'Kamera CCTV berfungsi sebagai sensor IoT pengambil data lapangan, jutaan rekaman video real-time membentuk Big Data, dan sistem cerdas yang menganalisis kepadatan untuk mengatur lampu lalu lintas adalah AI.',
    difficulty: 'Sulit',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-20',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-11-bigdata',
    indicatorCode: '1.1.1-E',
    stem: 'Sebuah bank menganalisis pola transaksi kartu kredit nasabahnya secara real-time. Ketika kartu kredit milik nasabah di Jakarta tiba-tiba digunakan bertransaksi di luar negeri dalam selisih waktu 10 menit, sistem langsung memblokir transaksi sementara dan menghubungi nasabah. Penerapan Big Data dan AI dalam kasus ini berfungsi untuk...',
    options: [
      'Meningkatkan limit pinjaman kartu kredit nasabah secara otomatis.',
      'Deteksi penipuan (fraud detection) dan pencegahan kejahatan siber perbankan.',
      'Menghitung bunga tabungan bulanan seluruh nasabah bank.',
      'Mempromosikan produk asuransi jiwa kepada nasabah yang sering bepergian.',
      'Mengurangi jumlah antrean nasabah di kantor cabang bank.',
    ],
    correctIndex: 1,
    errorTips:
      'Transaksi di dua negara berbeda dalam 10 menit adalah pola anomali yang mustahil secara fisik—sistem memblokirnya demi keamanan, bukan untuk promosi atau perhitungan bunga.',
    explanation:
      'Analisis pola anomali secara real-time pada Big Data transaksi perbankan dimanfaatkan AI untuk deteksi penipuan (fraud detection) dan meminimalkan kerugian nasabah.',
    difficulty: 'Sedang',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },

  // =========================================================
  // KD 2.1: BERPIKIR KOMPUTASIONAL (2.1.1-A & 2.1.1-B)
  // =========================================================
  {
    id: 'q-inf-21',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-21-bk',
    indicatorCode: '2.1.1-A',
    stem: 'Tujuan utama seseorang menerapkan Berpikir Komputasional (Computational Thinking) dalam menghadapi suatu permasalahan adalah...',
    options: [
      'Mengubah semua masalah sehari-hari menjadi kode bahasa pemrograman Python.',
      'Memecahkan masalah kompleks secara efektif, efisien, dan sistematis seperti cara kerja ilmuwan komputer.',
      'Menghindari penggunaan komputer saat menyelesaikan pekerjaan yang rumit.',
      'Mempercepat kinerja prosesor dan memori RAM pada perangkat komputer.',
      'Menghafal seluruh rumus matematika tingkat lanjut secara otomatis.',
    ],
    correctIndex: 1,
    errorTips:
      'Berpikir komputasional bukan berarti harus selalu menulis kode Python atau menjadi seperti komputer, melainkan menerapkan pola pikir sistematis untuk memecahkan masalah di berbagai bidang.',
    explanation:
      'Berpikir komputasional adalah metode pemecahan masalah kompleks agar dapat dirumuskan solusinya secara efektif, efisien, dan terstruktur layaknya pendekatan ilmuwan komputer.',
    difficulty: 'Mudah',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-22',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-21-bk',
    indicatorCode: '2.1.1-A',
    stem: 'Mengapa perancangan algoritma sangat penting dalam penyelesaian masalah secara komputasional?',
    options: [
      'Karena algoritma menjamin perangkat keras tidak akan pernah mengalami kerusakan.',
      'Karena algoritma menyediakan urutan langkah-langkah logis dan sistematis untuk mencapai solusi.',
      'Karena algoritma dapat menggantikan fungsi sistem operasi sepenuhnya.',
      'Karena algoritma secara otomatis memperbesar kapasitas memori RAM.',
    ],
    correctIndex: 1,
    errorTips:
      'Algoritma bersifat logika/instruksi langkah demi langkah, sehingga tidak memengaruhi fisik hardware seperti kapasitas RAM atau kerusakan komponen.',
    explanation:
      'Algoritma adalah urutan instruksi yang terdefinisi jelas, logis, dan berurutan (seperti resep masakan) sehingga masalah dapat diselesaikan secara konsisten oleh manusia maupun komputer.',
    difficulty: 'Mudah',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-23',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-21-konsep',
    indicatorCode: '2.1.1-B',
    stem: 'Langkah pertama dalam berpikir komputasional di mana suatu masalah besar dan kompleks dipecah menjadi bagian-bagian kecil yang lebih mudah dikelola disebut...',
    options: ['Abstraksi', 'Pengenalan Pola', 'Dekomposisi', 'Algoritma'],
    correctIndex: 2,
    errorTips:
      'Ingat akar katanya: "decompose" = mengurai/memecah menjadi bagian kecil, sedangkan "abstraksi" = menyaring detail yang tidak perlu.',
    explanation:
      'Dekomposisi adalah proses memecah persoalan besar yang rumit menjadi sub-masalah kecil yang lebih sederhana dan mudah diselesaikan satu per satu.',
    difficulty: 'Mudah',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-24',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-21-konsep',
    indicatorCode: '2.1.1-B',
    stem: 'Dalam berpikir komputasional, proses mengabaikan detail-detail yang tidak relevan pada suatu masalah dan hanya berfokus pada informasi penting disebut...',
    options: ['Abstraksi', 'Dekomposisi', 'Generalisasi', 'Kompilasi'],
    correctIndex: 0,
    errorTips:
      'Bayangkan membaca peta jalur kereta: gambar gedung dan warna rumah diabaikan agar jalur stasiun tetap jelas. Penyaringan detail inilah yang disebut Abstraksi.',
    explanation:
      'Abstraksi menyederhanakan kompleksitas masalah dengan membuang detail yang tidak relevan dan hanya mempertahankan inti informasi yang dibutuhkan.',
    difficulty: 'Mudah',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-25',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-21-konsep',
    indicatorCode: '2.1.1-B',
    stem: 'Seorang siswa diminta membuat aplikasi jadwal pelajaran sekolah. Sebelum membuat program, ia membagi tugas besar tersebut menjadi bagian-bagian kecil seperti fitur input mata pelajaran, fitur pengingat alarm, dan fitur tampilan kalender. Konsep berpikir komputasional yang sedang diterapkan siswa tersebut adalah...',
    options: ['Abstraksi', 'Pengenalan Pola', 'Dekomposisi', 'Algoritma', 'Generalisasi'],
    correctIndex: 2,
    errorTips:
      'Memecah proyek aplikasi besar menjadi modul fitur terpisah (input, alarm, kalender) merupakan praktik langsung dari dekomposisi.',
    explanation:
      'Membagi sistem besar menjadi modul-modul kecil yang lebih mudah dirancang, dikodekan, dan diuji merupakan penerapan pilar Dekomposisi.',
    difficulty: 'Sedang',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-26',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-21-konsep',
    indicatorCode: '2.1.1-B',
    stem: 'Ketika melihat peta jalur kereta api listrik (KRL), penumpang hanya melihat garis warna rute dan nama-nama stasiun, sementara bentuk gedung di sekitar rel dan kondisi jalan raya tidak digambarkan. Penerapan konsep berpikir komputasional pada peta tersebut dinamakan...',
    options: ['Dekomposisi', 'Algoritma', 'Pengenalan Pola', 'Abstraksi', 'Evaluasi'],
    correctIndex: 3,
    errorTips:
      'Penghilangan detail visual yang tidak dibutuhkan pengguna peta (gedung, pepohonan, lebar jalan) agar fokus pada rute stasiun adalah Abstraksi.',
    explanation:
      'Peta skematis KRL menggunakan prinsip Abstraksi: menyembunyikan informasi geografis yang tidak relevan dan hanya menonjolkan rute serta titik stasiun.',
    difficulty: 'Sedang',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },

  // =========================================================
  // KD 3.1: TEKNOLOGI INFORMASI & KOMUNIKASI - MICROSOFT OFFICE
  // =========================================================
  {
    id: 'q-inf-27',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-31-word',
    indicatorCode: '3.1.1-A',
    stem: 'Seorang siswa sedang menyusun laporan karya tulis ilmiah sepanjang 60 halaman menggunakan Microsoft Word. Ia ingin membuat Daftar Isi (Table of Contents) secara otomatis sehingga nomor halaman dapat terbarui sendiri apabila terdapat penambahan paragraf. Pengaturan format teks yang wajib diterapkan pada setiap judul bab dan subbab terlebih dahulu adalah...',
    options: [
      'Mengubah ukuran huruf judul menjadi 16 pt dan menebalkannya (Bold) secara manual.',
      'Menerapkan gaya format bawaan (Styles) seperti Heading 1 untuk judul bab dan Heading 2 untuk subbab.',
      'Menyisipkan Page Break di setiap akhir kalimat pada judul bab.',
      'Menggunakan fitur Drop Cap pada setiap huruf pertama judul bab.',
      'Menambahkan Header & Footer yang berbeda pada setiap halaman bab.',
    ],
    correctIndex: 1,
    errorTips:
      'Mengubah ukuran font dan Bold secara manual tidak dikenali oleh generator Daftar Isi otomatis Word; Word hanya membaca hierarki Styles (Heading 1, Heading 2, dst.).',
    explanation:
      'Fitur Table of Contents otomatis di Microsoft Word bekerja dengan membaca struktur Styles (Heading 1 untuk bab utama, Heading 2 untuk subbab) agar nomor halaman tersinkronisasi.',
    difficulty: 'Sedang',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-28',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-31-word',
    indicatorCode: '3.1.1-A',
    stem: 'Panitia ujian sekolah ingin mencetak 350 kartu peserta ujian yang berisi nama siswa, nomor peserta, dan ruang ujian. Data seluruh siswa sudah tersimpan rapi dalam satu berkas Microsoft Excel, sedangkan templat desain kartu ujian sudah dibuat di Microsoft Word. Fitur terbaik dan paling efisien yang harus digunakan panitia adalah...',
    options: [
      'Menyalin dan menempel (Copy-Paste) data satu per satu dari Excel ke dokumen Word.',
      'Menggunakan fitur Mail Merge dengan menghubungkan dokumen Word ke sumber data tabel Excel.',
      'Mengubah berkas Excel menjadi gambar (JPG) lalu menyisipkannya ke halaman Word.',
      'Menggunakan fitur Track Changes pada tab Review di Microsoft Word.',
      'Memanfaatkan fitur SmartArt untuk membagi kotak kartu peserta ujian.',
    ],
    correctIndex: 1,
    errorTips:
      'Copy-paste manual 350 kali sangat rawan salah ketik dan tidak efisien. Mail Merge dirancang khusus untuk menggabungkan 1 templat Word dengan ratusan baris data Excel.',
    explanation:
      'Mail Merge menghubungkan dokumen utama di Word dengan basis data Excel (Select Recipients -> Use an Existing List) sehingga ratusan kartu atau surat tercetak otomatis sesuai tiap baris data.',
    difficulty: 'Mudah',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-29',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-31-word',
    indicatorCode: '3.1.1-A',
    stem: 'Dua orang siswa bekerja sama menyunting satu dokumen proposal kegiatan di Microsoft Word. Siswa kedua ingin memberikan koreksi kalimat dan saran perbaikan tanpa menghapus teks asli secara permanen, sehingga siswa pertama dapat melihat bagian mana saja yang diubah dan memilih untuk menyetujui atau menolaknya. Fitur yang tepat digunakan adalah...',
    options: [
      'Format Painter',
      'Track Changes dan New Comment',
      'Find and Replace',
      'Cross-reference',
      'Watermark',
    ],
    correctIndex: 1,
    errorTips:
      'Format Painter hanya menyalin gaya tulisan, sedangkan Track Changes mencatat setiap penambahan/penghapusan agar bisa di-Accept atau di-Reject.',
    explanation:
      'Track Changes merekam riwayat perubahan penyuntingan tanpa langsung menghilangkan teks asli, dan New Comment menambahkan catatan masukan di sisi dokumen.',
    difficulty: 'Sedang',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-30',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-31-word',
    indicatorCode: '3.1.1-A',
    stem: 'Sebuah laporan keuangan di Microsoft Word memuat tabel rekapitulasi yang bersumber dari Microsoft Excel. Penulis laporan ingin agar setiap kali angka pada berkas sumber Excel diubah, tabel yang ada di dokumen Word dapat ikut terbarui secara otomatis tanpa perlu menyalin ulang. Teknik penempelan (paste) yang harus dipilih di Microsoft Word adalah...',
    options: [
      'Keep Text Only',
      'Paste as Picture',
      'Paste Special dengan opsi Paste Link',
      'Merge Formatting',
      'Screenshot Clipping',
    ],
    correctIndex: 2,
    errorTips:
      'Paste as Picture atau Keep Text Only memutus hubungan dengan file Excel sumber sehingga angka di Word menjadi statis dan tidak terbarui otomatis.',
    explanation:
      'Paste Special → Paste Link menautkan objek tabel/grafik di Word langsung ke berkas sumber Excel sehingga perubahan nilai di Excel otomatis memperbarui tampilan di Word.',
    difficulty: 'Sedang',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-31',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-31-excel-ppt',
    indicatorCode: '3.1.1-B',
    stem: 'Pada tabel perhitungan harga di Microsoft Excel, sel B1 berisi nilai diskon tetap sebesar 10%, sedangkan kolom A (A4:A10) berisi harga barang. Pada sel B4 siswa menulis rumus =A4*B1 lalu menyalin (auto-fill) ke bawah hingga B10, namun hasilnya pada B5 ke bawah bernilai 0 atau salah. Perbaikan rumus yang tepat pada sel B4 adalah...',
    options: [
      'Tanda perkalian salah; seharusnya diganti menjadi =A4xB1.',
      'Alamat sel B1 ikut bergeser saat disalin; seharusnya dikunci menjadi referensi absolut =A4*$B$1.',
      'Fungsi SUM tidak disertakan; seharusnya ditulis =SUM(A4*B1).',
      'Format sel B1 harus diubah menjadi teks biasa agar terbaca oleh rumus.',
      'Kolom B terlalu sempit sehingga Excel menampilkan angka nol.',
    ],
    correctIndex: 1,
    errorTips:
      'Saat rumus =A4*B1 disalin ke B5, Excel mengubahnya menjadi =A5*B2 (padahal B2 kosong). Kunci sel B1 dengan tanda $ menjadi $B$1.',
    explanation:
      'Tanda dolar ($) pada $B$1 menciptakan referensi absolut (mengunci kolom B dan baris 1) sehingga rumus =A4*$B$1 tetap merujuk ke B1 meskipun disalin ke baris mana pun.',
    difficulty: 'Sulit',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-32',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-31-excel-ppt',
    indicatorCode: '3.1.1-B',
    stem: 'Seorang guru mengolah nilai ujian siswa di Microsoft Excel. Kriteria ketuntasan minimal (KKM) adalah 75. Jika nilai siswa pada sel C2 bernilai 75 atau lebih, maka pada sel D2 harus muncul keterangan "TUNTAS", sedangkan jika di bawah 75 muncul keterangan "REMEDIAL". Penulisan rumus Excel yang paling tepat pada sel D2 adalah...',
    options: [
      '=IF(C2>75; "TUNTAS"; "REMEDIAL")',
      '=IF(C2>=75; "TUNTAS"; "REMEDIAL")',
      '=IF(C2<=75; "TUNTAS"; "REMEDIAL")',
      '=COUNTIF(C2>=75; "TUNTAS")',
      '=AVERAGE(C2>=75; "TUNTAS"; "REMEDIAL")',
    ],
    correctIndex: 1,
    errorTips:
      'Hati-hati pada syarat "75 atau lebih": jika memakai >75, siswa yang mendapat nilai pas 75 justru dianggap REMEDIAL. Gunakan >=75.',
    explanation:
      'Operator >= berarti "lebih dari atau sama dengan", sehingga nilai tepat 75 tetap bernilai benar (TRUE) dan menampilkan "TUNTAS".',
    difficulty: 'Sedang',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-33',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-31-excel-ppt',
    indicatorCode: '3.1.1-B',
    stem: 'Sebuah minimarket menyimpan daftar kode barang, nama barang, dan harga satuan pada tabel referensi di rentang sel F2:H20. Pada tabel transaksi kasir, ketika kasir mengetikkan kode barang di sel A5, nama barang di sel B5 otomatis terisi berdasarkan tabel referensi tersebut. Fungsi Excel yang digunakan pada sel B5 adalah...',
    options: [
      'HLOOKUP, karena tabel referensi disusun secara mendatar (horizontal).',
      'VLOOKUP, karena tabel referensi disusun secara tegak (vertikal) berdasarkan kolom kode barang.',
      'COUNTIF, karena menghitung jumlah kode barang yang sama di dalam tabel.',
      'MAX, karena mencari harga barang paling mahal di dalam daftar.',
      'CONCATENATE, karena menggabungkan teks kode barang dan harga satuan.',
    ],
    correctIndex: 1,
    errorTips:
      'Bedakan VLOOKUP (Vertical Lookup — data tersusun ke bawah dalam kolom F2:H20) dengan HLOOKUP (Horizontal Lookup — header tersusun ke samping).',
    explanation:
      'Rentang F2:H20 merupakan tabel referensi vertikal (memiliki beberapa baris ke bawah), sehingga pencocokan kode barang menggunakan VLOOKUP.',
    difficulty: 'Sedang',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-34',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-31-excel-ppt',
    indicatorCode: '3.1.1-B',
    stem: 'Kepala perpustakaan memiliki data peminjaman buku selama sebulan pada rentang sel C2:C150 yang berisi kategori buku ("Fiksi", "Sains", "Sejarah"). Ia ingin mengetahui berapa kali buku kategori "Sains" dipinjam selama sebulan tersebut. Rumus Excel yang paling tepat digunakan adalah...',
    options: [
      '=SUM(C2:C150; "Sains")',
      '=COUNT(C2:C150; "Sains")',
      '=COUNTIF(C2:C150; "Sains")',
      '=SUMIF(C2:C150; "Sains")',
      '=AVERAGEIF(C2:C150; "Sains")',
    ],
    correctIndex: 2,
    errorTips:
      'SUM/SUMIF digunakan untuk menjumlahkan angka, sedangkan untuk menghitung frekuensi kemunculan teks bersyarat ("Sains") digunakan COUNTIF.',
    explanation:
      'Fungsi =COUNTIF(rentang; kriteria) menghitung jumlah sel dalam rentang C2:C150 yang cocok dengan kata "Sains".',
    difficulty: 'Mudah',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-35',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-31-excel-ppt',
    indicatorCode: '3.1.1-B',
    stem: 'Seorang analis data ingin membandingkan tren kenaikan dan penurunan jumlah pengunjung perpustakaan sekolah setiap bulan selama satu tahun penuh (Januari hingga Desember) agar pola fluktuasinya terlihat jelas. Jenis grafik (Chart) pada Microsoft Excel yang paling tepat dipilih adalah...',
    options: [
      'Pie Chart (Grafik Lingkaran)',
      'Line Chart (Grafik Garis)',
      'Doughnut Chart (Grafik Donat)',
      'Radar Chart (Grafik Radar)',
      'Scatter Plot (Grafik Sebar)',
    ],
    correctIndex: 1,
    errorTips:
      'Pie Chart dan Doughnut Chart dipakai untuk menunjukkan persentase bagian terhadap keseluruhan (100%), bukan tren waktu dari bulan ke bulan.',
    explanation:
      'Line Chart (Grafik Garis) dirancang untuk menampilkan kecenderungan/tren perubahan nilai secara berurutan dari waktu ke waktu (Januari–Desember).',
    difficulty: 'Mudah',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-36',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-31-excel-ppt',
    indicatorCode: '3.1.1-B',
    stem: 'Rumus atau fungsi pada Microsoft Excel yang digunakan untuk menghitung nilai rata-rata dari sekumpulan data pada rentang sel A1 sampai A10 adalah...',
    options: ['=SUM(A1:A10)', '=COUNT(A1:A10)', '=AVERAGE(A1:A10)', '=MAX(A1:A10)'],
    correctIndex: 2,
    errorTips:
      'SUM menjumlahkan total, COUNT menghitung banyaknya sel berisi angka, dan MAX mencari nilai tertinggi—untuk rata-rata gunakan AVERAGE.',
    explanation:
      'AVERAGE adalah fungsi baku Excel untuk menghitung rata-rata aritmetika pada rentang sel yang dipilih.',
    difficulty: 'Mudah',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-37',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-31-excel-ppt',
    indicatorCode: '3.1.1-B',
    stem: 'Seorang siswa membuat presentasi sebanyak 25 slide. Ia ingin meletakkan logo sekolah di pojok kanan atas serta menyeragamkan jenis dan ukuran huruf judul pada seluruh slide secara sekaligus tanpa harus mengeditnya satu per satu. Fitur PowerPoint yang harus digunakan adalah...',
    options: [
      'Animation Pane',
      'Slide Master',
      'Slide Sorter',
      'Custom Slide Show',
      'Presenter View',
    ],
    correctIndex: 1,
    errorTips:
      'Slide Sorter hanya mengurutkan tampilan miniatur slide, sedangkan perubahan templat induk (logo & font global) dilakukan di View → Slide Master.',
    explanation:
      'Slide Master mengatur tata letak, logo, latar belakang, serta format huruf induk yang otomatis berlaku pada seluruh slide presentasi.',
    difficulty: 'Mudah',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-38',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-31-excel-ppt',
    indicatorCode: '3.1.1-B',
    stem: 'Dalam sebuah lomba presentasi karya ilmiah, salah satu peserta menyalin seluruh paragraf panjang dari laporan Word ke dalam slide PowerPoint dengan ukuran huruf kecil (10 pt) sehingga audiens sulit membacanya. Prinsip utama pembuatan media presentasi yang dilanggar peserta tersebut adalah...',
    options: [
      'Menggunakan terlalu banyak efek transisi antar slide.',
      'Slide seharusnya berisi poin-poin inti yang ringkas dan visual pendukung, bukan naskah teks panjang.',
      'Warna latar belakang slide tidak menggunakan foto pemandangan.',
      'Tidak menyisipkan suara tepuk tangan di setiap pergantian slide.',
      'Jumlah slide dalam presentasi terlalu sedikit untuk dijelaskan.',
    ],
    correctIndex: 1,
    errorTips:
      'PowerPoint adalah alat bantu visual untuk pembicara, bukan dokumen bacaan; teks terlalu padat membuat audiens lelah membaca dan gagal menyimak.',
    explanation:
      'Slide presentasi yang baik harus ringkas, memuat kata kunci atau poin-poin inti dengan ukuran huruf terbaca jelas serta dukungan visual yang relevan.',
    difficulty: 'Mudah',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-39',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-31-excel-ppt',
    indicatorCode: '3.1.1-B',
    stem: 'Sebuah media pembelajaran interaktif dibuat menggunakan PowerPoint. Pada slide menu utama terdapat tombol ikon bertuliskan "Materi 1", "Materi 2", dan "Kuis". Ketika tombol "Kuis" diklik saat presentasi berlangsung, layar langsung melompat menuju slide nomor 15. Fitur yang diterapkan pada tombol tersebut adalah...',
    options: [
      'Slide Transition',
      'Hyperlink (Place in This Document)',
      'Rehearse Timings',
      'SmartArt Graphic',
      'Format Background',
    ],
    correctIndex: 1,
    errorTips:
      'Slide Transition hanya mengatur efek perpindahan antar slide berurutan, sedangkan lompatan navigasi ke slide tertentu menggunakan Hyperlink.',
    explanation:
      'Fitur Hyperlink (Place in This Document) menautkan objek atau tombol pada PowerPoint ke nomor slide tujuan secara interaktif.',
    difficulty: 'Mudah',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-40',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-31-excel-ppt',
    indicatorCode: '3.1.1-B',
    stem: 'Efek perpindahan visual saat berganti dari satu slide ke slide berikutnya dalam presentasi Microsoft PowerPoint dinamakan...',
    options: ['Transition', 'Animation', 'SmartArt', 'Slide Master'],
    correctIndex: 0,
    errorTips:
      'Jangan tertukar: Animation memberi efek gerak pada teks/gambar di dalam satu slide, sedangkan Transition mengatur perpindahan antar slide.',
    explanation:
      'Transition (Slide Transition) adalah efek visual yang muncul ketika presentasi berpindah dari satu halaman slide ke halaman berikutnya.',
    difficulty: 'Mudah',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },

  // =========================================================
  // KD 4.1: SISTEM KOMPUTER (4.1.1-A, 4.1.1-B, 4.1.1-C)
  // =========================================================
  {
    id: 'q-inf-41',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-41-komponen',
    indicatorCode: '4.1.1-A',
    stem: 'Sebuah studio animasi membeli unit komputer berspesifikasi tinggi lengkap dengan sistem operasi dan perangkat lunak desain 3D berlisensi resmi. Namun, produksi film animasi belum dapat dimulai karena perusahaan belum memiliki animator yang ahli mengoperasikan perangkat tersebut. Komponen utama sistem komputer yang belum terpenuhi adalah...',
    options: ['Hardware', 'System Software', 'Application Software', 'Brainware', 'Firmware'],
    correctIndex: 3,
    errorTips:
      'Komputer (Hardware) dan program (System + Application Software) sudah lengkap, sehingga satu-satunya elemen yang kurang adalah penggunanya (manusia/Brainware).',
    explanation:
      'Brainware adalah unsur manusia (operator, animator, programmer, administrator) yang mengoperasikan, merancang, dan mengendalikan sistem komputer.',
    difficulty: 'Mudah',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-42',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-41-komponen',
    indicatorCode: '4.1.1-A',
    stem: 'Perhatikan daftar perangkat komputer berikut ini: (1) Scanner, (2) Plotter, (3) Microphone, (4) Projector, (5) Barcode Reader. Kelompok perangkat yang berfungsi sebagai perangkat masukan (Input Device) ditunjukkan oleh nomor...',
    options: ['1, 2, dan 3', '1, 3, dan 5', '2, 3, dan 4', '2, 4, dan 5', '3, 4, dan 5'],
    correctIndex: 1,
    errorTips:
      'Plotter (mesin cetak gambar ukuran besar) dan Projector adalah perangkat keluaran (Output Device), bukan masukan.',
    explanation:
      'Scanner (memindai dokumen), Microphone (merekam suara), dan Barcode Reader (membaca kode batang) memasukkan data ke komputer, sehingga ketiganya adalah Input Device (1, 3, 5).',
    difficulty: 'Sedang',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-43',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-41-komponen',
    indicatorCode: '4.1.1-A',
    stem: 'Seorang siswa sedang mengetik tugas laporan di Microsoft Word tanpa menyimpannya terlebih dahulu. Tiba-tiba aliran listrik padam sehingga komputer mati mendadak, dan saat dinyalakan kembali file yang sedang diketik tersebut hilang. Hal ini terjadi karena data sementara disimpan pada komponen memori yang bersifat volatile, yaitu...',
    options: [
      'Hard Disk Drive (HDD)',
      'Solid State Drive (SSD)',
      'Random Access Memory (RAM)',
      'Read-Only Memory (ROM)',
      'Flashdisk',
    ],
    correctIndex: 2,
    errorTips:
      'HDD, SSD, ROM, dan Flashdisk bersifat non-volatile (data tetap ada saat mati listrik). Hanya RAM yang bersifat volatile (sementara selama ada aliran listrik).',
    explanation:
      'RAM menyimpan data dan program yang sedang aktif secara sementara; karena bersifat volatile, seluruh isinya otomatis terhapus ketika pasokan listrik terputus.',
    difficulty: 'Mudah',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-44',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-41-komponen',
    indicatorCode: '4.1.1-A',
    stem: 'Pada arsitektur Central Processing Unit (CPU), bagian yang bertugas melakukan operasi perhitungan matematika (penjumlahan, pengurangan) serta operasi perbandingan logika (lebih besar, sama dengan) adalah...',
    options: [
      'Control Unit (CU)',
      'Arithmetic Logic Unit (ALU)',
      'Power Supply Unit (PSU)',
      'Network Interface Card (NIC)',
      'Sound Card',
    ],
    correctIndex: 1,
    errorTips:
      'Bedakan dua komponen inti CPU: CU (mengatur dan mengendalikan alur instruksi) vs ALU (menghitung aritmetika dan logika).',
    explanation:
      'Arithmetic Logic Unit (ALU) merupakan bagian inti prosesor yang menjalankan seluruh operasi perhitungan aritmetika dan perbandingan logika.',
    difficulty: 'Sedang',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-45',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-41-komponen',
    indicatorCode: '4.1.1-A',
    stem: 'Teknisi sekolah baru saja merakit 20 unit komputer laboratorium dalam keadaan kosong. Sebelum dapat memasang aplikasi peramban web dan aplikasi perkantoran, teknisi wajib memasang perangkat lunak dasar yang berfungsi menjembatani perangkat keras dengan program aplikasi, yaitu...',
    options: [
      'Device Driver',
      'Sistem Operasi (Operating System)',
      'Antivirus',
      'Web Browser',
      'Utility Software',
    ],
    correctIndex: 1,
    errorTips:
      'Device Driver hanya mengenalkan satu perangkat keras spesifik ke OS, sedangkan pondasi utama pengelola seluruh perangkat keras dan platform aplikasi adalah Sistem Operasi.',
    explanation:
      'Sistem Operasi (seperti Windows atau Linux) merupakan perangkat lunak sistem utama yang mengelola memori, prosesor, dan menjadi landasan berjalannya aplikasi.',
    difficulty: 'Mudah',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-46',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-41-komponen',
    indicatorCode: '4.1.1-A',
    stem: 'Perangkat lunak khusus yang berfungsi menerjemahkan bahasa komunikasi antara sistem operasi dengan perangkat keras spesifik yang baru dipasang (seperti printer atau kartu grafis) agar dapat dikenali dan digunakan disebut...',
    options: ['Compiler', 'Device Driver', 'Spreadsheet', 'Malware', 'Firewall'],
    correctIndex: 1,
    errorTips:
      'Compiler menerjemahkan kode program bahasa tingkat tinggi menjadi kode mesin, sedangkan penerjemah komunikasi OS dengan perangkat keras tambahan adalah Device Driver.',
    explanation:
      'Device Driver bertindak sebagai penerjemah agar sistem operasi dapat berkomunikasi dan memanfaatkan fitur perangkat keras spesifik seperti printer atau GPU.',
    difficulty: 'Mudah',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-47',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-41-carakerja',
    indicatorCode: '4.1.1-B',
    stem: 'Siklus dasar pengolahan data pada sebuah sistem komputer berjalan secara berurutan melalui tahapan...',
    options: [
      'Output → Process → Input',
      'Process → Input → Output',
      'Input → Process → Output',
      'Storage → Output → Input',
      'Input → Output → Process',
    ],
    correctIndex: 2,
    errorTips:
      'Pastikan urutan dimulai dari masukan (Input), diolah oleh CPU (Process), lalu menghasilkan keluaran ke layar/printer (Output).',
    explanation:
      'Komputer bekerja dalam siklus IPO (Input → Process → Output): menerima masukan dari perangkat input, memprosesnya di CPU, lalu menampilkan informasi di perangkat output.',
    difficulty: 'Mudah',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-48',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-41-carakerja',
    indicatorCode: '4.1.1-B',
    stem: 'Di dalam siklus instruksi mesin yang dijalankan oleh CPU (Fetch - Decode - Execute), proses di mana CPU mengambil kode instruksi program dari memori utama (RAM) menuju ke dalam register CPU disebut tahap...',
    options: ['Fetch', 'Decode', 'Execute', 'Store', 'Booting'],
    correctIndex: 0,
    errorTips:
      'Ingat arti katanya: Fetch = mengambil instruksi, Decode = menerjemahkan instruksi, Execute = menjalankan instruksi.',
    explanation:
      'Tahap Fetch adalah langkah pertama siklus mesin ketika CPU mengambil (mengunduh) instruksi program berikutnya dari RAM ke dalam register CPU.',
    difficulty: 'Sedang',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-49',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-41-carakerja',
    indicatorCode: '4.1.1-B',
    stem: 'Saat pengguna menekan tombol huruf "K" pada keyboard, sinyal listrik dikirimkan ke motherboard, diterjemahkan menjadi kode biner ASCII oleh prosesor, lalu dikirimkan ke kartu grafis sehingga huruf "K" tampil di layar monitor. Pada alur kerja tersebut, kartu grafis (GPU) dan monitor berperan pada tahap...',
    options: [
      'Input dan Storage',
      'Process dan Output',
      'Input dan Process',
      'Storage dan Input',
      'Decode dan Input',
    ],
    correctIndex: 1,
    errorTips:
      'Keyboard adalah Input, sedangkan GPU merender tampilan grafis (Process) agar hasilnya dapat ditampilkan oleh monitor (Output).',
    explanation:
      'GPU memproses data biner menjadi sinyal piksel grafis (Process), lalu layar monitor menampilkannya secara visual kepada pengguna (Output).',
    difficulty: 'Sedang',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-50',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-41-carakerja',
    indicatorCode: '4.1.1-B',
    stem: 'Ketika pengguna membuka banyak aplikasi berat secara bersamaan hingga kapasitas RAM penuh, sistem operasi akan meminjam sebagian ruang penyimpanan SSD/HDD sebagai memori virtual (swap). Dampak yang langsung dirasakan pengguna pada cara kerja komputer adalah...',
    options: [
      'Kecepatan kinerja komputer meningkat dua kali lipat lebih cepat.',
      'Kinerja komputer terasa melambat (lag) karena kecepatan baca-tulis SSD/HDD lebih lambat daripada RAM.',
      'Komputer secara otomatis mematikan koneksi jaringan internet.',
      'Kapasitas prosesor bertambah secara permanen.',
      'Layar monitor berubah menjadi hitam putih secara otomatis.',
    ],
    correctIndex: 1,
    errorTips:
      'Memori virtual (swap) mencegah aplikasi crash saat RAM penuh, namun karena SSD/HDD jauh lebih lambat daripada RAM, sistem terasa melambat (lag).',
    explanation:
      'RAM memiliki kecepatan akses jauh lebih tinggi dibanding SSD/HDD. Saat sistem bergantung pada swap disk karena RAM penuh, latensi baca-tulis meningkat sehingga komputer melambat.',
    difficulty: 'Sulit',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-51',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-41-antarmuka',
    indicatorCode: '4.1.1-C',
    stem: 'Jenis antarmuka pengguna (User Interface) yang memungkinkan pengguna berinteraksi dengan sistem komputer melalui elemen visual seperti ikon, jendela, tombol, dan penunjuk tetikus (mouse) disebut...',
    options: [
      'Command Line Interface (CLI)',
      'Graphical User Interface (GUI)',
      'Voice User Interface (VUI)',
      'Batch Processing Interface (BPI)',
      'Text-Based Terminal (TBT)',
    ],
    correctIndex: 1,
    errorTips:
      'Perhatikan kata kunci "ikon, jendela, tombol, tetikus"—semua elemen visual itu ciri Graphical User Interface (GUI), bukan CLI yang berbasis teks.',
    explanation:
      'Graphical User Interface (GUI) menyajikan elemen grafis (WIMP: Windows, Icons, Menus, Pointer) agar pengguna umum mudah berinteraksi tanpa mengetikkan perintah.',
    difficulty: 'Mudah',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-52',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-41-antarmuka',
    indicatorCode: '4.1.1-C',
    stem: 'Seorang administrator jaringan lebih memilih mengelola server Linux menggunakan antarmuka berbasis teks (Command Line Interface / CLI) dibandingkan antarmuka grafis (GUI). Alasan teknis yang paling tepat dari pemilihan tersebut adalah...',
    options: [
      'CLI memiliki tampilan ikon warna-warni yang lebih menarik bagi pengguna pemula.',
      'CLI jauh lebih ringan dalam penggunaan memori RAM/CPU dan memudahkan otomatisasi perintah melalui skrip.',
      'CLI tidak memerlukan keyboard maupun layar untuk memasukkan perintah.',
      'CLI mencegah server terkena gangguan pemadaman listrik secara otomatis.',
      'Sistem operasi modern sudah tidak lagi menyediakan tampilan grafis.',
    ],
    correctIndex: 1,
    errorTips:
      'CLI memang membutuhkan hafalan perintah lewat keyboard, namun keunggulannya di server adalah sangat hemat sumber daya dan dapat diotomatisasi dengan skrip.',
    explanation:
      'Tanpa beban rendering grafis, CLI mengonsumsi RAM/CPU sangat minimal sekaligus memungkinkan administrator menjalankan skrip otomatisasi berulang dengan cepat.',
    difficulty: 'Sedang',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-53',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-41-antarmuka',
    indicatorCode: '4.1.1-C',
    stem: 'Penggunaan fitur perintah suara seperti "Hai Google, nyalakan alarm pukul 05.00" pada ponsel pintar merupakan contoh penerapan antarmuka pengguna modern berbasis...',
    options: [
      'Command Line Interface (CLI)',
      'Graphical User Interface (GUI)',
      'Voice User Interface (VUI)',
      'Gesture User Interface',
      'Menu-Driven Interface',
    ],
    correctIndex: 2,
    errorTips:
      'Kata "Voice" berarti suara—antarmuka yang memproses interaksi ucapan manusia disebut Voice User Interface (VUI).',
    explanation:
      'Voice User Interface (VUI) memanfaatkan pengenalan suara dan pemrosesan bahasa alami agar pengguna cukup berbicara untuk memberi perintah ke perangkat.',
    difficulty: 'Mudah',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-54',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-41-antarmuka',
    indicatorCode: '4.1.1-C',
    stem: 'Antarmuka layar sentuh (Touchscreen) pada ponsel pintar dan mesin anjungan tiket mandiri memudahkan pengguna berinteraksi langsung dengan objek di layar menggunakan gestur jari seperti mengetuk (tap), menggeser (swipe), dan mencubit (pinch). Keunggulan utama antarmuka ini adalah...',
    options: [
      'Menghilangkan kebutuhan akan sistem operasi dan baterai pada perangkat.',
      'Interaksi terasa lebih intuitif dan alami tanpa memerlukan perangkat penunjuk tambahan seperti mouse.',
      'Membuat ukuran layar perangkat menjadi tidak mudah tergores atau pecah.',
      'Meningkatkan kecepatan koneksi jaringan Wi-Fi hingga sepuluh kali lipat.',
      'Hanya dapat dioperasikan oleh programmer yang menguasai bahasa mesin.',
    ],
    correctIndex: 1,
    errorTips:
      'Layar sentuh tetap memerlukan sistem operasi dan baterai, tetapi menggantikan fungsi mouse/touchpad eksternal sehingga interaksi langsung lebih intuitif.',
    explanation:
      'Touchscreen memungkinkan manipulasi langsung objek visual dengan jari (tap, swipe, pinch) sehingga lebih ringkas, alami, dan ramah bagi pengguna awam maupun perangkat mobile.',
    difficulty: 'Mudah',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },

  // =========================================================
  // KD 5.1: JARINGAN KOMPUTER (5.1.1-A, 5.1.2-A, 5.1.2-B)
  // =========================================================
  {
    id: 'q-inf-55',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-51-http-https',
    indicatorCode: '5.1.1-A',
    stem: 'Protokol komunikasi standar pada World Wide Web (WWW) yang berfungsi mengatur permintaan dan pengiriman halaman web dari server ke peramban (web browser) dalam format teks biasa tanpa enkripsi disebut...',
    options: [
      'FTP (File Transfer Protocol)',
      'HTTP (Hypertext Transfer Protocol)',
      'SMTP (Simple Mail Transfer Protocol)',
      'DHCP (Dynamic Host Configuration Protocol)',
      'SSH (Secure Shell)',
    ],
    correctIndex: 1,
    errorTips:
      'FTP untuk transfer berkas, SMTP untuk mengirim email, DHCP untuk membagi IP—untuk pertukaran halaman web tanpa enkripsi adalah HTTP.',
    explanation:
      'HTTP (Hypertext Transfer Protocol) adalah protokol dasar pertukaran dokumen web (HTML/hypertext) melalui port 80 tanpa enkripsi data.',
    difficulty: 'Mudah',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-56',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-51-http-https',
    indicatorCode: '5.1.1-A',
    stem: 'Nomor port jaringan standar (bawaan) yang digunakan oleh protokol HTTP untuk melayani lalu lintas permintaan halaman situs web adalah...',
    options: ['Port 21', 'Port 25', 'Port 80', 'Port 110', 'Port 443'],
    correctIndex: 2,
    errorTips:
      'Jangan tertukar antara Port 80 (HTTP biasa) dan Port 443 (HTTPS terenkripsi). Port 21 = FTP, Port 25 = SMTP.',
    explanation:
      'Secara standar internasional, layanan HTTP menggunakan port 80, sedangkan HTTPS berjalan pada port 443.',
    difficulty: 'Sedang',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-57',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-51-http-https',
    indicatorCode: '5.1.1-A',
    stem: 'Seorang nasabah mengakses situs layanan internet banking melalui peramban web di tempat umum yang menggunakan jaringan Wi-Fi gratis. Pada bilah alamat peramban terlihat ikon gembok terkunci dan awalan alamat https://. Manfaat paling krusial dari penggunaan protokol HTTPS pada situasi tersebut adalah...',
    options: [
      'Mempercepat kecepatan unduh file hingga sepuluh kali lipat dibandingkan jaringan kabel.',
      'Mengenkripsi pertukaran data antara perangkat nasabah dan server bank sehingga tidak dapat dibaca oleh penyadap di jaringan Wi-Fi publik.',
      'Menghapus secara otomatis seluruh riwayat penjelajahan web setelah transaksi selesai.',
      'Membebaskan pengguna dari kuota internet selama mengakses situs perbankan tersebut.',
      'Mencegah komputer nasabah terinfeksi virus dari perangkat flashdisk yang terpasang.',
    ],
    correctIndex: 1,
    errorTips:
      'Huruf "S" pada HTTPS berarti Secure. HTTPS tidak mempercepat unduhan atau menghemat kuota, melainkan mengamankan data dari penyadapan (sniffing).',
    explanation:
      'HTTPS mengenkripsi komunikasi antara browser dan server menggunakan sertifikat SSL/TLS sehingga kata sandi maupun data transaksi tidak dapat dibaca pihak ketiga di Wi-Fi publik.',
    difficulty: 'Sedang',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-58',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-51-http-https',
    indicatorCode: '5.1.1-A',
    stem: 'Ketika Anda membuka sebuah halaman situs web pendaftaran lomba dan muncul peringatan di layar peramban bertuliskan "Your connection is not private / Not Secure" karena alamat situs masih menggunakan http://, langkah pengamanan paling bijak yang harus dilakukan adalah...',
    options: [
      'Tetap mengisi formulir pendaftaran beserta kata sandi akun email utama Anda dengan cepat.',
      'Menghentikan pengisian data sensitif (seperti kata sandi atau nomor identitas) karena data dikirim dalam bentuk teks biasa (plain text) yang rentan disadap.',
      'Mematikan fitur antivirus pada komputer agar peringatan keamanan tersebut hilang dari layar.',
      'Mengganti layar monitor dengan resolusi lebih tinggi agar sertifikat keamanan situs terbaca.',
      'Menghapus aplikasi peramban web dan menginstal ulang sistem operasi komputer.',
    ],
    correctIndex: 1,
    errorTips:
      'Mengisi data secepat mungkin tidak mencegah penyadapan jaringan; data pada situs HTTP tetap dikirim sebagai plain text.',
    explanation:
      'Situs tanpa HTTPS mengirimkan data formulir sebagai teks polos yang mudah disadap (sniffing). Hindari memasukkan data sensitif hingga koneksi terverifikasi aman.',
    difficulty: 'Sedang',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-59',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-51-http-https',
    indicatorCode: '5.1.1-A',
    stem: 'Selain menjaga kerahasiaan data melalui enkripsi, fungsi penting lain dari sertifikat digital SSL/TLS pada situs HTTPS adalah melakukan autentikasi, yang artinya...',
    options: [
      'Memastikan bahwa pengguna benar-benar terhubung ke server situs web yang asli dan bukan situs tiruan (phishing).',
      'Mempercepat kecepatan koneksi internet melebihi batas paket yang disediakan oleh ISP.',
      'Menghapus secara otomatis seluruh riwayat penjelajahan web setelah tab ditutup.',
      'Mengubah tampilan situs web menjadi mode gelap (dark mode) secara otomatis.',
      'Menggantikan fungsi antivirus pada sistem operasi komputer pengguna.',
    ],
    correctIndex: 0,
    errorTips:
      'Sertifikat SSL/TLS memiliki 2 tugas utama: Enkripsi (kerahasiaan isi data) dan Autentikasi (verifikasi keaslian identitas server pemilik domain).',
    explanation:
      'Autentikasi melalui sertifikat SSL/TLS yang diterbitkan Otoritas Sertifikat memastikan browser terhubung ke server resmi yang sah, bukan situs palsu.',
    difficulty: 'Sedang',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-60',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-51-ip',
    indicatorCode: '5.1.2-A',
    stem: 'Apa fungsi utama dari Alamat IP (IP Address) yang diberikan kepada setiap perangkat dalam jaringan komputer?',
    options: [
      'Sebagai kata sandi utama untuk membuka kunci ke dalam BIOS komputer.',
      'Sebagai pengenal numerik unik bagi suatu perangkat agar dapat berkomunikasi dan saling bertukar data di jaringan.',
      'Sebagai alat pengukur otomatis kuota penggunaan internet harian.',
      'Sebagai penerjemah bahasa tingkat tinggi ke bahasa mesin secara langsung.',
    ],
    correctIndex: 1,
    errorTips:
      'Bayangkan Alamat IP seperti alamat rumah atau nomor telepon agar paket data tahu ke perangkat mana tujuan pengirimannya.',
    explanation:
      'IP Address adalah identitas pengalamatan numerik unik pada jaringan berbasis protokol TCP/IP agar setiap perangkat dapat saling mengenali dan mengirim paket data.',
    difficulty: 'Mudah',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-61',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-51-ip',
    indicatorCode: '5.1.2-A',
    stem: 'Seorang teknisi jaringan sedang mengonfigurasi alamat IP versi 4 (IPv4) secara manual pada komputer baru di kantor. Dari pilihan alamat IP berikut, manakah format penulisan alamat IPv4 yang valid dan sesuai aturan teknis?',
    options: [
      '192.168.1.256',
      '172.16.300.12',
      '192.168.10.45',
      '10.0.5.12.8',
      '255.255.255.-1',
    ],
    correctIndex: 2,
    errorTips:
      'IPv4 terdiri dari tepat 4 oktet (dipisah 3 titik), dan setiap oktet bernilai antara 0 sampai 255. Angka 256, 300, negatif (-1), maupun 5 oktet (10.0.5.12.8) tidak valid.',
    explanation:
      '192.168.10.45 valid karena memiliki tepat 4 oktet dan seluruh angkanya berada di rentang 0–255.',
    difficulty: 'Sedang',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-62',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-51-ip',
    indicatorCode: '5.1.2-A',
    stem: 'Dua buah komputer di ruang tata usaha sekolah diatur menggunakan alamat IP statis yang sama persis, yaitu 192.168.1.15, pada jaringan lokal yang sama. Akibat yang paling mungkin terjadi pada kedua komputer tersebut adalah...',
    options: [
      'Kecepatan internet pada kedua komputer meningkat menjadi dua kali lipat lebih cepat.',
      'Terjadi IP Conflict (konflik alamat IP) sehingga salah satu atau kedua komputer terputus dari komunikasi jaringan.',
      'Kedua komputer secara otomatis menggabungkan kapasitas harddisk mereka menjadi satu.',
      'Seluruh data pada komputer pertama otomatis berpindah ke komputer kedua.',
      'Perangkat switch akan terbakar karena menerima dua alamat IP yang identik.',
    ],
    correctIndex: 1,
    errorTips:
      'Dalam satu jaringan lokal, alamat IP bersifat unik (tidak boleh kembar); kembaran IP menyebabkan kebingungan pengiriman paket data (IP Conflict).',
    explanation:
      'Dua perangkat dengan IP identik dalam segmen LAN yang sama memicu IP Conflict sehingga komunikasi jaringan terganggu atau terputus.',
    difficulty: 'Mudah',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-63',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-51-ip',
    indicatorCode: '5.1.2-A',
    stem: 'Di sebuah rumah, terdapat 5 perangkat (2 laptop dan 3 ponsel) yang terhubung ke satu router Wi-Fi ISP. Masing-masing perangkat memiliki alamat 192.168.1.2, 192.168.1.3, dan seterusnya, namun saat mengakses situs pengecek IP di internet, kelima perangkat terdeteksi menggunakan satu alamat IP yang sama dari penyedia layanan internet (ISP). Penjelasan yang tepat untuk fenomena ini adalah...',
    options: [
      'Alamat 192.168.1.x adalah IP Privat untuk jaringan lokal rumah, sedangkan alamat dari ISP adalah IP Publik yang digunakan bersama untuk mengakses internet melalui mekanisme NAT.',
      'Alamat 192.168.1.x adalah IP Publik, sedangkan alamat dari ISP adalah IP Privat yang tidak bisa terhubung ke internet.',
      'Kelima perangkat di rumah tersebut mengalami kerusakan kartu jaringan sehingga alamat IP-nya tertukar.',
      'Penyedia layanan internet (ISP) membatasi hanya satu perangkat saja yang boleh terhubung ke internet dalam satu waktu.',
      'Alamat IP versi 6 (IPv6) secara otomatis mengubah seluruh alamat IP perangkat menjadi satu nomor tunggal.',
    ],
    correctIndex: 0,
    errorTips:
      'Rentang 192.168.x.x selalu merupakan IP Privat (lokal). Router memakai NAT (Network Address Translation) untuk menerjemahkan semua IP Privat ke satu IP Publik ISP.',
    explanation:
      'IP Privat (192.168.1.x) dipakai di dalam LAN rumah, sedangkan router menerjemahkannya lewat NAT ke satu IP Publik milik ISP saat berkomunikasi ke internet global.',
    difficulty: 'Sulit',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-64',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-51-ip',
    indicatorCode: '5.1.2-A',
    stem: 'Pertumbuhan jumlah perangkat pintar, komputer, ponsel, dan sensor IoT di seluruh dunia menyebabkan persediaan alamat IPv4 (32-bit yang hanya menampung sekitar 4,3 miliar alamat unik) semakin habis. Solusi utama yang dikembangkan untuk mengatasi keterbatasan jumlah alamat tersebut adalah...',
    options: [
      'Menghapus seluruh perangkat IoT dari jaringan internet global.',
      'Menerapkan protokol IPv6 (128-bit) yang menyediakan kombinasi alamat unik dalam jumlah jauh lebih besar.',
      'Mewajibkan seluruh pengguna internet memakai jaringan kabel tanpa Wi-Fi.',
      'Mengganti semua alamat IP menjadi nomor telepon seluler masing-masing pengguna.',
      'Membatasi penggunaan internet hanya pada jam kerja di setiap negara.',
    ],
    correctIndex: 1,
    errorTips:
      'IPv4 hanya 32-bit (~4,3 miliar alamat), sedangkan penerusnya yaitu IPv6 menggunakan 128-bit sehingga menyediakan triliunan alamat unik.',
    explanation:
      'Protokol IPv6 menggunakan pengalamatan 128-bit (format heksadesimal) untuk mengatasi kelangkaan alamat IPv4 seiring ledakan perangkat terhubung internet.',
    difficulty: 'Mudah',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-65',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-51-ip',
    indicatorCode: '5.1.2-A',
    stem: 'Layanan jaringan internet yang bertugas menerjemahkan nama domain yang mudah diingat manusia (seperti www.kemdikbud.go.id) menjadi alamat IP numerik yang dipahami komputer disebut...',
    options: [
      'Dynamic Host Configuration Protocol (DHCP)',
      'Domain Name System (DNS)',
      'File Transfer Protocol (FTP)',
      'Simple Mail Transfer Protocol (SMTP)',
      'Network Address Translation (NAT)',
    ],
    correctIndex: 1,
    errorTips:
      'Bedakan DNS (menerjemahkan nama domain ↔ alamat IP, ibarat buku kontak) dengan DHCP (membagikan alamat IP otomatis ke perangkat baru di Wi-Fi/LAN).',
    explanation:
      'Domain Name System (DNS) berfungsi memetakan nama domain berbasis teks menjadi alamat IP numerik sehingga pengguna tidak perlu menghafal angka IP server.',
    difficulty: 'Mudah',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-66',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-51-ip',
    indicatorCode: '5.1.2-A',
    stem: 'Layanan jaringan yang bertugas membagikan alamat IP secara otomatis kepada setiap perangkat klien (laptop atau ponsel) yang baru terhubung ke jaringan Wi-Fi tanpa perlu pengaturan manual adalah...',
    options: [
      'DNS (Domain Name System)',
      'DHCP (Dynamic Host Configuration Protocol)',
      'HTTP (Hypertext Transfer Protocol)',
      'FTP (File Transfer Protocol)',
      'SMTP (Simple Mail Transfer Protocol)',
    ],
    correctIndex: 1,
    errorTips:
      'Kata kunci "membagikan alamat IP secara otomatis" adalah fungsi DHCP Server pada router.',
    explanation:
      'DHCP (Dynamic Host Configuration Protocol) menyewakan alamat IP, subnet mask, dan gateway secara otomatis kepada perangkat yang terhubung ke jaringan.',
    difficulty: 'Mudah',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-67',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-51-jaringan',
    indicatorCode: '5.1.2-B',
    stem: 'Raka menghubungkan ponsel pintarnya dengan smartwatch dan earphone nirkabel (TWS) menggunakan koneksi Bluetooth untuk memantau detak jantung sambil mendengarkan musik saat berolahraga. Jaringan berskala sangat dekat (jangkauan sekitar 1–10 meter) di sekitar tubuh individu tersebut termasuk jenis jaringan...',
    options: [
      'Wide Area Network (WAN)',
      'Metropolitan Area Network (MAN)',
      'Local Area Network (LAN)',
      'Personal Area Network (PAN)',
      'Storage Area Network (SAN)',
    ],
    correctIndex: 3,
    errorTips:
      'Urutan jangkauan dari terkecil ke terbesar: PAN (1–10 m pribadi) → LAN (1 gedung/lab) → MAN (1 kota) → WAN (antarnegara/benua).',
    explanation:
      'Personal Area Network (PAN) menghubungkan perangkat pribadi milik satu orang dalam radius sangat dekat (1–10 meter) via Bluetooth, NFC, atau kabel USB.',
    difficulty: 'Mudah',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-68',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-51-jaringan',
    indicatorCode: '5.1.2-B',
    stem: 'Sebuah sekolah membangun laboratorium komputer yang berisi 40 unit PC, 1 server lokal, dan 2 printer yang seluruhnya saling terhubung menggunakan kabel UTP dan perangkat switch di dalam satu ruangan yang sama. Jenis jaringan berdasarkan jangkauan geografisnya pada laboratorium tersebut adalah...',
    options: [
      'Personal Area Network (PAN)',
      'Local Area Network (LAN)',
      'Metropolitan Area Network (MAN)',
      'Wide Area Network (WAN)',
      'Virtual Private Network (VPN)',
    ],
    correctIndex: 1,
    errorTips:
      'Jaringan kabel UTP + switch di dalam satu ruangan atau satu gedung sekolah adalah ciri klasik Local Area Network (LAN).',
    explanation:
      'Local Area Network (LAN) mencakup wilayah terbatas seperti satu ruang kelas, laboratorium komputer, kantor, atau gedung sekolah untuk berbagi file dan printer.',
    difficulty: 'Mudah',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-69',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-51-jaringan',
    indicatorCode: '5.1.2-B',
    stem: 'Pemerintah daerah menghubungkan seluruh jaringan kantor dinas, balai kota, dan dinas pendidikan yang tersebar di berbagai kecamatan dalam satu wilayah kota yang sama menggunakan jaringan serat optik. Jenis jaringan yang mencakup wilayah satu kota tersebut adalah...',
    options: [
      'Personal Area Network (PAN)',
      'Local Area Network (LAN)',
      'Metropolitan Area Network (MAN)',
      'Wide Area Network (WAN)',
      'Campus Area Network (CAN)',
    ],
    correctIndex: 2,
    errorTips:
      'Perhatikan kata kunci "satu wilayah kota yang sama" (Metropolitan = kota) → MAN.',
    explanation:
      'Metropolitan Area Network (MAN) menghubungkan beberapa jaringan LAN antar-kantor atau instansi dalam cakupan satu wilayah kota/metropolitan.',
    difficulty: 'Mudah',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-70',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-51-jaringan',
    indicatorCode: '5.1.2-B',
    stem: 'Jenis jaringan komputer yang mencakup wilayah geografis sangat luas, seperti menghubungkan jaringan antar kota, antar pulau, atau antar negara melalui kabel serat optik bawah laut maupun satelit, disebut...',
    options: [
      'Personal Area Network (PAN)',
      'Local Area Network (LAN)',
      'Wide Area Network (WAN)',
      'Metropolitan Area Network (MAN)',
    ],
    correctIndex: 2,
    errorTips:
      'Kata "Wide" berarti sangat luas—cakupan antarnegara dan antarbenua menggunakan kabel bawah laut atau satelit adalah WAN.',
    explanation:
      'Wide Area Network (WAN) adalah jaringan berskala sangat luas yang menghubungkan LAN dan MAN lintas negara atau benua, termasuk jaringan internet global.',
    difficulty: 'Mudah',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-71',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-51-jaringan',
    indicatorCode: '5.1.2-B',
    stem: 'Sebuah sekolah memiliki dua gedung berbeda (Gedung A dan Gedung B) yang masing-masing memiliki jaringan lokal (LAN) tersendiri, serta ingin menghubungkan kedua jaringan lokal tersebut ke jaringan internet global dari ISP. Perangkat jaringan utama yang berfungsi menghubungkan dua atau lebih jaringan yang berbeda segmen serta meneruskan paket data menuju internet adalah...',
    options: ['Hub', 'Router', 'Access Point pasif', 'Repeater', 'Kabel UTP Cross-over'],
    correctIndex: 1,
    errorTips:
      'Hub/Switch menghubungkan perangkat di dalam satu LAN yang sama, sedangkan untuk merutekan paket antar jaringan berbeda segmen dan menuju internet diperlukan Router.',
    explanation:
      'Router bertugas menghubungkan dua atau lebih jaringan yang berbeda segmen (misalnya LAN Gedung A, LAN Gedung B, dan jaringan WAN ISP) serta menentukan rute terbaik pengiriman paket.',
    difficulty: 'Sedang',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
  {
    id: 'q-inf-72',
    examId: 'exam-asas-informatika-x-sem1',
    indicatorId: 'ind-inf-51-jaringan',
    indicatorCode: '5.1.2-B',
    stem: 'Perbedaan mendasar antara jaringan Internet dan Intranet dalam sebuah perusahaan atau institusi adalah...',
    options: [
      'Internet hanya menggunakan kabel tembaga, sedangkan Intranet hanya menggunakan satelit.',
      'Internet adalah jaringan publik global yang dapat diakses siapa saja di seluruh dunia, sedangkan Intranet adalah jaringan privat internal yang hanya bisa diakses oleh anggota organisasi tersebut.',
      'Internet tidak memerlukan alamat IP, sedangkan Intranet wajib menggunakan alamat IPv6.',
      'Internet memiliki kecepatan yang selalu lebih lambat daripada jaringan Bluetooth.',
      'Intranet dapat diakses bebas oleh masyarakat umum tanpa memerlukan kata sandi.',
    ],
    correctIndex: 1,
    errorTips:
      'Ingat awalan katanya: "Inter-" (antarjaringan publik global) vs "Intra-" (di dalam lingkungan internal organisasi saja).',
    explanation:
      'Internet terbuka secara publik di seluruh dunia, sedangkan Intranet merupakan jaringan privat internal organisasi untuk menjaga keamanan data rahasia dan sistem kerja karyawan/anggota.',
    difficulty: 'Mudah',
    points: 10,
    isPublished: true,
    authorId: 'system-seed',
  },
];

// Map indicators and questions cleanly into dedicated KD sub-packages too
// so students can take either the full ASAS or focus per KD!
const KD_PACKAGE_MAPPINGS: Array<{
  examId: string;
  indicatorIds: string[];
}> = [
  {
    examId: 'exam-inf-kd1-generik',
    indicatorIds: [
      'ind-inf-11-informatika',
      'ind-inf-11-infra',
      'ind-inf-11-iot',
      'ind-inf-11-ai',
      'ind-inf-11-bigdata',
    ],
  },
  {
    examId: 'exam-inf-kd2-3-bk-office',
    indicatorIds: [
      'ind-inf-21-bk',
      'ind-inf-21-konsep',
      'ind-inf-31-word',
      'ind-inf-31-excel-ppt',
    ],
  },
  {
    examId: 'exam-inf-kd4-siskom',
    indicatorIds: ['ind-inf-41-komponen', 'ind-inf-41-carakerja', 'ind-inf-41-antarmuka'],
  },
  {
    examId: 'exam-inf-kd5-jaringan',
    indicatorIds: ['ind-inf-51-http-https', 'ind-inf-51-ip', 'ind-inf-51-jaringan'],
  },
];

const DERIVED_INDICATORS: Indicator[] = KD_PACKAGE_MAPPINGS.flatMap((mapping) =>
  MASTER_INDICATORS.filter((ind) => mapping.indicatorIds.includes(ind.id)).map((ind) => ({
    ...ind,
    id: `${mapping.examId}__${ind.id}`,
    examId: mapping.examId,
    targetCount: Math.max(3, ind.targetCount + 2),
  }))
);

const DERIVED_QUESTIONS: Question[] = KD_PACKAGE_MAPPINGS.flatMap((mapping) =>
  MASTER_QUESTIONS.filter((q) => mapping.indicatorIds.includes(q.indicatorId)).map((q) => ({
    ...q,
    id: `${mapping.examId}__${q.id}`,
    examId: mapping.examId,
    indicatorId: `${mapping.examId}__${q.indicatorId}`,
  }))
);

export const SEED_INDICATORS: Indicator[] = [...MASTER_INDICATORS, ...DERIVED_INDICATORS];
export const SEED_QUESTIONS: Question[] = [...MASTER_QUESTIONS, ...DERIVED_QUESTIONS];

export interface KisiKisiMatrixRow {
  kd: string;
  materi: string;
  ipk: string;
  indikatorSoal: string[];
}

export const INFORMATIKA_X_KISI_KISI: KisiKisiMatrixRow[] = [
  {
    kd: '1.1 Informatika dan Keterampilan Generik',
    materi: 'Tentang Informatika',
    ipk: '1.1.1 Informatika & Infrastruktur digital',
    indikatorSoal: [
      'Tentang informatika',
      'Infrastruktur digital 4.0 & 5.0',
      'IoT (Internet of Things)',
      'AI (Artificial Intelligence)',
      'Big Data',
    ],
  },
  {
    kd: '2.1 Berpikir Komputasional',
    materi: 'Logika konsep berpikir',
    ipk: '2.1.1 Berpikir komputasional',
    indikatorSoal: ['Berpikir komputasional', 'Konsep-konsep Berpikir Komputasional'],
  },
  {
    kd: '3.1 Teknologi Informasi dan Komunikasi',
    materi: 'Aplikasi perkantoran',
    ipk: '3.1.1 Microsoft Office',
    indikatorSoal: ['Penggunaan Microsoft Office (Word, Excel, PowerPoint)'],
  },
  {
    kd: '4.1 Sistem Komputer',
    materi: 'Hardware, Software, dan Brainware',
    ipk: '4.1.1 Komponen sistem komputer',
    indikatorSoal: [
      'Komponen sistem komputer',
      'Cara kerja komputer',
      'Antar muka pengguna',
    ],
  },
  {
    kd: '5.1 Jaringan Komputer',
    materi: 'Jaringan komputer dan internet, jenis-jenis jaringan komputer',
    ipk: '5.1.1 Mengidentifikasi layanan internet & 5.1.2 Jaringan lokal dan internet',
    indikatorSoal: ['HTTP', 'HTTPS', 'Alamat IP', 'Jenis Jaringan komputer/internet'],
  },
];
