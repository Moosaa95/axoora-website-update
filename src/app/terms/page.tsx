import type { Metadata } from 'next';
import { LegalContactView } from '../../components/LegalContactView';

export const metadata: Metadata = {
  title: 'Terms of Service | Axoora',
  description:
    'Terms of Service and Customer Agreement governing the AXOORA AI Application and financial services in partnership with Rubies MFB.',
};

export default function TermsPage() {
  return <LegalContactView initialTab="terms" />;
}
