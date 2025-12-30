'use client';

import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function ZakatPage() {
  const [showDonationForm, setShowDonationForm] = useState(false);
  const [selectedZakat, setSelectedZakat] = useState<any>(null);
  const [showCalculator, setShowCalculator] = useState(false);
  const [calculatorType, setCalculatorType] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    amount: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'success' | 'error' | null>(null);

  const [calculatorData, setCalculatorData] = useState({
    gold: '',
    income: '',
    savings: '',
    livestock: '',
    harvest: ''
  });
  const [calculationResult, setCalculationResult] = useState<number | null>(null);

  const zakatTypes = [
    {
      id: 1,
      title: 'Zakat Fitrah',
      description: 'Zakat yang wajib dikeluarkan oleh setiap muslim menjelang Idul Fitri. Besarnya 3,5 liter atau 2,5 kg beras per jiwa.',
      icon: 'ri-moon-line',
      color: '#F39C12',
      amount: 50000,
      collected: 125000000,
      target: 200000000,
      donors: 2500,
      requirements: [
        'Muslim yang mampu',
        'Memiliki kelebihan makanan pokok',
        'Dibayarkan sebelum shalat Idul Fitri'
      ]
    },
    {
      id: 2,
      title: 'Zakat Mal (Harta)',
      description: 'Zakat yang dikeluarkan dari harta yang dimiliki seperti emas, perak, uang, dan aset produktif. Nisab setara 85 gram emas dengan kadar 2,5%.',
      icon: 'ri-money-dollar-circle-line',
      color: '#C6A87C',
      amount: 0,
      collected: 450000000,
      target: 750000000,
      donors: 892,
      requirements: [
        'Mencapai nisab (85 gram emas)',
        'Dimiliki selama 1 tahun (haul)',
        'Harta halal dan produktif'
      ]
    },
    {
      id: 3,
      title: 'Zakat Penghasilan',
      description: 'Zakat dari penghasilan profesi seperti gaji, honorarium, atau pendapatan lainnya. Dikeluarkan 2,5% dari penghasilan bersih.',
      icon: 'ri-briefcase-line',
      color: '#3498DB',
      amount: 0,
      collected: 320000000,
      target: 500000000,
      donors: 1456,
      requirements: [
        'Penghasilan mencapai nisab',
        'Dapat dibayar setiap bulan',
        'Dari penghasilan halal'
      ]
    },
    {
      id: 4,
      title: 'Zakat Perdagangan',
      description: 'Zakat dari hasil usaha perdagangan dan bisnis. Dihitung dari modal + keuntungan - kerugian, kemudian dikeluarkan 2,5%.',
      icon: 'ri-store-line',
      color: '#27AE60',
      amount: 0,
      collected: 180000000,
      target: 300000000,
      donors: 567,
      requirements: [
        'Usaha mencapai nisab',
        'Berjalan selama 1 tahun',
        'Usaha yang halal'
      ]
    },
    {
      id: 5,
      title: 'Zakat Pertanian',
      description: 'Zakat dari hasil pertanian dan perkebunan. Kadar 5% jika menggunakan irigasi, 10% jika tadah hujan.',
      icon: 'ri-plant-line',
      color: '#16A085',
      amount: 0,
      collected: 95000000,
      target: 150000000,
      donors: 234,
      requirements: [
        'Hasil panen mencapai nisab (653 kg)',
        'Tanaman makanan pokok',
        'Dibayar saat panen'
      ]
    },
    {
      id: 6,
      title: 'Zakat Peternakan',
      description: 'Zakat dari hewan ternak seperti sapi, kambing, dan unta yang dipelihara untuk dikembangbiakkan.',
      icon: 'ri-bear-smile-line',
      color: '#E67E22',
      amount: 0,
      collected: 65000000,
      target: 100000000,
      donors: 156,
      requirements: [
        'Mencapai nisab tertentu',
        'Dipelihara selama 1 tahun',
        'Digembalakan di padang rumput'
      ]
    }
  ];

  const handleDonateClick = (zakat: any) => {
    setSelectedZakat(zakat);
    setShowDonationForm(true);
    setSubmitStatus(null);
  };

  const handleCalculatorClick = (type: string) => {
    setCalculatorType(type);
    setShowCalculator(true);
    setCalculationResult(null);
  };

  const handleCloseForm = () => {
    setShowDonationForm(false);
    setSelectedZakat(null);
    setFormData({
      name: '',
      email: '',
      phone: '',
      amount: '',
      message: ''
    });
    setSubmitStatus(null);
  };

  const handleCloseCalculator = () => {
    setShowCalculator(false);
    setCalculatorType('');
    setCalculatorData({
      gold: '',
      income: '',
      savings: '',
      livestock: '',
      harvest: ''
    });
    setCalculationResult(null);
  };

  const calculateZakat = () => {
    let result = 0;
    const goldPrice = 1000000;
    const nisabGold = 85 * goldPrice;

    switch (calculatorType) {
      case 'mal':
        const totalWealth = parseFloat(calculatorData.gold || '0') * goldPrice + parseFloat(calculatorData.savings || '0');
        if (totalWealth >= nisabGold) {
          result = totalWealth * 0.025;
        }
        break;
      case 'penghasilan':
        const income = parseFloat(calculatorData.income || '0');
        const monthlyNisab = nisabGold / 12;
        if (income >= monthlyNisab) {
          result = income * 0.025;
        }
        break;
      case 'perdagangan':
        const businessWealth = parseFloat(calculatorData.savings || '0');
        if (businessWealth >= nisabGold) {
          result = businessWealth * 0.025;
        }
        break;
      case 'pertanian':
        const harvest = parseFloat(calculatorData.harvest || '0');
        const nisabHarvest = 653;
        if (harvest >= nisabHarvest) {
          result = harvest * 0.05 * 15000;
        }
        break;
    }

    setCalculationResult(result);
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
      formBody.append('type', `Zakat - ${selectedZakat?.title || ''}`);
      formBody.append('message', formData.message);

      const response = await fetch('https://readdy.ai/api/form/d5637eas3mmh6cm90n0g', {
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

  const zakatSchema = {
    '@context': 'https://schema.org',
    '@type': 'DonateAction',
    name: 'Tunaikan Zakat di Masjid Al-Ukhuwah',
    description: 'Bayar zakat fitrah, zakat mal, zakat penghasilan, dan jenis zakat lainnya dengan mudah dan aman',
    url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com'}/zakat`,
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
          __html: JSON.stringify(zakatSchema),
        }}
      />
      <div className="min-h-screen bg-white">
        <Navbar />
        
        <div className="pt-20">
          <div className="relative h-[500px] bg-gradient-to-br from-[#8E44AD] to-[#6C3483] overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{
                backgroundImage: 'url(https://readdy.ai/api/search-image?query=Islamic%20zakat%20charity%20concept%20with%20hands%20giving%20gold%20coins%20and%20money%20showing%20purification%20of%20wealth%20and%20helping%20poor%20people%20with%20crescent%20moon%20and%20stars%20symbolizing%20Islamic%20obligation%20with%20simple%20clean%20background%20emphasizing%20generosity&width=1920&height=500&seq=zakatbg001&orientation=landscape)',
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}></div>
            </div>
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
              <div className="text-white max-w-3xl">
                <div className="inline-block bg-white/20 backdrop-blur-sm px-6 py-2 rounded-full mb-6">
                  <span className="font-semibold">🕌 Zakat</span>
                </div>
                <h1 className="text-5xl md:text-6xl font-bold mb-6">
                  Tunaikan Zakat Anda
                </h1>
                <p className="text-xl text-gray-100 mb-8">
                  Zakat adalah rukun Islam yang ke-3. Membersihkan harta dan mensucikan jiwa. Mari tunaikan kewajiban kita kepada Allah SWT.
                </p>
                <div className="flex flex-wrap gap-4">
                  <div className="bg-white/10 backdrop-blur-sm px-6 py-4 rounded-xl">
                    <p className="text-sm text-gray-100 mb-1">Zakat Terkumpul Tahun Ini</p>
                    <p className="text-2xl font-bold">{formatCurrency(1235000000)}</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm px-6 py-4 rounded-xl">
                    <p className="text-sm text-gray-100 mb-1">Total Muzakki</p>
                    <p className="text-2xl font-bold">5,805 Orang</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="mb-16">
              <h2 className="text-4xl font-bold text-[#2C3E50] mb-6 text-center">
                Mengapa Zakat Wajib?
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="text-center p-6">
                  <div className="w-20 h-20 flex items-center justify-center bg-gradient-to-br from-[#8E44AD] to-[#6C3483] rounded-full mx-auto mb-4">
                    <i className="ri-hand-coin-line text-4xl text-white"></i>
                  </div>
                  <h3 className="text-lg font-bold text-[#2C3E50] mb-2">Rukun Islam</h3>
                  <p className="text-sm text-gray-600">Zakat adalah rukun Islam ke-3 yang wajib ditunaikan</p>
                </div>
                <div className="text-center p-6">
                  <div className="w-20 h-20 flex items-center justify-center bg-gradient-to-br from-[#C6A87C] to-[#B89968] rounded-full mx-auto mb-4">
                    <i className="ri-sparkling-line text-4xl text-white"></i>
                  </div>
                  <h3 className="text-lg font-bold text-[#2C3E50] mb-2">Mensucikan Harta</h3>
                  <p className="text-sm text-gray-600">Membersihkan harta dari hak orang lain</p>
                </div>
                <div className="text-center p-6">
                  <div className="w-20 h-20 flex items-center justify-center bg-gradient-to-br from-[#27AE60] to-[#1E8449] rounded-full mx-auto mb-4">
                    <i className="ri-scales-line text-4xl text-white"></i>
                  </div>
                  <h3 className="text-lg font-bold text-[#2C3E50] mb-2">Keadilan Sosial</h3>
                  <p className="text-sm text-gray-600">Pemerataan kesejahteraan dalam masyarakat</p>
                </div>
                <div className="text-center p-6">
                  <div className="w-20 h-20 flex items-center justify-center bg-gradient-to-br from-[#E74C3C] to-[#C0392B] rounded-full mx-auto mb-4">
                    <i className="ri-heart-add-line text-4xl text-white"></i>
                  </div>
                  <h3 className="text-lg font-bold text-[#2C3E50] mb-2">Menolong Sesama</h3>
                  <p className="text-sm text-gray-600">Membantu fakir miskin dan yang membutuhkan</p>
                </div>
              </div>
            </div>

            <div className="mb-16">
              <h2 className="text-4xl font-bold text-[#2C3E50] mb-12 text-center">
                Jenis-Jenis Zakat
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {zakatTypes.map((zakat) => (
                  <div 
                    key={zakat.id}
                    className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group border border-gray-100"
                  >
                    <div className="p-6">
                      <div 
                        className="w-16 h-16 flex items-center justify-center rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-300"
                        style={{ backgroundColor: `${zakat.color}20` }}
                      >
                        <i className={`${zakat.icon} text-3xl`} style={{ color: zakat.color }}></i>
                      </div>
                      
                      <h3 className="text-xl font-bold text-[#2C3E50] mb-3">
                        {zakat.title}
                      </h3>
                      
                      <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                        {zakat.description}
                      </p>

                      <div className="bg-gray-50 rounded-xl p-4 mb-6">
                        <p className="text-xs font-semibold text-[#2C3E50] mb-3">Syarat & Ketentuan:</p>
                        <ul className="space-y-2">
                          {zakat.requirements.map((req, index) => (
                            <li key={index} className="flex items-start text-xs text-gray-600">
                              <i className="ri-checkbox-circle-line mr-2 mt-0.5" style={{ color: zakat.color }}></i>
                              {req}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {zakat.id !== 1 && (
                        <div className="mb-4">
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-xs text-gray-500">Progress Tahun Ini</span>
                            <span className="text-xs font-semibold" style={{ color: zakat.color }}>
                              {calculateProgress(zakat.collected, zakat.target).toFixed(0)}%
                            </span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                            <div 
                              className="h-full rounded-full transition-all duration-500"
                              style={{ 
                                width: `${calculateProgress(zakat.collected, zakat.target)}%`,
                                backgroundColor: zakat.color
                              }}
                            ></div>
                          </div>
                          <div className="flex justify-between items-center mt-2">
                            <span className="text-xs text-gray-500">{formatCurrency(zakat.collected)}</span>
                            <span className="text-xs text-gray-400">{formatCurrency(zakat.target)}</span>
                          </div>
                        </div>
                      )}

                      <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-200">
                        <div className="flex items-center text-gray-600">
                          <i className="ri-group-line mr-2"></i>
                          <span className="text-sm">{zakat.donors} Muzakki</span>
                        </div>
                        {zakat.id === 1 && (
                          <div className="text-right">
                            <span className="text-sm font-bold" style={{ color: zakat.color }}>
                              {formatCurrency(zakat.amount)}/jiwa
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="flex gap-2">
                        {zakat.id !== 1 && (
                          <button 
                            onClick={() => handleCalculatorClick(
                              zakat.id === 2 ? 'mal' : 
                              zakat.id === 3 ? 'penghasilan' : 
                              zakat.id === 4 ? 'perdagangan' : 
                              zakat.id === 5 ? 'pertanian' : 'peternakan'
                            )}
                            className="flex-1 border-2 text-sm py-2.5 rounded-full font-semibold hover:shadow-lg transition-all whitespace-nowrap"
                            style={{ borderColor: zakat.color, color: zakat.color }}
                          >
                            <i className="ri-calculator-line mr-1"></i>
                            Hitung
                          </button>
                        )}
                        <button 
                          onClick={() => handleDonateClick(zakat)}
                          className={`text-white text-sm py-2.5 rounded-full font-semibold hover:shadow-lg transition-all whitespace-nowrap ${zakat.id === 1 ? 'w-full' : 'flex-1'}`}
                          style={{ backgroundColor: zakat.color }}
                        >
                          Bayar Zakat
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              <div className="bg-gradient-to-br from-[#8E44AD]/10 to-white p-8 rounded-2xl border border-[#8E44AD]/20">
                <i className="ri-user-star-line text-4xl text-[#8E44AD] mb-4"></i>
                <h3 className="text-2xl font-bold text-[#2C3E50] mb-4">8 Golongan Penerima Zakat</h3>
                <ul className="space-y-3">
                  <li className="flex items-start text-gray-600">
                    <i className="ri-arrow-right-s-line text-[#8E44AD] mr-2 mt-1"></i>
                    <span><strong>Fakir:</strong> Orang yang tidak memiliki harta dan tenaga untuk memenuhi kebutuhan</span>
                  </li>
                  <li className="flex items-start text-gray-600">
                    <i className="ri-arrow-right-s-line text-[#8E44AD] mr-2 mt-1"></i>
                    <span><strong>Miskin:</strong> Orang yang memiliki harta namun tidak mencukupi kebutuhan</span>
                  </li>
                  <li className="flex items-start text-gray-600">
                    <i className="ri-arrow-right-s-line text-[#8E44AD] mr-2 mt-1"></i>
                    <span><strong>Amil:</strong> Pengelola dan pengumpul zakat</span>
                  </li>
                  <li className="flex items-start text-gray-600">
                    <i className="ri-arrow-right-s-line text-[#8E44AD] mr-2 mt-1"></i>
                    <span><strong>Muallaf:</strong> Orang yang baru masuk Islam</span>
                  </li>
                  <li className="flex items-start text-gray-600">
                    <i className="ri-arrow-right-s-line text-[#8E44AD] mr-2 mt-1"></i>
                    <span><strong>Riqab:</strong> Budak yang ingin memerdekakan diri</span>
                  </li>
                  <li className="flex items-start text-gray-600">
                    <i className="ri-arrow-right-s-line text-[#8E44AD] mr-2 mt-1"></i>
                    <span><strong>Gharim:</strong> Orang yang berutang untuk kebaikan</span>
                  </li>
                  <li className="flex items-start text-gray-600">
                    <i className="ri-arrow-right-s-line text-[#8E44AD] mr-2 mt-1"></i>
                    <span><strong>Fisabilillah:</strong> Orang yang berjuang di jalan Allah</span>
                  </li>
                  <li className="flex items-start text-gray-600">
                    <i className="ri-arrow-right-s-line text-[#8E44AD] mr-2 mt-1"></i>
                    <span><strong>Ibnu Sabil:</strong> Musafir yang kehabisan bekal</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-[#C6A87C]/10 to-white p-8 rounded-2xl border border-[#C6A87C]/20">
                <i className="ri-information-line text-4xl text-[#C6A87C] mb-4"></i>
                <h3 className="text-2xl font-bold text-[#2C3E50] mb-4">Nisab Zakat</h3>
                <div className="space-y-4">
                  <div className="p-4 bg-white rounded-lg border border-gray-200">
                    <p className="text-sm text-gray-600 mb-1">Nisab Emas/Perak</p>
                    <p className="text-lg font-bold text-[#2C3E50]">85 gram emas atau 595 gram perak</p>
                  </div>
                  <div className="p-4 bg-white rounded-lg border border-gray-200">
                    <p className="text-sm text-gray-600 mb-1">Kadar Zakat Mal</p>
                    <p className="text-lg font-bold text-[#2C3E50]">2,5% dari total harta</p>
                  </div>
                  <div className="p-4 bg-white rounded-lg border border-gray-200">
                    <p className="text-sm text-gray-600 mb-1">Nisab Pertanian</p>
                    <p className="text-lg font-bold text-[#2C3E50]">653 kg (5 wasaq)</p>
                  </div>
                  <div className="p-4 bg-white rounded-lg border border-gray-200">
                    <p className="text-sm text-gray-600 mb-1">Haul (Masa Kepemilikan)</p>
                    <p className="text-lg font-bold text-[#2C3E50]">1 tahun Hijriyah</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#2C3E50] to-[#1A2530] rounded-3xl p-8 md:p-12 text-white">
              <div className="max-w-3xl mx-auto text-center">
                <i className="ri-book-open-line text-5xl text-[#8E44AD] mb-6"></i>
                <h3 className="text-3xl font-bold mb-4">Dalil Zakat</h3>
                <p className="text-xl text-gray-300 mb-6 italic">
                  "Dan dirikanlah shalat, tunaikanlah zakat dan ruku'lah beserta orang-orang yang ruku'. Mengapa kamu suruh orang lain (mengerjakan) kebaktian, sedang kamu melupakan diri (kewajiban) mu sendiri, padahal kamu membaca Al Kitab (Taurat)? Maka tidaklah kamu berpikir?"
                </p>
                <p className="text-[#8E44AD] font-semibold">
                  (QS. Al-Baqarah: 43-44)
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
                <h3 className="text-xl font-bold text-[#2C3E50]">Form Pembayaran Zakat</h3>
                <button onClick={handleCloseForm} className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 rounded-full transition-colors">
                  <i className="ri-close-line text-2xl"></i>
                </button>
              </div>

              <div className="p-6">
                {selectedZakat && (
                  <div className="mb-6 p-4 rounded-lg" style={{ backgroundColor: `${selectedZakat.color}20` }}>
                    <p className="text-sm text-gray-600 mb-1">Jenis Zakat:</p>
                    <p className="font-semibold text-[#2C3E50]">{selectedZakat.title}</p>
                    {selectedZakat.id === 1 && (
                      <p className="text-xs text-gray-600 mt-2">Nominal: {formatCurrency(selectedZakat.amount)} per jiwa</p>
                    )}
                  </div>
                )}

                <form id="zakat-form" data-readdy-form onSubmit={handleSubmit} className="space-y-4">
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
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8E44AD] text-sm"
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
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8E44AD] text-sm"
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
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8E44AD] text-sm"
                      placeholder="08xxxxxxxxxx"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-[#2C3E50]">
                      Jumlah Zakat (Rp) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      name="amount"
                      value={formData.amount}
                      onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                      required
                      min={selectedZakat?.id === 1 ? selectedZakat.amount : 10000}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8E44AD] text-sm"
                      placeholder={selectedZakat?.id === 1 ? `Minimal ${formatCurrency(selectedZakat.amount)}` : 'Minimal Rp 10.000'}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-[#2C3E50]">
                      Catatan (Opsional)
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
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8E44AD] text-sm resize-none"
                      placeholder="Tulis catatan Anda (maksimal 500 karakter)"
                    />
                    <p className="text-xs text-gray-500 mt-1 text-right">{formData.message.length}/500</p>
                  </div>

                  {submitStatus === 'success' && (
                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3">
                      <i className="ri-checkbox-circle-fill text-green-600 text-xl"></i>
                      <p className="text-sm text-green-800">Terima kasih! Zakat Anda berhasil dikirim.</p>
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
                    className="w-full bg-[#8E44AD] text-white py-3 rounded-full font-semibold hover:bg-[#6C3483] transition-all hover:shadow-lg whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Mengirim...' : 'Bayar Zakat'}
                  </button>
                </form>

                <p className="text-xs text-gray-500 text-center mt-4">
                  Tim kami akan menghubungi Anda untuk konfirmasi dan detail pembayaran
                </p>
              </div>
            </div>
          </div>
        )}

        {showCalculator && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={handleCloseCalculator}>
            <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
                <h3 className="text-xl font-bold text-[#2C3E50]">Kalkulator Zakat</h3>
                <button onClick={handleCloseCalculator} className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 rounded-full transition-colors">
                  <i className="ri-close-line text-2xl"></i>
                </button>
              </div>

              <div className="p-6">
                <div className="mb-6 p-4 rounded-lg bg-[#8E44AD]/10">
                  <p className="text-sm text-gray-600 mb-1">Jenis Zakat:</p>
                  <p className="font-semibold text-[#2C3E50] capitalize">{calculatorType}</p>
                </div>

                <div className="space-y-4 mb-6">
                  {calculatorType === 'mal' && (
                    <>
                      <div>
                        <label className="block text-sm font-medium mb-2 text-[#2C3E50]">
                          Emas yang Dimiliki (gram)
                        </label>
                        <input
                          type="number"
                          value={calculatorData.gold}
                          onChange={(e) => setCalculatorData({ ...calculatorData, gold: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8E44AD] text-sm"
                          placeholder="Contoh: 100"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2 text-[#2C3E50]">
                          Tabungan & Investasi (Rp)
                        </label>
                        <input
                          type="number"
                          value={calculatorData.savings}
                          onChange={(e) => setCalculatorData({ ...calculatorData, savings: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8E44AD] text-sm"
                          placeholder="Contoh: 50000000"
                        />
                      </div>
                      <p className="text-xs text-gray-500">
                        * Nisab: 85 gram emas (±Rp 85.000.000)
                      </p>
                    </>
                  )}

                  {calculatorType === 'penghasilan' && (
                    <>
                      <div>
                        <label className="block text-sm font-medium mb-2 text-[#2C3E50]">
                          Penghasilan Bersih per Bulan (Rp)
                        </label>
                        <input
                          type="number"
                          value={calculatorData.income}
                          onChange={(e) => setCalculatorData({ ...calculatorData, income: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8E44AD] text-sm"
                          placeholder="Contoh: 10000000"
                        />
                      </div>
                      <p className="text-xs text-gray-500">
                        * Nisab bulanan: ±Rp 7.000.000 (1/12 dari 85 gram emas)
                      </p>
                    </>
                  )}

                  {calculatorType === 'perdagangan' && (
                    <>
                      <div>
                        <label className="block text-sm font-medium mb-2 text-[#2C3E50]">
                          Modal + Keuntungan - Kerugian (Rp)
                        </label>
                        <input
                          type="number"
                          value={calculatorData.savings}
                          onChange={(e) => setCalculatorData({ ...calculatorData, savings: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8E44AD] text-sm"
                          placeholder="Contoh: 100000000"
                        />
                      </div>
                      <p className="text-xs text-gray-500">
                        * Nisab: setara 85 gram emas (±Rp 85.000.000)
                      </p>
                    </>
                  )}

                  {calculatorType === 'pertanian' && (
                    <>
                      <div>
                        <label className="block text-sm font-medium mb-2 text-[#2C3E50]">
                          Hasil Panen (kg)
                        </label>
                        <input
                          type="number"
                          value={calculatorData.harvest}
                          onChange={(e) => setCalculatorData({ ...calculatorData, harvest: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8E44AD] text-sm"
                          placeholder="Contoh: 1000"
                        />
                      </div>
                      <p className="text-xs text-gray-500">
                        * Nisab: 653 kg (5 wasaq)<br/>
                        * Kadar: 5% (irigasi) atau 10% (tadah hujan)
                      </p>
                    </>
                  )}
                </div>

                <button
                  onClick={calculateZakat}
                  className="w-full bg-[#8E44AD] text-white py-3 rounded-full font-semibold hover:bg-[#6C3483] transition-all hover:shadow-lg whitespace-nowrap mb-4"
                >
                  <i className="ri-calculator-line mr-2"></i>
                  Hitung Zakat
                </button>

                {calculationResult !== null && (
                  <div className="p-6 bg-gradient-to-br from-[#8E44AD] to-[#6C3483] rounded-xl text-white text-center">
                    <p className="text-sm mb-2">Zakat yang Harus Dibayar:</p>
                    <p className="text-3xl font-bold mb-2">{formatCurrency(calculationResult)}</p>
                    {calculationResult === 0 && (
                      <p className="text-xs text-gray-200">Harta belum mencapai nisab</p>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
