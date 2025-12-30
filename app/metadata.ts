export const siteConfig = {
  name: 'Masjid Al-Ukhuwah',
  description: 'Website resmi Masjid Al-Ukhuwah Kota Baru Parahyangan. Platform digital untuk donasi, kajian, Al-Quran online, jadwal sholat, dan informasi masjid.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com',
  ogImage: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com'}/og-image.jpg`,
  keywords: [
    'masjid',
    'masjid al-ukhuwah',
    'kota baru parahyangan',
    'jadwal sholat',
    'kajian islam',
    'al-quran online',
    'donasi masjid',
    'zakat',
    'infaq',
    'wakaf',
    'berita islam',
    'live streaming kajian',
    'pustaka islam',
    'laporan keuangan masjid'
  ]
};

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Mosque',
  name: 'Masjid Al-Ukhuwah',
  description: 'Masjid Al-Ukhuwah adalah masjid modern di Kota Baru Parahyangan yang menyediakan berbagai layanan keagamaan dan sosial untuk umat Islam.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com',
  logo: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com'}/logo.png`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Kota Baru Parahyangan',
    addressLocality: 'Bandung',
    addressRegion: 'Jawa Barat',
    addressCountry: 'ID'
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+62-xxx-xxxx-xxxx',
    contactType: 'customer service',
    availableLanguage: ['id', 'Indonesian']
  },
  sameAs: [
    'https://facebook.com/masjidalukhuwah',
    'https://instagram.com/masjidalukhuwah',
    'https://youtube.com/@masjidalukhuwah'
  ]
};
