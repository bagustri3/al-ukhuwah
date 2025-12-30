'use client';

export default function NewsArticles() {
  const articles = [
    {
      id: 1,
      title: 'Peringatan Maulid Nabi Muhammad SAW 1446 H',
      excerpt: 'Masjid Al-Ukhuwah menggelar peringatan Maulid Nabi Muhammad SAW dengan menghadirkan Habib Syech bin Abdul Qodir Assegaf. Acara dihadiri lebih dari 3000 jamaah.',
      category: 'Event',
      date: '2024-01-15',
      author: 'Tim Redaksi',
      image: 'https://readdy.ai/api/search-image?query=Grand%20Islamic%20celebration%20of%20Prophet%20Muhammad%20birthday%20with%20large%20crowd%20in%20beautifully%20decorated%20mosque%20featuring%20green%20and%20gold%20decorations%20Islamic%20calligraphy%20banners%20and%20joyful%20atmosphere%20with%20people%20celebrating%20peacefully&width=800&height=500&seq=news001&orientation=landscape',
      readTime: '5 menit'
    },
    {
      id: 2,
      title: 'Program Beasiswa Tahfidz untuk Anak Yatim',
      excerpt: 'Masjid Al-Ukhuwah meluncurkan program beasiswa tahfidz Al-Qur\'an untuk 30 anak yatim dengan fasilitas lengkap dan pembimbing berpengalaman.',
      category: 'Program',
      date: '2024-01-12',
      author: 'Ahmad Fauzi',
      image: 'https://readdy.ai/api/search-image?query=Young%20children%20learning%20Quran%20memorization%20in%20bright%20clean%20Islamic%20school%20classroom%20with%20teacher%20guiding%20them%20showing%20books%20and%20educational%20materials%20emphasizing%20hope%20education%20and%20spiritual%20growth%20with%20warm%20atmosphere&width=800&height=500&seq=news002&orientation=landscape',
      readTime: '4 menit'
    },
    {
      id: 3,
      title: 'Renovasi Perpustakaan Masjid Selesai',
      excerpt: 'Perpustakaan masjid kini hadir dengan konsep modern dan koleksi buku islami terlengkap. Dilengkapi ruang baca nyaman dan akses digital.',
      category: 'Berita',
      date: '2024-01-10',
      author: 'Siti Aminah',
      image: 'https://readdy.ai/api/search-image?query=Modern%20Islamic%20library%20interior%20with%20wooden%20bookshelves%20filled%20with%20Islamic%20books%20comfortable%20reading%20areas%20with%20cushions%20warm%20lighting%20and%20peaceful%20atmosphere%20showing%20clean%20organized%20space%20for%20learning%20and%20study&width=800&height=500&seq=news003&orientation=landscape',
      readTime: '3 menit'
    },
    {
      id: 4,
      title: 'Bakti Sosial: Santunan untuk 200 Keluarga Dhuafa',
      excerpt: 'Dalam rangka berbagi kebahagiaan, masjid menyalurkan paket sembako dan uang tunai kepada 200 keluarga kurang mampu di sekitar masjid.',
      category: 'Sosial',
      date: '2024-01-08',
      author: 'Muhammad Ridwan',
      image: 'https://readdy.ai/api/search-image?query=Community%20charity%20distribution%20event%20with%20volunteers%20giving%20food%20packages%20to%20grateful%20families%20in%20organized%20outdoor%20setting%20showing%20compassion%20and%20community%20care%20with%20people%20smiling%20and%20receiving%20aid%20packages&width=800&height=500&seq=news004&orientation=landscape',
      readTime: '4 menit'
    },
    {
      id: 5,
      title: 'Kelas Bahasa Arab Gratis untuk Umum',
      excerpt: 'Dibuka pendaftaran kelas bahasa Arab tingkat dasar hingga mahir. Pembelajaran dilakukan 2x seminggu dengan metode interaktif dan menyenangkan.',
      category: 'Pendidikan',
      date: '2024-01-05',
      author: 'Ustadz Abdullah',
      image: 'https://readdy.ai/api/search-image?query=Arabic%20language%20classroom%20with%20teacher%20writing%20Arabic%20letters%20on%20whiteboard%20and%20students%20learning%20attentively%20in%20modern%20bright%20classroom%20setting%20with%20educational%20materials%20and%20interactive%20learning%20atmosphere&width=800&height=500&seq=news005&orientation=landscape',
      readTime: '3 menit'
    },
    {
      id: 6,
      title: 'Launching Aplikasi Mobile Masjid Al-Ukhuwah',
      excerpt: 'Kini jamaah dapat mengakses jadwal sholat, kajian, donasi, dan Al-Qur\'an digital melalui aplikasi mobile yang tersedia di iOS dan Android.',
      category: 'Teknologi',
      date: '2024-01-03',
      author: 'Tim IT Masjid',
      image: 'https://readdy.ai/api/search-image?query=Modern%20smartphone%20displaying%20Islamic%20mobile%20app%20interface%20with%20prayer%20times%20and%20mosque%20features%20on%20clean%20desk%20with%20soft%20lighting%20showing%20technology%20integration%20in%20Islamic%20worship%20and%20modern%20digital%20solutions&width=800&height=500&seq=news006&orientation=landscape',
      readTime: '5 menit'
    }
  ];

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'Event': '#C6A87C',
      'Program': '#27AE60',
      'Berita': '#3498DB',
      'Sosial': '#E74C3C',
      'Pendidikan': '#9B59B6',
      'Teknologi': '#F39C12'
    };
    return colors[category] || '#C6A87C';
  };

  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block bg-[#C6A87C]/10 px-6 py-2 rounded-full mb-4">
            <span className="text-[#C6A87C] font-semibold">📰 Berita & Artikel</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#2C3E50] mb-4">
            Kabar Terbaru Masjid
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ikuti perkembangan terkini seputar kegiatan, program, dan informasi penting dari Masjid Al-Ukhuwah.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <article 
              key={article.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group cursor-pointer border border-gray-100"
            >
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute top-4 left-4">
                  <span 
                    className="px-4 py-2 rounded-full text-white font-semibold text-sm"
                    style={{ backgroundColor: getCategoryColor(article.category) }}
                  >
                    {article.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-[#2C3E50] mb-3 line-clamp-2 group-hover:text-[#C6A87C] transition-colors">
                  {article.title}
                </h3>
                
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {article.excerpt}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 flex items-center justify-center bg-[#C6A87C]/10 rounded-full">
                      <i className="ri-user-line text-[#C6A87C]"></i>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#2C3E50]">{article.author}</p>
                      <p className="text-xs text-gray-500">
                        {new Date(article.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center text-gray-500 text-sm">
                    <i className="ri-time-line mr-1"></i>
                    {article.readTime}
                  </div>
                </div>

                <button className="w-full mt-4 py-3 rounded-full border-2 border-[#C6A87C] text-[#C6A87C] hover:bg-[#C6A87C] hover:text-white transition-all font-semibold whitespace-nowrap">
                  Baca Selengkapnya
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-[#C6A87C] text-white px-10 py-4 rounded-full hover:bg-[#B89968] transition-all font-semibold text-lg shadow-lg hover:shadow-xl whitespace-nowrap inline-flex items-center">
            Lihat Semua Artikel
            <i className="ri-arrow-right-line ml-2 text-xl"></i>
          </button>
        </div>
      </div>
    </div>
  );
}
