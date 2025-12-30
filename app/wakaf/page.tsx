'use client';

import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function WakafPage() {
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
  const [submitStatus, setSubmitStatus] = useState<'success' | 'error' | null>(null);

  const wakafPrograms = [
    {
      id: 1,
      title: 'Pembangunan Menara Masjid',
      description: 'Bantu kami membangun menara masjid yang megah untuk memperluas kapasitas jamaah dan mempercantik arsitektur masjid dengan desain modern yang tetap mempertahankan nilai-nilai Islami.',
      target: 500000000,
      collected: 342500000,
      donors: 1247,
      daysLeft: 45,
      image: 'https://readdy.ai/api/search-image?query=Modern%20elegant%20mosque%20minaret%20tower%20construction%20with%20Islamic%20architectural%20design%20featuring%20golden%20dome%20and%20intricate%20geometric%20patterns%20against%20clear%20blue%20sky%20with%20construction%20progress%20visible%20showing%20development%20and%20growth%20with%20simple%20clean%20background&width=800&height=600&seq=wakaf101&orientation=landscape',
      benefits: [
        'Pahala jariyah yang mengalir terus menerus',
        'Nama donatur diabadikan di prasasti masjid',
        'Laporan progress pembangunan berkala',
        'Sertifikat wakaf resmi dari masjid'
      ]
    },
    {
      id: 2,
      title: 'Pembebasan Tanah Masjid',
      description: 'Wakaf tanah untuk memperluas area parkir dan taman masjid agar lebih nyaman bagi jamaah yang datang. Investasi akhirat yang tidak akan pernah terputus pahalanya.',
      target: 750000000,
      collected: 425000000,
      donors: 892,
      daysLeft: 60,
      image: 'https://readdy.ai/api/search-image?query=Spacious%20green%20land%20area%20next%20to%20beautiful%20mosque%20with%20planned%20parking%20space%20and%20garden%20layout%20showing%20peaceful%20landscape%20with%20trees%20and%20open%20space%20for%20community%20development%20with%20clean%20simple%20background%20emphasizing%20growth&width=800&height=600&seq=wakaf102&orientation=landscape',
      benefits: [
        'Pahala yang terus mengalir hingga akhirat',
        'Nama tercatat dalam buku wakaf masjid',
        'Dokumentasi lengkap sertifikat tanah',
        'Update perkembangan proyek rutin'
      ]
    },
    {
      id: 3,
      title: 'Renovasi Ruang Wudhu',
      description: 'Perbaikan dan perluasan fasilitas wudhu dengan sistem air bersih modern, lantai anti licin, dan ventilasi yang baik untuk kenyamanan jamaah.',
      target: 150000000,
      collected: 98000000,
      donors: 567,
      daysLeft: 30,
      image: 'https://readdy.ai/api/search-image?query=Clean%20modern%20mosque%20ablution%20area%20with%20flowing%20water%20taps%20organized%20washing%20stations%20white%20tiles%20and%20good%20ventilation%20showing%20hygiene%20and%20comfort%20for%20worshippers%20with%20simple%20clean%20background%20emphasizing%20cleanliness&width=800&height=600&seq=wakaf103&orientation=landscape',
      benefits: [
        'Pahala setiap jamaah yang berwudhu',
        'Fasilitas modern dan higienis',
        'Nama donatur di plakat khusus',
        'Dokumentasi before-after lengkap'
      ]
    },
    {
      id: 4,
      title: 'Perpustakaan Islami',
      description: 'Membangun perpustakaan dengan koleksi buku-buku Islam, Al-Quran, hadits, dan literatur keislaman untuk menambah wawasan jamaah dan generasi muda.',
      target: 200000000,
      collected: 145000000,
      donors: 734,
      daysLeft: 40,
      image: 'https://readdy.ai/api/search-image?query=Modern%20Islamic%20library%20interior%20with%20organized%20bookshelves%20filled%20with%20Islamic%20books%20Quran%20collections%20comfortable%20reading%20area%20and%20study%20tables%20showing%20knowledge%20and%20learning%20environment%20with%20simple%20clean%20background%20emphasizing%20education&width=800&height=600&seq=wakaf104&orientation=landscape',
      benefits: [
        'Pahala setiap orang yang membaca',
        'Nama di buku donatur perpustakaan',
        'Akses khusus untuk keluarga donatur',
        'Laporan koleksi buku berkala'
      ]
    }
  ];

  const handleDonateClick = (program: any) => {
    setSelectedProgram(program);
    setShowDonationForm(true);
    setSubmitStatus(null);
  };

  const handleCloseForm = () => {
    setShowDonationForm(false);
    setSelectedProgram(null);
    setFormData({
      name: '',
      email: '',
      phone: '',
      amount: '',
      message: ''
    });
    setSubmitStatus(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const formBody = new URLSearchParams();
      formBody.append('name', formData.name);
      formBody.append('email', formData.email);
      formBody.append('phone', formData.phone);
      formBody.append('amount', formData.amount);
      formBody.append('program', `Wakaf - ${selectedProgram?.title || ''}`);
      formBody.append('message', formData.message);

      const response = await fetch('https://readdy.ai/api/form/d5637eas3mmh6cm90mvg', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formBody.toString()
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({
          name: '',
          email: '',
          phone: '',
          amount: '',
          message: ''
        });
        setTimeout(() => {
          handleCloseForm();
        }, 2000);
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const calculateProgress = (collected: number, target: number) => {
    return Math.min((collected / target) * 100, 100);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const wakafSchema = {
    '@context': 'https://schema.org',
    '@type': 'DonateAction',
    name: 'Program Wakaf Masjid Al-Ukhuwah',
    description: 'Investasi akhirat yang tidak akan pernah terputus pahalanya melalui program wakaf masjid',
    url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com'}/wakaf`,
    recipient: {
      '@type': 'Mosque',
      name: 'Masjid Al-Ukhuwah'
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(wakafSchema),
        }}
      />
      <div className="min-h-screen bg-white">
        <Navbar />
        
        <div className="pt-20">
          <div className="relative h-[500px] bg-gradient-to-br from-[#2C3E50] to-[#1A2530] overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{
                backgroundImage: 'url(https://readdy.ai/api/search-image?query=Beautiful%20Islamic%20geometric%20patterns%20and%20arabesque%20designs%20in%20gold%20color%20showing%20intricate%20traditional%20Islamic%20art%20motifs%20with%20symmetrical%20mandala%20patterns%20creating%20elegant%20decorative%20background%20for%20mosque%20website&width=1920&height=500&seq=wakafbg001&orientation=landscape)',
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}></div>
            </div>
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
              <div className="text-white max-w-3xl">
                <div className="inline-block bg-[#C6A87C] px-6 py-2 rounded-full mb-6">
                  <span className="font-semibold">💎 Wakaf</span>
                </div>
                <h1 className="text-5xl md:text-6xl font-bold mb-6">
                  Program Wakaf Masjid
                </h1>
                <p className="text-xl text-gray-300 mb-8">
                  Investasi akhirat yang tidak akan pernah terputus pahalanya. Wakaf adalah sedekah jariyah yang terus mengalir hingga akhirat.
                </p>
                <div className="flex flex-wrap gap-4">
                  <div className="bg-white/10 backdrop-blur-sm px-6 py-4 rounded-xl">
                    <p className="text-sm text-gray-300 mb-1">Total Wakaf Terkumpul</p>
                    <p className="text-2xl font-bold">{formatCurrency(1010500000)}</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm px-6 py-4 rounded-xl">
                    <p className="text-sm text-gray-300 mb-1">Total Wakif</p>
                    <p className="text-2xl font-bold">3,440 Orang</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="mb-16">
              <h2 className="text-4xl font-bold text-[#2C3E50] mb-6 text-center">
                Mengapa Wakaf Penting?
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-gradient-to-br from-[#C6A87C]/10 to-white p-8 rounded-2xl border border-[#C6A87C]/20">
                  <div className="w-16 h-16 flex items-center justify-center bg-[#C6A87C] rounded-full mb-6">
                    <i className="ri-infinity-line text-3xl text-white"></i>
                  </div>
                  <h3 className="text-xl font-bold text-[#2C3E50] mb-3">Pahala Jariyah</h3>
                  <p className="text-gray-600">
                    Pahala yang terus mengalir meskipun kita telah meninggal dunia. Investasi terbaik untuk akhirat.
                  </p>
                </div>
                <div className="bg-gradient-to-br from-[#C6A87C]/10 to-white p-8 rounded-2xl border border-[#C6A87C]/20">
                  <div className="w-16 h-16 flex items-center justify-center bg-[#C6A87C] rounded-full mb-6">
                    <i className="ri-community-line text-3xl text-white"></i>
                  </div>
                  <h3 className="text-xl font-bold text-[#2C3E50] mb-3">Manfaat Umum</h3>
                  <p className="text-gray-600">
                    Memberikan manfaat kepada banyak orang dan generasi mendatang untuk beribadah dengan nyaman.
                  </p>
                </div>
                <div className="bg-gradient-to-br from-[#C6A87C]/10 to-white p-8 rounded-2xl border border-[#C6A87C]/20">
                  <div className="w-16 h-16 flex items-center justify-center bg-[#C6A87C] rounded-full mb-6">
                    <i className="ri-shield-check-line text-3xl text-white"></i>
                  </div>
                  <h3 className="text-xl font-bold text-[#2C3E50] mb-3">Amanah & Transparan</h3>
                  <p className="text-gray-600">
                    Pengelolaan wakaf yang profesional, amanah, dan transparan dengan laporan berkala.
                  </p>
                </div>
              </div>
            </div>

            <div className="mb-16">
              <h2 className="text-4xl font-bold text-[#2C3E50] mb-12 text-center">
                Program Wakaf Tersedia
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {wakafPrograms.map((program) => (
                  <div 
                    key={program.id}
                    className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group"
                  >
                    <div className="relative h-64 overflow-hidden">
                      <img 
                        src={program.image}
                        alt={program.title}
                        className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-2xl font-bold text-white mb-2">
                          {program.title}
                        </h3>
                      </div>
                    </div>

                    <div className="p-6">
                      <p className="text-gray-600 mb-6">
                        {program.description}
                      </p>

                      <div className="mb-6">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm text-gray-500">Progress</span>
                          <span className="text-sm font-semibold text-[#2C3E50]">
                            {calculateProgress(program.collected, program.target).toFixed(1)}%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                          <div 
                            className="h-full bg-[#C6A87C] rounded-full transition-all duration-500"
                            style={{ width: `${calculateProgress(program.collected, program.target)}%` }}
                          ></div>
                        </div>
                      </div>

                      <div className="flex justify-between items-center mb-6">
                        <div>
                          <p className="text-sm text-gray-500">Terkumpul</p>
                          <p className="text-lg font-bold text-[#2C3E50]">
                            {formatCurrency(program.collected)}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-500">Target</p>
                          <p className="text-lg font-bold text-gray-400">
                            {formatCurrency(program.target)}
                          </p>
                        </div>
                      </div>

                      <div className="bg-[#C6A87C]/10 rounded-xl p-4 mb-6">
                        <p className="text-sm font-semibold text-[#2C3E50] mb-3">Keuntungan Wakaf:</p>
                        <ul className="space-y-2">
                          {program.benefits.map((benefit, index) => (
                            <li key={index} className="flex items-start text-sm text-gray-600">
                              <i className="ri-check-line text-[#C6A87C] mr-2 mt-0.5"></i>
                              {benefit}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-200">
                        <div className="flex items-center text-gray-600">
                          <i className="ri-group-line mr-2"></i>
                          <span className="text-sm">{program.donors} Wakif</span>
                        </div>
                        <div className="flex items-center text-gray-600">
                          <i className="ri-time-line mr-2"></i>
                          <span className="text-sm">{program.daysLeft} Hari Lagi</span>
                        </div>
                      </div>

                      <button 
                        onClick={() => handleDonateClick(program)}
                        className="w-full bg-[#C6A87C] text-white py-3 rounded-full font-semibold hover:bg-[#B89968] transition-all hover:shadow-lg whitespace-nowrap"
                      >
                        Wakaf Sekarang
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#2C3E50] to-[#1A2530] rounded-3xl p-8 md:p-12 text-white">
              <div className="max-w-3xl mx-auto text-center">
                <i className="ri-book-open-line text-5xl text-[#C6A87C] mb-6"></i>
                <h3 className="text-3xl font-bold mb-4">Dalil Wakaf</h3>
                <p className="text-xl text-gray-300 mb-6 italic">
                  "Apabila seorang manusia meninggal dunia, maka terputuslah amalnya kecuali tiga perkara: sedekah jariyah, ilmu yang bermanfaat, dan anak saleh yang mendoakan orang tuanya."
                </p>
                <p className="text-[#C6A87C] font-semibold">
                  (HR. Muslim)
                </p>
              </div>
            </div>
          </div>
        </div>

        <Footer />

        {showDonationForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={handleCloseForm}>
            <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
                <h3 className="text-xl font-bold text-[#2C3E50]">Form Wakaf</h3>
                <button onClick={handleCloseForm} className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 rounded-full transition-colors">
                  <i className="ri-close-line text-2xl"></i>
                </button>
              </div>

              <div className="p-6">
                {selectedProgram && (
                  <div className="mb-6 p-4 rounded-lg bg-[#C6A87C]/10">
                    <p className="text-sm text-gray-600 mb-1">Program Wakaf:</p>
                    <p className="font-semibold text-[#2C3E50]">{selectedProgram.title}</p>
                  </div>
                )}

                <form id="wakaf-form" data-readdy-form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-[#2C3E50]">
                      Nama Lengkap <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C6A87C] text-sm"
                      placeholder="Masukkan nama lengkap"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-[#2C3E50]">
                      Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C6A87C] text-sm"
                      placeholder="contoh@email.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-[#2C3E50]">
                      Nomor Telepon <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C6A87C] text-sm"
                      placeholder="08xxxxxxxxxx"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-[#2C3E50]">
                      Jumlah Wakaf (Rp) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      name="amount"
                      value={formData.amount}
                      onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                      required
                      min="100000"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C6A87C] text-sm"
                      placeholder="Minimal Rp 100.000"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-[#2C3E50]">
                      Pesan (Opsional)
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={(e) => {
                        if (e.target.value.length <= 500) {
                          setFormData({ ...formData, message: e.target.value });
                        }
                      }}
                      maxLength={500}
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C6A87C] text-sm resize-none"
                      placeholder="Tulis pesan atau doa Anda (maksimal 500 karakter)"
                    />
                    <p className="text-xs text-gray-500 mt-1 text-right">{formData.message.length}/500</p>
                  </div>

                  {submitStatus === 'success' && (
                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3">
                      <i className="ri-checkbox-circle-fill text-green-600 text-xl"></i>
                      <p className="text-sm text-green-800">Terima kasih! Wakaf Anda berhasil dikirim.</p>
                    </div>
                  )}

                  {submitStatus === 'error' && (
                    <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3">
                      <i className="ri-error-warning-fill text-red-600 text-xl"></i>
                      <p className="text-sm text-red-800">Terjadi kesalahan. Silakan coba lagi.</p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#C6A87C] text-white py-3 rounded-full font-semibold hover:bg-[#B89968] transition-all hover:shadow-lg whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Mengirim...' : 'Kirim Wakaf'}
                  </button>
                </form>

                <p className="text-xs text-gray-500 text-center mt-4">
                  Tim kami akan menghubungi Anda untuk konfirmasi dan detail pembayaran
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
