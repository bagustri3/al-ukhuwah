'use client';

import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function LiveStreaming() {
  const [activeTab, setActiveTab] = useState<'live' | 'upcoming' | 'archive'>('live');

  const liveStreams = [
    {
      id: 1,
      title: 'Sholat Maghrib Berjamaah',
      status: 'live',
      viewers: 234,
      startTime: '18:15 WIB',
      thumbnail: 'https://readdy.ai/api/search-image?query=Beautiful%20mosque%20interior%20during%20maghrib%20prayer%20congregation%20rows%20of%20worshippers%20praying%20together%20warm%20golden%20lighting%20peaceful%20atmosphere%20traditional%20Islamic%20architecture&width=800&height=450&seq=live1&orientation=landscape',
      streamUrl: 'https://www.youtube.com/embed/live_stream_id_1'
    }
  ];

  const upcomingStreams = [
    {
      id: 2,
      title: 'Kajian Tafsir Al-Quran',
      ustadz: 'Ustadz Dr. Ahmad Fauzi, Lc., MA',
      scheduledTime: 'Senin, 20 Januari 2025 - 19:30 WIB',
      thumbnail: 'https://readdy.ai/api/search-image?query=Islamic%20scholar%20preparing%20for%20Quran%20tafsir%20lecture%20modern%20mosque%20interior%20microphone%20setup%20professional%20lighting%20peaceful%20atmosphere%20books%20and%20notes%20on%20desk&width=800&height=450&seq=upcoming1&orientation=landscape',
      description: 'Kajian mendalam tentang tafsir juz 30 dengan metode tematik'
    },
    {
      id: 3,
      title: 'Sholat Isya Berjamaah',
      ustadz: 'Imam Masjid',
      scheduledTime: 'Setiap Hari - 19:45 WIB',
      thumbnail: 'https://readdy.ai/api/search-image?query=Mosque%20interior%20prepared%20for%20isha%20prayer%20evening%20time%20soft%20lighting%20empty%20prayer%20hall%20peaceful%20atmosphere%20traditional%20Islamic%20architecture%20ready%20for%20congregation&width=800&height=450&seq=upcoming2&orientation=landscape',
      description: 'Sholat Isya berjamaah dilanjutkan dengan dzikir dan doa'
    },
    {
      id: 4,
      title: 'Kajian Fiqih Muamalah',
      ustadz: 'Ustadz Prof. Muhammad Hasan, MA',
      scheduledTime: 'Selasa, 21 Januari 2025 - 20:00 WIB',
      thumbnail: 'https://readdy.ai/api/search-image?query=Modern%20Islamic%20lecture%20hall%20setup%20for%20fiqh%20muamalah%20class%20whiteboard%20presentation%20area%20professional%20lighting%20contemporary%20mosque%20interior%20educational%20setting&width=800&height=450&seq=upcoming3&orientation=landscape',
      description: 'Membahas hukum-hukum transaksi modern dalam perspektif Islam'
    },
    {
      id: 5,
      title: 'Sholat Subuh Berjamaah',
      ustadz: 'Imam Masjid',
      scheduledTime: 'Setiap Hari - 04:45 WIB',
      thumbnail: 'https://readdy.ai/api/search-image?query=Mosque%20interior%20at%20dawn%20before%20fajr%20prayer%20early%20morning%20soft%20blue%20lighting%20peaceful%20atmosphere%20empty%20prayer%20hall%20traditional%20Islamic%20architecture%20serene%20environment&width=800&height=450&seq=upcoming4&orientation=landscape',
      description: 'Sholat Subuh berjamaah dilanjutkan dengan kultum singkat'
    }
  ];

  const archivedStreams = [
    {
      id: 6,
      title: 'Kajian Sirah Nabawiyah - Perang Badar',
      ustadz: 'Ustadz Drs. Abdullah Rahman',
      date: '15 Januari 2025',
      duration: '1:45:30',
      views: 1250,
      thumbnail: 'https://readdy.ai/api/search-image?query=Islamic%20history%20lecture%20about%20Battle%20of%20Badr%20traditional%20mosque%20setting%20ustadz%20teaching%20historical%20maps%20displayed%20engaged%20audience%20educational%20atmosphere&width=800&height=450&seq=archive1&orientation=landscape',
      videoUrl: 'https://www.youtube.com/embed/archived_video_1'
    },
    {
      id: 7,
      title: 'Tarawih Ramadhan 1445H - Malam ke-27',
      ustadz: 'Imam Masjid',
      date: '10 Januari 2025',
      duration: '2:15:00',
      views: 3420,
      thumbnail: 'https://readdy.ai/api/search-image?query=Ramadan%20tarawih%20prayer%20night%20beautiful%20mosque%20interior%20full%20congregation%20rows%20of%20worshippers%20peaceful%20atmosphere%20traditional%20Islamic%20lighting%20spiritual%20environment&width=800&height=450&seq=archive2&orientation=landscape',
      videoUrl: 'https://www.youtube.com/embed/archived_video_2'
    },
    {
      id: 8,
      title: 'Kajian Kitab Riyadhus Shalihin',
      ustadz: 'Ustadz H. Ibrahim Khalil, Lc',
      date: '8 Januari 2025',
      duration: '1:30:20',
      views: 890,
      thumbnail: 'https://readdy.ai/api/search-image?query=Traditional%20Islamic%20book%20study%20session%20Riyadhus%20Shalihin%20ustadz%20reading%20from%20classical%20text%20students%20listening%20attentively%20peaceful%20mosque%20interior&width=800&height=450&seq=archive3&orientation=landscape',
      videoUrl: 'https://www.youtube.com/embed/archived_video_3'
    },
    {
      id: 9,
      title: 'Khutbah Jumat - Pentingnya Silaturahmi',
      ustadz: 'Khatib Jumat',
      date: '5 Januari 2025',
      duration: '45:15',
      views: 2150,
      thumbnail: 'https://readdy.ai/api/search-image?query=Friday%20khutbah%20sermon%20khatib%20delivering%20speech%20from%20minbar%20full%20congregation%20listening%20mosque%20interior%20traditional%20Islamic%20architecture%20spiritual%20atmosphere&width=800&height=450&seq=archive4&orientation=landscape',
      videoUrl: 'https://www.youtube.com/embed/archived_video_4'
    },
    {
      id: 10,
      title: 'Kajian Akidah Ahlussunnah',
      ustadz: 'Ustadz Dr. Yusuf Mansur, Lc., MA',
      date: '3 Januari 2025',
      duration: '1:50:45',
      views: 1680,
      thumbnail: 'https://readdy.ai/api/search-image?query=Islamic%20theology%20aqidah%20lecture%20professional%20ustadz%20teaching%20large%20audience%20mosque%20main%20hall%20Islamic%20calligraphy%20background%20serious%20educational%20atmosphere&width=800&height=450&seq=archive5&orientation=landscape',
      videoUrl: 'https://www.youtube.com/embed/archived_video_5'
    },
    {
      id: 11,
      title: 'Tausiyah Malam Tahun Baru Islam',
      ustadz: 'Ustadz Dr. Ahmad Fauzi, Lc., MA',
      date: '1 Januari 2025',
      duration: '1:20:30',
      views: 2890,
      thumbnail: 'https://readdy.ai/api/search-image?query=Islamic%20New%20Year%20celebration%20tausiyah%20special%20event%20decorated%20mosque%20interior%20ustadz%20giving%20speech%20festive%20atmosphere%20Islamic%20decorations&width=800&height=450&seq=archive6&orientation=landscape',
      videoUrl: 'https://www.youtube.com/embed/archived_video_6'
    }
  ];

  const broadcastSchema = {
    '@context': 'https://schema.org',
    '@type': 'BroadcastService',
    name: 'Live Streaming Masjid Al-Ukhuwah',
    description: 'Saksikan kajian dan sholat berjamaah secara langsung dari masjid',
    url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com'}/live-streaming`,
    broadcastDisplayName: 'Masjid Al-Ukhuwah Live',
    broadcaster: {
      '@type': 'Mosque',
      name: 'Masjid Al-Ukhuwah'
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(broadcastSchema),
        }}
      />
      <div className="min-h-screen bg-white">
        <Navbar />
        
        <div className="pt-20">
          <div 
            className="relative h-[400px] flex items-center justify-center"
            style={{
              backgroundImage: 'url(https://readdy.ai/api/search-image?query=Modern%20mosque%20broadcasting%20studio%20professional%20camera%20equipment%20live%20streaming%20setup%20beautiful%20Islamic%20interior%20technology%20meets%20tradition%20peaceful%20atmosphere&width=1920&height=400&seq=streamherobg&orientation=landscape)',
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50"></div>
            <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
              <h1 className="text-5xl font-bold mb-4">Live Streaming</h1>
              <p className="text-xl mb-6">Saksikan kajian dan sholat berjamaah secara langsung dari masjid</p>
              <div className="flex items-center justify-center gap-2 text-lg">
                <i className="ri-live-line text-2xl"></i>
                <span>Streaming Berkualitas HD</span>
              </div>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-4 py-16">
            <div className="mb-12">
              <div className="flex gap-2 justify-center bg-gray-100 p-1 rounded-full max-w-md mx-auto">
                <button
                  onClick={() => setActiveTab('live')}
                  className={`flex-1 px-6 py-3 rounded-full font-semibold transition-all whitespace-nowrap ${
                    activeTab === 'live'
                      ? 'bg-red-500 text-white shadow-lg'
                      : 'text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 flex items-center justify-center">
                      <i className="ri-live-line text-xl"></i>
                    </div>
                    <span>Live Now</span>
                  </div>
                </button>
                <button
                  onClick={() => setActiveTab('upcoming')}
                  className={`flex-1 px-6 py-3 rounded-full font-semibold transition-all whitespace-nowrap ${
                    activeTab === 'upcoming'
                      ? 'bg-blue-500 text-white shadow-lg'
                      : 'text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 flex items-center justify-center">
                      <i className="ri-calendar-line text-xl"></i>
                    </div>
                    <span>Upcoming</span>
                  </div>
                </button>
                <button
                  onClick={() => setActiveTab('archive')}
                  className={`flex-1 px-6 py-3 rounded-full font-semibold transition-all whitespace-nowrap ${
                    activeTab === 'archive'
                      ? 'bg-gray-700 text-white shadow-lg'
                      : 'text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 flex items-center justify-center">
                      <i className="ri-play-circle-line text-xl"></i>
                    </div>
                    <span>Archive</span>
                  </div>
                </button>
              </div>
            </div>

            {activeTab === 'live' && (
              <div>
                {liveStreams.length > 0 ? (
                  <div className="space-y-8">
                    {liveStreams.map(stream => (
                      <div key={stream.id} className="bg-white rounded-3xl shadow-xl overflow-hidden">
                        <div className="relative">
                          <div className="aspect-video bg-gray-900">
                            <img 
                              src={stream.thumbnail} 
                              alt={stream.title}
                              className="w-full h-full object-cover object-top"
                            />
                          </div>
                          <div className="absolute top-6 left-6">
                            <div className="bg-red-500 text-white px-4 py-2 rounded-full font-semibold flex items-center gap-2 animate-pulse">
                              <div className="w-3 h-3 bg-white rounded-full"></div>
                              <span>LIVE</span>
                            </div>
                          </div>
                          <div className="absolute top-6 right-6">
                            <div className="bg-black/70 text-white px-4 py-2 rounded-full font-semibold flex items-center gap-2">
                              <div className="w-5 h-5 flex items-center justify-center">
                                <i className="ri-eye-line"></i>
                              </div>
                              <span>{stream.viewers} viewers</span>
                            </div>
                          </div>
                        </div>
                        <div className="p-8">
                          <h2 className="text-3xl font-bold text-gray-900 mb-4">{stream.title}</h2>
                          <div className="flex items-center gap-3 text-gray-600">
                            <div className="w-6 h-6 flex items-center justify-center">
                              <i className="ri-time-line text-xl"></i>
                            </div>
                            <span>Dimulai pukul {stream.startTime}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-16 bg-gray-50 rounded-3xl">
                    <div className="w-24 h-24 flex items-center justify-center mx-auto mb-6 text-gray-300">
                      <i className="ri-live-line text-8xl"></i>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Tidak Ada Streaming Live</h3>
                    <p className="text-gray-600">Saat ini tidak ada streaming yang sedang berlangsung</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'upcoming' && (
              <div className="grid md:grid-cols-2 gap-8">
                {upcomingStreams.map(stream => (
                  <div key={stream.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all">
                    <div className="relative h-64">
                      <img 
                        src={stream.thumbnail} 
                        alt={stream.title}
                        className="w-full h-full object-cover object-top"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="bg-blue-500 text-white px-4 py-2 rounded-full font-semibold inline-flex items-center gap-2">
                          <div className="w-5 h-5 flex items-center justify-center">
                            <i className="ri-calendar-line"></i>
                          </div>
                          <span>Upcoming</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">{stream.title}</h3>
                      
                      <div className="space-y-3 mb-4">
                        <div className="flex items-center gap-3 text-gray-700">
                          <div className="w-6 h-6 flex items-center justify-center">
                            <i className="ri-user-line text-xl"></i>
                          </div>
                          <span className="font-medium">{stream.ustadz}</span>
                        </div>
                        
                        <div className="flex items-center gap-3 text-gray-700">
                          <div className="w-6 h-6 flex items-center justify-center">
                            <i className="ri-time-line text-xl"></i>
                          </div>
                          <span>{stream.scheduledTime}</span>
                        </div>
                      </div>
                      
                      <p className="text-gray-600 mb-4 leading-relaxed">{stream.description}</p>
                      
                      <button className="w-full bg-blue-500 text-white py-3 rounded-full font-semibold hover:bg-blue-600 transition-all whitespace-nowrap flex items-center justify-center gap-2">
                        <div className="w-5 h-5 flex items-center justify-center">
                          <i className="ri-notification-line text-xl"></i>
                        </div>
                        <span>Set Reminder</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'archive' && (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {archivedStreams.map(stream => (
                  <div key={stream.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all cursor-pointer">
                    <div className="relative h-48">
                      <img 
                        src={stream.thumbnail} 
                        alt={stream.title}
                        className="w-full h-full object-cover object-top"
                      />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-all">
                        <div className="w-16 h-16 flex items-center justify-center bg-white/90 rounded-full">
                          <i className="ri-play-fill text-4xl text-gray-900"></i>
                        </div>
                      </div>
                      <div className="absolute bottom-2 right-2">
                        <span className="bg-black/80 text-white px-2 py-1 rounded text-sm font-semibold">
                          {stream.duration}
                        </span>
                      </div>
                    </div>
                    
                    <div className="p-5">
                      <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">{stream.title}</h3>
                      
                      <p className="text-sm text-gray-600 mb-3">{stream.ustadz}</p>
                      
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 flex items-center justify-center">
                            <i className="ri-eye-line"></i>
                          </div>
                          <span>{stream.views.toLocaleString()} views</span>
                        </div>
                        <span>{stream.date}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-16 bg-gradient-to-br from-purple-600 to-purple-800 rounded-3xl p-12 text-white text-center">
              <div className="w-20 h-20 flex items-center justify-center mx-auto mb-6">
                <i className="ri-youtube-line text-6xl"></i>
              </div>
              <h2 className="text-3xl font-bold mb-4">Subscribe Channel YouTube Kami</h2>
              <p className="text-xl mb-8 text-white/90">Dapatkan notifikasi setiap ada kajian dan streaming baru</p>
              <button className="bg-white text-purple-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all whitespace-nowrap inline-flex items-center gap-3">
                <div className="w-6 h-6 flex items-center justify-center">
                  <i className="ri-youtube-fill text-2xl"></i>
                </div>
                <span>Subscribe Sekarang</span>
              </button>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </>
  );
}
