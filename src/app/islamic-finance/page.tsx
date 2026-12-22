import type { Metadata } from 'next';
import IslamicFinanceClient from './IslamicFinanceClient';

export const metadata: Metadata = {
  title: 'Islamic Finance | Axoora Business',
  description:
    'Shariah-compliant Murabaha inventory and equipment financing for Nigerian businesses. Zero compounding interest, fixed transparent markup.',
};

export default function IslamicFinancePage() {
  return <IslamicFinanceClient />;
}
