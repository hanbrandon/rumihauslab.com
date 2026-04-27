import type { ReactNode } from 'react';
import '../styles/globals.css';

export const metadata = {
  title: 'RumiHaus Lab | Premium Shoe Cleaning & Care',
  description:
    'Professional Sneaker Cleaning & Restoration in Los Angeles (LA) and Orange County (OC). New life for your favorite kicks.',
};

const RootLayout = ({ children }: { children: ReactNode }) => {
  return (
    <html lang="en">
      <body className="font-sans bg-white text-gray-900 antialiased">{children}</body>
    </html>
  );
};

export default RootLayout;
