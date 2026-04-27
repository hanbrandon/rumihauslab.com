import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Staff Sign In | RumiHaus Lab',
  description: 'Sign in to your RumiHaus Lab account to manage locations and services.',
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
