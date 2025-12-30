"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

interface Surah {
  nomor: number;
  nama: string;
  nama_latin: string;
  arti: string;
  jumlah_ayat: number;
  tempat_turun: string;
  deskripsi: string;
}

export default function QuranPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedJuz, setSelectedJuz] = useState<number | null>(null);
  const [surahs, setSurahs] = useState<Surah[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSurah, setSelectedSurah] = useState<Surah | null>(null);
  const [lastRead, setLastRead] = useState<{
    surahNumber: number;
    surahName: string;
    ayahNumber: number;
  } | null>(null);

  useEffect(() => {
    const fetchSurahs = async () => {
      try {
        const response = await fetch(
          "https://quran-api.santrikoding.com/api/surah"
        );
        const data = await response.json();
        setSurahs(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching surahs:", error);
        setLoading(false);
      }
    };

    fetchSurahs();
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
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
    }
  }, []);

  const juzMapping: { [key: number]: number } = {
    1: 1,
    2: 1,
    3: 3,
    4: 4,
    5: 6,
    6: 7,
    7: 8,
    8: 9,
    9: 10,
    10: 11,
    11: 11,
    12: 12,
    13: 13,
    14: 13,
    15: 14,
    16: 14,
    17: 15,
    18: 15,
    19: 16,
    20: 16,
    21: 17,
    22: 17,
    23: 18,
    24: 18,
    25: 18,
    26: 19,
    27: 19,
    28: 20,
    29: 20,
    30: 21,
    31: 21,
    32: 21,
    33: 21,
    34: 22,
    35: 22,
    36: 22,
    37: 23,
    38: 23,
    39: 23,
    40: 24,
    41: 24,
    42: 25,
    43: 25,
    44: 25,
    45: 25,
    46: 26,
    47: 26,
    48: 26,
    49: 26,
    50: 26,
    51: 26,
    52: 27,
    53: 27,
    54: 27,
    55: 27,
    56: 27,
    57: 27,
    58: 28,
    59: 28,
    60: 28,
    61: 28,
    62: 28,
    63: 28,
    64: 28,
    65: 28,
    66: 28,
    67: 29,
    68: 29,
    69: 29,
    70: 29,
    71: 29,
    72: 29,
    73: 29,
    74: 29,
    75: 29,
    76: 29,
    77: 29,
    78: 30,
    79: 30,
    80: 30,
    81: 30,
    82: 30,
    83: 30,
    84: 30,
    85: 30,
    86: 30,
    87: 30,
    88: 30,
    89: 30,
    90: 30,
    91: 30,
    92: 30,
    93: 30,
    94: 30,
    95: 30,
    96: 30,
    97: 30,
    98: 30,
    99: 30,
    100: 30,
    101: 30,
    102: 30,
    103: 30,
    104: 30,
    105: 30,
    106: 30,
    107: 30,
    108: 30,
    109: 30,
    110: 30,
    111: 30,
    112: 30,
    113: 30,
    114: 30,
  };

  const filteredSurahs = surahs.filter((surah) => {
    const matchesSearch =
      surah.nama_latin.toLowerCase().includes(searchTerm.toLowerCase()) ||
      surah.arti.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesJuz =
      selectedJuz === null || juzMapping[surah.nomor] === selectedJuz;
    return matchesSearch && matchesJuz;
  });

  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Al-Quran Digital",
    description:
      "114 Surah lengkap dengan teks Arab, Latin, terjemahan Indonesia, dan audio murottal",
    url: `${
      process.env.NEXT_PUBLIC_SITE_URL || "https://al-ukhuwah.com"
    }/quran`,
    applicationCategory: "ReligiousApplication",
    operatingSystem: "Web Browser",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(webAppSchema),
        }}
      />
      <div className="min-h-screen bg-white">
        <Navbar />

        <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#2C3E50] to-[#1A2530]">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Al-Qur'an Digital
              </h1>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                114 Surah lengkap dengan teks Arab, Latin, terjemahan Indonesia,
                dan audio murottal
              </p>
            </div>
            <div className={`block md:hidden space-y-6 mb-6`}>
              {lastRead && (
                <div className="bg-gradient-to-br from-[#C6A87C] to-[#B89968] rounded-2xl p-6 shadow-xl text-white">
                  <div className="w-14 h-14 flex items-center justify-center bg-white/20 rounded-full mb-4">
                    <i className="ri-bookmark-line text-2xl"></i>
                  </div>
                  <h3 className="text-xl font-bold mb-2">Terakhir Dibaca</h3>
                  <p className="text-white/80 mb-4 text-sm">
                    Lanjutkan bacaan Anda
                  </p>
                  <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 mb-4">
                    <p className="text-sm text-white/80 mb-1">
                      Surah {lastRead.surahName}
                    </p>
                    <p className="text-xl font-bold">
                      Ayat {lastRead.ayahNumber}
                    </p>
                  </div>
                  <Link
                    href={`/quran/${lastRead.surahNumber}?ayah=${lastRead.ayahNumber}`}
                  >
                    <button className="w-full bg-white text-[#C6A87C] py-3 rounded-full hover:bg-gray-100 transition-all font-semibold whitespace-nowrap">
                      Lanjutkan Membaca
                    </button>
                  </Link>
                </div>
              )}

              {!lastRead && (
                <div className="bg-gradient-to-br from-[#C6A87C] to-[#B89968] rounded-2xl p-6 shadow-xl text-white">
                  <div className="w-14 h-14 flex items-center justify-center bg-white/20 rounded-full mb-4">
                    <i className="ri-bookmark-line text-2xl"></i>
                  </div>
                  <h3 className="text-xl font-bold mb-2">Terakhir Dibaca</h3>
                  <p className="text-white/80 mb-4 text-sm">
                    Mulai membaca Al-Qur'an
                  </p>
                  <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 mb-4">
                    <p className="text-sm text-white/80 mb-1">
                      Belum ada bacaan
                    </p>
                    <p className="text-xl font-bold">-</p>
                  </div>
                  <Link href="/quran/1">
                    <button className="w-full bg-white text-[#C6A87C] py-3 rounded-full hover:bg-gray-100 transition-all font-semibold whitespace-nowrap">
                      Mulai Membaca
                    </button>
                  </Link>
                </div>
              )}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                {loading ? (
                  <div className="text-white text-center py-12">
                    Memuat data...
                  </div>
                ) : (
                  <div className="space-y-4">
                    {filteredSurahs.map((surah) => (
                      <div
                        key={surah.nomor}
                        onClick={() => setSelectedSurah(surah)}
                        className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/20 transition-all cursor-pointer group border border-white/10"
                      >
                        <div className="flex flex-col-reverse md:flex-row md:items-center md:justify-between">
                          <div className="flex items-start md:items-center space-x-4">
                            <div className="w-14 h-14 flex items-center justify-center bg-[#C6A87C] rounded-full font-bold text-white text-lg">
                              {surah.nomor}
                            </div>

                            <div>
                              <h3 className="text-white font-semibold text-lg group-hover:text-[#C6A87C] transition-colors">
                                {surah.nama_latin}
                              </h3>

                              <p className="text-gray-400 text-sm">
                                {surah.arti} • {surah.jumlah_ayat} Ayat • Juz{" "}
                                {juzMapping[surah.nomor]} • {surah.tempat_turun}
                              </p>
                            </div>
                          </div>

                          {/* Arabic name */}
                          <div className="flex w-full justify-center text-center md:w-auto md:justify-end md:text-right">
                            <p className="text-3xl text-[#C6A87C] font-lpmq">
                              {surah.nama}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-6">
                {/* <div className="bg-white rounded-2xl p-6 shadow-xl">
                  <h3 className="text-xl font-bold text-[#2C3E50] mb-4 flex items-center">
                    <i className="ri-filter-3-line mr-2"></i>
                    Filter Juz
                  </h3>
                  <button
                    onClick={() => setSelectedJuz(null)}
                    className={`w-full mb-3 py-2 rounded-lg font-semibold transition-all whitespace-nowrap ${
                      selectedJuz === null
                        ? "bg-[#C6A87C] text-white"
                        : "bg-gray-100 text-[#2C3E50] hover:bg-gray-200"
                    }`}
                  >
                    Semua Juz
                  </button>
                  <div className="grid grid-cols-5 gap-2">
                    {Array.from({ length: 30 }, (_, i) => i + 1).map((juz) => (
                      <button
                        key={juz}
                        onClick={() => setSelectedJuz(juz)}
                        className={`w-full aspect-square rounded-xl font-semibold transition-all whitespace-nowrap ${
                          selectedJuz === juz
                            ? "bg-[#C6A87C] text-white shadow-lg"
                            : "bg-gray-100 text-[#2C3E50] hover:bg-gray-200"
                        }`}
                      >
                        {juz}
                      </button>
                    ))}
                  </div>
                </div> */}
                <div className="hidden md:block">
                  {lastRead && (
                    <div className="bg-gradient-to-br from-[#C6A87C] to-[#B89968] rounded-2xl p-6 shadow-xl text-white">
                      <div className="w-14 h-14 flex items-center justify-center bg-white/20 rounded-full mb-4">
                        <i className="ri-bookmark-line text-2xl"></i>
                      </div>
                      <h3 className="text-xl font-bold mb-2">
                        Terakhir Dibaca
                      </h3>
                      <p className="text-white/80 mb-4 text-sm">
                        Lanjutkan bacaan Anda
                      </p>
                      <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 mb-4">
                        <p className="text-sm text-white/80 mb-1">
                          Surah {lastRead.surahName}
                        </p>
                        <p className="text-xl font-bold">
                          Ayat {lastRead.ayahNumber}
                        </p>
                      </div>
                      <Link
                        href={`/quran/${lastRead.surahNumber}?ayah=${lastRead.ayahNumber}`}
                      >
                        <button className="w-full bg-white text-[#C6A87C] py-3 rounded-full hover:bg-gray-100 transition-all font-semibold whitespace-nowrap">
                          Lanjutkan Membaca
                        </button>
                      </Link>
                    </div>
                  )}

                  {!lastRead && (
                    <div className="bg-gradient-to-br from-[#C6A87C] to-[#B89968] rounded-2xl p-6 shadow-xl text-white">
                      <div className="w-14 h-14 flex items-center justify-center bg-white/20 rounded-full mb-4">
                        <i className="ri-bookmark-line text-2xl"></i>
                      </div>
                      <h3 className="text-xl font-bold mb-2">
                        Terakhir Dibaca
                      </h3>
                      <p className="text-white/80 mb-4 text-sm">
                        Mulai membaca Al-Qur'an
                      </p>
                      <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 mb-4">
                        <p className="text-sm text-white/80 mb-1">
                          Belum ada bacaan
                        </p>
                        <p className="text-xl font-bold">-</p>
                      </div>
                      <Link href="/quran/1">
                        <button className="w-full bg-white text-[#C6A87C] py-3 rounded-full hover:bg-gray-100 transition-all font-semibold whitespace-nowrap">
                          Mulai Membaca
                        </button>
                      </Link>
                    </div>
                  )}
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-xl">
                  <h3 className="text-lg font-bold text-[#2C3E50] mb-3">
                    Statistik
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 text-sm">Total Surah</span>
                      <span className="font-bold text-[#2C3E50]">114</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 text-sm">Total Ayat</span>
                      <span className="font-bold text-[#2C3E50]">6,236</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 text-sm">Total Juz</span>
                      <span className="font-bold text-[#2C3E50]">30</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 text-sm">Makkiyah</span>
                      <span className="font-bold text-[#2C3E50]">86</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 text-sm">Madaniyah</span>
                      <span className="font-bold text-[#2C3E50]">28</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {selectedSurah && (
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedSurah(null)}
          >
            <div
              className="bg-white rounded-3xl max-w-2xl w-full max-h-[80vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 bg-gradient-to-r from-[#C6A87C] to-[#B89968] p-6 rounded-t-3xl">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-3xl font-lpmq text-white mb-2">
                      {selectedSurah.nama}
                    </h3>
                    <h4 className="text-2xl font-bold text-white">
                      {selectedSurah.nama_latin}
                    </h4>
                    <p className="text-white/90">{selectedSurah.arti}</p>
                  </div>
                  <button
                    onClick={() => setSelectedSurah(null)}
                    className="w-10 h-10 flex items-center justify-center bg-white/20 hover:bg-white/30 rounded-full text-white transition-all whitespace-nowrap"
                  >
                    <i className="ri-close-line text-2xl"></i>
                  </button>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center space-x-4 mb-6 pb-6 border-b border-gray-200">
                  <div className="w-12 h-12 flex items-center justify-center bg-[#C6A87C] rounded-full font-bold text-white">
                    {selectedSurah.nomor}
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">
                      {selectedSurah.jumlah_ayat} Ayat • Juz{" "}
                      {juzMapping[selectedSurah.nomor]}
                    </p>
                    <p className="text-sm text-gray-600">
                      Diturunkan di {selectedSurah.tempat_turun}
                    </p>
                  </div>
                </div>

                <div
                  className="prose prose-sm max-w-none text-[#2C3E50] leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: selectedSurah.deskripsi }}
                />

                <Link href={`/quran/${selectedSurah.nomor}`}>
                  <button className="w-full mt-6 bg-[#C6A87C] hover:bg-[#B89968] text-white py-4 rounded-full font-semibold transition-all whitespace-nowrap">
                    Baca Surah Lengkap
                  </button>
                </Link>
              </div>
            </div>
          </div>
        )}

        <Footer />
      </div>
    </>
  );
}
