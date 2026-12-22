import type { Metadata } from 'next';
import { LegalContactView } from '../../components/LegalContactView';

export const metadata: Metadata = {
  title: 'Privacy Policy | Axoora',
  description:
    'Data Protection and Privacy Policy for Axoora Financial Technologies Limited in compliance with the Nigeria Data Protection Act 2023 (NDPA).',
};

export default function PrivacyPage() {
  return <LegalContactView initialTab="privacy" />;
}
