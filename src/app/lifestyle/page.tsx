import type { Metadata } from 'next';
import LifestyleClient from './LifestyleClient';
import { SITE_URL } from '../../lib/seo';

export const metadata: Metadata = {
  title: 'Axoora Lifestyle | Flights, Rides, Events & Hotels',
  description:
    'Book flights, hail rides, grab event tickets, and reserve hotels directly from your Axoora wallet with instant confirmation and refund tracking. Banking services provided in partnership with CBN-licensed, NDIC-insured Rubies Microfinance Bank Limited.',
  alternates: {
    canonical: `${SITE_URL}/lifestyle`,
  },
  openGraph: {
    title: 'Axoora Lifestyle | Flights, Rides, Events & Hotels',
    description:
      'Book flights, rides, event tickets, and hotels directly from your Axoora wallet with instant confirmation and refund tracking.',
    url: `${SITE_URL}/lifestyle`,
    images: [
      {
        url: '/axoora-og.png',
        width: 1200,
        height: 630,
        alt: 'Axoora Lifestyle — Flights, Rides, Events & Hotels',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Axoora Lifestyle | Flights, Rides, Events & Hotels',
    description:
      'Book flights, rides, event tickets, and hotels from your Axoora wallet without leaving the app.',
    images: ['/axoora-og.png'],
  },
};

export default function LifestylePage() {
  return <LifestyleClient />;
}
