import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service | RumiHaus Lab',
  description:
    'Read the RumiHaus Lab terms of service for customers, partners, locations, and website use.',
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: 'https://rumihauslab.com/terms',
  },
};

export default function TermsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
