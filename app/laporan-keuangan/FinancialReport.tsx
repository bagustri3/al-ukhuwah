'use client';

import { useState } from 'react';

export default function FinancialReport() {
  const [selectedPeriod, setSelectedPeriod] = useState('2024');
  const [selectedMonth, setSelectedMonth] = useState('Semua');

  const periods = ['2024', '2023', '2022'];
  const months = ['Semua', 'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];

  const financialData = {
    '2024': {
      totalIncome: 8750000000,
      totalExpense: 6420000000,
      balance: 2330000000,
      monthlyData: [
        { month: 'Januari', income: 725000000, expense: 535000000, balance: 190000000 },
        { month: 'Februari', income: 680000000, expense: 520000000, balance: 160000000 },
        { month: 'Maret', income: 750000000, expense: 540000000, balance: 210000000 },
        { month: 'April', income: 695000000, expense: 525000000, balance: 170000000 },
        { month: 'Mei', income: 780000000, expense: 550000000, balance: 230000000 },
        { month: 'Juni', income: 710000000, expense: 530000000, balance: 180000000 },
        { month: 'Juli', income: 820000000, expense: 560000000, balance: 260000000 },
        { month: 'Agustus', income: 690000000, expense: 515000000, balance: 175000000 },
        { month: 'September', income: 740000000, expense: 535000000, balance: 205000000 },
        { month: 'Oktober', income: 760000000, expense: 545000000, balance: 215000000 },
        { month: 'November', income: 700000000, expense: 520000000, balance: 180000000 },
        { month: 'Desember', income: 700000000, expense: 545000000, balance: 155000000 }
      ]
    }
  };

  const incomeCategories = [
    { name: 'Infaq Jumat', amount: 2450000000, percentage: 28, icon: 'ri-hand-coin-line', color: '#27AE60' },
    { name: 'Zakat', amount: 1925000000, percentage: 22, icon: 'ri-money-dollar-circle-line', color: '#3498DB' },
    { name: 'Wakaf', amount: 1575000000, percentage: 18, icon: 'ri-building-line', color: '#9B59B6' },
    { name: 'Donasi Program', amount: 1400000000, percentage: 16, icon: 'ri-heart-line', color: '#E74C3C' },
    { name: 'Sewa Fasilitas', amount: 875000000, percentage: 10, icon: 'ri-store-line', color: '#F39C12' },
    { name: 'Lainnya', amount: 525000000, percentage: 6, icon: 'ri-more-line', color: '#95A5A6' }
  ];

  const expenseCategories = [
    { name: 'Operasional Masjid', amount: 1926000000, percentage: 30, icon: 'ri-settings-line', color: '#E74C3C' },
    { name: 'Gaji Pengurus', amount: 1605000000, percentage: 25, icon: 'ri-team-line', color: '#3498DB' },
    { name: 'Program Sosial', amount: 1284000000, percentage: 20, icon: 'ri-hand-heart-line', color: '#27AE60' },
    { name: 'Renovasi & Pemeliharaan', amount: 963000000, percentage: 15, icon: 'ri-hammer-line', color: '#F39C12' },
    { name: 'Utilitas (Listrik, Air)', amount: 385200000, percentage: 6, icon: 'ri-flashlight-line', color: '#9B59B6' },
    { name: 'Lainnya', amount: 256800000, percentage: 4, icon: 'ri-more-line', color: '#95A5A6' }
  ];

  const recentTransactions = [
    { date: '2024-01-15', description: 'Infaq Jumat Minggu ke-3', type: 'income', amount: 45000000, category: 'Infaq' },
    { date: '2024-01-14', description: 'Pembayaran Listrik Januari', type: 'expense', amount: 12500000, category: 'Utilitas' },
    { date: '2024-01-13', description: 'Donasi Program Beasiswa', type: 'income', amount: 25000000, category: 'Donasi' },
    { date: '2024-01-12', description: 'Gaji Pengurus Bulan Januari', type: 'expense', amount: 35000000, category: 'Gaji' },
    { date: '2024-01-11', description: 'Zakat Fitrah', type: 'income', amount: 18000000, category: 'Zakat' },
    { date: '2024-01-10', description: 'Renovasi Tempat Wudhu', type: 'expense', amount: 28000000, category: 'Renovasi' },
    { date: '2024-01-09', description: 'Wakaf Tanah', type: 'income', amount: 50000000, category: 'Wakaf' },
    { date: '2024-01-08', description: 'Bantuan Sosial Dhuafa', type: 'expense', amount: 15000000, category: 'Sosial' }
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const currentData = financialData[selectedPeriod as keyof typeof financialData];
  const filteredMonthlyData = selectedMonth === 'Semua' 
    ? currentData.monthlyData 
    : currentData.monthlyData.filter(data => data.month === selectedMonth);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F8F9FA] to-white">
      <div className="relative h-96 bg-gradient-to-r from-[#27AE60] to-[#229954] overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <div className="w-20 h-20 flex items-center justify-center bg-white/20 rounded-full mx-auto mb-6 backdrop-blur-sm">
              <i className="ri-file-chart-line text-5xl"></i>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-4">Laporan Keuangan</h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
              Transparansi pengelolaan keuangan Masjid Al-Ukhuwah untuk kepercayaan jamaah
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-12">
          <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
            <div className="flex gap-3">
              {periods.map((period) => (
                <button
                  key={period}
                  onClick={() => setSelectedPeriod(period)}
                  className={`px-8 py-3 rounded-full font-semibold transition-all whitespace-nowrap ${
                    selectedPeriod === period
                      ? 'bg-[#27AE60] text-white shadow-lg'
                      : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-[#27AE60]'
                  }`}
                >
                  Tahun {period}
                </button>
              ))}
            </div>

            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="px-6 py-3 pr-12 rounded-full border-2 border-gray-200 focus:border-[#27AE60] focus:outline-none font-semibold text-gray-700 bg-white"
            >
              {months.map((month) => (
                <option key={month} value={month}>{month}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-gradient-to-br from-[#27AE60] to-[#229954] rounded-3xl p-8 text-white shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <div className="w-16 h-16 flex items-center justify-center bg-white/20 rounded-2xl backdrop-blur-sm">
                <i className="ri-arrow-down-line text-3xl"></i>
              </div>
              <i className="ri-trending-up-line text-4xl opacity-50"></i>
            </div>
            <h3 className="text-lg font-semibold mb-2 opacity-90">Total Pemasukan</h3>
            <p className="text-4xl font-bold mb-2">{formatCurrency(currentData.totalIncome)}</p>
            <p className="text-sm opacity-80">Periode {selectedPeriod}</p>
          </div>

          <div className="bg-gradient-to-br from-[#E74C3C] to-[#C0392B] rounded-3xl p-8 text-white shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <div className="w-16 h-16 flex items-center justify-center bg-white/20 rounded-2xl backdrop-blur-sm">
                <i className="ri-arrow-up-line text-3xl"></i>
              </div>
              <i className="ri-trending-down-line text-4xl opacity-50"></i>
            </div>
            <h3 className="text-lg font-semibold mb-2 opacity-90">Total Pengeluaran</h3>
            <p className="text-4xl font-bold mb-2">{formatCurrency(currentData.totalExpense)}</p>
            <p className="text-sm opacity-80">Periode {selectedPeriod}</p>
          </div>

          <div className="bg-gradient-to-br from-[#3498DB] to-[#2980B9] rounded-3xl p-8 text-white shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <div className="w-16 h-16 flex items-center justify-center bg-white/20 rounded-2xl backdrop-blur-sm">
                <i className="ri-wallet-line text-3xl"></i>
              </div>
              <i className="ri-funds-line text-4xl opacity-50"></i>
            </div>
            <h3 className="text-lg font-semibold mb-2 opacity-90">Saldo</h3>
            <p className="text-4xl font-bold mb-2">{formatCurrency(currentData.balance)}</p>
            <p className="text-sm opacity-80">Periode {selectedPeriod}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
            <div className="flex items-center mb-8">
              <div className="w-14 h-14 flex items-center justify-center bg-[#27AE60]/10 rounded-2xl mr-4">
                <i className="ri-arrow-down-circle-line text-[#27AE60] text-3xl"></i>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-[#2C3E50]">Rincian Pemasukan</h3>
                <p className="text-gray-600">Berdasarkan kategori</p>
              </div>
            </div>

            <div className="space-y-6">
              {incomeCategories.map((category, index) => (
                <div key={index} className="group">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center">
                      <div className="w-12 h-12 flex items-center justify-center rounded-xl mr-4" style={{ backgroundColor: `${category.color}20` }}>
                        <i className={`${category.icon} text-2xl`} style={{ color: category.color }}></i>
                      </div>
                      <div>
                        <p className="font-semibold text-[#2C3E50]">{category.name}</p>
                        <p className="text-sm text-gray-500">{category.percentage}% dari total</p>
                      </div>
                    </div>
                    <p className="font-bold text-[#2C3E50]">{formatCurrency(category.amount)}</p>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all duration-500 group-hover:opacity-80"
                      style={{ width: `${category.percentage}%`, backgroundColor: category.color }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
            <div className="flex items-center mb-8">
              <div className="w-14 h-14 flex items-center justify-center bg-[#E74C3C]/10 rounded-2xl mr-4">
                <i className="ri-arrow-up-circle-line text-[#E74C3C] text-3xl"></i>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-[#2C3E50]">Rincian Pengeluaran</h3>
                <p className="text-gray-600">Berdasarkan kategori</p>
              </div>
            </div>

            <div className="space-y-6">
              {expenseCategories.map((category, index) => (
                <div key={index} className="group">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center">
                      <div className="w-12 h-12 flex items-center justify-center rounded-xl mr-4" style={{ backgroundColor: `${category.color}20` }}>
                        <i className={`${category.icon} text-2xl`} style={{ color: category.color }}></i>
                      </div>
                      <div>
                        <p className="font-semibold text-[#2C3E50]">{category.name}</p>
                        <p className="text-sm text-gray-500">{category.percentage}% dari total</p>
                      </div>
                    </div>
                    <p className="font-bold text-[#2C3E50]">{formatCurrency(category.amount)}</p>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all duration-500 group-hover:opacity-80"
                      style={{ width: `${category.percentage}%`, backgroundColor: category.color }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 mb-16">
          <div className="flex items-center mb-8">
            <div className="w-14 h-14 flex items-center justify-center bg-[#3498DB]/10 rounded-2xl mr-4">
              <i className="ri-line-chart-line text-[#3498DB] text-3xl"></i>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-[#2C3E50]">Laporan Bulanan</h3>
              <p className="text-gray-600">Rincian per bulan tahun {selectedPeriod}</p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-4 px-4 font-bold text-[#2C3E50]">Bulan</th>
                  <th className="text-right py-4 px-4 font-bold text-[#27AE60]">Pemasukan</th>
                  <th className="text-right py-4 px-4 font-bold text-[#E74C3C]">Pengeluaran</th>
                  <th className="text-right py-4 px-4 font-bold text-[#3498DB]">Saldo</th>
                </tr>
              </thead>
              <tbody>
                {filteredMonthlyData.map((data, index) => (
                  <tr key={index} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-4 font-semibold text-[#2C3E50]">{data.month}</td>
                    <td className="text-right py-4 px-4 text-[#27AE60] font-semibold">{formatCurrency(data.income)}</td>
                    <td className="text-right py-4 px-4 text-[#E74C3C] font-semibold">{formatCurrency(data.expense)}</td>
                    <td className="text-right py-4 px-4 text-[#3498DB] font-bold">{formatCurrency(data.balance)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
          <div className="flex items-center mb-8">
            <div className="w-14 h-14 flex items-center justify-center bg-[#9B59B6]/10 rounded-2xl mr-4">
              <i className="ri-history-line text-[#9B59B6] text-3xl"></i>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-[#2C3E50]">Transaksi Terbaru</h3>
              <p className="text-gray-600">8 transaksi terakhir</p>
            </div>
          </div>

          <div className="space-y-4">
            {recentTransactions.map((transaction, index) => (
              <div key={index} className="flex items-center justify-between p-4 rounded-2xl hover:bg-gray-50 transition-colors border border-gray-100">
                <div className="flex items-center">
                  <div className={`w-12 h-12 flex items-center justify-center rounded-xl mr-4 ${
                    transaction.type === 'income' ? 'bg-[#27AE60]/10' : 'bg-[#E74C3C]/10'
                  }`}>
                    <i className={`${transaction.type === 'income' ? 'ri-arrow-down-line text-[#27AE60]' : 'ri-arrow-up-line text-[#E74C3C]'} text-2xl`}></i>
                  </div>
                  <div>
                    <p className="font-semibold text-[#2C3E50]">{transaction.description}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <p className="text-sm text-gray-500">{new Date(transaction.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                      <span className="px-3 py-1 bg-gray-100 rounded-full text-xs font-semibold text-gray-600">{transaction.category}</span>
                    </div>
                  </div>
                </div>
                <p className={`font-bold text-lg ${transaction.type === 'income' ? 'text-[#27AE60]' : 'text-[#E74C3C]'}`}>
                  {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 bg-gradient-to-r from-[#C6A87C] to-[#B89968] rounded-3xl p-12 text-center text-white">
          <div className="w-20 h-20 flex items-center justify-center bg-white/20 rounded-full mx-auto mb-6 backdrop-blur-sm">
            <i className="ri-shield-check-line text-5xl"></i>
          </div>
          <h3 className="text-3xl font-bold mb-4">Komitmen Transparansi</h3>
          <p className="text-xl text-white/90 max-w-3xl mx-auto mb-8">
            Laporan keuangan ini diaudit secara berkala dan dapat diakses oleh seluruh jamaah. Kami berkomitmen untuk mengelola amanah dengan penuh tanggung jawab dan transparansi.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button className="bg-white text-[#C6A87C] px-8 py-4 rounded-full hover:bg-white/90 transition-all font-semibold text-lg shadow-lg whitespace-nowrap inline-flex items-center">
              <i className="ri-download-line mr-2 text-xl"></i>
              Download Laporan PDF
            </button>
            <button className="bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-full hover:bg-white/30 transition-all font-semibold text-lg border-2 border-white/50 whitespace-nowrap inline-flex items-center">
              <i className="ri-mail-line mr-2 text-xl"></i>
              Hubungi Bendahara
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
