import { Metadata } from 'next';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import AboutContent from './AboutContent';

export const metadata: Metadata = {
  title: 'Tentang Kami',
  description: 'Profil lengkap Masjid Al-Ukhuwah Kota Baru Parahyangan. Sejarah, visi misi, fasilitas, pengurus takmir, dan informasi kontak masjid.',
  keywords: ['profil masjid', 'sejarah masjid', 'visi misi masjid', 'fasilitas masjid', 'pengurus masjid', 'takmir masjid'],
  openGraph: {
    title: 'Tentang Kami | Masjid Al-Ukhuwah',
    description: 'Profil lengkap Masjid Al-Ukhuwah Kota Baru Parahyangan. Sejarah, visi misi, fasilitas, dan pengurus takmir.',
    type: 'website',
  },
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com'}/tentang`,
  },
};

export default function TentangPage() {
  const aboutSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'Tentang Masjid Al-Ukhuwah',
    description: 'Profil lengkap Masjid Al-Ukhuwah termasuk sejarah, visi misi, fasilitas, dan pengurus takmir',
    url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com'}/tentang`,
    mainEntity: {
      '@type': 'Mosque',
      name: 'Masjid Al-Ukhuwah',
      foundingDate: '1985'
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(aboutSchema),
        }}
      />
      <div className="min-h-screen bg-white">
        <Navbar />
        <AboutContent />
        <Footer />
      </div>
    </>
  );
}
