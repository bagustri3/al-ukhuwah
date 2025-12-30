'use client';

import { useState } from 'react';

export default function NewsDetail() {
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['Semua', 'Event', 'Program', 'Berita', 'Sosial', 'Pendidikan', 'Teknologi'];

  const allArticles = [
    {
      id: 1,
      title: 'Peringatan Maulid Nabi Muhammad SAW 1446 H',
      excerpt: 'Masjid Al-Ukhuwah menggelar peringatan Maulid Nabi Muhammad SAW dengan menghadirkan Habib Syech bin Abdul Qodir Assegaf. Acara dihadiri lebih dari 3000 jamaah.',
      content: 'Alhamdulillah, peringatan Maulid Nabi Muhammad SAW 1446 H di Masjid Al-Ukhuwah berlangsung dengan khidmat dan meriah. Acara yang digelar pada Sabtu malam ini menghadirkan Habib Syech bin Abdul Qodir Assegaf sebagai pembicara utama. Lebih dari 3000 jamaah memadati halaman masjid untuk mengikuti acara ini. Acara dimulai dengan pembacaan sholawat bersama, dilanjutkan dengan tausiyah tentang akhlak mulia Rasulullah SAW. Para jamaah sangat antusias mengikuti setiap rangkaian acara hingga selesai.',
      category: 'Event',
      date: '2024-01-15',
      author: 'Tim Redaksi',
      image: 'https://readdy.ai/api/search-image?query=Grand%20Islamic%20celebration%20of%20Prophet%20Muhammad%20birthday%20with%20large%20crowd%20in%20beautifully%20decorated%20mosque%20featuring%20green%20and%20gold%20decorations%20Islamic%20calligraphy%20banners%20and%20joyful%20atmosphere%20with%20people%20celebrating%20peacefully&width=1200&height=600&seq=news101&orientation=landscape',
      readTime: '5 menit',
      views: 2847
    },
    {
      id: 2,
      title: 'Program Beasiswa Tahfidz untuk Anak Yatim',
      excerpt: 'Masjid Al-Ukhuwah meluncurkan program beasiswa tahfidz Al-Qur\'an untuk 30 anak yatim dengan fasilitas lengkap dan pembimbing berpengalaman.',
      content: 'Program beasiswa tahfidz Al-Qur\'an untuk anak yatim resmi diluncurkan oleh Masjid Al-Ukhuwah. Program ini memberikan kesempatan kepada 30 anak yatim untuk menghafal Al-Qur\'an dengan fasilitas lengkap termasuk asrama, makan 3x sehari, buku-buku penunjang, dan bimbingan dari ustadz-ustadzah berpengalaman. Pendaftaran dibuka hingga akhir bulan ini. Syarat dan ketentuan dapat dilihat di sekretariat masjid.',
      category: 'Program',
      date: '2024-01-12',
      author: 'Ahmad Fauzi',
      image: 'https://readdy.ai/api/search-image?query=Young%20children%20learning%20Quran%20memorization%20in%20bright%20clean%20Islamic%20school%20classroom%20with%20teacher%20guiding%20them%20showing%20books%20and%20educational%20materials%20emphasizing%20hope%20education%20and%20spiritual%20growth%20with%20warm%20atmosphere&width=1200&height=600&seq=news102&orientation=landscape',
      readTime: '4 menit',
      views: 1923
    },
    {
      id: 3,
      title: 'Renovasi Perpustakaan Masjid Selesai',
      excerpt: 'Perpustakaan masjid kini hadir dengan konsep modern dan koleksi buku islami terlengkap. Dilengkapi ruang baca nyaman dan akses digital.',
      content: 'Setelah 3 bulan renovasi, perpustakaan Masjid Al-Ukhuwah kini hadir dengan wajah baru yang lebih modern dan nyaman. Perpustakaan ini dilengkapi dengan lebih dari 5000 koleksi buku islami, ruang baca ber-AC, area diskusi, dan akses digital untuk e-book dan jurnal islami. Perpustakaan buka setiap hari dari pukul 08.00-20.00 WIB. Keanggotaan gratis untuk semua jamaah.',
      category: 'Berita',
      date: '2024-01-10',
      author: 'Siti Aminah',
      image: 'https://readdy.ai/api/search-image?query=Modern%20Islamic%20library%20interior%20with%20wooden%20bookshelves%20filled%20with%20Islamic%20books%20comfortable%20reading%20areas%20with%20cushions%20warm%20lighting%20and%20peaceful%20atmosphere%20showing%20clean%20organized%20space%20for%20learning%20and%20study&width=1200&height=600&seq=news103&orientation=landscape',
      readTime: '3 menit',
      views: 1654
    },
    {
      id: 4,
      title: 'Bakti Sosial: Santunan untuk 200 Keluarga Dhuafa',
      excerpt: 'Dalam rangka berbagi kebahagiaan, masjid menyalurkan paket sembako dan uang tunai kepada 200 keluarga kurang mampu di sekitar masjid.',
      content: 'Masjid Al-Ukhuwah menggelar bakti sosial dengan menyalurkan bantuan kepada 200 keluarga dhuafa di sekitar masjid. Setiap keluarga menerima paket sembako senilai Rp 500.000 dan uang tunai Rp 300.000. Total dana yang disalurkan mencapai Rp 160 juta yang berasal dari donasi jamaah. Acara berlangsung dengan tertib dan penuh haru. Semoga bantuan ini dapat meringankan beban saudara-saudara kita yang membutuhkan.',
      category: 'Sosial',
      date: '2024-01-08',
      author: 'Muhammad Ridwan',
      image: 'https://readdy.ai/api/search-image?query=Community%20charity%20distribution%20event%20with%20volunteers%20giving%20food%20packages%20to%20grateful%20families%20in%20organized%20outdoor%20setting%20showing%20compassion%20and%20community%20care%20with%20people%20smiling%20and%20receiving%20aid%20packages&width=1200&height=600&seq=news104&orientation=landscape',
      readTime: '4 menit',
      views: 2156
    },
    {
      id: 5,
      title: 'Kelas Bahasa Arab Gratis untuk Umum',
      excerpt: 'Dibuka pendaftaran kelas bahasa Arab tingkat dasar hingga mahir. Pembelajaran dilakukan 2x seminggu dengan metode interaktif dan menyenangkan.',
      content: 'Masjid Al-Ukhuwah membuka kelas bahasa Arab gratis untuk umum. Kelas dibagi menjadi 3 tingkatan: dasar, menengah, dan mahir. Pembelajaran dilakukan setiap Selasa dan Kamis malam dengan metode interaktif dan menyenangkan. Pengajar adalah lulusan Universitas Al-Azhar Mesir yang berpengalaman. Pendaftaran dibuka untuk 100 peserta pertama. Daftar sekarang di sekretariat masjid!',
      category: 'Pendidikan',
      date: '2024-01-05',
      author: 'Ustadz Abdullah',
      image: 'https://readdy.ai/api/search-image?query=Arabic%20language%20classroom%20with%20teacher%20writing%20Arabic%20letters%20on%20whiteboard%20and%20students%20learning%20attentively%20in%20modern%20bright%20classroom%20setting%20with%20educational%20materials%20and%20interactive%20learning%20atmosphere&width=1200&height=600&seq=news105&orientation=landscape',
      readTime: '3 menit',
      views: 1789
    },
    {
      id: 6,
      title: 'Launching Aplikasi Mobile Masjid Al-Ukhuwah',
      excerpt: 'Kini jamaah dapat mengakses jadwal sholat, kajian, donasi, dan Al-Qur\'an digital melalui aplikasi mobile yang tersedia di iOS dan Android.',
      content: 'Masjid Al-Ukhuwah resmi meluncurkan aplikasi mobile untuk memudahkan jamaah mengakses berbagai informasi dan layanan masjid. Aplikasi ini dilengkapi dengan fitur jadwal sholat otomatis, notifikasi kajian, donasi online, Al-Qur\'an digital dengan audio, dan live streaming. Aplikasi tersedia gratis di App Store dan Google Play Store. Download sekarang dan nikmati kemudahan beribadah di era digital!',
      category: 'Teknologi',
      date: '2024-01-03',
      author: 'Tim IT Masjid',
      image: 'https://readdy.ai/api/search-image?query=Modern%20smartphone%20displaying%20Islamic%20mobile%20app%20interface%20with%20prayer%20times%20and%20mosque%20features%20on%20clean%20desk%20with%20soft%20lighting%20showing%20technology%20integration%20in%20Islamic%20worship%20and%20modern%20digital%20solutions&width=1200&height=600&seq=news106&orientation=landscape',
      readTime: '5 menit',
      views: 3241
    },
    {
      id: 7,
      title: 'Pelatihan Manasik Haji dan Umroh 2024',
      excerpt: 'Masjid menggelar pelatihan manasik haji dan umroh dengan narasumber berpengalaman. Peserta mendapat sertifikat dan buku panduan lengkap.',
      content: 'Dalam rangka mempersiapkan jamaah yang akan menunaikan ibadah haji dan umroh, Masjid Al-Ukhuwah menggelar pelatihan manasik selama 3 hari. Pelatihan ini menghadirkan narasumber yang telah puluhan kali membimbing jamaah haji. Materi meliputi tata cara ibadah, doa-doa, tips kesehatan, dan simulasi praktik. Peserta mendapat sertifikat dan buku panduan lengkap. Biaya pelatihan gratis untuk jamaah masjid.',
      category: 'Program',
      date: '2024-01-01',
      author: 'Ustadz Mahmud',
      image: 'https://readdy.ai/api/search-image?query=Islamic%20pilgrimage%20training%20session%20with%20instructor%20teaching%20hajj%20rituals%20to%20attentive%20students%20in%20mosque%20hall%20with%20educational%20materials%20and%20diagrams%20showing%20Kaaba%20and%20pilgrimage%20sites%20in%20professional%20learning%20environment&width=1200&height=600&seq=news107&orientation=landscape',
      readTime: '4 menit',
      views: 1567
    },
    {
      id: 8,
      title: 'Masjid Al-Ukhuwah Raih Penghargaan Masjid Terbaik',
      excerpt: 'Masjid Al-Ukhuwah meraih penghargaan sebagai Masjid Terbaik tingkat provinsi dalam kategori pemberdayaan umat dan inovasi program.',
      content: 'Alhamdulillah, Masjid Al-Ukhuwah meraih penghargaan sebagai Masjid Terbaik tingkat provinsi tahun 2024. Penghargaan ini diberikan oleh Kementerian Agama dalam kategori pemberdayaan umat dan inovasi program. Penilaian meliputi kegiatan dakwah, program sosial, pengelolaan keuangan, dan inovasi layanan. Penghargaan ini menjadi motivasi untuk terus meningkatkan kualitas pelayanan kepada jamaah dan masyarakat.',
      category: 'Berita',
      date: '2023-12-28',
      author: 'Tim Redaksi',
      image: 'https://readdy.ai/api/search-image?query=Award%20ceremony%20with%20mosque%20representatives%20receiving%20trophy%20and%20certificate%20on%20stage%20with%20Islamic%20decorations%20and%20audience%20applauding%20showing%20achievement%20recognition%20and%20celebration%20in%20formal%20event%20setting&width=1200&height=600&seq=news108&orientation=landscape',
      readTime: '3 menit',
      views: 2934
    },
    {
      id: 9,
      title: 'Khitanan Massal Gratis untuk 100 Anak',
      excerpt: 'Program khitanan massal gratis digelar dengan melibatkan tim medis profesional. Setiap anak mendapat paket hadiah dan sertifikat.',
      content: 'Masjid Al-Ukhuwah menggelar program khitanan massal gratis untuk 100 anak dari keluarga kurang mampu. Program ini melibatkan 10 dokter dan 20 perawat profesional dengan peralatan medis modern. Setiap anak mendapat paket hadiah berisi baju koko, sarung, peci, Al-Qur\'an, dan sertifikat. Acara berlangsung lancar dan aman. Orang tua sangat bersyukur atas program ini. Semoga anak-anak tumbuh menjadi generasi yang sholeh dan sholehah.',
      category: 'Sosial',
      date: '2023-12-25',
      author: 'Dr. Hasan',
      image: 'https://readdy.ai/api/search-image?query=Community%20health%20program%20with%20medical%20team%20and%20happy%20children%20receiving%20care%20in%20organized%20outdoor%20event%20with%20tents%20and%20medical%20equipment%20showing%20compassionate%20healthcare%20service%20and%20community%20support&width=1200&height=600&seq=news109&orientation=landscape',
      readTime: '4 menit',
      views: 1876
    }
  ];

  const [selectedArticle, setSelectedArticle] = useState<typeof allArticles[0] | null>(null);

  const filteredArticles = allArticles.filter(article => {
    const matchCategory = selectedCategory === 'Semua' || article.category === selectedCategory;
    const matchSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                       article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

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
    <div className="min-h-screen bg-gradient-to-b from-[#F8F9FA] to-white">
      <div className="relative h-96 bg-gradient-to-r from-[#C6A87C] to-[#B89968] overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <div className="w-20 h-20 flex items-center justify-center bg-white/20 rounded-full mx-auto mb-6 backdrop-blur-sm">
              <i className="ri-newspaper-line text-5xl"></i>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-4">Berita & Artikel</h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
              Ikuti perkembangan terkini seputar kegiatan, program, dan informasi penting dari Masjid Al-Ukhuwah
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-12">
          <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
            <div className="relative w-full md:w-96">
              <input
                type="text"
                placeholder="Cari berita atau artikel..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-full border-2 border-gray-200 focus:border-[#C6A87C] focus:outline-none text-base"
              />
              <i className="ri-search-line absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl"></i>
            </div>

            <div className="flex flex-wrap gap-3 justify-center">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-3 rounded-full font-semibold transition-all whitespace-nowrap ${
                    selectedCategory === category
                      ? 'bg-[#C6A87C] text-white shadow-lg'
                      : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-[#C6A87C]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        {filteredArticles.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-24 h-24 flex items-center justify-center bg-gray-100 rounded-full mx-auto mb-6">
              <i className="ri-file-search-line text-5xl text-gray-400"></i>
            </div>
            <h3 className="text-2xl font-bold text-gray-700 mb-2">Tidak Ada Hasil</h3>
            <p className="text-gray-500">Coba kata kunci atau kategori lain</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArticles.map((article) => (
              <article 
                key={article.id}
                onClick={() => setSelectedArticle(article)}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group cursor-pointer border border-gray-100"
              >
                <div className="relative h-56 overflow-hidden">
                  <img 
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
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
                    <div className="flex items-center gap-4 text-gray-500 text-sm">
                      <div className="flex items-center">
                        <i className="ri-time-line mr-1"></i>
                        {article.readTime}
                      </div>
                      <div className="flex items-center">
                        <i className="ri-eye-line mr-1"></i>
                        {article.views}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {selectedArticle && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-4xl w-full my-8 shadow-2xl">
            <div className="relative h-96 overflow-hidden rounded-t-3xl">
              <img 
                src={selectedArticle.image}
                alt={selectedArticle.title}
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              <button
                onClick={() => setSelectedArticle(null)}
                className="absolute top-6 right-6 w-12 h-12 flex items-center justify-center bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-all"
              >
                <i className="ri-close-line text-2xl"></i>
              </button>
              <div className="absolute bottom-6 left-6">
                <span 
                  className="px-4 py-2 rounded-full text-white font-semibold text-sm"
                  style={{ backgroundColor: getCategoryColor(selectedArticle.category) }}
                >
                  {selectedArticle.category}
                </span>
              </div>
            </div>

            <div className="p-8 md:p-12">
              <h2 className="text-3xl md:text-4xl font-bold text-[#2C3E50] mb-6">
                {selectedArticle.title}
              </h2>

              <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-200">
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 flex items-center justify-center bg-[#C6A87C]/10 rounded-full">
                    <i className="ri-user-line text-[#C6A87C] text-xl"></i>
                  </div>
                  <div>
                    <p className="font-semibold text-[#2C3E50] text-lg">{selectedArticle.author}</p>
                    <p className="text-gray-500">
                      {new Date(selectedArticle.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-6 text-gray-500">
                  <div className="flex items-center">
                    <i className="ri-time-line mr-2 text-xl"></i>
                    {selectedArticle.readTime}
                  </div>
                  <div className="flex items-center">
                    <i className="ri-eye-line mr-2 text-xl"></i>
                    {selectedArticle.views}
                  </div>
                </div>
              </div>

              <div className="prose prose-lg max-w-none">
                <p className="text-gray-700 leading-relaxed text-lg mb-6">
                  {selectedArticle.content}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-200">
                <div className="flex items-center justify-between">
                  <p className="text-gray-600 font-semibold">Bagikan artikel ini:</p>
                  <div className="flex gap-3">
                    <button className="w-12 h-12 flex items-center justify-center bg-[#25D366] text-white rounded-full hover:scale-110 transition-transform">
                      <i className="ri-whatsapp-line text-xl"></i>
                    </button>
                    <button className="w-12 h-12 flex items-center justify-center bg-[#1DA1F2] text-white rounded-full hover:scale-110 transition-transform">
                      <i className="ri-twitter-x-line text-xl"></i>
                    </button>
                    <button className="w-12 h-12 flex items-center justify-center bg-[#0088cc] text-white rounded-full hover:scale-110 transition-transform">
                      <i className="ri-telegram-line text-xl"></i>
                    </button>
                    <button className="w-12 h-12 flex items-center justify-center bg-gray-200 text-gray-700 rounded-full hover:scale-110 transition-transform">
                      <i className="ri-link text-xl"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
