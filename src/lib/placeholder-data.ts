
import type { Article } from './articles';
import type { ProfileData } from './profile';

export const placeholderProfile: ProfileData = {
    name: "Ahmad Jamaludin",
    imageUrl: "https://drive.google.com/file/d/1ref37-inYFQxiAkcsCHzZBSy1RzsQMW2/view?usp=sharing",
    imageHint: "portrait professional",
    bio: "<p>Saya adalah seorang pembelajar yang selalu haus akan pengetahuan baru dan tantangan yang membangun. Saat ini, saya menjalani peran sebagai mahasiswa aktif di Universitas Insan Cita Indonesia, sekaligus aktif sebagai kader di Himpunan Mahasiswa Islam (HMI) Cabang Pringsewu. Dua dunia ini—kampus dan organisasi—menjadi ruang tumbuh saya, tempat saya belajar bukan hanya tentang ilmu, tetapi juga nilai, tanggung jawab, dan pengabdian.</p><p>Bagi saya, membaca adalah jendela dunia, dan menulis adalah cara saya berdialog dengan kehidupan. Lewat tulisan, saya berusaha lebih dari sekadar mengingat; saya ingin memaknai, mempertanyakan, dan menyampaikan gagasan yang mungkin bisa memicu perubahan—sekecil apapun dampaknya.</p><p>Blog ini adalah rumah pikiran, tempat saya menyusun refleksi, membagikan pandangan, serta mendokumentasikan proses belajar dan bertumbuh sebagai pribadi. Saya percaya bahwa setiap pemikiran layak untuk diperjuangkan, dan setiap kata bisa menjadi awal dari perubahan.</p><p>Terima kasih telah berkunjung.<br>Selamat datang, dan selamat membaca.</p>"
};

