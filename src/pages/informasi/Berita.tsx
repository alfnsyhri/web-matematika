import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ContentPage } from '../PlaceholderPage';
import { allWartaJurusan, WartaJurusanItem, ProdiKey, TopicGroup } from '../../data/wartaJurusan';
import { ZoomIn, X, Calendar, MapPin, ChevronRight, ExternalLink, ArrowUpRight } from 'lucide-react';

export const Berita = () => {
  const [prodiFilter, setProdiFilter] = useState<'all' | ProdiKey>('all');
  const [topicFilter, setTopicFilter] = useState<'all' | TopicGroup>('all');
  const [selectedItem, setSelectedItem] = useState<WartaJurusanItem | null>(null);

  const countByProdi = (key: ProdiKey) =>
    allWartaJurusan.filter((item) => item.prodi === key).length;

  const filteredBerita = allWartaJurusan.filter((item) => {
    const matchProdi = prodiFilter === 'all' || item.prodi === prodiFilter;
    const matchTopic = topicFilter === 'all' || item.topic === topicFilter;
    return matchProdi && matchTopic;
  });

  const prodiTabs: { key: 'all' | ProdiKey; label: string }[] = [
    { key: 'all', label: `Semua (${allWartaJurusan.length})` },
    { key: 'matematika', label: `S1 Matematika (${countByProdi('matematika')})` },
    { key: 'pendidikan-matematika', label: `S1 Pend. Matematika (${countByProdi('pendidikan-matematika')})` },
    { key: 'statistika', label: `S1 Statistika (${countByProdi('statistika')})` },
  ];

  const topicTabs: { key: 'all' | TopicGroup; label: string }[] = [
    { key: 'all', label: 'Semua Topik' },
    { key: 'akreditasi', label: 'Akreditasi' },
    { key: 'prestasi', label: 'Prestasi' },
    { key: 'seminar-publikasi', label: 'Seminar & Jurnal' },
    { key: 'kolaborasi-organisasi', label: 'Kolaborasi & HMJ' },
  ];

  return (
    <ContentPage
      title="Berita & Informasi Terkini"
      subtitle="Warta terkini mengenai prestasi mahasiswa, akreditasi program studi, seminar ilmiah, publikasi jurnal, dan dinamika akademik di lingkungan Jurusan Matematika FMIPA UNIMED."
    >
      <div className="space-y-10">

        {/* Panel Filter Program Studi & Topik */}
        <div className="bg-white rounded-[2rem] border border-stone-200/80 p-6 md:p-7 shadow-2xs space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-yellow-700 block mb-1">
                Filter Program Studi
              </span>
              <div className="inline-flex flex-wrap gap-1.5 p-1.5 bg-stone-100 rounded-2xl border border-stone-200/70">
                {prodiTabs.map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setProdiFilter(tab.key)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-xl transition-all cursor-pointer ${
                      prodiFilter === tab.key
                        ? 'bg-primary text-yellow-400 shadow-xs'
                        : 'text-primary/75 hover:text-primary hover:bg-stone-200/50'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="text-xs font-mono text-primary/60">
              Menampilkan <strong className="text-primary">{filteredBerita.length}</strong> dari {allWartaJurusan.length} berita
            </div>
          </div>

          <div className="pt-4 border-t border-stone-100 flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-primary/50 mr-2">
              Topik:
            </span>
            {topicTabs.map((topic) => (
              <button
                key={topic.key}
                onClick={() => setTopicFilter(topic.key)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-full border transition-colors cursor-pointer ${
                  topicFilter === topic.key
                    ? 'bg-yellow-50 text-yellow-900 border-yellow-300 font-semibold'
                    : 'bg-white text-primary/70 border-stone-200 hover:border-stone-300 hover:text-primary'
                }`}
              >
                {topic.label}
              </button>
            ))}
          </div>
        </div>

        {/* Grid Berita */}
        {filteredBerita.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBerita.map((item) => (
              <article
                key={item.id}
                className="bg-white rounded-[2.2rem] border border-stone-200/90 shadow-2xs hover:shadow-md transition-all duration-300 flex flex-col justify-between overflow-hidden group"
              >
                <div>
                  <div
                    onClick={() => setSelectedItem(item)}
                    className="relative aspect-[4/3] bg-stone-100 overflow-hidden cursor-pointer"
                    title="Klik untuk melihat detail berita"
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

                  <div className="p-7 space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs font-mono">
                      <span className="flex items-center gap-1.5 text-primary/60">
                        <Calendar className="w-3.5 h-3.5 text-yellow-600" />
                        <span>{item.date}</span>
                      </span>
                      <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-50/80 border border-emerald-200/70 px-2.5 py-0.5 rounded-md">
                        {item.prodiLabel}
                      </span>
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
                    <span>Baca Selengkapnya</span>
                    <ChevronRight className="w-4 h-4 text-yellow-600 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-[2rem] border border-stone-200/80 p-12 text-center space-y-3">
            <p className="text-base font-display font-bold text-primary">
              Tidak ada berita yang cocok dengan kombinasi filter ini.
            </p>
            <button
              onClick={() => {
                setProdiFilter('all');
                setTopicFilter('all');
              }}
              className="px-5 py-2 bg-primary text-white text-xs font-bold rounded-xl hover:bg-green-900 transition-colors cursor-pointer"
            >
              Reset Filter
            </button>
          </div>
        )}

      </div>

      {/* LIGHTBOX MODAL DETAIL BERITA */}
      {selectedItem && (
        <div
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 md:p-8 animate-in fade-in duration-200"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-[2rem] max-w-4xl w-full max-h-[92vh] overflow-hidden shadow-2xl flex flex-col border border-white/20"
          >
            <div className="px-6 py-4 border-b border-stone-100 flex items-center justify-between bg-stone-50/80 gap-3 flex-wrap">
              <div className="flex items-center gap-2.5 flex-wrap">
                <span className={`text-[11px] font-mono font-bold tracking-wide uppercase px-3 py-1 rounded-full border ${selectedItem.badgeTone}`}>
                  {selectedItem.categoryLabel}
                </span>
                <span className="text-[11px] font-mono font-semibold text-emerald-900 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                  {selectedItem.prodiLabel}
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
              <div className="flex items-center gap-2.5 flex-wrap">
                {selectedItem.link && (
                  <a
                    href={selectedItem.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-yellow-50 text-yellow-900 border border-yellow-300 text-xs font-bold rounded-xl hover:bg-yellow-100 transition-colors"
                  >
                    <span>{selectedItem.linkLabel || 'Buka Tautan'}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                <Link
                  to={selectedItem.prodiRoute}
                  onClick={() => setSelectedItem(null)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-stone-100 text-primary border border-stone-200 text-xs font-bold rounded-xl hover:bg-stone-200 transition-colors"
                >
                  <span>Halaman {selectedItem.prodiLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-yellow-700" />
                </Link>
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
