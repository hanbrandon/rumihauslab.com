import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Service Locations | RumiHaus Lab',
  description: 'Find a professional shoe cleaning shop near you in Los Angeles or Orange County.',
  alternates: {
    canonical: 'https://rumihauslab.com/locations',
  },
};

export default function LocationsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
