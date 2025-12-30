"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function QuranReader() {
  const [selectedJuz, setSelectedJuz] = useState(1);
  const [lastRead, setLastRead] = useState<{
    surahNumber: number;
    surahName: string;
    ayahNumber: number;
  } | null>(null);

  useEffect(() => {
    const cookies = document.cookie.split("; ");
    const lastReadCookie = cookies.find((row) => row.startsWith("lastRead="));
    if (lastReadCookie) {
      try {
        const data = JSON.parse(
          decodeURIComponent(lastReadCookie.split("=")[1])
        );
        setLastRead(data);
      } catch (e) {
        console.error("Error parsing lastRead cookie:", e);
      }
    }
  }, []);

  const popularSurahs = [
    {
      number: 1,
      name: "Al-Fatihah",
      arabic: "الفاتحة",
      meaning: "Pembukaan",
      verses: 7,
      juz: 1,
    },
    {
      number: 2,
      name: "Al-Baqarah",
      arabic: "البقرة",
      meaning: "Sapi Betina",
      verses: 286,
      juz: 1,
    },
    {
      number: 18,
      name: "Al-Kahf",
      arabic: "الكهف",
      meaning: "Gua",
      verses: 110,
      juz: 15,
    },
    {
      number: 36,
      name: "Yasin",
      arabic: "يس",
      meaning: "Yasin",
      verses: 83,
      juz: 22,
    },
    {
      number: 55,
      name: "Ar-Rahman",
      arabic: "الرحمن",
      meaning: "Yang Maha Pengasih",
      verses: 78,
      juz: 27,
    },
    {
      number: 56,
      name: "Al-Waqiah",
      arabic: "الواقعة",
      meaning: "Hari Kiamat",
      verses: 96,
      juz: 27,
    },
    {
      number: 67,
      name: "Al-Mulk",
      arabic: "الملك",
      meaning: "Kerajaan",
      verses: 30,
      juz: 29,
    },
    {
      number: 78,
      name: "An-Naba",
      arabic: "النبإ",
      meaning: "Berita Besar",
      verses: 40,
      juz: 30,
    },
  ];

  const topics = [
    { name: "Sabar", icon: "ri-heart-pulse-line", verses: 24 },
    { name: "Syukur", icon: "ri-hand-heart-line", verses: 18 },
    { name: "Doa", icon: "ri-hands-pray-line", verses: 32 },
    { name: "Rezeki", icon: "ri-money-dollar-circle-line", verses: 15 },
    { name: "Keluarga", icon: "ri-parent-line", verses: 21 },
    { name: "Ilmu", icon: "ri-book-open-line", verses: 27 },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#2C3E50] to-[#1A2530]">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-white/20">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
                Al-Qur'an Digital
              </h2>
              <p className="text-gray-300 text-lg">
                Baca, dengar, dan pahami Al-Qur'an dengan mudah
              </p>
            </div>
            <Link href="/quran">
              <button className="text-[#C6A87C] hover:text-white transition-colors whitespace-nowrap">
                Lihat Semua →
              </button>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            <div className="lg:col-span-2">
              <div className="bg-gradient-to-br from-[#2C3E50] to-[#1A2530] rounded-3xl p-8 shadow-2xl">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-white">
                    Surah Populer
                  </h3>
                </div>

                <div className="space-y-3">
                  {popularSurahs.map((surah) => (
                    <Link
                      key={`${surah.name}-${surah.number}`}
                      href={`/quran/${surah.number}`}
                      className="group block w-full rounded-2xl bg-white/10 p-5 border border-white/10 hover:bg-white/20 transition-all"
                    >
                      <div className="flex flex-col-reverse md:flex-row items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 flex items-center justify-center bg-[#C6A87C] rounded-full font-bold text-white">
                            {surah.number}
                          </div>

                          <div>
                            <h4 className="text-lg font-semibold text-white group-hover:text-[#C6A87C] transition-colors">
                              {surah.name}
                            </h4>

                            <p className="text-sm text-gray-400">
                              {surah.meaning} • {surah.verses} Ayat • Juz{" "}
                              {surah.juz}
                            </p>
                          </div>
                        </div>

                        <div className="text-right">
                          <p className="text-3xl text-[#C6A87C] font-lpmq mb-1">
                            {surah.arabic}
                          </p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              {lastRead && (
                <div className="bg-gradient-to-br from-[#C6A87C] to-[#B89968] rounded-3xl p-8 shadow-2xl text-white">
                  <div className="w-16 h-16 flex items-center justify-center bg-white/20 rounded-full mb-4">
                    <i className="ri-bookmark-line text-3xl"></i>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Terakhir Dibaca</h3>
                  <p className="text-white/80 mb-4">Lanjutkan bacaan Anda</p>
                  <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 mb-4">
                    <p className="text-sm text-white/80 mb-1">
                      Surah {lastRead.surahName}
                    </p>
                    <p className="text-2xl font-bold">
                      Ayat {lastRead.ayahNumber}
                    </p>
                  </div>
                  <Link href={`/quran/${lastRead.surahNumber}?ayah=${lastRead.ayahNumber}`}>
                    <button className="w-full bg-white text-[#C6A87C] py-3 rounded-full hover:bg-gray-100 transition-all font-semibold whitespace-nowrap">
                      Lanjutkan Membaca
                    </button>
                  </Link>
                </div>
              )}

              {!lastRead && (
                <div className="bg-gradient-to-br from-[#C6A87C] to-[#B89968] rounded-3xl p-8 shadow-2xl text-white">
                  <div className="w-16 h-16 flex items-center justify-center bg-white/20 rounded-full mb-4">
                    <i className="ri-bookmark-line text-3xl"></i>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Terakhir Dibaca</h3>
                  <p className="text-white/80 mb-4">Mulai membaca Al-Qur'an</p>
                  <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 mb-4">
                    <p className="text-sm text-white/80 mb-1">
                      Belum ada bacaan
                    </p>
                    <p className="text-2xl font-bold">-</p>
                  </div>
                  <Link href="/quran/1">
                    <button className="w-full bg-white text-[#C6A87C] py-3 rounded-full hover:bg-gray-100 transition-all font-semibold whitespace-nowrap">
                      Mulai Membaca
                    </button>
                  </Link>
                </div>
              )}

              {/* <div className="bg-white rounded-3xl p-8 shadow-lg border-2 border-gray-100">
                <h3 className="text-xl font-bold text-[#2C3E50] mb-4">Pilih Juz</h3>
                <div className="grid grid-cols-5 gap-2">
                  {Array.from({ length: 30 }, (_, i) => i + 1).map((juz) => (
                    <button
                      key={juz}
                      onClick={() => setSelectedJuz(juz)}
                      className={`w-full aspect-square rounded-xl font-semibold transition-all whitespace-nowrap ${
                        selectedJuz === juz
                          ? 'bg-[#C6A87C] text-white shadow-lg'
                          : 'bg-gray-100 text-[#2C3E50] hover:bg-gray-200'
                      }`}
                    >
                      {juz}
                    </button>
                  ))}
                </div>
              </div> */}
            </div>
          </div>

          {/* <div className="bg-gradient-to-r from-gray-50 to-white rounded-3xl p-8 md:p-12">
            <h3 className="text-3xl font-bold text-[#2C3E50] mb-8 text-center">
              Cari Ayat Berdasarkan Topik
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {topics.map((topic, index) => (
                <div 
                  key={index}
                  className="bg-white rounded-2xl p-6 text-center hover:shadow-xl transition-all cursor-pointer group border-2 border-gray-100 hover:border-[#C6A87C]"
                >
                  <div className="w-16 h-16 flex items-center justify-center bg-[#C6A87C]/10 rounded-full mx-auto mb-3 group-hover:bg-[#C6A87C] transition-all">
                    <i className={`${topic.icon} text-3xl text-[#C6A87C] group-hover:text-white transition-colors`}></i>
                  </div>
                  <h4 className="font-semibold text-[#2C3E50] mb-1">{topic.name}</h4>
                  <p className="text-sm text-gray-500">{topic.verses} Ayat</p>
                </div>
              ))}
            </div>
          </div> */}
        </div>
      </div>
    </section>
  );
}
