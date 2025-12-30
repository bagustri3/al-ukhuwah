'use client';

import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function JadwalKajian() {
  const [selectedDay, setSelectedDay] = useState('all');
  const [showRegistrationForm, setShowRegistrationForm] = useState(false);
  const [selectedKajian, setSelectedKajian] = useState<any>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    participants: '1'
  });
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const kajianSchedule = [
    {
      id: 1,
      title: 'Tafsir Al-Quran Juz 30',
      ustadz: 'Ustadz Dr. Ahmad Fauzi, Lc., MA',
      day: 'Senin',
      time: '19:30 - 21:00 WIB',
      location: 'Ruang Utama Masjid',
      description: 'Kajian mendalam tentang tafsir juz 30 dengan metode tematik dan kontekstual',
      image: 'https://readdy.ai/api/search-image?query=Islamic%20scholar%20teaching%20Quran%20tafsir%20in%20modern%20mosque%20interior%20with%20students%20listening%20attentively%20warm%20lighting%20peaceful%20atmosphere%20traditional%20Islamic%20calligraphy%20on%20walls%20wooden%20furniture%20comfortable%20seating%20arrangement&width=400&height=300&seq=kajian1&orientation=landscape',
      capacity: 50,
      registered: 32
    },
    {
      id: 2,
      title: 'Fiqih Muamalah Kontemporer',
      ustadz: 'Ustadz Prof. Muhammad Hasan, MA',
      day: 'Selasa',
      time: '20:00 - 21:30 WIB',
      location: 'Aula Lantai 2',
      description: 'Membahas hukum-hukum transaksi modern dalam perspektif Islam',
      image: 'https://readdy.ai/api/search-image?query=Modern%20Islamic%20lecture%20hall%20with%20professional%20ustadz%20teaching%20contemporary%20fiqh%20topics%20whiteboard%20presentation%20students%20taking%20notes%20bright%20clean%20environment%20Islamic%20decorations%20professional%20setting&width=400&height=300&seq=kajian2&orientation=landscape',
      capacity: 40,
      registered: 28
    },
    {
      id: 3,
      title: 'Sirah Nabawiyah',
      ustadz: 'Ustadz Drs. Abdullah Rahman',
      day: 'Rabu',
      time: '19:00 - 20:30 WIB',
      location: 'Ruang Utama Masjid',
      description: 'Mempelajari perjalanan hidup Rasulullah SAW dan pelajaran yang dapat diambil',
      image: 'https://readdy.ai/api/search-image?query=Islamic%20history%20lesson%20about%20Prophet%20Muhammad%20life%20story%20traditional%20mosque%20setting%20elderly%20wise%20ustadz%20teaching%20engaged%20audience%20historical%20Islamic%20art%20displays%20warm%20ambient%20lighting%20spiritual%20atmosphere&width=400&height=300&seq=kajian3&orientation=landscape',
      capacity: 60,
      registered: 45
    },
    {
      id: 4,
      title: 'Kajian Kitab Riyadhus Shalihin',
      ustadz: 'Ustadz H. Ibrahim Khalil, Lc',
      day: 'Kamis',
      time: '19:30 - 21:00 WIB',
      location: 'Ruang Kajian',
      description: 'Mengkaji hadits-hadits pilihan dari kitab Riyadhus Shalihin',
      image: 'https://readdy.ai/api/search-image?query=Traditional%20Islamic%20book%20study%20session%20ustadz%20reading%20from%20classical%20Islamic%20text%20Riyadhus%20Shalihin%20book%20visible%20students%20in%20circle%20formation%20traditional%20mosque%20interior%20peaceful%20learning%20environment&width=400&height=300&seq=kajian4&orientation=landscape',
      capacity: 35,
      registered: 30
    },
    {
      id: 5,
      title: 'Tarbiyatul Aulad (Pendidikan Anak)',
      ustadz: 'Ustadzah Dr. Fatimah Azzahra, MA',
      day: 'Jumat',
      time: '09:00 - 11:00 WIB',
      location: 'Aula Lantai 2',
      description: 'Kajian khusus untuk orang tua tentang pendidikan anak dalam Islam',
      image: 'https://readdy.ai/api/search-image?query=Female%20Islamic%20teacher%20ustadzah%20teaching%20parenting%20class%20to%20mothers%20about%20Islamic%20child%20education%20bright%20welcoming%20room%20comfortable%20seating%20mothers%20listening%20attentively%20modern%20Islamic%20educational%20setting&width=400&height=300&seq=kajian5&orientation=landscape',
      capacity: 45,
      registered: 38
    },
    {
      id: 6,
      title: 'Kajian Akidah Ahlussunnah',
      ustadz: 'Ustadz Dr. Yusuf Mansur, Lc., MA',
      day: 'Sabtu',
      time: '16:00 - 17:30 WIB',
      location: 'Ruang Utama Masjid',
      description: 'Membahas aqidah yang benar sesuai manhaj salafush shalih',
      image: 'https://readdy.ai/api/search-image?query=Islamic%20theology%20lecture%20about%20aqidah%20professional%20ustadz%20with%20microphone%20large%20audience%20in%20mosque%20main%20hall%20Islamic%20calligraphy%20background%20serious%20learning%20atmosphere%20afternoon%20lighting&width=400&height=300&seq=kajian6&orientation=landscape',
      capacity: 80,
      registered: 62
    },
    {
      id: 7,
      title: 'Tahsin & Tahfidz Al-Quran',
      ustadz: 'Ustadz Hafidz Abdul Aziz, Lc',
      day: 'Sabtu',
      time: '08:00 - 10:00 WIB',
      location: 'Ruang Tahfidz',
      description: 'Program perbaikan bacaan dan hafalan Al-Quran dengan metode talaqqi',
      image: 'https://readdy.ai/api/search-image?query=Quran%20memorization%20class%20tahfidz%20students%20reciting%20with%20teacher%20individual%20attention%20peaceful%20mosque%20room%20morning%20light%20students%20holding%20mushaf%20focused%20learning%20environment&width=400&height=300&seq=kajian7&orientation=landscape',
      capacity: 25,
      registered: 22
    },
    {
      id: 8,
      title: 'Kajian Keluarga Sakinah',
      ustadz: 'Ustadz & Ustadzah Tim Konseling',
      day: 'Minggu',
      time: '10:00 - 12:00 WIB',
      location: 'Aula Lantai 2',
      description: 'Kajian bersama pasangan suami istri tentang membangun keluarga islami',
      image: 'https://readdy.ai/api/search-image?query=Islamic%20family%20counseling%20session%20couples%20attending%20marriage%20class%20in%20mosque%20comfortable%20seating%20arrangement%20male%20and%20female%20teachers%20warm%20welcoming%20atmosphere%20modern%20Islamic%20family%20education%20setting&width=400&height=300&seq=kajian8&orientation=landscape',
      capacity: 30,
      registered: 24
    }
  ];

  const days = ['all', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];

  const filteredKajian = selectedDay === 'all' 
    ? kajianSchedule 
    : kajianSchedule.filter(k => k.day === selectedDay);

  const handleRegister = (kajian: any) => {
    setSelectedKajian(kajian);
    setShowRegistrationForm(true);
    setSubmitStatus('idle');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const formBody = new URLSearchParams({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        participants: formData.participants,
        kajian: selectedKajian.title,
        day: selectedKajian.day,
        time: selectedKajian.time
      }).toString();

      const response = await fetch('https://readdy.ai/api/public/form/submit/kajian-registration', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formBody
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', phone: '', participants: '1' });
        setTimeout(() => {
          setShowRegistrationForm(false);
          setSubmitStatus('idle');
        }, 2000);
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    }
  };

  const eventSeriesSchema = {
    '@context': 'https://schema.org',
    '@type': 'EventSeries',
    name: 'Jadwal Kajian Rutin Masjid Al-Ukhuwah',
    description: 'Kajian Islam rutin setiap hari dengan berbagai tema dan ustadz terpercaya',
    url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com'}/jadwal-kajian`,
    organizer: {
      '@type': 'Mosque',
      name: 'Masjid Al-Ukhuwah'
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(eventSeriesSchema),
        }}
      />
      <div className="min-h-screen bg-white">
        <Navbar />
        
        <div className="pt-20">
          <div 
            className="relative h-[400px] flex items-center justify-center"
            style={{
              backgroundImage: 'url(https://readdy.ai/api/search-image?query=Beautiful%20modern%20mosque%20interior%20with%20Islamic%20scholars%20teaching%20large%20congregation%20peaceful%20learning%20atmosphere%20warm%20golden%20lighting%20traditional%20Islamic%20architecture%20ornate%20decorations%20students%20sitting%20on%20carpet%20attentive%20audience&width=1920&height=400&seq=kajianherobg&orientation=landscape)',
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50"></div>
            <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
              <h1 className="text-5xl font-bold mb-4">Jadwal Kajian Rutin</h1>
              <p className="text-xl mb-6">Tingkatkan ilmu agama dengan mengikuti kajian-kajian berkualitas bersama para ustadz terpercaya</p>
              <div className="flex items-center justify-center gap-2 text-lg">
                <i className="ri-calendar-line text-2xl"></i>
                <span>Kajian Rutin Setiap Hari</span>
              </div>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-4 py-16">
            <div className="mb-12">
              <div className="flex flex-wrap gap-3 justify-center">
                {days.map(day => (
                  <button
                    key={day}
                    onClick={() => setSelectedDay(day)}
                    className={`px-6 py-3 rounded-full font-semibold transition-all whitespace-nowrap ${
                      selectedDay === day
                        ? 'bg-[#2C5F2D] text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {day === 'all' ? 'Semua Hari' : day}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {filteredKajian.map(kajian => {
                const percentage = Math.round((kajian.registered / kajian.capacity) * 100);
                const isAlmostFull = percentage >= 80;
                
                return (
                  <div key={kajian.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all">
                    <div className="relative h-64">
                      <img 
                        src={kajian.image} 
                        alt={kajian.title}
                        className="w-full h-full object-cover object-top"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="bg-[#2C5F2D] text-white px-4 py-2 rounded-full font-semibold text-sm">
                          {kajian.day}
                        </span>
                      </div>
                      {isAlmostFull && (
                        <div className="absolute top-4 right-4">
                          <span className="bg-red-500 text-white px-4 py-2 rounded-full font-semibold text-sm">
                            Hampir Penuh
                          </span>
                        </div>
                      )}
                    </div>
                    
                    <div className="p-6">
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">{kajian.title}</h3>
                      
                      <div className="space-y-3 mb-4">
                        <div className="flex items-center gap-3 text-gray-700">
                          <div className="w-6 h-6 flex items-center justify-center">
                            <i className="ri-user-line text-xl"></i>
                          </div>
                          <span className="font-medium">{kajian.ustadz}</span>
                        </div>
                        
                        <div className="flex items-center gap-3 text-gray-700">
                          <div className="w-6 h-6 flex items-center justify-center">
                            <i className="ri-time-line text-xl"></i>
                          </div>
                          <span>{kajian.time}</span>
                        </div>
                        
                        <div className="flex items-center gap-3 text-gray-700">
                          <div className="w-6 h-6 flex items-center justify-center">
                            <i className="ri-map-pin-line text-xl"></i>
                          </div>
                          <span>{kajian.location}</span>
                        </div>
                      </div>
                      
                      <p className="text-gray-600 mb-4 leading-relaxed">{kajian.description}</p>
                      
                      <div className="mb-4">
                        <div className="flex justify-between text-sm text-gray-600 mb-2">
                          <span>Pendaftar: {kajian.registered}/{kajian.capacity}</span>
                          <span>{percentage}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                          <div 
                            className={`h-full rounded-full transition-all ${
                              isAlmostFull ? 'bg-red-500' : 'bg-[#2C5F2D]'
                            }`}
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                      </div>
                      
                      <button
                        onClick={() => handleRegister(kajian)}
                        disabled={kajian.registered >= kajian.capacity}
                        className={`w-full py-3 rounded-full font-semibold transition-all whitespace-nowrap ${
                          kajian.registered >= kajian.capacity
                            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                            : 'bg-[#2C5F2D] text-white hover:bg-[#234d24] hover:shadow-lg'
                        }`}
                      >
                        {kajian.registered >= kajian.capacity ? 'Kuota Penuh' : 'Daftar Sekarang'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-16 bg-gradient-to-br from-[#2C5F2D] to-[#1a3a1b] rounded-3xl p-12 text-white text-center">
              <div className="w-20 h-20 flex items-center justify-center mx-auto mb-6">
                <i className="ri-information-line text-6xl"></i>
              </div>
              <h2 className="text-3xl font-bold mb-4">Informasi Penting</h2>
              <div className="max-w-3xl mx-auto space-y-4 text-lg">
                <p>• Pendaftaran kajian gratis dan terbuka untuk umum</p>
                <p>• Harap datang 15 menit sebelum kajian dimulai</p>
                <p>• Berpakaian sopan dan menutup aurat</p>
                <p>• Untuk kajian khusus ikhwan/akhwat, harap perhatikan keterangan</p>
                <p>• Konfirmasi kehadiran akan dikirim via WhatsApp</p>
              </div>
            </div>
          </div>
        </div>

        {showRegistrationForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl max-w-md w-full max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-[#2C5F2D] text-white p-6 rounded-t-3xl">
                <div className="flex justify-between items-center">
                  <h3 className="text-2xl font-bold">Daftar Kajian</h3>
                  <button
                    onClick={() => setShowRegistrationForm(false)}
                    className="w-8 h-8 flex items-center justify-center hover:bg-white/20 rounded-full transition-all"
                  >
                    <i className="ri-close-line text-2xl"></i>
                  </button>
                </div>
                {selectedKajian && (
                  <div className="mt-4 text-sm space-y-1">
                    <p className="font-semibold text-lg">{selectedKajian.title}</p>
                    <p>{selectedKajian.day}, {selectedKajian.time}</p>
                    <p>{selectedKajian.ustadz}</p>
                  </div>
                )}
              </div>

              <form id="kajian-registration-form" onSubmit={handleSubmit} className="p-6 space-y-4" data-readdy-form>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Nama Lengkap *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2C5F2D]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2C5F2D]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Nomor WhatsApp *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2C5F2D]"
                    placeholder="08xxxxxxxxxx"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Jumlah Peserta *</label>
                  <input
                    type="number"
                    name="participants"
                    value={formData.participants}
                    onChange={(e) => setFormData({...formData, participants: e.target.value})}
                    min="1"
                    max="5"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2C5F2D]"
                    required
                  />
                  <p className="text-sm text-gray-500 mt-1">Maksimal 5 orang per pendaftaran</p>
                </div>

                {submitStatus === 'success' && (
                  <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-xl">
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 flex items-center justify-center">
                        <i className="ri-checkbox-circle-fill text-xl"></i>
                      </div>
                      <span className="font-semibold">Pendaftaran berhasil! Konfirmasi akan dikirim via WhatsApp.</span>
                    </div>
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-xl">
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 flex items-center justify-center">
                        <i className="ri-error-warning-fill text-xl"></i>
                      </div>
                      <span className="font-semibold">Terjadi kesalahan. Silakan coba lagi.</span>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full bg-[#2C5F2D] text-white py-4 rounded-xl font-semibold hover:bg-[#234d24] transition-all whitespace-nowrap"
                >
                  Kirim Pendaftaran
                </button>
              </form>
            </div>
          </div>
        )}

        <Footer />
      </div>
    </>
  );
}
