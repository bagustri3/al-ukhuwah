"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

interface SurahDetailProps {
  surahId: number;
}

interface Ayah {
  nomor: number;
  ar: string;
  tr: string;
  idn: string;
}

interface SurahData {
  nomor: number;
  nama: string;
  nama_latin: string;
  arti: string;
  jumlah_ayat: number;
  tempat_turun: string;
  deskripsi: string;
  audio: string;
  ayat: Ayah[];
}

interface Bookmark {
  surahNumber: number;
  surahName: string;
  ayahNumber: number;
  ayahText: string;
  timestamp: string;
}

export default function SurahDetail({ surahId }: SurahDetailProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentAyah, setCurrentAyah] = useState<number | null>(null);
  const [showTranslation, setShowTranslation] = useState(true);
  const [fontSize, setFontSize] = useState(24);
  const [surahData, setSurahData] = useState<SurahData | null>(null);
  const [loading, setLoading] = useState(true);
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [showBookmarks, setShowBookmarks] = useState(false);

  useEffect(() => {
    const fetchSurahDetail = async () => {
      try {
        const response = await fetch(
          `https://quran-api.santrikoding.com/api/surah/${surahId}`
        );
        const data = await response.json();
        setSurahData(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching surah detail:", error);
        setLoading(false);
      }
    };

    fetchSurahDetail();
  }, [surahId]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedBookmarks = localStorage.getItem("quranBookmarks");
      if (savedBookmarks) {
        setBookmarks(JSON.parse(savedBookmarks));
      }
    }
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const ayahParam = params.get("ayah");

    if (ayahParam) {
      const ayahNumber = parseInt(ayahParam, 10);
      const element = document.getElementById(`ayah-${ayahNumber}`);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "center" });
        setCurrentAyah(ayahNumber);
      }
    }
  }, [surahData]);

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

  const handlePlayAudio = () => {
    if (!surahData) return;

    const audio = new Audio(surahData.audio);
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      setCurrentAyah(null);
    } else {
      audio.play();
      setIsPlaying(true);
      setCurrentAyah(null);
      audio.onended = () => {
        setIsPlaying(false);
        setCurrentAyah(null);
      };
    }
  };

  useEffect(() => {
    if (surahData) {
      const saveLastRead = () => {
        const lastRead = {
          surahNumber: surahData.nomor,
          surahName: surahData.nama_latin,
          ayahNumber: 1,
          timestamp: new Date().toISOString(),
        };
        document.cookie = `lastRead=${JSON.stringify(
          lastRead
        )}; path=/; max-age=31536000`;
      };

      saveLastRead();
    }
  }, [surahData]);

  const handleAyahView = (ayahNumber: number) => {
    if (surahData) {
      const lastRead = {
        surahNumber: surahData.nomor,
        surahName: surahData.nama_latin,
        ayahNumber: ayahNumber,
        timestamp: new Date().toISOString(),
      };
      document.cookie = `lastRead=${JSON.stringify(
        lastRead
      )}; path=/; max-age=31536000`;
    }
  };

  const isBookmarked = (ayahNumber: number) => {
    return bookmarks.some(
      (bookmark) =>
        bookmark.surahNumber === surahId && bookmark.ayahNumber === ayahNumber
    );
  };

  const toggleBookmark = (ayah: Ayah) => {
    if (!surahData) return;

    const existingIndex = bookmarks.findIndex(
      (bookmark) =>
        bookmark.surahNumber === surahId && bookmark.ayahNumber === ayah.nomor
    );

    let newBookmarks: Bookmark[];

    if (existingIndex !== -1) {
      newBookmarks = bookmarks.filter((_, index) => index !== existingIndex);
    } else {
      const newBookmark: Bookmark = {
        surahNumber: surahData.nomor,
        surahName: surahData.nama_latin,
        ayahNumber: ayah.nomor,
        ayahText: ayah.ar,
        timestamp: new Date().toISOString(),
      };
      newBookmarks = [...bookmarks, newBookmark];
    }

    setBookmarks(newBookmarks);
    if (typeof window !== "undefined") {
      localStorage.setItem("quranBookmarks", JSON.stringify(newBookmarks));
    }
  };

  const removeBookmark = (surahNumber: number, ayahNumber: number) => {
    const newBookmarks = bookmarks.filter(
      (bookmark) =>
        !(
          bookmark.surahNumber === surahNumber &&
          bookmark.ayahNumber === ayahNumber
        )
    );
    setBookmarks(newBookmarks);
    if (typeof window !== "undefined") {
      localStorage.setItem("quranBookmarks", JSON.stringify(newBookmarks));
    }
  };

  if (loading || !surahData) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#2C3E50] to-[#1A2530]">
          <div className="max-w-5xl mx-auto text-center">
            <div className="text-white text-xl">Memuat surah...</div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#2C3E50] to-[#1A2530]">
        <div className="max-w-5xl mx-auto">
          <Link href="/quran">
            <button className="flex items-center text-white hover:text-[#C6A87C] transition-colors mb-6 whitespace-nowrap">
              <i className="ri-arrow-left-line mr-2 text-xl"></i>
              Kembali ke Daftar Surah
            </button>
          </Link>

          <div className="bg-gradient-to-r from-[#C6A87C] to-[#B89968] rounded-3xl p-8 md:p-12 text-center text-white mb-8">
            <div className="flex items-center justify-center mb-4">
              <div className="w-16 h-16 flex items-center justify-center bg-white/20 rounded-full font-bold text-2xl">
                {surahData.nomor}
              </div>
            </div>
            <h1 className="text-5xl font-lpmq mb-3">{surahData.nama}</h1>
            <h2 className="text-3xl font-bold mb-2">{surahData.nama_latin}</h2>
            <p className="text-xl text-white/90 mb-4">{surahData.arti}</p>
            <div className="flex items-center justify-center space-x-6 text-white/80">
              <span>{surahData.jumlah_ayat} Ayat</span>
              <span>•</span>
              <span>Juz {juzMapping[surahData.nomor]}</span>
              <span>•</span>
              <span>{surahData.tempat_turun}</span>
            </div>

            <div className="flex gap-2 items-center justify-center mt-5 text-white/80">
              <button
                onClick={() => handlePlayAudio()}
                className="w-10 h-10 flex items-center justify-center bg-white hover:bg-[#C6A87C] text-[#C6A87C] hover:text-white rounded-full transition-all shadow-md whitespace-nowrap"
              >
                <i
                  className={`${isPlaying ? "ri-pause-fill" : "ri-play-fill"}`}
                ></i>
              </button>
              <span>Dengarkan</span>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xl mb-8">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-6 border-b border-gray-200">
              <div className="flex flex-col md:flex-row items-center gap-2 space-x-4">
                <button
                  onClick={() => setShowTranslation(!showTranslation)}
                  className={`px-4 py-2 rounded-full font-semibold transition-all whitespace-nowrap ${
                    showTranslation
                      ? "bg-[#C6A87C] text-white"
                      : "bg-gray-100 text-[#2C3E50] hover:bg-gray-200"
                  }`}
                >
                  <i className="ri-translate-2 mr-2"></i>
                  Terjemahan
                </button>
                <button
                  onClick={() => setShowBookmarks(!showBookmarks)}
                  className="px-4 py-2 rounded-full font-semibold transition-all whitespace-nowrap bg-gray-100 text-[#2C3E50] hover:bg-gray-200 relative"
                >
                  <i className="ri-bookmark-line mr-2"></i>
                  Bookmark ({bookmarks.length})
                </button>
              </div>

              <div className="flex items-center space-x-3">
                <span className="text-sm text-gray-600">Ukuran Teks:</span>
                <button
                  onClick={() => setFontSize(Math.max(16, fontSize - 2))}
                  className="w-8 h-8 flex items-center justify-center bg-gray-100 hover:bg-gray-200 rounded-full transition-all whitespace-nowrap"
                >
                  <i className="ri-subtract-line"></i>
                </button>
                <span className="text-sm font-semibold text-[#2C3E50] w-8 text-center">
                  {fontSize}
                </span>
                <button
                  onClick={() => setFontSize(Math.min(36, fontSize + 2))}
                  className="w-8 h-8 flex items-center justify-center bg-gray-100 hover:bg-gray-200 rounded-full transition-all whitespace-nowrap"
                >
                  <i className="ri-add-line"></i>
                </button>
              </div>
            </div>

            <div className="space-y-8">
              {surahData.ayat.map((ayah) => (
                <div
                  id={`ayah-${ayah.nomor}`}
                  key={`ayah-${ayah.nomor}`}
                  className={`p-6 rounded-2xl transition-all ${
                    currentAyah === ayah.nomor
                      ? "bg-[#C6A87C]/10 border-2 border-[#C6A87C]"
                      : "bg-gray-50 border-2 border-transparent hover:border-gray-200"
                  }`}
                  onMouseEnter={() => handleAyahView(ayah.nomor)}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 flex items-center justify-center bg-[#C6A87C] text-white rounded-full font-semibold">
                        {ayah.nomor}
                      </div>
                      {/* <button
                        onClick={() => handlePlayAudio(ayah.nomor)}
                        className="w-10 h-10 flex items-center justify-center bg-white hover:bg-[#C6A87C] text-[#C6A87C] hover:text-white rounded-full transition-all shadow-md whitespace-nowrap"
                      >
                        <i
                          className={`${
                            isPlaying && currentAyah === ayah.nomor
                              ? "ri-pause-fill"
                              : "ri-play-fill"
                          }`}
                        ></i>
                      </button> */}
                    </div>
                    <button
                      onClick={() => toggleBookmark(ayah)}
                      className={`w-10 h-10 flex items-center justify-center rounded-full transition-all whitespace-nowrap ${
                        isBookmarked(ayah.nomor)
                          ? "text-[#C6A87C] bg-[#C6A87C]/10 hover:bg-[#C6A87C]/20"
                          : "text-gray-400 hover:text-[#C6A87C] hover:bg-white"
                      }`}
                    >
                      <i
                        className={`text-xl ${
                          isBookmarked(ayah.nomor)
                            ? "ri-bookmark-fill"
                            : "ri-bookmark-line"
                        }`}
                      ></i>
                    </button>
                  </div>

                  <p
                    className="text-right font-lpmq leading-loose text-[#2C3E50] mb-4"
                    style={{ fontSize: `${fontSize}px` }}
                  >
                    {ayah.ar}
                  </p>

                  <p
                    className="text-gray-600 italic mb-3 leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: ayah.tr }}
                  ></p>

                  {showTranslation && (
                    <div className="bg-white p-4 rounded-xl border-l-4 border-[#C6A87C]">
                      <p className="text-[#2C3E50] leading-relaxed">
                        {ayah.idn}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {surahData.nomor > 1 && (
              <Link href={`/quran/${surahData.nomor - 1}`}>
                <button className="w-full bg-white hover:bg-gray-50 text-[#2C3E50] py-4 px-6 rounded-2xl font-semibold transition-all shadow-lg flex items-center justify-center whitespace-nowrap">
                  <i className="ri-arrow-left-line mr-2"></i>
                  Surah Sebelumnya
                </button>
              </Link>
            )}
            {surahData.nomor < 114 && (
              <Link href={`/quran/${surahData.nomor + 1}`}>
                <button className="w-full bg-[#C6A87C] hover:bg-[#B89968] text-white py-4 px-6 rounded-2xl font-semibold transition-all shadow-lg flex items-center justify-center whitespace-nowrap">
                  Surah Selanjutnya
                  <i className="ri-arrow-right-line ml-2"></i>
                </button>
              </Link>
            )}
          </div>
        </div>
      </div>

      {showBookmarks && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setShowBookmarks(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-3xl w-full max-h-[80vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-gradient-to-r from-[#C6A87C] to-[#B89968] p-6 rounded-t-3xl">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-1">
                    Ayat yang Ditandai
                  </h3>
                  <p className="text-white/90">
                    {bookmarks.length} ayat tersimpan
                  </p>
                </div>
                <button
                  onClick={() => setShowBookmarks(false)}
                  className="w-10 h-10 flex items-center justify-center bg-white/20 hover:bg-white/30 rounded-full text-white transition-all whitespace-nowrap"
                >
                  <i className="ri-close-line text-2xl"></i>
                </button>
              </div>
            </div>

            <div className="p-6">
              {bookmarks.length === 0 ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 flex items-center justify-center bg-gray-100 rounded-full mx-auto mb-4">
                    <i className="ri-bookmark-line text-4xl text-gray-400"></i>
                  </div>
                  <p className="text-gray-600 text-lg">
                    Belum ada ayat yang ditandai
                  </p>
                  <p className="text-gray-400 text-sm mt-2">
                    Tandai ayat favorit Anda dengan menekan ikon bookmark
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {bookmarks.map((bookmark, index) => (
                    <div
                      key={index}
                      className="bg-gray-50 rounded-2xl p-5 hover:bg-gray-100 transition-all"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 flex items-center justify-center bg-[#C6A87C] text-white rounded-full font-semibold text-sm">
                            {bookmark.surahNumber}:{bookmark.ayahNumber}
                          </div>
                          <div>
                            <h4 className="font-semibold text-[#2C3E50]">
                              {bookmark.surahName}
                            </h4>
                            <p className="text-sm text-gray-500">
                              Ayat {bookmark.ayahNumber}
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={() =>
                            removeBookmark(
                              bookmark.surahNumber,
                              bookmark.ayahNumber
                            )
                          }
                          className="w-9 h-9 flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all whitespace-nowrap"
                        >
                          <i className="ri-delete-bin-line text-lg"></i>
                        </button>
                      </div>
                      <p className="text-right font-arabic text-2xl leading-loose text-[#2C3E50] mb-3">
                        {bookmark.ayahText}
                      </p>
                      <Link href={`/quran/${bookmark.surahNumber}?ayah=${bookmark.ayahNumber}`}>
                        <button
                          onClick={() => setShowBookmarks(false)}
                          className="w-full bg-[#C6A87C] hover:bg-[#B89968] text-white py-2 rounded-full font-semibold transition-all text-sm whitespace-nowrap"
                        >
                          Buka Surah
                        </button>
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
