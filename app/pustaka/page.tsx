'use client';

import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Pustaka() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBook, setSelectedBook] = useState<any>(null);

  const categories = [
    { id: 'all', name: 'Semua Kategori', icon: 'ri-book-line' },
    { id: 'tafsir', name: 'Tafsir', icon: 'ri-book-open-line' },
    { id: 'hadits', name: 'Hadits', icon: 'ri-book-2-line' },
    { id: 'fiqih', name: 'Fiqih', icon: 'ri-scales-line' },
    { id: 'akidah', name: 'Akidah', icon: 'ri-heart-line' },
    { id: 'sirah', name: 'Sirah', icon: 'ri-user-star-line' },
    { id: 'akhlak', name: 'Akhlak', icon: 'ri-star-line' }
  ];

  const books = [
    {
      id: 1,
      title: 'Tafsir Ibnu Katsir',
      author: 'Imam Ibnu Katsir',
      category: 'tafsir',
      description: 'Tafsir Al-Quran yang komprehensif dan mudah dipahami, menjadi rujukan utama para ulama',
      pages: 3200,
      language: 'Arab & Terjemahan',
      available: true,
      image: 'https://readdy.ai/api/search-image?query=Classic%20Islamic%20book%20Tafsir%20Ibn%20Kathir%20with%20ornate%20Arabic%20calligraphy%20cover%20traditional%20Islamic%20geometric%20patterns%20gold%20embossing%20leather%20bound%20book%20elegant%20design%20scholarly%20appearance&width=300&height=400&seq=book1&orientation=portrait'
    },
    {
      id: 2,
      title: 'Shahih Bukhari',
      author: 'Imam Bukhari',
      category: 'hadits',
      description: 'Kitab hadits paling shahih setelah Al-Quran, berisi ribuan hadits pilihan dengan sanad yang kuat',
      pages: 2800,
      language: 'Arab & Terjemahan',
      available: true,
      image: 'https://readdy.ai/api/search-image?query=Sahih%20Bukhari%20hadith%20book%20collection%20authentic%20Islamic%20text%20traditional%20Arabic%20calligraphy%20green%20leather%20cover%20gold%20lettering%20classical%20Islamic%20book%20design%20scholarly%20reference&width=300&height=400&seq=book2&orientation=portrait'
    },
    {
      id: 3,
      title: 'Fiqhus Sunnah',
      author: 'Sayyid Sabiq',
      category: 'fiqih',
      description: 'Panduan fiqih praktis yang mudah dipahami untuk kehidupan sehari-hari umat Islam',
      pages: 1500,
      language: 'Arab & Terjemahan',
      available: true,
      image: 'https://readdy.ai/api/search-image?query=Fiqh%20Islamic%20jurisprudence%20book%20modern%20clean%20design%20blue%20cover%20Arabic%20and%20Indonesian%20text%20practical%20Islamic%20law%20guide%20contemporary%20book%20design&width=300&height=400&seq=book3&orientation=portrait'
    },
    {
      id: 4,
      title: 'Aqidah Wasithiyah',
      author: 'Syaikhul Islam Ibnu Taimiyah',
      category: 'akidah',
      description: 'Penjelasan aqidah Ahlussunnah wal Jamaah yang ringkas namun komprehensif',
      pages: 450,
      language: 'Arab & Terjemahan',
      available: true,
      image: 'https://readdy.ai/api/search-image?query=Islamic%20theology%20aqidah%20book%20burgundy%20red%20cover%20traditional%20Islamic%20patterns%20gold%20Arabic%20text%20classical%20Islamic%20scholarly%20work%20elegant%20book%20design&width=300&height=400&seq=book4&orientation=portrait'
    },
    {
      id: 5,
      title: 'Ar-Rahiq Al-Makhtum',
      author: 'Syaikh Shafiyyurrahman Al-Mubarakfuri',
      category: 'sirah',
      description: 'Biografi Rasulullah SAW yang lengkap dan detail, pemenang penghargaan internasional',
      pages: 850,
      language: 'Arab & Terjemahan',
      available: true,
      image: 'https://readdy.ai/api/search-image?query=Sirah%20Nabawiyah%20Prophet%20Muhammad%20biography%20book%20brown%20leather%20cover%20Islamic%20dome%20illustration%20golden%20accents%20historical%20Islamic%20text%20elegant%20design&width=300&height=400&seq=book5&orientation=portrait'
    },
    {
      id: 6,
      title: 'Riyadhus Shalihin',
      author: 'Imam An-Nawawi',
      category: 'akhlak',
      description: 'Kumpulan hadits pilihan tentang akhlak dan adab seorang muslim',
      pages: 950,
      language: 'Arab & Terjemahan',
      available: true,
      image: 'https://readdy.ai/api/search-image?query=Riyadus%20Salihin%20Islamic%20ethics%20book%20green%20cover%20with%20floral%20Islamic%20patterns%20gold%20Arabic%20calligraphy%20traditional%20Islamic%20book%20design%20moral%20teachings&width=300&height=400&seq=book6&orientation=portrait'
    },
    {
      id: 7,
      title: 'Tafsir Al-Muyassar',
      author: 'Kementerian Agama Saudi Arabia',
      category: 'tafsir',
      description: 'Tafsir Al-Quran yang ringkas dan mudah dipahami untuk pembaca modern',
      pages: 1200,
      language: 'Arab & Terjemahan',
      available: true,
      image: 'https://readdy.ai/api/search-image?query=Modern%20Quran%20tafsir%20book%20contemporary%20design%20teal%20blue%20cover%20minimalist%20Islamic%20patterns%20Arabic%20text%20clean%20professional%20look%20accessible%20Islamic%20scholarship&width=300&height=400&seq=book7&orientation=portrait'
    },
    {
      id: 8,
      title: 'Shahih Muslim',
      author: 'Imam Muslim',
      category: 'hadits',
      description: 'Kitab hadits shahih kedua setelah Shahih Bukhari dengan sistematika yang rapi',
      pages: 2600,
      language: 'Arab & Terjemahan',
      available: true,
      image: 'https://readdy.ai/api/search-image?query=Sahih%20Muslim%20hadith%20collection%20maroon%20cover%20traditional%20Islamic%20book%20design%20gold%20Arabic%20calligraphy%20authentic%20hadith%20compilation%20scholarly%20reference%20work&width=300&height=400&seq=book8&orientation=portrait'
    },
    {
      id: 9,
      title: 'Bidayatul Mujtahid',
      author: 'Ibnu Rusyd',
      category: 'fiqih',
      description: 'Perbandingan mazhab fiqih dengan analisis dalil-dalil yang mendalam',
      pages: 1800,
      language: 'Arab & Terjemahan',
      available: false,
      image: 'https://readdy.ai/api/search-image?query=Advanced%20Islamic%20jurisprudence%20book%20comparative%20fiqh%20dark%20blue%20cover%20scholarly%20design%20Arabic%20text%20gold%20embossing%20classical%20Islamic%20legal%20text&width=300&height=400&seq=book9&orientation=portrait'
    },
    {
      id: 10,
      title: 'Aqidah Tahawiyah',
      author: 'Imam At-Tahawi',
      category: 'akidah',
      description: 'Matan aqidah yang ringkas namun mencakup seluruh pokok-pokok keimanan',
      pages: 380,
      language: 'Arab & Terjemahan',
      available: true,
      image: 'https://readdy.ai/api/search-image?query=Islamic%20creed%20book%20Aqidah%20Tahawiyah%20black%20cover%20gold%20Islamic%20geometric%20patterns%20Arabic%20calligraphy%20traditional%20Islamic%20theology%20text%20elegant%20design&width=300&height=400&seq=book10&orientation=portrait'
    },
    {
      id: 11,
      title: 'Sirah Ibnu Hisyam',
      author: 'Ibnu Hisyam',
      category: 'sirah',
      description: 'Sirah Nabawiyah klasik yang menjadi rujukan para ulama sepanjang masa',
      pages: 1600,
      language: 'Arab & Terjemahan',
      available: true,
      image: 'https://readdy.ai/api/search-image?query=Classical%20Islamic%20biography%20book%20Sirah%20Ibn%20Hisham%20brown%20leather%20cover%20traditional%20Arabic%20manuscript%20style%20historical%20Islamic%20text%20vintage%20appearance&width=300&height=400&seq=book11&orientation=portrait'
    },
    {
      id: 12,
      title: 'Adabul Mufrad',
      author: 'Imam Bukhari',
      category: 'akhlak',
      description: 'Kumpulan hadits tentang adab dan akhlak dalam berbagai aspek kehidupan',
      pages: 720,
      language: 'Arab & Terjemahan',
      available: true,
      image: 'https://readdy.ai/api/search-image?query=Islamic%20manners%20book%20Adab%20Al-Mufrad%20olive%20green%20cover%20Arabic%20calligraphy%20Islamic%20ethics%20compilation%20traditional%20book%20design%20moral%20guidance&width=300&height=400&seq=book12&orientation=portrait'
    }
  ];

  const filteredBooks = books.filter(book => {
    const matchesCategory = selectedCategory === 'all' || book.category === selectedCategory;
    const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         book.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const librarySchema = {
    '@context': 'https://schema.org',
    '@type': 'Library',
    name: 'Pustaka Islami Masjid Al-Ukhuwah',
    description: 'Koleksi buku dan referensi islami untuk menambah wawasan keagamaan',
    url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com'}/pustaka`
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(librarySchema),
        }}
      />
      <div className="min-h-screen bg-white">
        <Navbar />
        
        <div className="pt-20">
          <div 
            className="relative h-[400px] flex items-center justify-center"
            style={{
              backgroundImage: 'url(https://readdy.ai/api/search-image?query=Beautiful%20Islamic%20library%20interior%20with%20wooden%20bookshelves%20filled%20with%20Islamic%20books%20warm%20lighting%20peaceful%20reading%20atmosphere%20traditional%20Islamic%20architecture%20ornate%20decorations%20scholarly%20environment&width=1920&height=400&seq=pustakaherobg&orientation=landscape)',
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50"></div>
            <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
              <h1 className="text-5xl font-bold mb-4">Pustaka Islami</h1>
              <p className="text-xl mb-6">Koleksi buku dan referensi islami untuk menambah wawasan keagamaan Anda</p>
              <div className="flex items-center justify-center gap-2 text-lg">
                <i className="ri-book-line text-2xl"></i>
                <span>Lebih dari 500+ Koleksi Buku</span>
              </div>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-4 py-16">
            <div className="mb-12">
              <div className="max-w-2xl mx-auto mb-8">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Cari judul buku atau nama pengarang..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full px-6 py-4 pl-14 border-2 border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-[#8B4513] text-base"
                  />
                  <div className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 flex items-center justify-center">
                    <i className="ri-search-line text-2xl text-gray-400"></i>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 justify-center">
                {categories.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-6 py-3 rounded-full font-semibold transition-all whitespace-nowrap flex items-center gap-2 ${
                      selectedCategory === cat.id
                        ? 'bg-[#8B4513] text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <div className="w-5 h-5 flex items-center justify-center">
                      <i className={`${cat.icon} text-xl`}></i>
                    </div>
                    <span>{cat.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {filteredBooks.length === 0 ? (
              <div className="text-center py-16">
                <div className="w-24 h-24 flex items-center justify-center mx-auto mb-6 text-gray-300">
                  <i className="ri-book-line text-8xl"></i>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Buku tidak ditemukan</h3>
                <p className="text-gray-600">Coba kata kunci atau kategori lain</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-8">
                {filteredBooks.map(book => (
                  <div 
                    key={book.id} 
                    className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all cursor-pointer"
                    onClick={() => setSelectedBook(book)}
                  >
                    <div className="relative h-80">
                      <img 
                        src={book.image} 
                        alt={book.title}
                        className="w-full h-full object-cover object-top"
                      />
                      {!book.available && (
                        <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                          <span className="bg-red-500 text-white px-4 py-2 rounded-full font-semibold">
                            Sedang Dipinjam
                          </span>
                        </div>
                      )}
                    </div>
                    
                    <div className="p-5">
                      <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">{book.title}</h3>
                      <p className="text-sm text-gray-600 mb-3">{book.author}</p>
                      
                      <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                        <div className="w-4 h-4 flex items-center justify-center">
                          <i className="ri-file-text-line"></i>
                        </div>
                        <span>{book.pages} halaman</span>
                      </div>
                      
                      <button
                        className={`w-full py-2 rounded-full font-semibold text-sm transition-all whitespace-nowrap ${
                          book.available
                            ? 'bg-[#8B4513] text-white hover:bg-[#6d3410] hover:shadow-lg'
                            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        }`}
                      >
                        {book.available ? 'Lihat Detail' : 'Tidak Tersedia'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-16 grid md:grid-cols-3 gap-8">
              <div className="bg-gradient-to-br from-[#8B4513] to-[#6d3410] rounded-3xl p-8 text-white text-center">
                <div className="w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <i className="ri-book-open-line text-5xl"></i>
                </div>
                <h3 className="text-2xl font-bold mb-3">Ruang Baca</h3>
                <p className="text-white/90">Tersedia ruang baca yang nyaman dengan AC dan WiFi gratis</p>
              </div>

              <div className="bg-gradient-to-br from-[#8B4513] to-[#6d3410] rounded-3xl p-8 text-white text-center">
                <div className="w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <i className="ri-time-line text-5xl"></i>
                </div>
                <h3 className="text-2xl font-bold mb-3">Jam Operasional</h3>
                <p className="text-white/90">Senin - Jumat: 08:00 - 20:00<br/>Sabtu - Minggu: 08:00 - 17:00</p>
              </div>

              <div className="bg-gradient-to-br from-[#8B4513] to-[#6d3410] rounded-3xl p-8 text-white text-center">
                <div className="w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <i className="ri-user-line text-5xl"></i>
                </div>
                <h3 className="text-2xl font-bold mb-3">Keanggotaan</h3>
                <p className="text-white/90">Daftar gratis untuk meminjam buku hingga 3 buku selama 2 minggu</p>
              </div>
            </div>
          </div>
        </div>

        {selectedBook && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-[#8B4513] text-white p-6 rounded-t-3xl">
                <div className="flex justify-between items-center">
                  <h3 className="text-2xl font-bold">Detail Buku</h3>
                  <button
                    onClick={() => setSelectedBook(null)}
                    className="w-8 h-8 flex items-center justify-center hover:bg-white/20 rounded-full transition-all"
                  >
                    <i className="ri-close-line text-2xl"></i>
                  </button>
                </div>
              </div>

              <div className="p-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <img 
                      src={selectedBook.image} 
                      alt={selectedBook.title}
                      className="w-full rounded-2xl shadow-lg"
                    />
                  </div>

                  <div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">{selectedBook.title}</h2>
                    <p className="text-xl text-gray-700 mb-6">{selectedBook.author}</p>
                    
                    <div className="space-y-4 mb-6">
                      <div className="flex items-center gap-3">
                        <div className="w-6 h-6 flex items-center justify-center text-[#8B4513]">
                          <i className="ri-bookmark-line text-xl"></i>
                        </div>
                        <span className="text-gray-700"><strong>Kategori:</strong> {categories.find(c => c.id === selectedBook.category)?.name}</span>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <div className="w-6 h-6 flex items-center justify-center text-[#8B4513]">
                          <i className="ri-file-text-line text-xl"></i>
                        </div>
                        <span className="text-gray-700"><strong>Jumlah Halaman:</strong> {selectedBook.pages}</span>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <div className="w-6 h-6 flex items-center justify-center text-[#8B4513]">
                          <i className="ri-global-line text-xl"></i>
                        </div>
                        <span className="text-gray-700"><strong>Bahasa:</strong> {selectedBook.language}</span>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <div className="w-6 h-6 flex items-center justify-center text-[#8B4513]">
                          <i className="ri-checkbox-circle-line text-xl"></i>
                        </div>
                        <span className={`font-semibold ${selectedBook.available ? 'text-green-600' : 'text-red-600'}`}>
                          {selectedBook.available ? 'Tersedia' : 'Sedang Dipinjam'}
                        </span>
                      </div>
                    </div>
                    
                    <div className="bg-gray-50 rounded-2xl p-6 mb-6">
                      <h4 className="font-bold text-gray-900 mb-3">Deskripsi</h4>
                      <p className="text-gray-700 leading-relaxed">{selectedBook.description}</p>
                    </div>
                    
                    {selectedBook.available && (
                      <button className="w-full bg-[#8B4513] text-white py-4 rounded-xl font-semibold hover:bg-[#6d3410] transition-all whitespace-nowrap">
                        Pinjam Buku Ini
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        <Footer />
      </div>
    </>
  );
}
