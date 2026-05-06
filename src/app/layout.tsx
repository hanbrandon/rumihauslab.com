import type { ReactNode } from 'react';
import '../styles/globals.css';

export const metadata = {
  metadataBase: new URL('https://rumihauslab.com'),
  title: 'RumiHaus Lab | Premium Shoe Cleaning & Care',
  description:
    'Expert shoe and sneaker cleaning services in Los Angeles and Orange County. Quality care and deep cleaning for all your favorite footwear.',
  alternates: {
    canonical: 'https://rumihauslab.com',
  },
  openGraph: {
    title: 'RumiHaus Lab | Premium Shoe Cleaning & Care',
    description:
      'Expert shoe cleaning services in LA and Orange County. Deep cleaning and care for your sneakers.',
    url: 'https://rumihauslab.com',
    siteName: 'RumiHaus Lab',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'RumiHaus Lab - Professional Shoe Care',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RumiHaus Lab | Premium Shoe Cleaning & Care',
    description: 'Expert shoe and sneaker cleaning service.',
    images: ['/og-image.png'],
  },
  icons: {
    icon: '/favicon.ico',
  },
};

const RootLayout = ({ children }: { children: ReactNode }) => {
  const businessSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LocalBusiness',
        '@id': 'https://rumihauslab.com/#business',
        name: 'RumiHaus Lab',
        url: 'https://rumihauslab.com',
        image: 'https://rumihauslab.com/og-image.png',
        telephone: '+1-714-732-1810',
        priceRange: '$$',
        description:
          'Professional shoe and sneaker cleaning network serving Los Angeles and Orange County.',
        address: {
          '@type': 'PostalAddress',
          addressRegion: 'CA',
          addressCountry: 'US',
        },
        areaServed: [
          {
            '@type': 'AdministrativeArea',
            name: 'Los Angeles County',
          },
          {
            '@type': 'AdministrativeArea',
            name: 'Orange County',
          },
        ],
        makesOffer: {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Professional Shoe and Sneaker Cleaning',
            serviceType: 'Shoe cleaning and restoration',
          },
        },
      },
      {
        '@type': 'WebSite',
        '@id': 'https://rumihauslab.com/#website',
        name: 'RumiHaus Lab',
        url: 'https://rumihauslab.com',
        publisher: {
          '@id': 'https://rumihauslab.com/#business',
        },
      },
    ],
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
        />
      </head>
      <body className="font-sans bg-white text-gray-900 antialiased">{children}</body>
    </html>
  );
};

export default RootLayout;
