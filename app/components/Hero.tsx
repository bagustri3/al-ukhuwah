"use client";

import Link from "next/link";
import Navbar from "./Navbar";

export default function Hero() {
  return (
    <div className="relative min-h-screen">
      <Navbar />

      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://readdy.ai/api/search-image?query=Beautiful%20grand%20mosque%20interior%20with%20elegant%20Islamic%20architecture%20featuring%20ornate%20golden%20domes%20intricate%20arabesque%20patterns%20and%20soft%20natural%20lighting%20streaming%20through%20arched%20windows%20creating%20a%20serene%20and%20spiritual%20atmosphere%20with%20clean%20marble%20floors%20and%20peaceful%20ambiance%20suitable%20for%20prayer%20and%20reflection&width=1920&height=1080&seq=hero001&orientation=landscape')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#2C3E50]/95 via-[#2C3E50]/85 to-transparent"></div>
      </div>

      <div className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <div className="inline-block bg-[#C6A87C]/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <span className="text-[#C6A87C] font-semibold text-sm">
                🕌 Digital Hub Umat
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Masjid Al-Ukhuwah
            </h1>

            <p className="text-2xl md:text-3xl text-[#C6A87C] mb-4 font-serif">
              Kota Baru Parahyangan
            </p>

            <p className="text-lg md:text-xl text-gray-200 mb-8 leading-relaxed max-w-2xl">
              Membangun ukhuwah islamiyah melalui ibadah, dakwah, dan kepedulian
              sosial. Bergabunglah bersama kami dalam memakmurkan rumah Allah.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/donasi"
                className="bg-[#C6A87C] text-white px-8 py-4 rounded-full hover:bg-[#B89968] transition-all font-semibold text-lg shadow-lg hover:shadow-xl whitespace-nowrap inline-flex items-center"
              >
                <i className="ri-hand-heart-line mr-2 text-xl"></i>
                Donasi Sekarang
              </Link>
              <Link
                href="/quran"
                className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-full hover:bg-white/20 transition-all font-semibold text-lg border-2 border-white/30 whitespace-nowrap inline-flex items-center"
              >
                <i className="ri-book-open-line mr-2 text-xl"></i>
                Baca Al-Qur'an
              </Link>
            </div>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <div className="w-12 h-12 flex items-center justify-center bg-[#C6A87C] rounded-full mb-4">
                  <i className="ri-community-line text-2xl text-white"></i>
                </div>
                <h3 className="text-3xl font-bold text-white mb-2">2,500+</h3>
                <p className="text-gray-200">Jamaah Aktif</p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <div className="w-12 h-12 flex items-center justify-center bg-[#C6A87C] rounded-full mb-4">
                  <i className="ri-calendar-event-line text-2xl text-white"></i>
                </div>
                <h3 className="text-3xl font-bold text-white mb-2">48+</h3>
                <p className="text-gray-200">Kajian per Bulan</p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <div className="w-12 h-12 flex items-center justify-center bg-[#C6A87C] rounded-full mb-4">
                  <i className="ri-hand-heart-line text-2xl text-white"></i>
                </div>
                <h3 className="text-3xl font-bold text-white mb-2">1,200+</h3>
                <p className="text-gray-200">Donatur Setia</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
