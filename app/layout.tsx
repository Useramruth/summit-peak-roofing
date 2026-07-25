import './globals.css';
import type { Metadata } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://summitpeakroofing.com'),
  title: {
    default: 'Summit Peak Roofing | Dallas Roofing Company - Roof Repair & Replacement',
    template: '%s | Summit Peak Roofing',
  },
  description:
    'Dallas top-rated roofing company. Roof repair, roof replacement, storm damage restoration, commercial & metal roofing. Licensed, insured, 24/7 emergency service. Get a free estimate today.',
  keywords: [
    'Dallas Roofing Company',
    'Roof Repair Dallas',
    'Commercial Roofing Dallas',
    'Emergency Roof Repair',
    'Roof Replacement Dallas',
    'Storm Damage Roofing Dallas',
    'Metal Roofing Dallas',
    'Summit Peak Roofing',
  ],
  authors: [{ name: 'Summit Peak Roofing' }],
  creator: 'Summit Peak Roofing',
  publisher: 'Summit Peak Roofing',
  alternates: {
    canonical: 'https://summitpeakroofing.com',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://summitpeakroofing.com',
    siteName: 'Summit Peak Roofing',
    title: 'Summit Peak Roofing | Dallas Roofing Company - Roof Repair & Replacement',
    description:
      'Premium residential and commercial roofing solutions trusted by thousands of homeowners across Texas. Licensed, insured, 24/7 emergency service.',
    images: [
      {
        url: 'https://images.pexels.com/photos/32716845/pexels-photo-32716845.jpeg?auto=compress&cs=tinysrgb&w=1200',
        width: 1200,
        height: 630,
        alt: 'Summit Peak Roofing - Dallas Roofing Company',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Summit Peak Roofing | Dallas Roofing Company',
    description:
      'Premium residential and commercial roofing solutions trusted by thousands of homeowners across Texas.',
    images: [
      'https://images.pexels.com/photos/32716845/pexels-photo-32716845.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  category: 'home improvement',
};

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'RoofingContractor',
  name: 'Summit Peak Roofing',
  description:
    'Premium residential and commercial roofing solutions in Dallas, Texas. Roof repair, replacement, storm damage, commercial and metal roofing.',
  url: 'https://summitpeakroofing.com',
  telephone: '+1-214-555-0199',
  priceRange: '$$',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Dallas',
    addressRegion: 'TX',
    addressCountry: 'US',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 32.7767,
    longitude: -96.797,
  },
  areaServed: ['Dallas', 'Fort Worth', 'Plano', 'Frisco', 'Arlington', 'Texas'],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    reviewCount: '527',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '07:00',
      closes: '19:00',
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
