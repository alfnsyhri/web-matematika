// Pusat data berita, prestasi, akreditasi, dan kegiatan resmi Program Studi di Jurusan Matematika FMIPA UNIMED

// --- Assets S1 Matematika ---
import mtkAkreditasiImg from '../assets/matematika/akreditasi-unggul-matematika.jpg';
import mtkPimnasKenjoImg from '../assets/matematika/prestasi-pimnas-39-kenjo.jpg';
import mtkEsaiErgunaImg from '../assets/matematika/prestasi-esai-undip-erguna.jpg';
import mtkDutaAdindaImg from '../assets/matematika/prestasi-duta-pelajar-adinda.jpg';
import mtkInovasiDosenImg from '../assets/matematika/nominator-inovasi-dosen-sumut.jpg';
import mtkSemnasKe4Img from '../assets/matematika/semnas-matematika-ke4-2026.jpg';
import mtkPelantikanHmjImg from '../assets/matematika/pelantikan-hmj-2026-2027.jpg';
import mtkHmjAkt2024Img from '../assets/matematika/hmj-matematika-akt-2024.jpg';

// --- Assets S1 Pendidikan Matematika ---
import pendPkmRshImg from '../assets/pendidikan-matematika/prestasi-pkm-rsh.webp';
import pendDoktorBudiImg from '../assets/pendidikan-matematika/doktor-budi-siregar.webp';
import pendAmliImg from '../assets/pendidikan-matematika/pertemuan-amli-2025.webp';
import pendKunjunganLabImg from '../assets/pendidikan-matematika/kunjungan-lab-smp.webp';
import pendSemnasImg from '../assets/pendidikan-matematika/semnas-matematika-2025.webp';
import pendAistsseImg from '../assets/pendidikan-matematika/aistsse-2025.webp';
import pendWebinarHmjImg from '../assets/pendidikan-matematika/webinar-hmj-2025.webp';
import pendCallPaperFibonaciImg from '../assets/pendidikan-matematika/call-paper-fibonaci-2026.webp';
import pendPemilihanKajurImg from '../assets/pendidikan-matematika/pemilihan-kajur-2026.webp';
import pendHariGuruImg from '../assets/pendidikan-matematika/hari-guru-2026.webp';

// --- Assets S1 Statistika ---
import statAkreditasiImg from '../assets/statistika/akreditasi-statistika.jpg';
import statPrestasiPimnasImg from '../assets/statistika/prestasi-pimnas-39.webp';
import statKerjasamaBpsImg from '../assets/statistika/kerjasama-bps.jpg';
import statPrestasiDosenImg from '../assets/statistika/prestasi-dosen-brida.webp';
import statPrestasiMahasiswaImg from '../assets/statistika/prestasi-mahasiswa-expo.jpg';

export type ProdiKey = 'matematika' | 'pendidikan-matematika' | 'statistika';
export type TopicGroup = 'akreditasi' | 'prestasi' | 'seminar-publikasi' | 'kolaborasi-organisasi';

export interface WartaJurusanItem {
  id: string;
  title: string;
  prodi: ProdiKey;
  prodiLabel: string;
  prodiRoute: string;
  topic: TopicGroup;
  categoryLabel: string;
  badgeTone: string;
  date: string;
  location: string;
  summary: string;
  detail: string[];
  image: string;
  link?: string;
  linkLabel?: string;
}

