import { Metadata } from 'next';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FinancialReport from './FinancialReport';

export const metadata: Metadata = {
  title: 'Laporan Keuangan',
  description: 'Laporan keuangan transparan Masjid Al-Ukhuwah. Rincian pemasukan, pengeluaran, dan saldo masjid yang dapat diakses oleh jamaah.',
  keywords: ['laporan keuangan masjid', 'transparansi keuangan', 'keuangan masjid', 'donasi masjid'],
  openGraph: {
    title: 'Laporan Keuangan | Masjid Al-Ukhuwah',
    description: 'Laporan keuangan transparan Masjid Al-Ukhuwah dengan rincian lengkap.',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com'}/laporan-keuangan`,
  },
};

export default function LaporanKeuanganPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <FinancialReport />
      <Footer />
    </div>
  );
}
