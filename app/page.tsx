'use client';

import Hero from './components/Hero';
import PrayerTimes from './components/PrayerTimes';
import DonationPrograms from './components/DonationPrograms';
import QuranReader from './components/QuranReader';
import EventsKajian from './components/EventsKajian';
import NewsArticles from './components/NewsArticles';
import Footer from './components/Footer';

export default function Home() {
  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Masjid Al-Ukhuwah - Digital Hub Umat',
    description: 'Website resmi Masjid Al-Ukhuwah Kota Baru Parahyangan. Platform digital untuk donasi, kajian, Al-Quran online, dan informasi masjid.',
    url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com'}/`,
    mainEntity: {
      '@type': 'Mosque',
      name: 'Masjid Al-Ukhuwah'
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(webPageSchema),
        }}
      />
      <div className="min-h-screen bg-white">
        <Hero />
        <PrayerTimes />
        <DonationPrograms />
        <QuranReader />
        <EventsKajian />
        <NewsArticles />
        <Footer />
      </div>
    </>
  );
}
