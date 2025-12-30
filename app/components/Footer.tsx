"use client";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-[#2C3E50] to-[#1A2530] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <img
                src="https://public.readdy.ai/ai/img_res/a413bfcf-44af-4b92-b8cd-5395b0b2dbc8.png"
                alt="Logo Masjid Al-Ukhuwah"
                className="h-16 w-auto"
              />
              <div className="flex flex-col">
                <span className="text-xl font-bold">Masjid Al-Ukhuwah</span>
                <span className="text-sm text-[#C6A87C]">
                  Kota Baru Parahyangan
                </span>
              </div>
            </div>
            <p className="text-gray-300 mb-6">
              Membangun ukhuwah islamiyah melalui ibadah, dakwah, dan kepedulian
              sosial untuk memakmurkan rumah Allah.
            </p>
            <div className="flex space-x-3">
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center bg-white/10 hover:bg-[#C6A87C] rounded-full transition-all"
              >
                <i className="ri-facebook-fill text-xl"></i>
              </a>
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center bg-white/10 hover:bg-[#C6A87C] rounded-full transition-all"
              >
                <i className="ri-instagram-line text-xl"></i>
              </a>
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center bg-white/10 hover:bg-[#C6A87C] rounded-full transition-all"
              >
                <i className="ri-youtube-fill text-xl"></i>
              </a>
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center bg-white/10 hover:bg-[#C6A87C] rounded-full transition-all"
              >
                <i className="ri-whatsapp-line text-xl"></i>
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-6 text-[#C6A87C]">Navigasi</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="/"
                  className="text-gray-300 hover:text-[#C6A87C] transition-colors flex items-center"
                >
                  <i className="ri-arrow-right-s-line mr-2"></i>
                  Beranda
                </a>
              </li>
              <li>
                <a
                  href="/tentang"
                  className="text-gray-300 hover:text-[#C6A87C] transition-colors flex items-center"
                >
                  <i className="ri-arrow-right-s-line mr-2"></i>
                  Tentang Kami
                </a>
              </li>
              <li>
                <a
                  href="/jadwal-kajian"
                  className="text-gray-300 hover:text-[#C6A87C] transition-colors flex items-center"
                >
                  <i className="ri-arrow-right-s-line mr-2"></i>
                  Jadwal Kajian
                </a>
              </li>
              <li>
                <a
                  href="/berita"
                  className="text-gray-300 hover:text-[#C6A87C] transition-colors flex items-center"
                >
                  <i className="ri-arrow-right-s-line mr-2"></i>
                  Berita & Artikel
                </a>
              </li>
              <li>
                <a
                  href="/kontak"
                  className="text-gray-300 hover:text-[#C6A87C] transition-colors flex items-center"
                >
                  <i className="ri-arrow-right-s-line mr-2"></i>
                  Hubungi Kami
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-6 text-[#C6A87C]">
              Program Donasi
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="/wakaf"
                  className="text-gray-300 hover:text-[#C6A87C] transition-colors flex items-center"
                >
                  <i className="ri-arrow-right-s-line mr-2"></i>
                  Wakaf Masjid
                </a>
              </li>
              <li>
                <a
                  href="/infaq"
                  className="text-gray-300 hover:text-[#C6A87C] transition-colors flex items-center"
                >
                  <i className="ri-arrow-right-s-line mr-2"></i>
                  Infaq & Sedekah
                </a>
              </li>
              <li>
                <a
                  href="/zakat"
                  className="text-gray-300 hover:text-[#C6A87C] transition-colors flex items-center"
                >
                  <i className="ri-arrow-right-s-line mr-2"></i>
                  Zakat
                </a>
              </li>
              <li>
                <a
                  href="/laporan-keuangan"
                  className="text-gray-300 hover:text-[#C6A87C] transition-colors flex items-center"
                >
                  <i className="ri-arrow-right-s-line mr-2"></i>
                  Laporan Keuangan
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-6 text-[#C6A87C]">
              Kontak Kami
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <i className="ri-map-pin-line text-[#C6A87C] mr-3 mt-1 text-xl"></i>
                <span className="text-gray-300">
                  Jl. Kota Baru Parahyangan
                  <br />
                  Bandung Barat, Jawa Barat
                  <br />
                  40553
                </span>
              </li>
              <li className="flex items-center">
                <i className="ri-phone-line text-[#C6A87C] mr-3 text-xl"></i>
                <a
                  href="tel:+622287654321"
                  className="text-gray-300 hover:text-[#C6A87C] transition-colors"
                >
                  (022) 8765-4321
                </a>
              </li>
              <li className="flex items-center">
                <i className="ri-mail-line text-[#C6A87C] mr-3 text-xl"></i>
                <a
                  href="mailto:info@masjidaukhuwah.id"
                  className="text-gray-300 hover:text-[#C6A87C] transition-colors"
                >
                  info@masjidaukhuwah.id
                </a>
              </li>
              <li className="flex items-center">
                <i className="ri-time-line text-[#C6A87C] mr-3 text-xl"></i>
                <span className="text-gray-300">Buka 24 Jam</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © 2024 Masjid Al-Ukhuwah. Semua hak cipta dilindungi.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <a
                href="https://si-techno.id"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-[#C6A87C] transition-colors text-sm whitespace-nowrap"
              >
                Made with SI-TECHNO.ID
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
