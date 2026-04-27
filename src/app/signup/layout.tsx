import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Create Account | RumiHaus Lab',
  description: 'Create an account to join RumiHaus Lab and start using our services.',
};

export default function SignupLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
