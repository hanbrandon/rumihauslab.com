import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Staff Sign In | RumiHaus Lab',
  description: 'Sign in to your RumiHaus Lab account to manage locations and services.',
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: 'https://rumihauslab.com/login',
  },
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
