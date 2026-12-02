import { useState } from 'react';
import { ContentPage } from '../../pages/PlaceholderPage';
import { ZoomIn, X, Calendar, MapPin, ChevronRight, ExternalLink, Award } from 'lucide-react';

import akreditasiImg from '../../assets/matematika/akreditasi-unggul-matematika.jpg';
import pimnasKenjoImg from '../../assets/matematika/prestasi-pimnas-39-kenjo.jpg';
import esaiErgunaImg from '../../assets/matematika/prestasi-esai-undip-erguna.jpg';
import dutaAdindaImg from '../../assets/matematika/prestasi-duta-pelajar-adinda.jpg';
import inovasiDosenImg from '../../assets/matematika/nominator-inovasi-dosen-sumut.jpg';
import semnasKe4Img from '../../assets/matematika/semnas-matematika-ke4-2026.jpg';
import pelantikanHmjImg from '../../assets/matematika/pelantikan-hmj-2026-2027.jpg';
import hmjAkt2024Img from '../../assets/matematika/hmj-matematika-akt-2024.jpg';

interface WartaItem {
  id: string;
  title: string;
  category: 'prestasi' | 'akademik' | 'organisasi';
  categoryLabel: string;
  badgeTone: string;
  date: string;
  location: string;
  summary: string;
  detail: string[];
  image: string;
  link?: string;
}

