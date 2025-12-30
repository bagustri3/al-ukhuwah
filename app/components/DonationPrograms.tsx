'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function DonationPrograms() {
  const [showTooltip, setShowTooltip] = useState<number | null>(null);
  const [hoveredProgress, setHoveredProgress] = useState<number | null>(null);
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

  const programs = [
    {
      id: 1,
      category: 'Wakaf',
      title: 'Pembangunan Menara Masjid',
      description: 'Bantu kami membangun menara masjid yang megah untuk memperluas kapasitas jamaah dan mempercantik arsitektur masjid.',
      target: 500000000,
      collected: 342500000,
      donors: 1247,
      daysLeft: 45,
      image: 'https://readdy.ai/api/search-image?query=Modern%20elegant%20mosque%20minaret%20tower%20construction%20with%20Islamic%20architectural%20design%20featuring%20golden%20dome%20and%20intricate%20geometric%20patterns%20against%20clear%20blue%20sky%20with%20construction%20progress%20visible%20showing%20development%20and%20growth&width=800&height=600&seq=wakaf001&orientation=landscape',
      icon: 'ri-building-line',
      color: '#C6A87C'
    },
    {
      id: 2,
      category: 'Infaq',
      title: 'Program Nasi Jumat Gratis',
      description: 'Sediakan makanan bergizi untuk jamaah yang hadir sholat Jumat, terutama untuk kaum dhuafa dan pekerja sekitar masjid.',
      target: 15000000,
      collected: 12800000,
      donors: 456,
      daysLeft: 7,
      image: 'https://readdy.ai/api/search-image?query=Warm%20community%20meal%20distribution%20scene%20with%20volunteers%20serving%20nutritious%20food%20in%20clean%20containers%20to%20grateful%20people%20in%20mosque%20setting%20showing%20charity%20and%20compassion%20with%20simple%20clean%20background%20emphasizing%20community%20care&width=800&height=600&seq=infaq001&orientation=landscape',
      icon: 'ri-restaurant-line',
      color: '#27AE60'
    },
    {
      id: 3,
      category: 'Sedekah',
      title: 'Santunan Anak Yatim',
      description: 'Berikan santunan bulanan untuk 50 anak yatim di sekitar masjid meliputi biaya pendidikan, kesehatan, dan kebutuhan sehari-hari.',
      target: 25000000,
      collected: 18750000,
      donors: 623,
      daysLeft: 15,
      image: 'https://readdy.ai/api/search-image?query=Happy%20smiling%20children%20receiving%20educational%20support%20and%20care%20in%20bright%20clean%20learning%20environment%20with%20books%20and%20school%20supplies%20showing%20hope%20and%20gratitude%20with%20simple%20warm%20background%20emphasizing%20education%20and%20care&width=800&height=600&seq=sedekah001&orientation=landscape',
      icon: 'ri-heart-line',
      color: '#E74C3C'
    },
    {
      id: 4,
      category: 'Wakaf',
      title: 'Pembebasan Tanah Masjid',
      description: 'Wakaf tanah untuk memperluas area parkir dan taman masjid agar lebih nyaman bagi jamaah yang datang.',
      target: 750000000,
      collected: 425000000,
      donors: 892,
      daysLeft: 60,
      image: 'https://readdy.ai/api/search-image?query=Spacious%20green%20land%20area%20next%20to%20beautiful%20mosque%20with%20planned%20parking%20space%20and%20garden%20layout%20showing%20peaceful%20landscape%20with%20trees%20and%20open%20space%20for%20community%20development%20with%20clean%20simple%20background&width=800&height=600&seq=wakaf002&orientation=landscape',
      icon: 'ri-landscape-line',
      color: '#C6A87C'
    },
    {
      id: 5,
      category: 'Infaq',
      title: 'Operasional Masjid Bulanan',
      description: 'Bantu biaya operasional masjid termasuk listrik, air, kebersihan, dan gaji marbot untuk menjaga kenyamanan ibadah.',
      target: 20000000,
      collected: 16500000,
      donors: 734,
      daysLeft: 10,
      image: 'https://readdy.ai/api/search-image?query=Clean%20well-maintained%20mosque%20interior%20with%20sparkling%20floors%20organized%20prayer%20rugs%20and%20proper%20lighting%20showing%20excellent%20maintenance%20and%20care%20with%20janitor%20cleaning%20equipment%20visible%20emphasizing%20cleanliness%20and%20order&width=800&height=600&seq=infaq002&orientation=landscape',
      icon: 'ri-tools-line',
      color: '#27AE60'
    },
    {
      id: 6,
      category: 'Zakat',
      title: 'Zakat Fitrah & Maal',
      description: 'Salurkan zakat Anda melalui masjid untuk didistribusikan kepada mustahik yang berhak di sekitar lingkungan masjid.',
      target: 100000000,
      collected: 67500000,
      donors: 1523,
      daysLeft: 30,
      image: 'https://readdy.ai/api/search-image?query=Islamic%20charity%20distribution%20scene%20with%20organized%20packages%20of%20rice%20and%20essential%20goods%20being%20prepared%20for%20distribution%20to%20needy%20families%20showing%20systematic%20charity%20management%20with%20clean%20simple%20background%20emphasizing%20organization&width=800&height=600&seq=zakat001&orientation=landscape',
      icon: 'ri-hand-coin-line',
      color: '#3498DB'
    }
  ];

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

    // try {
    //   const formBody = new URLSearchParams();
    //   formBody.append('name', formData.name);
    //   formBody.append('email', formData.email);
    //   formBody.append('phone', formData.phone);
    //   formBody.append('amount', formData.amount);
    //   formBody.append('program', selectedProgram?.title || '');
    //   formBody.append('message', formData.message);

    //   const response = await fetch('https://readdy.ai/api/form/d5637eas3mmh6cm90mvg', {
    //     method: 'POST',
    //     headers: {
    //       'Content-Type': 'application/x-www-form-urlencoded',
    //     },
    //     body: formBody.toString()
    //   });

    //   if (response.ok) {
    //     setSubmitStatus('success');
    //     setFormData({
    //       name: '',
    //       email: '',
    //       phone: '',
    //       amount: '',
    //       message: ''
    //     });
    //     setTimeout(() => {
    //       handleCloseForm();
    //     }, 2000);
    //   } else {
    //     setSubmitStatus('error');
    //   }
    // } catch (error) {
    //   setSubmitStatus('error');
    // } finally {
    //   setIsSubmitting(false);
    // }
  };

  return (
    <section className="py-20 px-6" style={{ backgroundColor: '#F5F5F0' }}>
      <div id="donasi" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block bg-[#C6A87C]/10 px-6 py-2 rounded-full mb-4">
              <span className="text-[#C6A87C] font-semibold">💝 Filantropi</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-[#2C3E50] mb-4">
              Program Donasi
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Salurkan donasi Anda untuk berbagai program masjid. Setiap rupiah yang Anda berikan adalah investasi akhirat yang tak akan pernah sia-sia.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {programs.map((program) => (
              <div 
                key={program.id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group cursor-pointer"
              >
                <div className="relative h-56 overflow-hidden">
                  <img 
                    src={program.image}
                    alt={program.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span 
                      className="px-4 py-2 rounded-full text-white font-semibold text-sm shadow-lg"
                      style={{ backgroundColor: program.color }}
                    >
                      {program.category}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4 w-12 h-12 flex items-center justify-center bg-white rounded-full shadow-lg">
                    <i className={`${program.icon} text-2xl`} style={{ color: program.color }}></i>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#2C3E50] mb-3 group-hover:text-[#C6A87C] transition-colors">
                    {program.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {program.description}
                  </p>

                  <div className="mb-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-500">Terkumpul</span>
                      <span className="text-sm font-semibold text-[#2C3E50]">
                        {calculateProgress(program.collected, program.target).toFixed(1)}%
                      </span>
                    </div>
                    <div 
                      className="relative w-full bg-gray-200 rounded-full h-3 overflow-hidden cursor-pointer"
                      onMouseEnter={() => setHoveredProgress(program.id)}
                      onMouseLeave={() => setHoveredProgress(null)}
                    >
                      <div 
                        className="h-full rounded-full transition-all duration-500"
                        style={{ 
                          width: `${calculateProgress(program.collected, program.target)}%`,
                          backgroundColor: program.color
                        }}
                      ></div>
                      {hoveredProgress === program.id && (
                        <div className="absolute -top-20 left-1/2 transform -translate-x-1/2 bg-[#2C3E50] text-white px-4 py-3 rounded-lg shadow-xl z-10 whitespace-nowrap">
                          <div className="text-center">
                            <p className="text-xs text-gray-300 mb-1">Terkumpul</p>
                            <p className="font-bold text-sm mb-2">{formatCurrency(program.collected)}</p>
                            <p className="text-xs text-gray-300 mb-1">dari Target</p>
                            <p className="font-bold text-sm">{formatCurrency(program.target)}</p>
                          </div>
                          <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-[#2C3E50]"></div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
                    <div>
                      <p className="text-sm text-gray-500">Terkumpul</p>
                      <p className="text-lg font-bold text-[#2C3E50]">
                        {formatCurrency(program.collected)}
                      </p>
                    </div>
                    <div className="text-left md:text-right">
                      <p className="text-sm text-gray-500">Target</p>
                      <p className="text-lg font-bold text-gray-400">
                        {formatCurrency(program.target)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-200">
                    {/* <div className="flex items-center text-gray-600">
                      <i className="ri-group-line mr-2"></i>
                      <span className="text-sm">{program.donors} Donatur</span>
                    </div> */}
                    <div className="flex items-center text-gray-600">
                      <i className="ri-time-line mr-2"></i>
                      <span className="text-sm">{program.daysLeft} Hari Lagi</span>
                    </div>
                  </div>

                  <button 
                    onClick={() => handleDonateClick(program)}
                    className="w-full py-3 rounded-full font-semibold text-white transition-all hover:shadow-lg whitespace-nowrap" 
                    style={{ backgroundColor: '#C6A87C' }}
                  >
                    Donasi Sekarang
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-r from-[#2C3E50] to-[#1A2530] rounded-3xl p-8 md:p-12 text-center">
            <h3 className="text-3xl font-bold text-white mb-4">
              Transparansi Keuangan
            </h3>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Kami berkomitmen untuk transparansi penuh dalam pengelolaan dana. Lihat laporan keuangan lengkap kami setiap bulan.
            </p>
            <Link href="/laporan-keuangan" className='flex justify-center items-center'>
              <button className="flex flex-row gap-2 bg-[#C6A87C] text-white px-4 py-4 rounded-full hover:bg-[#B89968] transition-all font-semibold text-lg shadow-lg hover:shadow-xl whitespace-nowrap justify-center text-center mx-auto">
                <i className="ri-file-chart-line text-xl"></i>
                Lihat Laporan Keuangan
              </button>
            </Link>
          </div>
        </div>
      </div>

      {showDonationForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={handleCloseForm}>
          <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
              <h3 className="text-xl font-bold" style={{ color: '#2C5F2D' }}>Form Donasi</h3>
              <button onClick={handleCloseForm} className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 rounded-full transition-colors">
                <i className="ri-close-line text-2xl"></i>
              </button>
            </div>

            <div className="p-6">
              {selectedProgram && (
                <div className="mb-6 p-4 rounded-lg" style={{ backgroundColor: '#F5F5F0' }}>
                  <p className="text-sm text-gray-600 mb-1">Program Donasi:</p>
                  <p className="font-semibold" style={{ color: '#2C5F2D' }}>{selectedProgram.title}</p>
                </div>
              )}

              <form id="donation-form" data-readdy-form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: '#2C5F2D' }}>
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
                  <label className="block text-sm font-medium mb-2" style={{ color: '#2C5F2D' }}>
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 text-sm"
                    placeholder="contoh@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: '#2C5F2D' }}>
                    Nomor Telepon <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 text-sm"
                    placeholder="08xxxxxxxxxx"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: '#2C5F2D' }}>
                    Jumlah Donasi (Rp) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    name="amount"
                    value={formData.amount}
                    onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                    required
                    min="10000"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 text-sm"
                    placeholder="Minimal Rp 10.000"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: '#2C5F2D' }}>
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 text-sm resize-none"
                    placeholder="Tulis pesan atau doa Anda (maksimal 500 karakter)"
                  />
                  <p className="text-xs text-gray-500 mt-1 text-right">{formData.message.length}/500</p>
                </div>

                {submitStatus === 'success' && (
                  <div className="p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3">
                    <i className="ri-checkbox-circle-fill text-green-600 text-xl"></i>
                    <p className="text-sm text-green-800">Terima kasih! Donasi Anda berhasil dikirim.</p>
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
                  className="w-full py-3 rounded-full font-semibold text-white transition-all hover:shadow-lg whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{ backgroundColor: '#C6A87C' }}
                >
                  {isSubmitting ? 'Mengirim...' : 'Kirim Donasi'}
                </button>
              </form>

              <p className="text-xs text-gray-500 text-center mt-4">
                Tim kami akan menghubungi Anda untuk konfirmasi dan detail pembayaran
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
