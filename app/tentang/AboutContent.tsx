'use client';

export default function AboutContent() {
  const stats = [
    { icon: 'ri-user-line', value: '5000+', label: 'Jamaah Aktif' },
    { icon: 'ri-calendar-event-line', value: '150+', label: 'Kajian per Tahun' },
    { icon: 'ri-hand-heart-line', value: '500+', label: 'Program Sosial' },
    { icon: 'ri-book-open-line', value: '5000+', label: 'Koleksi Buku' }
  ];

  const visionMission = [
    {
      icon: 'ri-eye-line',
      title: 'Visi',
      description: 'Menjadi masjid yang memakmurkan umat, mencerahkan generasi, dan menjadi pusat peradaban Islam yang rahmatan lil alamin.',
      color: '#C6A87C'
    },
    {
      icon: 'ri-flag-line',
      title: 'Misi',
      items: [
        'Menyelenggarakan ibadah dan dakwah yang berkualitas',
        'Memberdayakan ekonomi umat melalui program-program produktif',
        'Mengembangkan pendidikan Islam yang komprehensif',
        'Membangun kepedulian sosial dan kemanusiaan',
        'Menjaga persatuan dan ukhuwah islamiyah'
      ],
      color: '#27AE60'
    }
  ];

  const facilities = [
    {
      icon: 'ri-building-line',
      title: 'Ruang Sholat Utama',
      description: 'Kapasitas 2000 jamaah dengan AC dan sound system modern',
      image: 'https://readdy.ai/api/search-image?query=Spacious%20modern%20mosque%20prayer%20hall%20interior%20with%20beautiful%20Islamic%20architecture%20high%20ceilings%20ornate%20chandeliers%20prayer%20carpets%20and%20peaceful%20atmosphere%20showing%20clean%20organized%20worship%20space%20with%20natural%20lighting&width=600&height=400&seq=about001&orientation=landscape'
    },
    {
      icon: 'ri-book-open-line',
      title: 'Perpustakaan',
      description: '5000+ koleksi buku islami dan ruang baca nyaman',
      image: 'https://readdy.ai/api/search-image?query=Modern%20Islamic%20library%20with%20wooden%20bookshelves%20filled%20with%20books%20comfortable%20reading%20areas%20study%20tables%20warm%20lighting%20and%20peaceful%20scholarly%20atmosphere%20showing%20organized%20knowledge%20center&width=600&height=400&seq=about002&orientation=landscape'
    },
    {
      icon: 'ri-graduation-cap-line',
      title: 'Ruang Kelas',
      description: '10 ruang kelas untuk kajian dan pendidikan',
      image: 'https://readdy.ai/api/search-image?query=Modern%20Islamic%20classroom%20with%20whiteboard%20comfortable%20chairs%20educational%20materials%20and%20bright%20lighting%20showing%20clean%20organized%20learning%20space%20for%20religious%20education%20and%20study&width=600&height=400&seq=about003&orientation=landscape'
    },
    {
      icon: 'ri-hospital-line',
      title: 'Klinik Kesehatan',
      description: 'Layanan kesehatan gratis untuk jamaah dan masyarakat',
      image: 'https://readdy.ai/api/search-image?query=Clean%20modern%20medical%20clinic%20interior%20with%20examination%20room%20medical%20equipment%20and%20healthcare%20professionals%20providing%20compassionate%20care%20showing%20professional%20healthcare%20facility%20with%20organized%20medical%20space&width=600&height=400&seq=about004&orientation=landscape'
    },
    {
      icon: 'ri-shopping-bag-line',
      title: 'Toko Buku & Souvenir',
      description: 'Menyediakan buku islami dan perlengkapan ibadah',
      image: 'https://readdy.ai/api/search-image?query=Islamic%20bookstore%20interior%20with%20shelves%20displaying%20Islamic%20books%20prayer%20items%20and%20religious%20souvenirs%20in%20organized%20retail%20space%20with%20warm%20lighting%20and%20welcoming%20atmosphere&width=600&height=400&seq=about005&orientation=landscape'
    },
    {
      icon: 'ri-restaurant-line',
      title: 'Kantin',
      description: 'Menyediakan makanan halal dan minuman untuk jamaah',
      image: 'https://readdy.ai/api/search-image?query=Clean%20modern%20halal%20cafeteria%20with%20dining%20tables%20food%20display%20counter%20and%20comfortable%20seating%20showing%20organized%20food%20service%20area%20with%20bright%20lighting%20and%20welcoming%20atmosphere&width=600&height=400&seq=about006&orientation=landscape'
    }
  ];

  const management = [
    {
      name: 'KH. Ahmad Dahlan',
      position: 'Ketua Takmir',
      image: 'https://readdy.ai/api/search-image?query=Professional%20portrait%20of%20elderly%20Indonesian%20Islamic%20scholar%20wearing%20white%20kopiah%20and%20traditional%20attire%20with%20warm%20smile%20and%20wise%20expression%20against%20neutral%20background%20showing%20respected%20religious%20leader&width=400&height=400&seq=about101&orientation=squarish'
    },
    {
      name: 'Ustadz Muhammad Hasan',
      position: 'Imam Masjid',
      image: 'https://readdy.ai/api/search-image?query=Professional%20portrait%20of%20middle%20aged%20Indonesian%20Islamic%20teacher%20wearing%20white%20kopiah%20and%20traditional%20attire%20with%20friendly%20expression%20against%20neutral%20background%20showing%20knowledgeable%20religious%20educator&width=400&height=400&seq=about102&orientation=squarish'
    },
    {
      name: 'H. Abdullah Rahman',
      position: 'Bendahara',
      image: 'https://readdy.ai/api/search-image?query=Professional%20portrait%20of%20mature%20Indonesian%20man%20wearing%20white%20kopiah%20and%20formal%20attire%20with%20confident%20expression%20against%20neutral%20background%20showing%20trustworthy%20financial%20manager&width=400&height=400&seq=about103&orientation=squarish'
    },
    {
      name: 'Ustadz Mahmud Ali',
      position: 'Sekretaris',
      image: 'https://readdy.ai/api/search-image?query=Professional%20portrait%20of%20young%20Indonesian%20Islamic%20teacher%20wearing%20white%20kopiah%20and%20traditional%20attire%20with%20professional%20expression%20against%20neutral%20background%20showing%20organized%20administrator&width=400&height=400&seq=about104&orientation=squarish'
    }
  ];

  const timeline = [
    { year: '1985', event: 'Pendirian Masjid Al-Ukhuwah', description: 'Masjid didirikan di atas tanah wakaf seluas 2000 m²' },
    { year: '1995', event: 'Renovasi Pertama', description: 'Perluasan ruang sholat dan penambahan fasilitas wudhu' },
    { year: '2005', event: 'Pembangunan Menara', description: 'Pembangunan menara setinggi 45 meter' },
    { year: '2015', event: 'Renovasi Total', description: 'Renovasi menyeluruh dengan konsep modern' },
    { year: '2024', event: 'Digitalisasi Masjid', description: 'Peluncuran aplikasi mobile dan sistem digital' }
  ];

  return (
    <div className="min-h-screen bg-white">
      <div className="relative h-screen bg-gradient-to-br from-[#C6A87C] via-[#B89968] to-[#A68958] overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://readdy.ai/api/search-image?query=Beautiful%20grand%20mosque%20exterior%20with%20golden%20dome%20and%20minarets%20at%20sunset%20with%20warm%20lighting%20showing%20majestic%20Islamic%20architecture%20peaceful%20atmosphere%20and%20spiritual%20ambiance%20with%20clear%20sky&width=1920&height=1080&seq=about201&orientation=landscape')] bg-cover bg-center bg-top opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        <div className="relative h-full flex items-center justify-center px-4">
          <div className="text-center text-white max-w-4xl">
            <div className="w-24 h-24 flex items-center justify-center bg-white/20 rounded-full mx-auto mb-8 backdrop-blur-sm">
              <i className="ri-building-line text-6xl"></i>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6">Masjid Al-Ukhuwah</h1>
            <p className="text-2xl md:text-3xl text-white/90 mb-8">
              Membangun Peradaban Islam yang Rahmatan Lil Alamin
            </p>
            <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
              Sejak 1985, Masjid Al-Ukhuwah telah menjadi pusat ibadah, pendidikan, dan pemberdayaan umat. 
              Kami berkomitmen untuk terus memakmurkan masjid dan mencerahkan generasi muslim Indonesia.
            </p>
          </div>
        </div>
      </div>

      <div className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-[#F8F9FA]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-20 h-20 flex items-center justify-center bg-gradient-to-br from-[#C6A87C] to-[#B89968] rounded-2xl mx-auto mb-4 shadow-lg">
                  <i className={`${stat.icon} text-4xl text-white`}></i>
                </div>
                <h3 className="text-4xl font-bold text-[#2C3E50] mb-2">{stat.value}</h3>
                <p className="text-gray-600 font-semibold">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block bg-[#C6A87C]/10 px-6 py-2 rounded-full mb-4">
              <span className="text-[#C6A87C] font-semibold">🎯 Visi & Misi</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-[#2C3E50] mb-4">
              Arah dan Tujuan Kami
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {visionMission.map((item, index) => (
              <div key={index} className="bg-gradient-to-br from-white to-gray-50 rounded-3xl p-8 shadow-lg border border-gray-100">
                <div className="w-16 h-16 flex items-center justify-center rounded-2xl mb-6" style={{ backgroundColor: `${item.color}20` }}>
                  <i className={`${item.icon} text-3xl`} style={{ color: item.color }}></i>
                </div>
                <h3 className="text-2xl font-bold text-[#2C3E50] mb-4">{item.title}</h3>
                {item.description ? (
                  <p className="text-gray-700 leading-relaxed text-lg">{item.description}</p>
                ) : (
                  <ul className="space-y-3">
                    {item.items?.map((mission, idx) => (
                      <li key={idx} className="flex items-start">
                        <i className="ri-checkbox-circle-fill text-xl mr-3 mt-1" style={{ color: item.color }}></i>
                        <span className="text-gray-700 leading-relaxed">{mission}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#F8F9FA] to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block bg-[#C6A87C]/10 px-6 py-2 rounded-full mb-4">
              <span className="text-[#C6A87C] font-semibold">🏛️ Fasilitas</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-[#2C3E50] mb-4">
              Fasilitas Lengkap untuk Umat
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Kami menyediakan berbagai fasilitas modern untuk mendukung aktivitas ibadah dan pemberdayaan umat
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {facilities.map((facility, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden group hover:shadow-2xl transition-all duration-300 border border-gray-100">
                <div className="relative h-56 overflow-hidden">
                  <img 
                    src={facility.image}
                    alt={facility.title}
                    className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                </div>
                <div className="p-6">
                  <div className="w-14 h-14 flex items-center justify-center bg-[#C6A87C]/10 rounded-xl mb-4">
                    <i className={`${facility.icon} text-2xl text-[#C6A87C]`}></i>
                  </div>
                  <h3 className="text-xl font-bold text-[#2C3E50] mb-2">{facility.title}</h3>
                  <p className="text-gray-600">{facility.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block bg-[#C6A87C]/10 px-6 py-2 rounded-full mb-4">
              <span className="text-[#C6A87C] font-semibold">👥 Pengurus</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-[#2C3E50] mb-4">
              Pengurus Takmir Masjid
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Tim pengurus yang amanah dan berdedikasi untuk kemakmuran masjid
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {management.map((person, index) => (
              <div key={index} className="text-center group">
                <div className="relative mb-6 overflow-hidden rounded-2xl">
                  <img 
                    src={person.image}
                    alt={person.name}
                    className="w-full aspect-square object-cover object-top group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <h3 className="text-xl font-bold text-[#2C3E50] mb-2">{person.name}</h3>
                <p className="text-[#C6A87C] font-semibold">{person.position}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#F8F9FA] to-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block bg-[#C6A87C]/10 px-6 py-2 rounded-full mb-4">
              <span className="text-[#C6A87C] font-semibold">📅 Sejarah</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-[#2C3E50] mb-4">
              Perjalanan Masjid Al-Ukhuwah
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Dari masa ke masa, terus berkembang untuk umat
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-[#C6A87C] to-[#B89968] transform -translate-x-1/2"></div>
            
            {timeline.map((item, index) => (
              <div key={index} className={`relative mb-12 ${index % 2 === 0 ? 'md:pr-1/2' : 'md:pl-1/2'}`}>
                <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:ml-auto md:pl-12' : 'md:mr-auto md:pr-12'}`}>
                  <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-2xl transition-all">
                    <div className="absolute left-1/2 top-8 w-6 h-6 flex items-center justify-center bg-[#C6A87C] rounded-full transform -translate-x-1/2 border-4 border-white shadow-lg">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                    <div className="inline-block bg-[#C6A87C] text-white px-4 py-2 rounded-full font-bold mb-3">
                      {item.year}
                    </div>
                    <h3 className="text-xl font-bold text-[#2C3E50] mb-2">{item.event}</h3>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#C6A87C] to-[#B89968]">
        <div className="max-w-4xl mx-auto text-center text-white">
          <div className="w-20 h-20 flex items-center justify-center bg-white/20 rounded-full mx-auto mb-6 backdrop-blur-sm">
            <i className="ri-map-pin-line text-4xl"></i>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Kunjungi Kami</h2>
          <p className="text-xl mb-8 text-white/90">
            Jl. Raya Masjid No. 123, Jakarta Selatan 12345
          </p>
          <div className="flex flex-wrap gap-4 justify-center mb-8">
            <a href="tel:+622112345678" className="flex items-center bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full hover:bg-white/30 transition-all whitespace-nowrap">
              <i className="ri-phone-line mr-2 text-xl"></i>
              (021) 1234-5678
            </a>
            <a href="mailto:info@masjid-alukhuwah.com" className="flex items-center bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full hover:bg-white/30 transition-all whitespace-nowrap">
              <i className="ri-mail-line mr-2 text-xl"></i>
              info@masjid-alukhuwah.com
            </a>
          </div>
          <div className="bg-white rounded-2xl overflow-hidden shadow-2xl">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.0!2d106.8!3d-6.3!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTgnMDAuMCJTIDEwNsKwNDgnMDAuMCJF!5e0!3m2!1sen!2sid!4v1234567890"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
}
