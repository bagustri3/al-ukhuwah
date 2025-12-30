'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="flex items-center space-x-3">
            <img 
              src="https://public.readdy.ai/ai/img_res/a413bfcf-44af-4b92-b8cd-5395b0b2dbc8.png" 
              alt="Logo Masjid Al-Ukhuwah" 
              className="h-14 w-auto"
            />
            <div className="flex flex-col">
              <span className="text-xl font-bold text-[#2C3E50]">Masjid Al-Ukhuwah</span>
              <span className="text-xs text-[#C6A87C]">Kota Baru Parahyangan</span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center space-x-8">
            <Link href="/" className="text-[#2C3E50] hover:text-[#C6A87C] transition-colors font-medium whitespace-nowrap">
              Beranda
            </Link>
            
            <div 
              className="relative"
              onMouseEnter={() => setActiveDropdown('donasi')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="text-[#2C3E50] hover:text-[#C6A87C] transition-colors font-medium flex items-center whitespace-nowrap">
                Donasi
                <i className="ri-arrow-down-s-line ml-1"></i>
              </button>
              {activeDropdown === 'donasi' && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-lg shadow-xl py-2">
                  <Link href="/wakaf" className="block px-4 py-2 text-[#2C3E50] hover:bg-[#C6A87C]/10 whitespace-nowrap">
                    <i className="ri-building-line mr-2"></i>Wakaf
                  </Link>
                  <Link href="/infaq" className="block px-4 py-2 text-[#2C3E50] hover:bg-[#C6A87C]/10 whitespace-nowrap">
                    <i className="ri-hand-heart-line mr-2"></i>Infaq & Sedekah
                  </Link>
                  <Link href="/zakat" className="block px-4 py-2 text-[#2C3E50] hover:bg-[#C6A87C]/10 whitespace-nowrap">
                    <i className="ri-calculator-line mr-2"></i>Zakat
                  </Link>
                </div>
              )}
            </div>

            <Link href="/quran" className="text-[#2C3E50] hover:text-[#C6A87C] transition-colors font-medium whitespace-nowrap">
              Al-Qur'an
            </Link>

            <div 
              className="relative"
              onMouseEnter={() => setActiveDropdown('kajian')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="text-[#2C3E50] hover:text-[#C6A87C] transition-colors font-medium flex items-center whitespace-nowrap">
                Kajian & Event
                <i className="ri-arrow-down-s-line ml-1"></i>
              </button>
              {activeDropdown === 'kajian' && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-lg shadow-xl py-2">
                  <Link href="/jadwal-kajian" className="block px-4 py-2 text-[#2C3E50] hover:bg-[#C6A87C]/10 whitespace-nowrap">
                    <i className="ri-calendar-event-line mr-2"></i>Jadwal Kajian
                  </Link>
                  <Link href="/pustaka" className="block px-4 py-2 text-[#2C3E50] hover:bg-[#C6A87C]/10 whitespace-nowrap">
                    <i className="ri-book-open-line mr-2"></i>Pustaka Ilmu
                  </Link>
                  <Link href="/live-streaming" className="block px-4 py-2 text-[#2C3E50] hover:bg-[#C6A87C]/10 whitespace-nowrap">
                    <i className="ri-live-line mr-2"></i>Live Streaming
                  </Link>
                </div>
              )}
            </div>

            <Link href="/berita" className="text-[#2C3E50] hover:text-[#C6A87C] transition-colors font-medium whitespace-nowrap">
              Berita
            </Link>

            <Link href="/tentang" className="text-[#2C3E50] hover:text-[#C6A87C] transition-colors font-medium whitespace-nowrap">
              Tentang Kami
            </Link>

            <Link 
              href="/donasi" 
              className="bg-[#C6A87C] text-white px-6 py-2.5 rounded-full hover:bg-[#B89968] transition-colors font-semibold whitespace-nowrap"
            >
              Donasi Sekarang
            </Link>
          </div>

          <button 
            className="lg:hidden text-[#2C3E50] w-10 h-10 flex items-center justify-center"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <i className={`text-2xl ${isMenuOpen ? 'ri-close-line' : 'ri-menu-line'}`}></i>
          </button>
        </div>

        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-gray-200">
            <Link href="/" className="block py-2 text-[#2C3E50] hover:text-[#C6A87C] whitespace-nowrap">
              Beranda
            </Link>
            <Link href="/wakaf" className="block py-2 text-[#2C3E50] hover:text-[#C6A87C] whitespace-nowrap">
              Wakaf
            </Link>
            <Link href="/infaq" className="block py-2 text-[#2C3E50] hover:text-[#C6A87C] whitespace-nowrap">
              Infaq & Sedekah
            </Link>
            <Link href="/zakat" className="block py-2 text-[#2C3E50] hover:text-[#C6A87C] whitespace-nowrap">
              Zakat
            </Link>
            <Link href="/quran" className="block py-2 text-[#2C3E50] hover:text-[#C6A87C] whitespace-nowrap">
              Al-Qur'an
            </Link>
            <Link href="/jadwal-kajian" className="block py-2 text-[#2C3E50] hover:text-[#C6A87C] whitespace-nowrap">
              Jadwal Kajian
            </Link>
            <Link href="/berita" className="block py-2 text-[#2C3E50] hover:text-[#C6A87C] whitespace-nowrap">
              Berita
            </Link>
            <Link href="/tentang" className="block py-2 text-[#2C3E50] hover:text-[#C6A87C] whitespace-nowrap">
              Tentang Kami
            </Link>
            <Link 
              href="/donasi" 
              className="block mt-4 bg-[#C6A87C] text-white px-6 py-2.5 rounded-full text-center hover:bg-[#B89968] transition-colors font-semibold whitespace-nowrap"
            >
              Donasi Sekarang
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
