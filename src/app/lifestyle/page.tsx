import type { Metadata } from 'next';
import LifestyleClient from './LifestyleClient';

export const metadata: Metadata = {
  title: 'Axoora Lifestyle | Flights, Rides, Events & Hotels | Axoora',
  description:
    'Book flights, rides, event tickets, and hotels directly from your Axoora wallet with instant confirmation and refund protection.',
};

export default function LifestylePage() {
  return <LifestyleClient />;
}
