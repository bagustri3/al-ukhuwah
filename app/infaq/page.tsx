'use client';

import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function InfaqPage() {
  const [showDonationForm, setShowDonationForm] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<any>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    amount: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'success' | 'error' | null>(null);

  const infaqCategories = [
    {
      id: 1,
      title: 'Infaq Operasional Masjid',
      description: 'Bantu biaya operasional harian masjid seperti listrik, air, kebersihan, dan perawatan rutin agar masjid tetap nyaman untuk beribadah.',
      icon: 'ri-building-line',
      color: '#C6A87C',
      monthlyNeed: 25000000,
      collected: 18500000,
      donors: 456
    },
    {
      id: 2,
      title: 'Infaq Pendidikan',
      description: 'Dukung program pendidikan Islam seperti TPA, kajian rutin, dan pelatihan dai untuk meningkatkan kualitas pendidikan umat.',
      icon: 'ri-book-open-line',
      color: '#3498DB',
      monthlyNeed: 15000000,
      collected: 12300000,
      donors: 342
    },
    {
      id: 3,
      title: 'Infaq Sosial',
      description: 'Membantu fakir miskin, anak yatim, dan kaum dhuafa di sekitar masjid dengan bantuan sembako dan kebutuhan pokok.',
      icon: 'ri-hand-heart-line',
      color: '#E74C3C',
      monthlyNeed: 20000000,
      collected: 16800000,
      donors: 523
    },
    {
      id: 4,
      title: 'Infaq Dakwah',
      description: 'Mendukung kegiatan dakwah dan syiar Islam melalui berbagai media dan acara untuk menyebarkan kebaikan.',
      icon: 'ri-megaphone-line',
      color: '#27AE60',
      monthlyNeed: 10000000,
      collected: 7500000,
      donors: 234
    },
    {
      id: 5,
      title: 'Infaq Kesehatan',
      description: 'Program kesehatan gratis untuk jamaah dan masyarakat sekitar termasuk khitan massal dan pengobatan gratis.',
      icon: 'ri-heart-pulse-line',
      color: '#9B59B6',
      monthlyNeed: 12000000,
      collected: 8900000,
      donors: 289
    },
    {
      id: 6,
      title: 'Infaq Ramadhan',
      description: 'Khusus untuk kegiatan Ramadhan seperti buka puasa bersama, santunan anak yatim, dan paket lebaran untuk dhuafa.',
      icon: 'ri-moon-line',
      color: '#F39C12',
      monthlyNeed: 30000000,
      collected: 22400000,
      donors: 678
    }
  ];

  const handleDonateClick = (category: any) => {
    setSelectedCategory(category);
    setShowDonationForm(true);
    setSubmitStatus(null);
  };

  const handleCloseForm = () => {
    setShowDonationForm(false);
    setSelectedCategory(null);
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
      formBody.append('category', `Infaq - ${selectedCategory?.title || ''}`);
      formBody.append('message', formData.message);

      const response = await fetch('https://readdy.ai/api/form/d5637eas3mmh6cm90n00', {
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

  const infaqSchema = {
    '@context': 'https://schema.org',
    '@type': 'DonateAction',
    name: 'Infaq untuk Kebaikan',
    description: 'Berinfaq di jalan Allah untuk berbagai program operasional, pendidikan, sosial, dan dakwah masjid',
    url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com'}/infaq`,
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
          __html: JSON.stringify(infaqSchema),
        }}
      />
      <div className="min-h-screen bg-white">
        <Navbar />
        
        <div className="pt-20">
          <div className="relative h-[500px] bg-gradient-to-br from-[#27AE60] to-[#1E8449] overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{
                backgroundImage: 'url(https://readdy.ai/api/search-image?query=Islamic%20charity%20and%20giving%20concept%20with%20hands%20offering%20help%20and%20support%20showing%20generosity%20and%20compassion%20with%20golden%20coins%20and%20light%20rays%20symbolizing%20blessings%20and%20rewards%20with%20simple%20clean%20background%20emphasizing%20kindness&width=1920&height=500&seq=infaqbg001&orientation=landscape)',
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}></div>
            </div>
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
              <div className="text-white max-w-3xl">
                <div className="inline-block bg-white/20 backdrop-blur-sm px-6 py-2 rounded-full mb-6">
                  <span className="font-semibold">🤲 Infaq</span>
                </div>
                <h1 className="text-5xl md:text-6xl font-bold mb-6">
                  Infaq untuk Kebaikan
                </h1>
                <p className="text-xl text-gray-100 mb-8">
                  Berinfaq di jalan Allah adalah investasi terbaik. Setiap rupiah yang Anda berikan akan menjadi pahala yang berlipat ganda.
                </p>
                <div className="flex flex-wrap gap-4">
                  <div className="bg-white/10 backdrop-blur-sm px-6 py-4 rounded-xl">
                    <p className="text-sm text-gray-100 mb-1">Infaq Bulan Ini</p>
                    <p className="text-2xl font-bold">{formatCurrency(86400000)}</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm px-6 py-4 rounded-xl">
                    <p className="text-sm text-gray-100 mb-1">Total Munfiq</p>
                    <p className="text-2xl font-bold">2,522 Orang</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="mb-16">
              <h2 className="text-4xl font-bold text-[#2C3E50] mb-6 text-center">
                Keutamaan Berinfaq
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="text-center p-6">
                  <div className="w-20 h-20 flex items-center justify-center bg-gradient-to-br from-[#27AE60] to-[#1E8449] rounded-full mx-auto mb-4">
                    <i className="ri-arrow-up-line text-4xl text-white"></i>
                  </div>
                  <h3 className="text-lg font-bold text-[#2C3E50] mb-2">Pahala Berlipat</h3>
                  <p className="text-sm text-gray-600">Allah melipatgandakan pahala hingga 700 kali lipat</p>
                </div>
                <div className="text-center p-6">
                  <div className="w-20 h-20 flex items-center justify-center bg-gradient-to-br from-[#3498DB] to-[#2980B9] rounded-full mx-auto mb-4">
                    <i className="ri-shield-check-line text-4xl text-white"></i>
                  </div>
                  <h3 className="text-lg font-bold text-[#2C3E50] mb-2">Perlindungan</h3>
                  <p className="text-sm text-gray-600">Infaq menolak bala dan melindungi dari musibah</p>
                </div>
                <div className="text-center p-6">
                  <div className="w-20 h-20 flex items-center justify-center bg-gradient-to-br from-[#E74C3C] to-[#C0392B] rounded-full mx-auto mb-4">
                    <i className="ri-heart-line text-4xl text-white"></i>
                  </div>
                  <h3 className="text-lg font-bold text-[#2C3E50] mb-2">Keberkahan</h3>
                  <p className="text-sm text-gray-600">Harta yang diinfaqkan akan diganti dengan yang lebih baik</p>
                </div>
                <div className="text-center p-6">
                  <div className="w-20 h-20 flex items-center justify-center bg-gradient-to-br from-[#F39C12] to-[#D68910] rounded-full mx-auto mb-4">
                    <i className="ri-hand-heart-line text-4xl text-white"></i>
                  </div>
                  <h3 className="text-lg font-bold text-[#2C3E50] mb-2">Mensucikan Harta</h3>
                  <p className="text-sm text-gray-600">Membersihkan harta dari hak orang lain</p>
                </div>
              </div>
            </div>

            <div className="mb-16">
              <h2 className="text-4xl font-bold text-[#2C3E50] mb-12 text-center">
                Kategori Infaq
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {infaqCategories.map((category) => (
                  <div 
                    key={category.id}
                    className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group border border-gray-100"
                  >
                    <div className="p-6">
                      <div 
                        className="w-16 h-16 flex items-center justify-center rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-300"
                        style={{ backgroundColor: `${category.color}20` }}
                      >
                        <i className={`${category.icon} text-3xl`} style={{ color: category.color }}></i>
                      </div>
                      
                      <h3 className="text-xl font-bold text-[#2C3E50] mb-3">
                        {category.title}
                      </h3>
                      
                      <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                        {category.description}
                      </p>

                      <div className="mb-4">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-xs text-gray-500">Kebutuhan Bulanan</span>
                          <span className="text-xs font-semibold" style={{ color: category.color }}>
                            {calculateProgress(category.collected, category.monthlyNeed).toFixed(0)}%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                          <div 
                            className="h-full rounded-full transition-all duration-500"
                            style={{ 
                              width: `${calculateProgress(category.collected, category.monthlyNeed)}%`,
                              backgroundColor: category.color
                            }}
                          ></div>
                        </div>
                      </div>

                      <div className="flex justify-between items-center mb-4 pb-4 border-b border-gray-200">
                        <div>
                          <p className="text-xs text-gray-500">Terkumpul</p>
                          <p className="text-sm font-bold text-[#2C3E50]">
                            {formatCurrency(category.collected)}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-gray-500">Target</p>
                          <p className="text-sm font-bold text-gray-400">
                            {formatCurrency(category.monthlyNeed)}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center text-gray-600">
                          <i className="ri-group-line mr-2"></i>
                          <span className="text-sm">{category.donors} Munfiq</span>
                        </div>
                      </div>

                      <button 
                        onClick={() => handleDonateClick(category)}
                        className="w-full text-white py-3 rounded-full font-semibold hover:shadow-lg transition-all whitespace-nowrap"
                        style={{ backgroundColor: category.color }}
                      >
                        Infaq Sekarang
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              <div className="bg-gradient-to-br from-[#27AE60]/10 to-white p-8 rounded-2xl border border-[#27AE60]/20">
                <i className="ri-question-line text-4xl text-[#27AE60] mb-4"></i>
                <h3 className="text-2xl font-bold text-[#2C3E50] mb-4">Apa itu Infaq?</h3>
                <p className="text-gray-600 leading-relaxed">
                  Infaq adalah mengeluarkan sebagian harta untuk kepentingan yang diperintahkan Allah SWT. Berbeda dengan zakat yang memiliki ketentuan khusus, infaq bersifat sukarela dan tidak terikat nisab atau waktu tertentu. Infaq dapat diberikan kapan saja dan dalam jumlah berapa pun sesuai kemampuan.
                </p>
              </div>

              <div className="bg-gradient-to-br from-[#3498DB]/10 to-white p-8 rounded-2xl border border-[#3498DB]/20">
                <i className="ri-lightbulb-line text-4xl text-[#3498DB] mb-4"></i>
                <h3 className="text-2xl font-bold text-[#2C3E50] mb-4">Tips Berinfaq</h3>
                <ul className="space-y-3">
                  <li className="flex items-start text-gray-600">
                    <i className="ri-check-line text-[#3498DB] mr-2 mt-1"></i>
                    <span>Niatkan karena Allah semata</span>
                  </li>
                  <li className="flex items-start text-gray-600">
                    <i className="ri-check-line text-[#3498DB] mr-2 mt-1"></i>
                    <span>Berinfaq dari harta yang halal dan baik</span>
                  </li>
                  <li className="flex items-start text-gray-600">
                    <i className="ri-check-line text-[#3498DB] mr-2 mt-1"></i>
                    <span>Jangan mengharap pujian atau balasan dari manusia</span>
                  </li>
                  <li className="flex items-start text-gray-600">
                    <i className="ri-check-line text-[#3498DB] mr-2 mt-1"></i>
                    <span>Istiqomah meski dalam jumlah kecil</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#2C3E50] to-[#1A2530] rounded-3xl p-8 md:p-12 text-white">
              <div className="max-w-3xl mx-auto text-center">
                <i className="ri-book-open-line text-5xl text-[#27AE60] mb-6"></i>
                <h3 className="text-3xl font-bold mb-4">Dalil Infaq</h3>
                <p className="text-xl text-gray-300 mb-6 italic">
                  "Perumpamaan orang yang menginfakkan hartanya di jalan Allah seperti sebutir biji yang menumbuhkan tujuh tangkai, pada setiap tangkai ada seratus biji. Allah melipatgandakan bagi siapa yang Dia kehendaki, dan Allah Mahaluas lagi Maha Mengetahui."
                </p>
                <p className="text-[#27AE60] font-semibold">
                  (QS. Al-Baqarah: 261)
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
                <h3 className="text-xl font-bold text-[#2C3E50]">Form Infaq</h3>
                <button onClick={handleCloseForm} className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 rounded-full transition-colors">
                  <i className="ri-close-line text-2xl"></i>
                </button>
              </div>

              <div className="p-6">
                {selectedCategory && (
                  <div className="mb-6 p-4 rounded-lg" style={{ backgroundColor: `${selectedCategory.color}20` }}>
                    <p className="text-sm text-gray-600 mb-1">Kategori Infaq:</p>
                    <p className="font-semibold text-[#2C3E50]">{selectedCategory.title}</p>
                  </div>
                )}

                <form id="infaq-form" data-readdy-form onSubmit={handleSubmit} className="space-y-4">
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
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#27AE60] text-sm"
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
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#27AE60] text-sm"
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
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#27AE60] text-sm"
                      placeholder="08xxxxxxxxxx"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-[#2C3E50]">
                      Jumlah Infaq (Rp) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      name="amount"
                      value={formData.amount}
                      onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                      required
                      min="10000"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#27AE60] text-sm"
                      placeholder="Minimal Rp 10.000"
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
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#27AE60] text-sm resize-none"
                      placeholder="Tulis pesan atau doa Anda (maksimal 500 karakter)"
                    />
                    <p className="text-xs text-gray-500 mt-1 text-right">{formData.message.length}/500</p>
                  </div>

                  {submitStatus === 'success' && (
                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3">
                      <i className="ri-checkbox-circle-fill text-green-600 text-xl"></i>
                      <p className="text-sm text-green-800">Terima kasih! Infaq Anda berhasil dikirim.</p>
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
                    className="w-full bg-[#27AE60] text-white py-3 rounded-full font-semibold hover:bg-[#1E8449] transition-all hover:shadow-lg whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Mengirim...' : 'Kirim Infaq'}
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
