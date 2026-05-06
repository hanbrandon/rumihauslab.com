import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Reset Password | RumiHaus Lab',
  description: 'Reset access to your RumiHaus Lab account.',
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: 'https://rumihauslab.com/reset-password',
  },
};

export default function ResetPasswordLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
