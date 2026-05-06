import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy | RumiHaus Lab',
  description:
    'Review how RumiHaus Lab collects, uses, and protects personal information for service customers and partners.',
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: 'https://rumihauslab.com/privacy',
  },
};

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
