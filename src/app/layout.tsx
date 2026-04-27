import type { ReactNode } from 'react';
import '../styles/globals.css';

export const metadata = {
  metadataBase: new URL('https://rumihauslab.com'),
  title: 'RumiHaus Lab | Premium Shoe Cleaning & Care',
  description:
    'Expert shoe and sneaker cleaning services in Los Angeles and Orange County. Quality care and deep cleaning for all your favorite footwear.',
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
  return (
    <html lang="en">
      <body className="font-sans bg-white text-gray-900 antialiased">{children}</body>
    </html>
  );
};

export default RootLayout;