export const allWartaJurusan: WartaJurusanItem[] = [
  // =========================================================================
  // 1. PROGRAM STUDI S1 MATEMATIKA (8 Postingan)
  // =========================================================================
  {
    id: "mtk-akreditasi-unggul",
    title: "Program Studi S1 Matematika Meraih Peringkat Akreditasi Unggul (2025–2030)",
    prodi: "matematika",
    prodiLabel: "S1 Matematika",
    prodiRoute: "/programs/matematika",
    topic: "akreditasi",
    categoryLabel: "Akreditasi Unggul",
    badgeTone: "bg-emerald-50 text-emerald-900 border-emerald-300",
    date: "Periode 2025–2030",
    location: "FMIPA Universitas Negeri Medan",
    summary: "Sebagai bentuk keterbukaan informasi publik bagi sivitas akademika dan masyarakat, Program Studi S1 Matematika FMIPA UNIMED menyediakan akses resmi dokumen bukti SK Akreditasi dengan capaian peringkat Unggul untuk periode 2025–2030.",
    detail: [
      "Periode 2015–2020 : Peringkat Akreditasi B",
      "Periode 2020–2025 : Peringkat Akreditasi A",
      "Periode 2025–2030 : Peringkat Akreditasi Unggul",
      "Tautan Resmi Dokumen SK: https://bit.ly/4tskJyH"
    ],
    image: mtkAkreditasiImg,
    link: "https://bit.ly/4tskJyH",
    linkLabel: "Akses Dokumen SK Akreditasi"
  },
  {
    id: "mtk-pimnas-39-kenjo",
    title: "Kenjo Oktaviano Damanik (Matematika 2024) Lolos PIMNAS 39 Bidang PKM-GFT",
    prodi: "matematika",
    prodiLabel: "S1 Matematika",
    prodiRoute: "/programs/matematika",
    topic: "prestasi",
    categoryLabel: "Prestasi Nasional (PIMNAS)",
    badgeTone: "bg-yellow-50 text-yellow-900 border-yellow-300",
    date: "PIMNAS 39",
    location: "Universitas Diponegoro",
    summary: "Selamat dan sukses kepada Kenjo Oktaviano Damanik, mahasiswa Program Studi Matematika angkatan 2024, yang berhasil menembus ajang Pekan Ilmiah Mahasiswa Nasional (PIMNAS) ke-39 pada bidang Program Kreativitas Mahasiswa Gagasan Futuristik Tertulis (PKM-GFT).",
    detail: [
      "Nama Mahasiswa: Kenjo Oktaviano Damanik (Prodi Matematika 2024)",
      "Ajang Kompetisi: Pekan Ilmiah Mahasiswa Nasional (PIMNAS 39)",
      "Bidang Skema: PKM-GFT (Gagasan Futuristik Tertulis)",
      "Harapan Prodi: Menjadi inspirasi bagi sivitas akademika untuk terus berkarya dan berinovasi."
    ],
    image: mtkPimnasKenjoImg
  },
  {
    id: "mtk-esai-undip-erguna",
    title: "Erguna Eliandro Junior Tarigan Raih Juara 3 Esai LOKASI DIPOCITION 2026 di UNDIP",
    prodi: "matematika",
    prodiLabel: "S1 Matematika",
    prodiRoute: "/programs/matematika",
    topic: "prestasi",
    categoryLabel: "Prestasi Mahasiswa",
    badgeTone: "bg-amber-50 text-amber-900 border-amber-300",
    date: "Tahun 2026",
    location: "Himpunan Mahasiswa Teknik Planologi (HMTP) UNDIP",
    summary: "Mahasiswa Program Studi Matematika angkatan 2023, Erguna Eliandro Junior Tarigan, berhasil meraih Juara 3 Lomba Esai pada ajang LOKASI DIPOCITION 2026 yang diselenggarakan oleh HMTP Universitas Diponegoro.",
    detail: [
      "Nama Mahasiswa: Erguna Eliandro Junior Tarigan (Matematika Akt 2023)",
      "Capaian: Juara 3 Lomba Esai LOKASI DIPOCITION 2026",
      "Tema Esai: 'Konektivitas Sebagai Penggerak Kehidupan Kota: Menghubungkan Ruang, Aktivitas, dan Masyarakat'."
    ],
    image: mtkEsaiErgunaImg
  },
  {
    id: "mtk-duta-pelajar-adinda",
    title: "Adinda Saputri Terpilih sebagai Duta Pelajar Sumatera Utara 2026",
    prodi: "matematika",
    prodiLabel: "S1 Matematika",
    prodiRoute: "/programs/matematika",
    topic: "prestasi",
    categoryLabel: "Prestasi Provinsi",
    badgeTone: "bg-yellow-50 text-yellow-900 border-yellow-300",
    date: "8 November 2026",
    location: "Auditorium Universitas Sumatera Utara (USU)",
    summary: "Selamat dan sukses kepada Adinda Saputri (Prodi Matematika Akt 2024) atas prestasinya terpilih sebagai Duta Pelajar Sumatera Utara 2026 pada ajang Grand Final Pemilihan Duta Pelajar Sumatera Utara Tahun 2026.",
    detail: [
      "Nama Mahasiswa: Adinda Saputri (Prodi Matematika Akt 2024)",
      "Gelar Prestasi: Duta Pelajar Sumatera Utara 2026",
      "Pelaksanaan Grand Final: 8 November 2026 di Auditorium USU."
    ],
    image: mtkDutaAdindaImg
  },
  {
    id: "mtk-nominator-inovasi-dosen",
    title: "Dua Dosen Prodi Matematika Masuk Nominator Lomba Inovasi Daerah Provinsi Sumatera Utara",
    prodi: "matematika",
    prodiLabel: "S1 Matematika",
    prodiRoute: "/programs/matematika",
    topic: "prestasi",
    categoryLabel: "Inovasi Riset Dosen",
    badgeTone: "bg-emerald-50 text-emerald-900 border-emerald-300",
    date: "Tahun 2025",
    location: "Pemerintah Provinsi Sumatera Utara",
    summary: "Dua dosen Program Studi Matematika FMIPA UNIMED, Ibu Dinda Kartika, M.Si. dan Ibu Nurul Maulida Surbakti, M.Si., dinyatakan lolos seleksi administrasi dan melangkah ke tahap penjurian Nominator Lomba Inovasi Daerah Provinsi Sumatera Utara.",
    detail: [
      "Dinda Kartika, M.Si. — 'AMBATIG: Inovasi Digital Pembangkitan Motif Batik Berbasis Simetri untuk Penguatan Kreativitas dan Daya Saing Pembatik Sumatera Utara'.",
      "Nurul Maulida Surbakti, M.Si. — 'SULTANI Agro-Smart Soil Intelligence untuk Pertanian Presisi'."
    ],
    image: mtkInovasiDosenImg
  },
  {
    id: "mtk-semnas-ke4",
    title: "Seminar Nasional Matematika ke-4: Inovasi Berbasis Data dan Teknologi untuk SDGs",
    prodi: "matematika",
    prodiLabel: "S1 Matematika",
    prodiRoute: "/programs/matematika",
    topic: "seminar-publikasi",
    categoryLabel: "Seminar Nasional",
    badgeTone: "bg-sky-50 text-sky-900 border-sky-300",
    date: "24 November 2026",
    location: "Aula Lt. 3 Gedung Prof. Dr. Syawal Gultom, M.Pd.",
    summary: "Jurusan Matematika FMIPA UNIMED sukses menyelenggarakan Seminar Nasional Matematika ke-4 dengan tema penguatan peran Matematika, Statistika, Ilmu Komputer, dan Pendidikan Matematika dalam pencapaian SDGs.",
    detail: [
      "Narasumber Utama: Prof. Dr. Rully Charitas Indra Prahmana, S.Si., M.Pd., Prof. Dr. Romi Fadillah Rahmat, B.Comp.Sc., M.Sc., dan Josua Pinem, S.Kom.",
      "Tema Seminar: 'Penguatan Peran Matematika, Statistika, Ilmu Komputer, dan Pendidikan Matematika dalam Mendukung Pencapaian Sustainable Development Goals (SDGs) melalui Inovasi Berbasis Data dan Teknologi.'"
    ],
    image: mtkSemnasKe4Img
  },
  {
    id: "mtk-pelantikan-hmj-2026",
    title: "Pelantikan Pengurus Himpunan Mahasiswa Jurusan (HMJ) Matematika Periode 2026–2027",
    prodi: "matematika",
    prodiLabel: "S1 Matematika",
    prodiRoute: "/programs/matematika",
    topic: "kolaborasi-organisasi",
    categoryLabel: "Kemahasiswaan (HMJ)",
    badgeTone: "bg-stone-100 text-stone-900 border-stone-300",
    date: "November 2026",
    location: "FMIPA Universitas Negeri Medan",
    summary: "Selamat dan sukses kepada Pengurus Himpunan Mahasiswa Jurusan (HMJ) Matematika Periode 2026–2027 yang telah resmi dilantik oleh Dekanat FMIPA UNIMED untuk mengemban amanah dan memperkuat kolaborasi.",
    detail: [
      "Pelantikan: Dilantik langsung oleh jajaran Dekanat Fakultas Matematika dan Ilmu Pengetahuan Alam UNIMED.",
      "Periode Kepengurusan: 2026–2027.",
      "Harapan: Menghadirkan program kerja yang bermanfaat bagi mahasiswa serta kemajuan Jurusan Matematika."
    ],
    image: mtkPelantikanHmjImg
  },
  {
    id: "mtk-hmj-akt24",
    title: "Apresiasi Mahasiswa Prodi Matematika Akt 2024 dalam Kepengurusan HMJ 2026–2027",
    prodi: "matematika",
    prodiLabel: "S1 Matematika",
    prodiRoute: "/programs/matematika",
    topic: "kolaborasi-organisasi",
    categoryLabel: "Kemahasiswaan (HMJ)",
    badgeTone: "bg-stone-100 text-stone-900 border-stone-300",
    date: "Periode 2026–2027",
    location: "Jurusan Matematika FMIPA UNIMED",
    summary: "Program Studi Matematika menyampaikan apresiasi dan ucapan selamat kepada para mahasiswa Prodi Matematika angkatan 2024 yang resmi dilantik sebagai Pengurus HMJ Matematika Periode 2026–2027.",
    detail: [
      "Delegasi Prodi: Mahasiswa Program Studi S1 Matematika Angkatan 2024.",
      "Pesan Prodi: Selamat mengemban amanah, semoga menjadi pengalaman berharga untuk belajar, bertumbuh, dan berkarya bersama HMJ Matematika."
    ],
    image: mtkHmjAkt2024Img
  },

  // =========================================================================
  // 2. PROGRAM STUDI S1 PENDIDIKAN MATEMATIKA (10 Postingan)
  // =========================================================================
  {
    id: "pend-pkm-rsh-1st",
    title: "Tim Mahasiswa Pendidikan Matematika Raih Juara 1 Nasional Skema PKM-RSH",
    prodi: "pendidikan-matematika",
    prodiLabel: "S1 Pend. Matematika",
    prodiRoute: "/programs/pendidikan-matematika",
    topic: "prestasi",
    categoryLabel: "Prestasi Mahasiswa",
    badgeTone: "bg-yellow-50 text-yellow-900 border-yellow-300",
    date: "Tahun 2025",
    location: "Direktorat Pembelajaran & Kemahasiswaan Dikti",
    summary: "Selamat kepada tim mahasiswa Program Studi S1 Pendidikan Matematika FMIPA UNIMED yang sukses menorehkan prestasi gemilang sebagai Pemenang Pertama (1st Winner) pada skema Program Kreativitas Mahasiswa Riset Sosial Humaniora (PKM-RSH).",
    detail: [
      "Ketua Tim: Rini Meilani Saragih (Pendidikan Matematika FMIPA UNIMED)",
      "Dosen Pembimbing: Fevy Rahmawati, S.Pd., M.Pd.",
      "Skema: Program Kreativitas Mahasiswa Riset Sosial Humaniora (PKM-RSH)",
      "Fokus Inovasi: Eksplorasi solusi pembelajaran numerasi berbasis kajian sosial humaniora dan konteks pendidikan lokal."
    ],
    image: pendPkmRshImg
  },
  {
    id: "pend-doktor-budi-siregar",
    title: "Sidang Promosi Terbuka: Dr. Budi Halomoan Siregar Raih Gelar Doktor Pendidikan Matematika",
    prodi: "pendidikan-matematika",
    prodiLabel: "S1 Pend. Matematika",
    prodiRoute: "/programs/pendidikan-matematika",
    topic: "prestasi",
    categoryLabel: "Capaian Akademik Dosen",
    badgeTone: "bg-emerald-50 text-emerald-900 border-emerald-300",
    date: "Tahun 2025",
    location: "Gedung Pascasarjana Universitas Negeri Medan",
    summary: "Keluarga besar Program Studi Pendidikan Matematika FMIPA UNIMED mengucapkan selamat dan sukses kepada Dr. Budi Halomoan Siregar atas capaian gelar Doktor Pendidikan Matematika melalui disertasi temuan '6 Prinsip LIT'.",
    detail: [
      "Gelar Akademik: Doktor Pendidikan Matematika (S3)",
      "Fokus Disertasi: Pengembangan 6 Prinsip LIT mengintegrasikan pendekatan pembelajaran berbasis budaya Melayu Deli, pemanfaatan multimedia interaktif, dan scaffolding pedagogik.",
      "Dewan Penguji: Dipimpin oleh jajaran senat dan guru besar Program Pascasarjana UNIMED."
    ],
    image: pendDoktorBudiImg
  },
  {
    id: "pend-call-paper-fibonaci-2026",
    title: "Call Paper Jurnal FIBONACI: Edisi Februari 2026 (Vol. 7, No. 1)",
    prodi: "pendidikan-matematika",
    prodiLabel: "S1 Pend. Matematika",
    prodiRoute: "/programs/pendidikan-matematika",
    topic: "seminar-publikasi",
    categoryLabel: "Publikasi Jurnal (Sinta 5)",
    badgeTone: "bg-sky-50 text-sky-900 border-sky-300",
    date: "Februari 2026",
    location: "Jurnal Pendidikan Matematika UNIMED",
    summary: "Jurnal FIBONACI (Jurnal Pendidikan Matematika Universitas Negeri Medan) membuka penerimaan naskah ilmiah untuk edisi Februari 2026 Volume 7 Nomor 1 bagi akademisi, peneliti, dan praktisi pendidikan.",
    detail: [
      "Scope Kajian: Desain & Model Pembelajaran, Pengembangan Profesional Guru, Media & Teknologi Pembelajaran, Evaluasi Pembelajaran, serta Teori, Kurikulum, dan Filsafat Pendidikan Matematika.",
      "Akreditasi & Indeksasi: Sinta 5 (S5), Dimensions, GARUDA, Indonesia OneSearch, dan Google Scholar.",
      "Narahubung Redaksi: Suwanto (0853-7128-6605) & Nadra Afiati (0812-6430-5316)."
    ],
    image: pendCallPaperFibonaciImg,
    link: "https://jurnal.unimed.ac.id/2012/index.php/JFi",
    linkLabel: "Kunjungi Laman Jurnal"
  },
  {
    id: "pend-pemilihan-kajur-2026",
    title: "Pemilihan Calon Ketua Jurusan Matematika FMIPA UNIMED Periode 2026–2030",
    prodi: "pendidikan-matematika",
    prodiLabel: "S1 Pend. Matematika",
    prodiRoute: "/programs/pendidikan-matematika",
    topic: "kolaborasi-organisasi",
    categoryLabel: "Agenda Jurusan",
    badgeTone: "bg-emerald-50 text-emerald-900 border-emerald-300",
    date: "21 Oktober 2026",
    location: "FMIPA Universitas Negeri Medan",
    summary: "Dengan penuh semangat dan kebersamaan, FMIPA Universitas Negeri Medan melaksanakan pemilihan calon Ketua Jurusan Matematika untuk periode 2026–2030 sebagai bagian penting penguatan tata kelola akademik.",
    detail: [
      "Waktu Pelaksanaan: Rabu, 21 Oktober 2026 di lingkungan Fakultas Matematika dan Ilmu Pengetahuan Alam UNIMED.",
      "Peserta: Jajaran pimpinan fakultas, dosen, dan civitas akademika Jurusan Matematika FMIPA UNIMED.",
      "Tujuan Kegiatan: Menentukan kepemimpinan jurusan serta mendukung kemajuan akademik dan kualitas pendidikan periode 2026–2030."
    ],
    image: pendPemilihanKajurImg
  },
  {
    id: "pend-hari-guru-2026",
    title: "Selamat Hari Guru 2026: Terima Kasih Guru, Terang di Setiap Langkah Kami",
    prodi: "pendidikan-matematika",
    prodiLabel: "S1 Pend. Matematika",
    prodiRoute: "/programs/pendidikan-matematika",
    topic: "kolaborasi-organisasi",
    categoryLabel: "Apresiasi Pendidik",
    badgeTone: "bg-yellow-50 text-yellow-900 border-yellow-300",
    date: "25 November 2026",
    location: "Pendidikan Matematika FMIPA UNIMED",
    summary: "Peringatan Hari Guru Nasional 25 November 2026 sebagai penghormatan atas dedikasi, kesabaran, dan ketulusan para pendidik dalam membimbing generasi penerus bangsa menuju masa depan berkualitas.",
    detail: [
      "Filosofi Ki Hajar Dewantara: Ing ngarso suntulodo, Ing madya mangunkarso, Tut Wuri Handayani.",
      "Refleksi Pendidikan: Semua tempat adalah sekolah, semua orang adalah guru.",
      "Semangat Kolaborasi: Terus menginspirasi dan mendidik karena guru hebat melahirkan generasi hebat."
    ],
    image: pendHariGuruImg
  },
  {
    id: "pend-aistsse-2025",
    title: "The 12th AISTSSE 2025: Forum Internasional Tren Pembelajaran Sains & Matematika",
    prodi: "pendidikan-matematika",
    prodiLabel: "S1 Pend. Matematika",
    prodiRoute: "/programs/pendidikan-matematika",
    topic: "seminar-publikasi",
    categoryLabel: "Konferensi Internasional",
    badgeTone: "bg-sky-50 text-sky-900 border-sky-300",
    date: "21 Oktober 2025",
    location: "Hotel LePolonia Medan & Hybrid Virtual",
    summary: "FMIPA UNIMED menyelenggarakan Annual International Seminar on Trends in Science and Science Education ke-12 dengan tema 'Implementation of Outcome-Based Science Applications in Improving Learning Content on Science Education'.",
    detail: [
      "Opening Speech: Prof. Dr. Baharuddin, S.T., M.Pd. (Rektor UNIMED)",
      "Keynote Speakers Internasional: Prof. Arthur Belford Powell (Rutgers University, USA), Prof. Jun-ichiro Hayashi (Kyushu University, Jepang), Dr. Ivanhoe Leung (University of Melbourne, Australia), Prof. Ts. Dr. Mohd Farhan (UTHM, Malaysia), dan Prof. Dr. Syawal Gultom, M.Pd. (UNIMED).",
      "Publikasi Ilmiah: Prosiding Internasional terindeks bereputasi (AIP Conference Proceedings)."
    ],
    image: pendAistsseImg
  },
  {
    id: "pend-semnas-matematika-2025",
    title: "Seminar Nasional Matematika 2025: Optimalisasi AI untuk Pembelajaran Berdampak",
    prodi: "pendidikan-matematika",
    prodiLabel: "S1 Pend. Matematika",
    prodiRoute: "/programs/pendidikan-matematika",
    topic: "seminar-publikasi",
    categoryLabel: "Seminar Nasional",
    badgeTone: "bg-amber-50 text-amber-900 border-amber-300",
    date: "26 November 2025",
    location: "Gedung FMIPA UNIMED (Hybrid Conference)",
    summary: "Seminar Nasional Jurusan Matematika FMIPA UNIMED mengangkat tema 'Transformasi Pendidikan Menuju Generasi Emas Berkarakter: Optimalisasi AI untuk Mewujudkan Pembelajaran yang Berdampak dan Berkelanjutan'.",
    detail: [
      "Keynote Speakers: Prof. Dr. Syawal Gultom, S.Si., M.Pd. (UNIMED), Prof. Dr. Wahyu Wibowo, S.Si., M.Si. (ITS Surabaya), Dr. Hermawan Syahputra, S.Si., M.Si. (UNIMED), dan Chindy Anggrayni, S.Pd., Gr. (Praktisi Pendidikan).",
      "Sambutan: Dr. Ani Sutiani, M.Si. (Dekan FMIPA UNIMED).",
      "Luaran Publikasi: e-Prosiding Nasional, Jurnal JMathcos (Sinta 3), Jurnal Zero (Sinta 2), dan Jurnal Fibonacci (Sinta 5)."
    ],
    image: pendSemnasImg
  },
  {
    id: "pend-amli-icose-2025",
    title: "Partisipasi Dosen Pendidikan Matematika pada Pertemuan Nasional AMLI 2025 & ICOSE",
    prodi: "pendidikan-matematika",
    prodiLabel: "S1 Pend. Matematika",
    prodiRoute: "/programs/pendidikan-matematika",
    topic: "kolaborasi-organisasi",
    categoryLabel: "Forum Asosiasi MIPA LPTK",
    badgeTone: "bg-teal-50 text-teal-900 border-teal-300",
    date: "6–9 Agustus 2025",
    location: "Universitas Negeri Malang (Jawa Timur)",
    summary: "Program Studi Pendidikan Matematika UNIMED turut serta dalam Pertemuan Nasional Asosiasi MIPA LPTK Indonesia (AMLI) 2025 dan International Conference on Science Education (ICOSE) guna memperkuat mutu kurikulum kependidikan.",
    detail: [
      "Agenda Kerja: Musyawarah kurikulum nasional LPTK MIPA, penyelarasan kurikulum berbasis Outcome-Based Education (OBE), dan benchmarking kelembagaan.",
      "Penyelenggara: Asosiasi MIPA LPTK Indonesia (AMLI) bekerjasama dengan Universitas Negeri Malang."
    ],
    image: pendAmliImg
  },
  {
    id: "pend-kunjungan-lab-smp",
    title: "Kunjungan Belajar Santri SMP Qur'an Mutiara Ilmu Langkat di Laboratorium Matematika",
    prodi: "pendidikan-matematika",
    prodiLabel: "S1 Pend. Matematika",
    prodiRoute: "/programs/pendidikan-matematika",
    topic: "kolaborasi-organisasi",
    categoryLabel: "Kemitraan Sekolah & Laboratorium",
    badgeTone: "bg-stone-100 text-stone-900 border-stone-300",
    date: "Tahun 2025",
    location: "Laboratorium Jurusan Matematika FMIPA UNIMED",
    summary: "Laboratorium Jurusan Matematika menyambut kunjungan studi edukatif dari para santri dan dewan guru SMP Qur'an Mutiara Ilmu (Yayasan Pondok Pesantren Al-Uswah Kuala, Langkat) dalam sesi praktikum interaktif.",
    detail: [
      "Peserta: Santri dan guru pendamping SMP Qur'an Mutiara Ilmu, Langkat.",
      "Materi Kegiatan: Praktikum perangkat lunak matematika di ruang komputer, eksplorasi alat peraga edukatif, serta literasi numerasi digital."
    ],
    image: pendKunjunganLabImg
  },
  {
    id: "pend-webinar-hmj-2025",
    title: "Webinar Nasional HMJ Matematika: 'Smart Talk for Smart Students'",
    prodi: "pendidikan-matematika",
    prodiLabel: "S1 Pend. Matematika",
    prodiRoute: "/programs/pendidikan-matematika",
    topic: "kolaborasi-organisasi",
    categoryLabel: "Kegiatan Mahasiswa (HMJ)",
    badgeTone: "bg-indigo-50 text-indigo-900 border-indigo-300",
    date: "18 Oktober 2025",
    location: "Virtual Conference (Zoom)",
    summary: "Himpunan Mahasiswa Jurusan (HMJ) Matematika FMIPA UNIMED menggelar webinar pengembangan diri bertajuk 'Smart Talk for Smart Students: Kunci Sukses Berkomunikasi di Dunia Kampus'.",
    detail: [
      "Narasumber: Rafiqah Yusna Siregar, S.I.Kom., M.I.Kom (Dosen Bahasa dan Sastra Indonesia).",
      "Sambutan: Dr. Ani Sutiani, M.Si. (Dekan FMIPA UNIMED) dan Dr. Hamidah Nasution, M.Si. (Ketua Jurusan Matematika).",
      "Ketua Umum HMJ: Aditya Ario Pangestu | Moderator: Sella Amalia."
    ],
    image: pendWebinarHmjImg
  },

  // =========================================================================
  // 3. PROGRAM STUDI S1 STATISTIKA (5 Postingan)
  // =========================================================================
  {
    id: "stat-akreditasi-lamsama",
    title: "Sertifikat Akreditasi Resmi Program Studi Sarjana Statistika FMIPA UNIMED",
    prodi: "statistika",
    prodiLabel: "S1 Statistika",
    prodiRoute: "/programs/statistika",
    topic: "akreditasi",
    categoryLabel: "Akreditasi LAMSAMA",
    badgeTone: "bg-emerald-50 text-emerald-900 border-emerald-300",
    date: "18 Juni 2025 – 17 Juni 2030",
    location: "FMIPA Universitas Negeri Medan",
    summary: "Program Studi S1 Statistika Fakultas Matematika dan Ilmu Pengetahuan Alam Universitas Negeri Medan resmi memperoleh sertifikat akreditasi dari Lembaga Akreditasi Mandiri Sains Alam dan Ilmu Formal (LAMSAMA) berdasarkan SK No. 150/SK/LAMSAMA/Akred/S/VI/2025.",
    detail: [
      "Nomor Keputusan: 150/SK/LAMSAMA/Akred/S/VI/2025",
      "Lembaga Penilai: Lembaga Akreditasi Mandiri Sains Alam dan Ilmu Formal (LAMSAMA)",
      "Masa Berlaku: 5 Tahun (18 Juni 2025 – 17 Juni 2030)"
    ],
    image: statAkreditasiImg
  },
  {
    id: "stat-pimnas-39-archangel",
    title: "Hebat! Mahasiswa Statistika UNIMED Lolos PIMNAS 39 dengan Inovasi ARCHANGEL",
    prodi: "statistika",
    prodiLabel: "S1 Statistika",
    prodiRoute: "/programs/statistika",
    topic: "prestasi",
    categoryLabel: "Prestasi Nasional (PIMNAS)",
    badgeTone: "bg-yellow-50 text-yellow-900 border-yellow-300",
    date: "PIMNAS 39 · 2026",
    location: "Pekan Ilmiah Mahasiswa Nasional 39",
    summary: "Selamat dan sukses kepada Finny Aprilia Yulanda dan Putri Leoni Simpa (Statistika 2024) yang berhasil lolos ke ajang bergengsi Pekan Ilmiah Mahasiswa Nasional (PIMNAS) 39 tahun 2026 dengan karya 'ARCHANGEL: Rekonstruksi Arsitektur Desain Sistem Digital Twin Ketahanan Pangan Nasional Menuju Indonesia Emas 2045'.",
    detail: [
      "Tim Mahasiswa: Finny Aprilia Yulanda & Putri Leoni Simpa (Statistika 2024)",
      "Judul Karya: ARCHANGEL: Rekonstruksi Arsitektur Desain Sistem Digital Twin Ketahanan Pangan Nasional Menuju Indonesia Emas 2045",
      "Ajang: Pekan Ilmiah Mahasiswa Nasional (PIMNAS) 39 Tahun 2026."
    ],
    image: statPrestasiPimnasImg
  },
  {
    id: "stat-kerjasama-bps",
    title: "Prodi Statistika Resmi Jalin Kerjasama (IoA) dengan BPS Kota Medan",
    prodi: "statistika",
    prodiLabel: "S1 Statistika",
    prodiRoute: "/programs/statistika",
    topic: "kolaborasi-organisasi",
    categoryLabel: "Kemitraan & Praktisi",
    badgeTone: "bg-sky-50 text-sky-900 border-sky-300",
    date: "November 2025",
    location: "BPS Kota Medan & UNIMED",
    summary: "Program Studi S1 Statistika UNIMED resmi menandatangani Implementation of Arrangement (IoA) bersama Badan Pusat Statistik (BPS) Kota Medan sebagai mitra strategis dalam program Dosen Praktisi Mengajar guna memperkuat wawasan praktis dunia kerja bagi mahasiswa.",
    detail: [
      "Mitra Strategis: Badan Pusat Statistik (BPS) Kota Medan",
      "Bentuk Kerjasama: Implementation of Arrangement (IoA) Program Dosen Praktisi Mengajar",
      "Manfaat: Penguatan kompetensi pengolahan data resmi statistik dan kesiapan kerja lulusan."
    ],
    image: statKerjasamaBpsImg
  },
  {
    id: "stat-dosen-brida",
    title: "Dosen Statistika Raih Juara 3 Lomba Karya Tulis Ilmiah BRIDA Kota Medan",
    prodi: "statistika",
    prodiLabel: "S1 Statistika",
    prodiRoute: "/programs/statistika",
    topic: "prestasi",
    categoryLabel: "Prestasi Dosen",
    badgeTone: "bg-emerald-50 text-emerald-900 border-emerald-300",
    date: "November 2025",
    location: "Gebyar Inovasi Riset & Teknologi Kota Medan",
    summary: "Selamat atas raihan Juara 3 Kategori ASN pada ajang Gebyar Inovasi Riset & Teknologi Kota Medan melalui karya ilmiah inovatif berjudul 'SmartRoad Medan: AI Multimodal untuk Pelaporan dan Prioritisasi Kondisi Jalan Perkotaan'.",
    detail: [
      "Penyelenggara: Badan Riset dan Inovasi Daerah (BRIDA) Kota Medan",
      "Kategori: Lomba Karya Tulis Ilmiah Kategori ASN (Juara 3)",
      "Judul Karya: SmartRoad Medan: AI Multimodal untuk Pelaporan dan Prioritisasi Kondisi Jalan Perkotaan."
    ],
    image: statPrestasiDosenImg
  },
  {
    id: "stat-fmipa-expo",
    title: "Mahasiswa Statistika Sabet Juara 3 Ajang FMIPA EXPO 2025",
    prodi: "statistika",
    prodiLabel: "S1 Statistika",
    prodiRoute: "/programs/statistika",
    topic: "prestasi",
    categoryLabel: "Prestasi Mahasiswa",
    badgeTone: "bg-amber-50 text-amber-900 border-amber-300",
    date: "Tahun 2025",
    location: "FMIPA Universitas Negeri Medan",
    summary: "Mahasiswa Program Studi Statistika UNIMED sukses menorehkan prestasi membanggakan dengan meraih Juara 3 Kategori Proyek Mahasiswa pada ajang kompetisi ilmiah dan inovasi FMIPA EXPO 2025.",
    detail: [
      "Kategori Kompetisi: Proyek Mahasiswa FMIPA EXPO 2025",
      "Peringkat: Juara 3 Tingkat Fakultas",
      "Kontingen: Mahasiswa Program Studi S1 Statistika FMIPA UNIMED."
    ],
    image: statPrestasiMahasiswaImg
  }
];
