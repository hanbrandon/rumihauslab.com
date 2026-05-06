import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Create Account | RumiHaus Lab',
  description: 'Create an account to join RumiHaus Lab and start using our services.',
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: 'https://rumihauslab.com/signup',
  },
};

export default function SignupLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
