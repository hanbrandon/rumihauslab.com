import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Forgot Password | RumiHaus Lab',
  description: 'Recover access to your RumiHaus Lab account.',
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: 'https://rumihauslab.com/forgot-password',
  },
};

export default function ForgotPasswordLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