export const placeholderArticles: Article[] = [
    {
        slug: 'menakar-gagasan-besar-hmi',
        title: 'Menakar Gagasan Besar HMI: Ikhtiar Merawat Nalar Kritis di Tengah Zaman',
        date: '2024-09-15',
        category: 'Opini',
        excerpt: 'Di tengah arus perubahan zaman yang serba cepat, Himpunan Mahasiswa Islam (HMI) dituntut untuk terus relevan. Bukan hanya sebagai organisasi kader, tetapi sebagai rahim intelektual yang melahirkan gagasan-gagasan besar untuk bangsa.',
        content: 'HMI, sebagai salah satu organisasi mahasiswa tertua di Indonesia, memiliki warisan sejarah yang kaya akan pemikiran dan pergerakan. Dari lorong-lorong kampus hingga panggung nasional, kader-kadernya telah banyak mewarnai dinamika kebangsaan. Namun, tantangan hari ini berbeda. Di era disrupsi digital dan pragmatisme yang kian menguat, apakah HMI masih mampu menjadi sumber inspirasi gagasan-gagasan besar?\n\nMerawat nalar kritis adalah kunci. Nalar kritis bukan sekadar kemampuan mengkritik, melainkan kemampuan untuk menganalisis masalah secara mendalam, menawarkan solusi yang konstruktif, dan memiliki visi jauh ke depan. Inilah yang harus menjadi DNA setiap kader HMI. Tradisi intelektual seperti diskusi, kajian, dan bedah buku harus kembali digalakkan bukan sebagai rutinitas seremonial, melainkan sebagai kebutuhan esensial.\n\nGagasan besar tidak lahir dari ruang hampa. Ia lahir dari keresahan intelektual yang bertemu dengan realitas sosial. Kader HMI harus turun ke masyarakat, merasakan denyut nadi persoalan bangsa, dan membawanya kembali ke ruang-ruang dialektika. Dengan begitu, HMI tidak akan menjadi menara gading yang terasing dari umat dan bangsa yang menjadi ladang pengabdiannya.',
        image: 'https://picsum.photos/seed/hmi-ideas/1200/675',
        imageHint: 'diskusi mahasiswa',
    },
    {
        slug: 'filsafat-teknologi-heidegger',
        title: 'Heidegger dan "The Question Concerning Technology"',
        date: '2024-09-10',
        category: 'Resume Buku',
        excerpt: 'Resume singkat dari esai berpengaruh Martin Heidegger, "The Question Concerning Technology", yang membongkar hakikat teknologi modern dan dampaknya pada kemanusiaan.',
        content: 'Dalam esainya yang monumental, "The Question Concerning Technology", Martin Heidegger berargumen bahwa esensi teknologi modern bukanlah sesuatu yang teknologis. Ia bukanlah sekadar alat atau instrumen, melainkan sebuah cara "membingkai" (enframing/Gestell) dunia. Teknologi modern, menurut Heidegger, memaksa alam untuk menampakkan dirinya sebagai "standing-reserve" (Bestand), yaitu sumber daya yang siap untuk dieksploitasi dan dioptimalkan.\n\nContohnya jelas: sungai bukan lagi sekadar aliran air, tetapi pembangkit listrik tenaga air. Hutan bukan lagi ekosistem, tetapi sumber kayu. Manusia pun tidak luput dari pembingkaian ini, menjadi sumber daya manusia (human resources) yang siap diatur dan dioptimalkan untuk tujuan produktivitas.\n\nBahayanya, menurut Heidegger, bukan pada mesin atau alatnya, melainkan pada cara pandang "enframing" yang mengancam untuk menelan semua cara pandang lain. Kemanusiaan berisiko melupakan cara lain dalam berhubungan dengan dunia, seperti melalui seni, puisi, atau kontemplasi. Namun, Heidegger juga melihat secercah harapan. Justru di dalam bahaya esensi teknologi inilah terdapat "kekuatan penyelamat" (saving power), yaitu kesadaran akan bahaya itu sendiri yang dapat membuka jalan bagi cara berada yang lebih otentik.',
        image: 'https://picsum.photos/seed/heidegger-tech/1200/675',
        imageHint: 'teknologi abstrak',
    },
    {
        slug: 'local-election-pringsewu-2024',
        title: 'Pilkada Pringsewu 2024: Harapan dan Tantangan Demokrasi Lokal',
        date: '2024-09-05',
        category: 'Berita',
        excerpt: 'Pesta demokrasi lokal di Kabupaten Pringsewu akan segera dimulai. Siapa saja figur yang muncul dan apa harapan masyarakat terhadap pemimpin selanjutnya?',
        content: 'Suasana politik di Kabupaten Pringsewu mulai menghangat menjelang Pemilihan Kepala Daerah (Pilkada) 2024. Beberapa nama bakal calon bupati dan wakil bupati mulai bermunculan, baik dari kalangan politisi, birokrat, maupun pengusaha. Baliho dan spanduk dukungan mulai menghiasi sudut-sudut kota, menandakan dimulainya kontestasi untuk merebut simpati publik.\n\nMasyarakat menaruh harapan besar pada Pilkada kali ini. Isu-isu seperti pembangunan infrastruktur yang merata, peningkatan kualitas layanan publik, pemberdayaan ekonomi lokal, dan tata kelola pemerintahan yang bersih menjadi agenda utama yang dinantikan dari para kandidat. Tantangannya adalah bagaimana para calon mampu menerjemahkan harapan tersebut ke dalam visi, misi, dan program kerja yang realistis dan terukur.\n\nPartisipasi publik menjadi kunci utama untuk menghasilkan Pilkada yang berkualitas. Masyarakat diharapkan tidak hanya menjadi pemilih pasif, tetapi juga aktif mengawasi setiap tahapan Pilkada, mulai dari pendaftaran calon, masa kampanye, hingga hari pemungutan suara. Demokrasi lokal yang sehat hanya bisa terwujud jika ada kontrol dan keseimbangan dari masyarakat sipil yang kuat.',
        image: 'https://picsum.photos/seed/pringsewu-election/1200/675',
        imageHint: 'pemilu lokal',
    },
     {
        slug: 'belajar-dari-stoisisme',
        title: 'Belajar Hidup dari Stoisisme: Seni Mengendalikan Apa yang Bisa Dikendalikan',
        date: '2024-08-28',
        category: 'Artikel',
        excerpt: 'Di tengah dunia yang penuh ketidakpastian, filsafat Stoa kuno menawarkan kebijaksanaan yang relevan: fokus pada apa yang bisa kita kontrol dan menerima apa yang tidak.',
        content: 'Stoisisme, sebuah mazhab filsafat yang lahir di Yunani kuno dan berkembang di Roma, kini kembali populer. Para pemikir seperti Seneca, Epictetus, dan Marcus Aurelius mengajarkan sebuah prinsip fundamental yang dikenal sebagai "dikotomi kendali". Prinsip ini membagi segala sesuatu dalam hidup menjadi dua kategori: hal-hal yang berada di bawah kendali kita dan hal-hal yang tidak.\n\nYang berada di bawah kendali kita adalah pikiran, penilaian, dan tindakan kita. Sementara itu, hal-hal di luar kendali kita mencakup hampir segalanya: opini orang lain, kesehatan kita, kekayaan kita, dan peristiwa-peristiwa eksternal. Menurut kaum Stoa, kedamaian batin (ataraxia) hanya bisa dicapai dengan memfokuskan energi kita sepenuhnya pada hal-hal yang bisa kita kendalikan, sambil menerima dengan lapang dada semua hal yang tidak bisa kita kendalikan sebagai takdir atau kehendak alam.\n\nIni bukan berarti pasrah secara pasif. Sebaliknya, ini adalah tentang bertindak dengan kebajikan (virtue) dalam setiap situasi, terlepas dari hasilnya. Ketika menghadapi kesulitan, seorang Stoa tidak akan mengeluh, melainkan bertanya: "Apa yang bisa saya lakukan dalam situasi ini yang sejalan dengan nilai-nilai saya?" Dengan demikian, kebahagiaan tidak lagi bergantung pada faktor eksternal yang rapuh, melainkan pada kekuatan karakter internal yang kokoh.',
        image: 'https://picsum.photos/seed/stoicism-wisdom/1200/675',
        imageHint: 'patung stoa',
    },
    {
        slug: 'sapiens-harari-review',
        title: 'Ulasan "Sapiens: A Brief History of Humankind" karya Yuval Noah Harari',
        date: '2024-08-20',
        category: 'Resume Buku',
        excerpt: 'Sebuah perjalanan epik melintasi 70.000 tahun sejarah manusia, dari Zaman Batu hingga era kecerdasan buatan. Apa yang membuat Sapiens begitu dominan?',
        content: 'Yuval Noah Harari dalam "Sapiens" menyajikan sebuah narasi besar tentang sejarah spesies kita. Ia membaginya ke dalam empat revolusi besar: Revolusi Kognitif, Revolusi Pertanian, Revolusi Penyatuan Umat Manusia, dan Revolusi Ilmiah.\n\nMenurut Harari, kunci keberhasilan Homo Sapiens terletak pada Revolusi Kognitif sekitar 70.000 tahun yang lalu. Kemampuan kita untuk menciptakan dan percaya pada "fiksi" atau "realitas yang dibayangkan bersama" (shared imagined realities) seperti dewa, negara, uang, dan hak asasi manusia, memungkinkan kita untuk bekerja sama secara fleksibel dalam jumlah besar. Inilah yang membedakan kita dari spesies manusia lain seperti Neanderthal.\n\nNamun, kemajuan tidak selalu berarti kebahagiaan. Harari secara provokatif berpendapat bahwa Revolusi Pertanian adalah "penipuan terbesar dalam sejarah". Meskipun memungkinkan populasi manusia meledak, revolusi ini justru membuat kehidupan rata-rata individu menjadi lebih sulit, terikat pada sebidang tanah dan rentan terhadap kelaparan serta penyakit.\n\n"Sapiens" adalah buku yang memprovokasi pemikiran, menantang banyak asumsi yang kita miliki tentang sejarah, kemajuan, dan makna keberadaan manusia. Ia memaksa kita untuk bertanya: Ke mana kita akan melangkah selanjutnya?',
        image: 'https://picsum.photos/seed/sapiens-review/1200/675',
        imageHint: 'evolusi manusia',
    }
];
