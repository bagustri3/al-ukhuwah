import { Metadata } from 'next';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import DonationContent from './DonationContent';

export const metadata: Metadata = {
  title: 'Donasi & Program Sosial',
  description: 'Salurkan donasi Anda untuk berbagai program sosial Masjid Al-Ukhuwah. Pembangunan masjid, santunan anak yatim, beasiswa, dan program kemanusiaan.',
  keywords: ['donasi masjid', 'donasi islam', 'program sosial', 'santunan anak yatim', 'beasiswa', 'pembangunan masjid'],
  openGraph: {
    title: 'Donasi & Program Sosial | Masjid Al-Ukhuwah',
    description: 'Salurkan donasi Anda untuk berbagai program sosial Masjid Al-Ukhuwah.',
    type: 'website',
  },
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com'}/donasi`,
  },
};

export default function DonasiPage() {
  const donateSchema = {
    '@context': 'https://schema.org',
    '@type': 'DonateAction',
    name: 'Donasi Masjid Al-Ukhuwah',
    description: 'Salurkan donasi untuk berbagai program sosial dan pembangunan masjid',
    recipient: {
      '@type': 'Mosque',
      name: 'Masjid Al-Ukhuwah'
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(donateSchema),
        }}
      />
      <div className="min-h-screen bg-white">
        <Navbar />
        <DonationContent />
        <Footer />
      </div>
    </>
  );
}
