import type { Metadata } from 'next';
import IslamicFinanceClient from './IslamicFinanceClient';

export const metadata: Metadata = {
  title: 'Islamic Finance | Axoora Business',
  description:
    'Sharia-compliant SME and equipment asset financing—including solar panels, hybrid energy systems, and inventory—structured via the right Sharia-compliant investment vehicle with zero compound interest.',
};

export default function IslamicFinancePage() {
  return <IslamicFinanceClient />;
}
