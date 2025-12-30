import { Metadata } from 'next';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import NewsDetail from './NewsDetail';

export const metadata: Metadata = {
  title: 'Berita & Artikel Islam',
  description: 'Berita terkini, artikel, dan informasi seputar kegiatan Masjid Al-Ukhuwah dan dunia Islam. Update event, program sosial, dan kajian Islam.',
  keywords: ['berita islam', 'artikel islam', 'berita masjid', 'kegiatan masjid', 'event islam', 'program sosial'],
  openGraph: {
    title: 'Berita & Artikel Islam | Masjid Al-Ukhuwah',
    description: 'Berita terkini, artikel, dan informasi seputar kegiatan Masjid Al-Ukhuwah dan dunia Islam.',
    type: 'website',
  },
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com'}/berita`,
  },
};

export default function BeritaPage() {
  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Berita & Artikel Islam',
    description: 'Kumpulan berita dan artikel seputar kegiatan Masjid Al-Ukhuwah dan dunia Islam',
    url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com'}/berita`
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(collectionSchema),
        }}
      />
      <div className="min-h-screen bg-white">
        <Navbar />
        <NewsDetail />
        <Footer />
      </div>
    </>
  );
}