export const Matematika = () => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'prestasi' | 'akademik' | 'organisasi'>('all');
  const [selectedItem, setSelectedItem] = useState<WartaItem | null>(null);

  const visiText = "Menjadi program studi yang unggul dalam pengembangan teori dan terapan matematika industri di tingkat nasional dan mendapat pengakuan internasional.";

  const misiList = [
    "Menyelenggarakan pendidikan berkualitas yang relevan dengan perkembangan IPTEK serta mendorong penelitian inovatif untuk pengembangan teori serta penerapan matematika di berbagai bidang industri.",
    "Mengembangkan Prodi Matematika menjadi prodi yang unggul dan berkarakter di masa depan yang bermanfaat bagi pengembangan IPTEK dan kemasyarakatan.",
    "Menyelenggarakan pengabdian kepada masyarakat berbasis hasil penelitian dalam bidang teknologi, dunia industri yang bermanfaat bagi Masyarakat.",
    "Menjalin kerjasama secara berkelanjutan dengan lembaga Pendidikan tinggi, dunia usaha dan dunia Industri (DUDI) dalam bidang tridharma perguruan tinggi baik ditingkat lokal, nasional maupun internasional.",
    "Menciptakan iklim akademik yang terintegrasi pada keseluruhan proses pembelajaran, penelitian, serta mengembangkan strategi pembelajaran matematika berbasis case method dan team based project untuk menghasilkan karya mahasiswa yang terukur.",
    "Menyebarluaskan hasil penelitian ilmu matematika yang orisinal dan inovatif melalui pertemuan ilmiah dan jurnal berkala nasional dan internasional."
  ];

  const profilJobs = [
    'Matematikawan Industri & Pemodelan',
    'Peneliti & Akademisi Matematika',
    'Analis Data & Sains Data (Data Scientist)',
    'Konsultan Optimasi & Riset Operasi',
    'Aktuaris & Analis Risiko Keuangan',
    'Pengembang Perangkat Lunak & Algoritma'
  ];

  const akreditasiHighlight: WartaItem = {
    id: "akreditasi-unggul-matematika",
    title: "Akses Dokumen Akreditasi Resmi Program Studi S1 Matematika (Peringkat Unggul)",
    category: "akademik",
    categoryLabel: "Akreditasi Unggul",
    badgeTone: "bg-emerald-50 text-emerald-900 border-emerald-300",
    date: "Periode 2025–2030",
    location: "FMIPA Universitas Negeri Medan",
    summary: "Sebagai bentuk keterbukaan informasi publik bagi sivitas akademika dan masyarakat, Program Studi S1 Matematika FMIPA UNIMED menyediakan akses resmi dokumen bukti SK Akreditasi yang menunjukkan capaian peringkat Unggul untuk periode 2025–2030.",
    detail: [
      "Periode 2015–2020 : Peringkat Akreditasi B",
      "Periode 2020–2025 : Peringkat Akreditasi A",
      "Periode 2025–2030 : Peringkat Akreditasi Unggul",
      "Tautan Resmi Dokumen SK: https://bit.ly/4tskJyH"
    ],
    image: akreditasiImg,
    link: "https://bit.ly/4tskJyH"
  };

  const wartaList: WartaItem[] = [
    {
      id: "pimnas-39-kenjo",
      title: "Kenjo Oktaviano Damanik (Matematika 2024) Lolos PIMNAS 39 Bidang PKM-GFT",
      category: "prestasi",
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
      image: pimnasKenjoImg
    },
    {
      id: "esai-undip-erguna",
      title: "Erguna Eliandro Junior Tarigan Raih Juara 3 Esai LOKASI DIPOCITION 2026 di UNDIP",
      category: "prestasi",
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
      image: esaiErgunaImg
    },
    {
      id: "duta-pelajar-adinda",
      title: "Adinda Saputri Terpilih sebagai Duta Pelajar Sumatera Utara 2026",
      category: "prestasi",
      categoryLabel: "Prestasi Tingkat Provinsi",
      badgeTone: "bg-yellow-50 text-yellow-900 border-yellow-300",
      date: "8 November 2026",
      location: "Auditorium Universitas Sumatera Utara (USU)",
      summary: "Selamat dan sukses kepada Adinda Saputri (Prodi Matematika Akt 2024) atas prestasinya terpilih sebagai Duta Pelajar Sumatera Utara 2026 pada ajang Grand Final Pemilihan Duta Pelajar Sumatera Utara Tahun 2026.",
      detail: [
        "Nama Mahasiswa: Adinda Saputri (Prodi Matematika Akt 2024)",
        "Gelar Prestasi: Duta Pelajar Sumatera Utara 2026",
        "Pelaksanaan Grand Final: 8 November 2026 di Auditorium USU."
      ],
      image: dutaAdindaImg
    },
    {
      id: "nominator-inovasi-dosen",
      title: "Dua Dosen Prodi Matematika Masuk Nominator Lomba Inovasi Daerah Provinsi Sumatera Utara",
      category: "akademik",
      categoryLabel: "Inovasi Riset Dosen",
      badgeTone: "bg-emerald-50 text-emerald-900 border-emerald-300",
      date: "Tahun 2025",
      location: "Pemerintah Provinsi Sumatera Utara",
      summary: "Dua dosen Program Studi Matematika FMIPA UNIMED, Ibu Dinda Kartika, M.Si. dan Ibu Nurul Maulida Surbakti, M.Si., dinyatakan lolos seleksi administrasi dan melangkah ke tahap penjurian Nominator Lomba Inovasi Daerah Provinsi Sumatera Utara.",
      detail: [
        "Dinda Kartika, M.Si. — 'AMBATIG: Inovasi Digital Pembangkitan Motif Batik Berbasis Simetri untuk Penguatan Kreativitas dan Daya Saing Pembatik Sumatera Utara'.",
        "Nurul Maulida Surbakti, M.Si. — 'SULTANI Agro-Smart Soil Intelligence untuk Pertanian Presisi'."
      ],
      image: inovasiDosenImg
    },
    {
      id: "semnas-matematika-ke4",
      title: "Seminar Nasional Matematika ke-4: Inovasi Berbasis Data dan Teknologi untuk SDGs",
      category: "akademik",
      categoryLabel: "Seminar Nasional",
      badgeTone: "bg-sky-50 text-sky-900 border-sky-300",
      date: "24 November 2026",
      location: "Aula Lt. 3 Gedung Prof. Dr. Syawal Gultom, M.Pd.",
      summary: "Jurusan Matematika FMIPA UNIMED sukses menyelenggarakan Seminar Nasional Matematika ke-4 dengan tema penguatan peran Matematika, Statistika, Ilmu Komputer, dan Pendidikan Matematika dalam pencapaian SDGs.",
      detail: [
        "Narasumber Utama: Prof. Dr. Rully Charitas Indra Prahmana, S.Si., M.Pd., Prof. Dr. Romi Fadillah Rahmat, B.Comp.Sc., M.Sc., dan Josua Pinem, S.Kom.",
        "Tema Seminar: 'Penguatan Peran Matematika, Statistika, Ilmu Komputer, dan Pendidikan Matematika dalam Mendukung Pencapaian Sustainable Development Goals (SDGs) melalui Inovasi Berbasis Data dan Teknologi.'"
      ],
      image: semnasKe4Img
    },
    {
      id: "pelantikan-hmj-2026",
      title: "Pelantikan Pengurus Himpunan Mahasiswa Jurusan (HMJ) Matematika Periode 2026–2027",
      category: "organisasi",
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
      image: pelantikanHmjImg
    },
    {
      id: "hmj-matematika-akt24",
      title: "Apresiasi Mahasiswa Prodi Matematika Akt 2024 dalam Kepengurusan HMJ 2026–2027",
      category: "organisasi",
      categoryLabel: "Kemahasiswaan (HMJ)",
      badgeTone: "bg-stone-100 text-stone-900 border-stone-300",
      date: "Periode 2026–2027",
      location: "Jurusan Matematika FMIPA UNIMED",
      summary: "Program Studi Matematika menyampaikan apresiasi dan ucapan selamat kepada para mahasiswa Prodi Matematika angkatan 2024 yang resmi dilantik sebagai Pengurus HMJ Matematika Periode 2026–2027.",
      detail: [
        "Delegasi Prodi: Mahasiswa Program Studi S1 Matematika Angkatan 2024.",
        "Pesan Prodi: Selamat mengemban amanah, semoga menjadi pengalaman berharga untuk belajar, bertumbuh, dan berkarya bersama HMJ Matematika."
      ],
      image: hmjAkt2024Img
    }
  ];

  const filteredWarta = activeFilter === 'all'
    ? wartaList
    : wartaList.filter(item => item.category === activeFilter);

  return (
    <ContentPage 
      title="S1 Matematika"
      subtitle="Mengeksplorasi keindahan dan kedalaman ilmu matematika murni dan terapan untuk riset, industri, dan akademik."
    >
      <div className="space-y-20">

        {/* Visi Program Studi (Nuansa Hijau & Kuning) */}
        <div className="bg-primary text-white p-10 md:p-14 rounded-[3rem] shadow-sm text-center border border-yellow-400/20">
          <div className="inline-block px-4 py-1 rounded-full bg-yellow-400/15 border border-yellow-400/30 text-yellow-400 font-mono text-xs font-bold uppercase tracking-[0.25em] mb-6">
            VISI PROGRAM STUDI
          </div>
          <p className="text-2xl md:text-3xl font-display font-medium italic leading-relaxed text-white max-w-4xl mx-auto">
            "{visiText}"
          </p>
        </div>

        {/* Misi Program Studi */}
        <div className="space-y-8">
          <div className="flex items-center gap-4">
            <div className="h-1 w-10 bg-yellow-400 rounded-full" />
            <h3 className="text-2xl font-display font-bold text-primary italic">
              Misi Program Studi
            </h3>
          </div>

          <div className="space-y-4">
            {misiList.map((misi, i) => (
              <div 
                key={i} 
                className="flex items-start gap-5 p-5 rounded-2xl bg-white border border-stone-200/80 shadow-2xs hover:border-yellow-400/50 transition-colors"
              >
                <span className="font-display font-bold text-yellow-600 text-lg pt-0.5 w-8 shrink-0">
                  0{i + 1}
                </span>
                <p className="text-primary/85 leading-relaxed text-sm md:text-base pt-0.5">
                  {misi}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Profil Lulusan */}
        <div className="bg-white p-10 md:p-12 rounded-[3rem] border border-stone-200/80 shadow-2xs">
          <div className="flex items-center gap-3.5 mb-6">
            <div className="h-1 w-8 bg-yellow-400 rounded-full" />
            <h3 className="text-2xl font-display font-bold text-primary italic">
              Profil Lulusan
            </h3>
          </div>
          <p className="text-primary/75 leading-relaxed mb-6">
            Lulusan Program Studi S1 Matematika diarahkan untuk menguasai fondasi teori matematika murni serta penerapannya dalam matematika industri, pemodelan sistem, sains data, dan komputasi. Selain itu, lulusan juga dibekali kemampuan analitis dan berpikir logis yang kuat untuk memecahkan persoalan riil di dunia kerja, industri manufaktur, lembaga penelitian, perbankan dan aktuaria, maupun melanjutkan studi ke jenjang pascasarjana.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {profilJobs.map((job, i) => (
              <div key={i} className="flex items-center gap-3 text-primary/85">
                <div className="w-2 h-2 bg-yellow-400 rounded-full shrink-0" />
                <span className="text-sm md:text-base">{job}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ============================================================== */}
        {/* SOROTAN MUTU: AKREDITASI UNGGUL PRODI S1 MATEMATIKA            */}
        {/* ============================================================== */}
        <div className="bg-white rounded-[2.5rem] border border-stone-200/90 shadow-2xs overflow-hidden flex flex-col lg:flex-row group">
          <div
            onClick={() => setSelectedItem(akreditasiHighlight)}
            className="relative lg:w-5/12 aspect-[4/3] lg:aspect-auto bg-stone-100 overflow-hidden cursor-pointer"
            title="Klik untuk memperbesar informasi akreditasi"
          >
            <img
              src={akreditasiHighlight.image}
              alt={akreditasiHighlight.title}
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
            />
            <div className="absolute inset-0 bg-primary/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary/95 text-white text-xs font-semibold rounded-full shadow-md">
                <ZoomIn className="w-3.5 h-3.5 text-yellow-400" />
                <span>Perbesar Dokumen</span>
              </span>
            </div>
            <span className="absolute top-4 left-4 text-[11px] font-mono font-bold tracking-wide uppercase px-3 py-1 rounded-full border bg-emerald-50 text-emerald-900 border-emerald-300 shadow-2xs">
              Terakreditasi Unggul
            </span>
          </div>

          <div className="lg:w-7/12 p-8 md:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono font-bold tracking-widest uppercase text-yellow-700">
                <Award className="w-4 h-4 text-yellow-600" />
                <span>Jaminan Mutu & Akreditasi Program Studi</span>
              </div>

              <h3 className="text-2xl font-display font-bold text-primary leading-snug">
                Program Studi S1 Matematika Meraih Peringkat Akreditasi Unggul (2025–2030)
              </h3>

              <p className="text-sm text-primary/75 leading-relaxed">
                Sebagai wujud transparansi dan keterbukaan informasi mutu akademik, sivitas akademika dan masyarakat dapat melihat rekam jejak peningkatan peringkat akreditasi serta mengakses langsung dokumen Surat Keputusan (SK) Akreditasi Prodi Matematika.
              </p>

              {/* Rekam Jejak Akreditasi (3 Tahap) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200/80">
                  <span className="text-[11px] font-mono text-primary/60 block">2015–2020</span>
                  <span className="font-bold text-sm text-primary">Peringkat B</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200/80">
                  <span className="text-[11px] font-mono text-primary/60 block">2020–2025</span>
                  <span className="font-bold text-sm text-primary">Peringkat A</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-primary text-white border border-yellow-400/30">
                  <span className="text-[11px] font-mono text-yellow-400 block">2025–2030</span>
                  <span className="font-bold text-sm text-white">Peringkat Unggul</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-stone-100 flex items-center justify-between flex-wrap gap-3">
              <button
                onClick={() => setSelectedItem(akreditasiHighlight)}
                className="text-xs font-bold text-primary hover:text-green-800 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>Lihat Detail Informasi</span>
                <ChevronRight className="w-4 h-4 text-yellow-600" />
              </button>

              <a
                href="https://bit.ly/4tskJyH"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-white hover:bg-green-900 text-xs font-bold rounded-xl transition-colors"
              >
                <span>Akses Dokumen SK Akreditasi</span>
                <ExternalLink className="w-3.5 h-3.5 text-yellow-400" />
              </a>
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* WARTA AKADEMIK, PRESTASI & KEMAHASISWAAN PRODI MATEMATIKA      */}
        {/* ============================================================== */}
        <div className="space-y-10 pt-4 border-t border-stone-200/80">

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="h-1 w-8 bg-yellow-400 rounded-full" />
                <span className="text-xs font-mono font-bold tracking-[0.25em] uppercase text-yellow-700">
                  ARSIP & AKTIVITAS PROGRAM STUDI
                </span>
              </div>
              <h3 className="text-3xl font-display font-bold text-primary italic">
                Warta Akademik, Prestasi & Kemahasiswaan
              </h3>
              <p className="text-sm text-primary/65 max-w-2xl mt-1.5 leading-relaxed">
                Dokumentasi capaian prestasi mahasiswa tingkat nasional dan provinsi, inovasi riset dosen, seminar nasional, serta aktivitas organisasi kemahasiswaan S1 Matematika FMIPA UNIMED.
              </p>
            </div>

            {/* Filter Kategori Minimalis */}
            <div className="inline-flex flex-wrap p-1.5 bg-stone-100 rounded-2xl border border-stone-200/80 self-start md:self-auto">
              <button
                onClick={() => setActiveFilter('all')}
                className={`px-4 py-2 text-xs font-medium rounded-xl transition-all cursor-pointer ${
                  activeFilter === 'all'
                    ? 'bg-primary text-yellow-400 shadow-xs'
                    : 'text-primary/70 hover:text-primary hover:bg-stone-200/50'
                }`}
              >
                Semua ({wartaList.length})
              </button>
              <button
                onClick={() => setActiveFilter('prestasi')}
                className={`px-4 py-2 text-xs font-medium rounded-xl transition-all cursor-pointer ${
                  activeFilter === 'prestasi'
                    ? 'bg-primary text-yellow-400 shadow-xs'
                    : 'text-primary/70 hover:text-primary hover:bg-stone-200/50'
                }`}
              >
                Prestasi
              </button>
              <button
                onClick={() => setActiveFilter('akademik')}
                className={`px-4 py-2 text-xs font-medium rounded-xl transition-all cursor-pointer ${
                  activeFilter === 'akademik'
                    ? 'bg-primary text-yellow-400 shadow-xs'
                    : 'text-primary/70 hover:text-primary hover:bg-stone-200/50'
                }`}
              >
                Seminar & Inovasi
              </button>
              <button
                onClick={() => setActiveFilter('organisasi')}
                className={`px-4 py-2 text-xs font-medium rounded-xl transition-all cursor-pointer ${
                  activeFilter === 'organisasi'
                    ? 'bg-primary text-yellow-400 shadow-xs'
                    : 'text-primary/70 hover:text-primary hover:bg-stone-200/50'
                }`}
              >
                Organisasi HMJ
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredWarta.map((item) => (
              <article
                key={item.id}
                className="bg-white rounded-[2.2rem] border border-stone-200/90 shadow-2xs hover:shadow-md transition-all duration-300 flex flex-col justify-between overflow-hidden group"
              >
                <div>
                  <div
                    onClick={() => setSelectedItem(item)}
                    className="relative aspect-[4/3] bg-stone-100 overflow-hidden cursor-pointer"
                    title="Klik untuk memperbesar dokumentasi"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                    />

                    <div className="absolute inset-0 bg-primary/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary/95 text-white text-xs font-semibold rounded-full backdrop-blur-xs shadow-md">
                        <ZoomIn className="w-3.5 h-3.5 text-yellow-400" />
                        <span>Buka Detail</span>
                      </span>
                    </div>

                    <span className={`absolute top-4 left-4 text-[11px] font-mono font-bold tracking-wide uppercase px-3 py-1 rounded-full border shadow-2xs ${item.badgeTone}`}>
                      {item.categoryLabel}
                    </span>
                  </div>

                  <div className="p-7 space-y-3.5">
                    <div className="flex items-center gap-2 text-xs font-mono text-primary/60">
                      <Calendar className="w-3.5 h-3.5 text-yellow-600" />
                      <span>{item.date}</span>
                    </div>

                    <h4
                      onClick={() => setSelectedItem(item)}
                      className="text-lg font-display font-bold text-primary group-hover:text-green-900 transition-colors leading-snug cursor-pointer line-clamp-2"
                      title={item.title}
                    >
                      {item.title}
                    </h4>

                    <p className="text-xs md:text-sm text-primary/75 leading-relaxed line-clamp-3">
                      {item.summary}
                    </p>
                  </div>
                </div>

                <div className="p-7 pt-0">
                  <button
                    onClick={() => setSelectedItem(item)}
                    className="w-full pt-4 border-t border-stone-100 flex items-center justify-between text-xs font-semibold text-primary hover:text-green-800 transition-colors cursor-pointer group/btn"
                  >
                    <span>Lihat Dokumentasi Lengkap</span>
                    <ChevronRight className="w-4 h-4 text-yellow-600 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="bg-stone-50 border border-stone-200/80 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-primary/70">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-yellow-500 shrink-0" />
              <span>Program Studi S1 Matematika FMIPA Universitas Negeri Medan (#MathAct)</span>
            </div>
            <span className="font-mono text-primary/50 text-[11px]">
              Dokumentasi Akademik Terkurasi
            </span>
          </div>

        </div>

      </div>

      {/* LIGHTBOX MODAL */}
      {selectedItem && (
        <div 
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 md:p-8 animate-in fade-in duration-200"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-[2rem] max-w-4xl w-full max-h-[92vh] overflow-hidden shadow-2xl flex flex-col border border-white/20"
          >
            <div className="px-6 py-4 border-b border-stone-100 flex items-center justify-between bg-stone-50/80">
              <div className="flex items-center gap-3">
                <span className={`text-[11px] font-mono font-bold tracking-wide uppercase px-3 py-1 rounded-full border ${selectedItem.badgeTone}`}>
                  {selectedItem.categoryLabel}
                </span>
                <span className="text-xs font-mono text-primary/60">
                  {selectedItem.date}
                </span>
              </div>
              <button
                onClick={() => setSelectedItem(null)}
                className="p-1.5 rounded-full hover:bg-stone-200 text-stone-500 hover:text-stone-900 transition-colors cursor-pointer"
                title="Tutup dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-y-auto p-6 md:p-8 space-y-6">
              <div className="rounded-2xl overflow-hidden bg-stone-950/5 border border-stone-200 flex items-center justify-center max-h-[500px]">
                <img 
                  src={selectedItem.image} 
                  alt={selectedItem.title} 
                  className="max-h-[500px] w-auto max-w-full object-contain mx-auto"
                />
              </div>

              <div className="space-y-4">
                <h3 className="text-xl md:text-2xl font-display font-bold text-primary leading-snug">
                  {selectedItem.title}
                </h3>
                
                <p className="text-sm md:text-base text-primary/80 leading-relaxed">
                  {selectedItem.summary}
                </p>

                {selectedItem.detail && selectedItem.detail.length > 0 && (
                  <div className="bg-stone-50 rounded-2xl p-5 border border-stone-200/80 space-y-2.5">
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-yellow-800 block">
                      Informasi & Catatan Dokumentasi:
                    </span>
                    <ul className="space-y-2 text-xs md:text-sm text-primary/80">
                      {selectedItem.detail.map((d, dIdx) => (
                        <li key={dIdx} className="flex items-start gap-2.5">
                          <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full mt-2 shrink-0" />
                          <span className="leading-relaxed">{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            <div className="px-6 py-4 bg-stone-50/80 border-t border-stone-100 flex items-center justify-between gap-4 flex-wrap">
              <span className="text-xs font-mono text-primary/60 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-yellow-600" />
                <span>{selectedItem.location}</span>
              </span>
              <div className="flex items-center gap-2.5">
                {selectedItem.link && (
                  <a
                    href={selectedItem.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-yellow-50 text-yellow-900 border border-yellow-300 text-xs font-bold rounded-xl hover:bg-yellow-100 transition-colors"
                  >
                    <span>Buka Tautan Dokumen</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                <button
                  onClick={() => setSelectedItem(null)}
                  className="px-5 py-2 bg-primary text-white text-xs font-bold rounded-xl hover:bg-green-900 transition-colors cursor-pointer"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </ContentPage>
  );
};
