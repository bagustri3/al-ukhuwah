'use client';

import { useState } from 'react';

export default function DonationContent() {
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [showDonationForm, setShowDonationForm] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState<any>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    amount: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const categories = ['Semua', 'Operasional', 'Pendidikan', 'Sosial', 'Infrastruktur', 'Dakwah'];

  const programs = [
    {
      id: 1,
      title: 'Operasional Masjid',
      description: 'Biaya listrik, air, kebersihan, dan operasional harian masjid',
      category: 'Operasional',
      target: 50000000,
      collected: 35000000,
      donors: 234,
      icon: 'ri-building-line',
      color: '#C6A87C',
      image: 'https://readdy.ai/api/search-image?query=Beautiful%20mosque%20exterior%20with%20clean%20courtyard%20showing%20daily%20operations%20maintenance%20staff%20cleaning%20and%20caring%20for%20mosque%20facilities%20with%20peaceful%20atmosphere%20and%20well%20maintained%20Islamic%20architecture&width=800&height=500&seq=donate001&orientation=landscape'
    },
    {
      id: 2,
      title: 'Beasiswa Tahfidz',
      description: 'Program beasiswa penghafal Al-Quran untuk anak yatim dan dhuafa',
      category: 'Pendidikan',
      target: 100000000,
      collected: 67000000,
      donors: 456,
      icon: 'ri-book-open-line',
      color: '#27AE60',
      image: 'https://readdy.ai/api/search-image?query=Young%20students%20learning%20Quran%20memorization%20in%20bright%20Islamic%20school%20classroom%20with%20teacher%20guiding%20them%20showing%20educational%20materials%20and%20hopeful%20atmosphere%20emphasizing%20spiritual%20growth%20and%20knowledge&width=800&height=500&seq=donate002&orientation=landscape'
    },
    {
      id: 3,
      title: 'Santunan Yatim & Dhuafa',
      description: 'Bantuan rutin untuk anak yatim dan keluarga kurang mampu',
      category: 'Sosial',
      target: 75000000,
      collected: 52000000,
      donors: 389,
      icon: 'ri-hand-heart-line',
      color: '#E74C3C',
      image: 'https://readdy.ai/api/search-image?query=Community%20charity%20event%20with%20volunteers%20distributing%20aid%20packages%20to%20grateful%20families%20showing%20compassion%20care%20and%20community%20support%20with%20people%20smiling%20and%20receiving%20assistance&width=800&height=500&seq=donate003&orientation=landscape'
    },
    {
      id: 4,
      title: 'Renovasi Perpustakaan',
      description: 'Perluasan dan modernisasi perpustakaan masjid',
      category: 'Infrastruktur',
      target: 150000000,
      collected: 89000000,
      donors: 267,
      icon: 'ri-building-4-line',
      color: '#3498DB',
      image: 'https://readdy.ai/api/search-image?query=Modern%20Islamic%20library%20renovation%20project%20showing%20construction%20progress%20with%20new%20bookshelves%20reading%20areas%20and%20modern%20facilities%20being%20installed%20in%20bright%20organized%20space&width=800&height=500&seq=donate004&orientation=landscape'
    },
    {
      id: 5,
      title: 'Program Dakwah',
      description: 'Kegiatan dakwah, kajian rutin, dan penyebaran Islam',
      category: 'Dakwah',
      target: 60000000,
      collected: 41000000,
      donors: 312,
      icon: 'ri-megaphone-line',
      color: '#9B59B6',
      image: 'https://readdy.ai/api/search-image?query=Islamic%20preaching%20event%20with%20speaker%20addressing%20attentive%20audience%20in%20mosque%20showing%20dakwah%20activities%20religious%20education%20and%20community%20gathering%20with%20peaceful%20atmosphere&width=800&height=500&seq=donate005&orientation=landscape'
    },
    {
      id: 6,
      title: 'Bantuan Kesehatan',
      description: 'Klinik gratis dan bantuan kesehatan untuk masyarakat',
      category: 'Sosial',
      target: 80000000,
      collected: 58000000,
      donors: 423,
      icon: 'ri-hospital-line',
      color: '#E67E22',
      image: 'https://readdy.ai/api/search-image?query=Community%20health%20clinic%20with%20medical%20staff%20providing%20free%20healthcare%20services%20to%20patients%20showing%20compassionate%20medical%20care%20and%20community%20health%20support%20in%20organized%20facility&width=800&height=500&seq=donate006&orientation=landscape'
    }
  ];

  const filteredPrograms = programs.filter(program => 
    selectedCategory === 'Semua' || program.category === selectedCategory
  );

  const handleDonateClick = (program: any) => {
    setSelectedProgram(program);
    setShowDonationForm(true);
    setSubmitStatus('idle');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('https://readdy.ai/api/public/form/submit/donasi-masjid', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          program: selectedProgram.title,
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          amount: formData.amount,
          message: formData.message
        }).toString()
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', phone: '', amount: '', message: '' });
        setTimeout(() => {
          setShowDonationForm(false);
          setSubmitStatus('idle');
        }, 3000);
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F8F9FA] to-white">
      <div className="relative h-screen bg-gradient-to-br from-[#27AE60] via-[#229954] to-[#1E8449] overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://readdy.ai/api/search-image?query=Hands%20giving%20charity%20donation%20with%20Islamic%20symbols%20and%20mosque%20background%20showing%20generosity%20compassion%20and%20community%20support%20with%20warm%20lighting%20and%20spiritual%20atmosphere&width=1920&height=1080&seq=donate101&orientation=landscape')] bg-cover bg-center bg-top opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        <div className="relative h-full flex items-center justify-center px-4">
          <div className="text-center text-white max-w-4xl">
            <div className="w-24 h-24 flex items-center justify-center bg-white/20 rounded-full mx-auto mb-8 backdrop-blur-sm">
              <i className="ri-hand-heart-line text-6xl"></i>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6">Mari Berdonasi</h1>
            <p className="text-2xl md:text-3xl text-white/90 mb-8">
              Berbagi Kebaikan untuk Kemakmuran Masjid dan Kesejahteraan Umat
            </p>
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-8 max-w-2xl mx-auto">
              <p className="text-lg md:text-xl text-white/90 leading-relaxed mb-4">
                "Perumpamaan orang yang menginfakkan hartanya di jalan Allah seperti sebutir biji yang menumbuhkan tujuh tangkai, pada setiap tangkai ada seratus biji. Allah melipatgandakan bagi siapa yang Dia kehendaki."
              </p>
              <p className="text-white/80 font-semibold">- QS. Al-Baqarah: 261</p>
            </div>
          </div>
        </div>
      </div>

      <div className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-block bg-[#27AE60]/10 px-6 py-2 rounded-full mb-4">
              <span className="text-[#27AE60] font-semibold">💰 Program Donasi</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-[#2C3E50] mb-4">
              Pilih Program Donasi
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Salurkan donasi Anda untuk program-program yang bermanfaat bagi umat
            </p>

            <div className="flex flex-wrap gap-3 justify-center">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-3 rounded-full font-semibold transition-all whitespace-nowrap ${
                    selectedCategory === category
                      ? 'bg-[#27AE60] text-white shadow-lg'
                      : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-[#27AE60]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPrograms.map((program) => {
              const percentage = (program.collected / program.target) * 100;
              
              return (
                <div key={program.id} className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100">
                  <div className="relative h-56 overflow-hidden">
                    <img 
                      src={program.image}
                      alt={program.title}
                      className="w-full h-full object-cover object-top hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute top-4 left-4">
                      <span 
                        className="px-4 py-2 rounded-full text-white font-semibold text-sm"
                        style={{ backgroundColor: program.color }}
                      >
                        {program.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="w-14 h-14 flex items-center justify-center rounded-xl mb-4" style={{ backgroundColor: `${program.color}20` }}>
                      <i className={`${program.icon} text-2xl`} style={{ color: program.color }}></i>
                    </div>

                    <h3 className="text-xl font-bold text-[#2C3E50] mb-2">
                      {program.title}
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-2">
                      {program.description}
                    </p>

                    <div className="mb-4">
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-600">Terkumpul</span>
                        <span className="font-bold" style={{ color: program.color }}>
                          {percentage.toFixed(0)}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                        <div 
                          className="h-full rounded-full transition-all duration-500"
                          style={{ 
                            width: `${percentage}%`,
                            backgroundColor: program.color
                          }}
                        ></div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-4 pb-4 border-b border-gray-200">
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Terkumpul</p>
                        <p className="font-bold text-[#2C3E50]">
                          Rp {(program.collected / 1000000).toFixed(1)}jt
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Target</p>
                        <p className="font-bold text-[#2C3E50]">
                          Rp {(program.target / 1000000).toFixed(0)}jt
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center text-gray-600">
                        <i className="ri-user-line mr-2"></i>
                        <span className="text-sm">{program.donors} Donatur</span>
                      </div>
                    </div>

                    <button 
                      onClick={() => handleDonateClick(program)}
                      className="w-full py-3 rounded-full font-semibold text-white transition-all hover:shadow-lg whitespace-nowrap"
                      style={{ backgroundColor: program.color }}
                    >
                      Donasi Sekarang
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#27AE60] to-[#229954]">
        <div className="max-w-4xl mx-auto text-center text-white">
          <div className="w-20 h-20 flex items-center justify-center bg-white/20 rounded-full mx-auto mb-6 backdrop-blur-sm">
            <i className="ri-question-line text-4xl"></i>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Butuh Bantuan?</h2>
          <p className="text-xl mb-8 text-white/90">
            Tim kami siap membantu Anda untuk proses donasi
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer" className="flex items-center bg-white/20 backdrop-blur-sm px-8 py-4 rounded-full hover:bg-white/30 transition-all whitespace-nowrap text-lg font-semibold">
              <i className="ri-whatsapp-line mr-3 text-2xl"></i>
              Hubungi via WhatsApp
            </a>
            <a href="tel:+622112345678" className="flex items-center bg-white/20 backdrop-blur-sm px-8 py-4 rounded-full hover:bg-white/30 transition-all whitespace-nowrap text-lg font-semibold">
              <i className="ri-phone-line mr-3 text-2xl"></i>
              (021) 1234-5678
            </a>
          </div>
        </div>
      </div>

      {showDonationForm && selectedProgram && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full my-8 shadow-2xl">
            <div className="relative p-8 border-b border-gray-200">
              <button
                onClick={() => setShowDonationForm(false)}
                className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center bg-gray-100 rounded-full hover:bg-gray-200 transition-all"
              >
                <i className="ri-close-line text-xl text-gray-600"></i>
              </button>
              <div className="w-16 h-16 flex items-center justify-center rounded-2xl mb-4" style={{ backgroundColor: `${selectedProgram.color}20` }}>
                <i className={`${selectedProgram.icon} text-3xl`} style={{ color: selectedProgram.color }}></i>
              </div>
              <h2 className="text-3xl font-bold text-[#2C3E50] mb-2">Form Donasi</h2>
              <p className="text-gray-600">{selectedProgram.title}</p>
            </div>

            <form id="donasi-form" data-readdy-form onSubmit={handleSubmit} className="p-8">
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-[#2C3E50] mb-2">
                    Nama Lengkap <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[#27AE60] focus:outline-none text-base"
                    placeholder="Masukkan nama lengkap"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#2C3E50] mb-2">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[#27AE60] focus:outline-none text-base"
                    placeholder="email@example.com"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#2C3E50] mb-2">
                    Nomor Telepon <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[#27AE60] focus:outline-none text-base"
                    placeholder="08xxxxxxxxxx"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#2C3E50] mb-2">
                    Jumlah Donasi <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    name="amount"
                    value={formData.amount}
                    onChange={(e) => setFormData({...formData, amount: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[#27AE60] focus:outline-none text-base"
                    placeholder="Minimal Rp 10.000"
                    min="10000"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#2C3E50] mb-2">
                    Pesan / Doa (Opsional)
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={(e) => {
                      if (e.target.value.length <= 500) {
                        setFormData({...formData, message: e.target.value});
                      }
                    }}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[#27AE60] focus:outline-none resize-none text-base"
                    rows={4}
                    placeholder="Tulis pesan atau doa Anda..."
                    maxLength={500}
                  ></textarea>
                  <p className="text-sm text-gray-500 mt-1">{formData.message.length}/500 karakter</p>
                </div>

                {submitStatus === 'success' && (
                  <div className="bg-green-50 border-2 border-green-500 rounded-xl p-4 flex items-center">
                    <i className="ri-checkbox-circle-fill text-2xl text-green-500 mr-3"></i>
                    <div>
                      <p className="font-semibold text-green-700">Terima kasih atas donasi Anda!</p>
                      <p className="text-sm text-green-600">Tim kami akan segera menghubungi Anda untuk konfirmasi pembayaran.</p>
                    </div>
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div className="bg-red-50 border-2 border-red-500 rounded-xl p-4 flex items-center">
                    <i className="ri-error-warning-fill text-2xl text-red-500 mr-3"></i>
                    <div>
                      <p className="font-semibold text-red-700">Terjadi kesalahan!</p>
                      <p className="text-sm text-red-600">Silakan coba lagi atau hubungi admin.</p>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-full font-semibold text-white transition-all hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap text-lg"
                  style={{ backgroundColor: selectedProgram.color }}
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center">
                      <i className="ri-loader-4-line animate-spin mr-2 text-xl"></i>
                      Mengirim...
                    </span>
                  ) : (
                    'Kirim Donasi'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
