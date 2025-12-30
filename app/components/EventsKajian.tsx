'use client';

export default function EventsKajian() {
  const upcomingEvents = [
    {
      id: 1,
      title: 'Kajian Tafsir Al-Qur\'an: Surah Al-Baqarah',
      ustadz: 'Ustadz Dr. Ahmad Fauzi, Lc., MA',
      date: '2024-01-20',
      time: '19:30 - 21:00 WIB',
      location: 'Aula Utama Masjid',
      category: 'Tafsir',
      attendees: 156,
      isLive: false,
      image: 'https://readdy.ai/api/search-image?query=Islamic%20scholar%20teaching%20Quran%20tafsir%20in%20modern%20mosque%20hall%20with%20audience%20listening%20attentively%20featuring%20warm%20lighting%20and%20peaceful%20learning%20atmosphere%20with%20books%20and%20microphone%20setup%20showing%20knowledge%20sharing%20session&width=800&height=500&seq=kajian001&orientation=landscape',
      color: '#C6A87C'
    },
    {
      id: 2,
      title: 'Fiqih Muamalah: Hukum Jual Beli Online',
      ustadz: 'Ustadz Muhammad Ridwan, S.Ag',
      date: '2024-01-22',
      time: '20:00 - 21:30 WIB',
      location: 'Online via YouTube Live',
      category: 'Fiqih',
      attendees: 234,
      isLive: true,
      image: 'https://readdy.ai/api/search-image?query=Modern%20Islamic%20lecture%20about%20business%20and%20commerce%20with%20digital%20presentation%20screen%20showing%20e-commerce%20concepts%20in%20contemporary%20mosque%20setting%20with%20professional%20lighting%20and%20clean%20background%20emphasizing%20modern%20Islamic%20education&width=800&height=500&seq=kajian002&orientation=landscape',
      color: '#27AE60'
    },
    {
      id: 3,
      title: 'Siroh Nabawiyah: Hijrah Rasulullah SAW',
      ustadz: 'Ustadzah Siti Aminah, Lc',
      date: '2024-01-25',
      time: '15:00 - 16:30 WIB',
      location: 'Ruang Serbaguna Lt. 2',
      category: 'Siroh',
      attendees: 89,
      isLive: false,
      image: 'https://readdy.ai/api/search-image?query=Female%20Islamic%20teacher%20in%20hijab%20teaching%20Prophet%20Muhammad%20biography%20to%20women%20audience%20in%20elegant%20mosque%20room%20with%20warm%20atmosphere%20and%20Islamic%20calligraphy%20decorations%20showing%20inspiring%20educational%20moment&width=800&height=500&seq=kajian003&orientation=landscape',
      color: '#3498DB'
    },
    {
      id: 4,
      title: 'Akhlak & Tasawuf: Membersihkan Hati',
      ustadz: 'Ustadz Habib Abdullah bin Umar',
      date: '2024-01-27',
      time: '19:00 - 20:30 WIB',
      location: 'Aula Utama Masjid',
      category: 'Akhlak',
      attendees: 312,
      isLive: false,
      image: 'https://readdy.ai/api/search-image?query=Spiritual%20Islamic%20gathering%20with%20peaceful%20atmosphere%20showing%20people%20in%20meditation%20and%20reflection%20in%20beautiful%20mosque%20interior%20with%20soft%20lighting%20and%20serene%20ambiance%20emphasizing%20spiritual%20purification%20and%20inner%20peace&width=800&height=500&seq=kajian004&orientation=landscape',
      color: '#9B59B6'
    }
  ];

  const categories = [
    { name: 'Semua', icon: 'ri-apps-line', count: 48 },
    { name: 'Tafsir', icon: 'ri-book-open-line', count: 12 },
    { name: 'Fiqih', icon: 'ri-scales-line', count: 15 },
    { name: 'Siroh', icon: 'ri-history-line', count: 8 },
    { name: 'Akhlak', icon: 'ri-heart-line', count: 13 },
  ];

  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block bg-[#C6A87C]/10 px-6 py-2 rounded-full mb-4">
            <span className="text-[#C6A87C] font-semibold">🎓 Dakwah & Pendidikan</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#2C3E50] mb-4">
            Kajian & Event Masjid
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ikuti berbagai kajian ilmiah dan event inspiratif bersama para ustadz terbaik untuk meningkatkan pemahaman agama Anda.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category, index) => (
            <button
              key={index}
              className={`px-6 py-3 rounded-full font-semibold transition-all whitespace-nowrap ${
                index === 0
                  ? 'bg-[#C6A87C] text-white shadow-lg'
                  : 'bg-white text-[#2C3E50] hover:bg-gray-100 border-2 border-gray-200'
              }`}
            >
              <i className={`${category.icon} mr-2`}></i>
              {category.name}
              <span className="ml-2 bg-white/20 px-2 py-1 rounded-full text-sm">
                {category.count}
              </span>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {upcomingEvents.map((event) => (
            <div 
              key={event.id}
              className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group cursor-pointer"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                
                {event.isLive && (
                  <div className="absolute top-4 left-4">
                    <span className="px-4 py-2 bg-red-600 text-white rounded-full font-semibold text-sm flex items-center animate-pulse">
                      <span className="w-2 h-2 bg-white rounded-full mr-2"></span>
                      LIVE
                    </span>
                  </div>
                )}
                
                <div className="absolute top-4 right-4">
                  <span 
                    className="px-4 py-2 rounded-full text-white font-semibold text-sm"
                    style={{ backgroundColor: event.color }}
                  >
                    {event.category}
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-2xl font-bold text-white mb-2 line-clamp-2">
                    {event.title}
                  </h3>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 flex items-center justify-center bg-[#C6A87C]/10 rounded-full mr-3">
                    <i className="ri-user-line text-xl text-[#C6A87C]"></i>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Pemateri</p>
                    <p className="font-semibold text-[#2C3E50]">{event.ustadz}</p>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center text-gray-600">
                    <i className="ri-calendar-line mr-3 text-[#C6A87C]"></i>
                    <span>{new Date(event.date).toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <i className="ri-time-line mr-3 text-[#C6A87C]"></i>
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <i className="ri-map-pin-line mr-3 text-[#C6A87C]"></i>
                    <span>{event.location}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <i className="ri-group-line mr-3 text-[#C6A87C]"></i>
                    <span>{event.attendees} Peserta Terdaftar</span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button 
                    className="flex-1 py-3 rounded-full font-semibold text-white transition-all hover:shadow-lg whitespace-nowrap"
                    style={{ backgroundColor: event.color }}
                  >
                    {event.isLive ? 'Tonton Sekarang' : 'Daftar Kajian'}
                  </button>
                  <button className="w-12 h-12 flex items-center justify-center rounded-full border-2 border-gray-200 hover:border-[#C6A87C] hover:bg-[#C6A87C]/10 transition-all">
                    <i className="ri-share-line text-xl text-[#2C3E50]"></i>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-[#2C3E50] to-[#1A2530] rounded-3xl p-8 text-white">
            <div className="w-16 h-16 flex items-center justify-center bg-[#C6A87C] rounded-full mb-6">
              <i className="ri-book-2-line text-3xl"></i>
            </div>
            <h3 className="text-3xl font-bold mb-4">Pustaka Ilmu</h3>
            <p className="text-gray-300 mb-6">
              Akses koleksi lengkap materi kajian, artikel islami, dan buku digital untuk menambah wawasan keislaman Anda.
            </p>
            <button className="bg-[#C6A87C] text-white px-8 py-3 rounded-full hover:bg-[#B89968] transition-all font-semibold whitespace-nowrap inline-flex items-center">
              Jelajahi Pustaka
              <i className="ri-arrow-right-line ml-2"></i>
            </button>
          </div>

          <div className="bg-gradient-to-br from-[#C6A87C] to-[#B89968] rounded-3xl p-8 text-white">
            <div className="w-16 h-16 flex items-center justify-center bg-white/20 rounded-full mb-6">
              <i className="ri-youtube-line text-3xl"></i>
            </div>
            <h3 className="text-3xl font-bold mb-4">Rekaman Kajian</h3>
            <p className="text-white/90 mb-6">
              Tonton kembali kajian-kajian sebelumnya yang telah kami rekam dan upload di channel YouTube resmi masjid.
            </p>
            <button className="bg-white text-[#C6A87C] px-8 py-3 rounded-full hover:bg-gray-100 transition-all font-semibold whitespace-nowrap inline-flex items-center">
              Lihat Video
              <i className="ri-arrow-right-line ml-2"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
