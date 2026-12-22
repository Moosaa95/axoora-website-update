import { JournalArticle, FaqItem } from '../types';

export const BRAND_LOGO_URL = 'https://raw.githubusercontent.com/shadcn-ui/ui/main/apps/www/public/apple-touch-icon.png';

export const COMPANY_INFO = {
  name: 'AXOORA FINANCIAL TECHNOLOGIES LTD',
  brand: 'Axoora',
  rcNumber: 'RC 1894231',
  office: 'Suite 08 Block C, Cappador Mall. 85 Aguiyi Ironsi Street Maitama. Abuja',
  supportEmail: 'support@axoora.ai',
  pressEmail: 'press@axoora.ai',
  careersEmail: 'careers@axoora.ai',
  whatsappNumber: '+234 911 000 2966',
  whatsappUrl: 'https://wa.me/2349110002966?text=Hello%20Axoora%20AI%2C%20I%20want%20to%20bank%20with%20you',
  legalNotice: 'AXOORA FINANCIAL TECHNOLOGIES LTD is a financial institution operating in compliance with Central Bank of Nigeria regulations. Eligible deposits are insured by the Nigeria Deposit Insurance Corporation up to the statutory limit. Axoora will never ask for your PIN, password, or one-time code on this website, on WhatsApp, or by phone.',
  safetyWarning: 'Axoora will never ask for your PIN, password, or one-time code in chat, on WhatsApp, or by phone.',
  trustLine: 'AXOORA FINANCIAL TECHNOLOGIES LTD is supervised by the Central Bank of Nigeria. Eligible deposits are insured by NDIC.',
};

export const VALUES_LIST = [
  {
    title: 'Security',
    tag: 'Locked Doors',
    description: 'We lock the door on money and data, and we never ask for a PIN on the website or a phone call.',
  },
  {
    title: 'Ownership',
    tag: 'Named Care',
    description: 'Your problem has a name on our side; we do not pass you around.',
  },
  {
    title: 'Integrity',
    tag: 'The True Thing',
    description: 'We tell the true thing; fees and terms are visible; Islamic products stay free of interest.',
  },
  {
    title: 'Passion',
    tag: 'The Life Across',
    description: 'We care about the life on the other side of the transfer.',
  },
  {
    title: 'Teamwork',
    tag: 'One House',
    description: 'Personal, business and agents are one house; you should not meet six different companies.',
  },
  {
    title: 'Innovative',
    tag: 'Useful New',
    description: 'New is useful, or it is not new enough — Ajo becomes Paycircle, a first account sits beside a card and a booking.',
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'art-1',
    category: 'Engineering',
    title: 'Designing resilient NIBSS payment rails for intermittent networks',
    summary: 'How our engineering team built idempotent retry mechanisms and offline-tolerant handshakes that settle transfers across erratic rural cellular signals.',
    readTime: '6 min read',
    date: 'September 2026',
    author: 'Axoora Engineering',
  },
  {
    id: 'art-2',
    category: 'Technology',
    title: 'Natural language intent resolution for Nigerian commerce on WhatsApp',
    summary: 'Understanding speech and text in Nigerian English, Pidgin, Hausa, Yoruba, and Igbo to execute zero-friction transfers and account queries safely.',
    readTime: '8 min read',
    date: 'September 2026',
    author: 'Axoora AI Research',
  },
  {
    id: 'art-3',
    category: 'Business',
    title: 'Why interest-free Islamic finance creates resilient merchant supply chains',
    summary: 'Examining how risk-sharing and ethical asset backing protect market traders from the debt cycles common in conventional high-interest microfinance.',
    readTime: '7 min read',
    date: 'August 2026',
    author: 'Treasury & Islamic Products',
  },
  {
    id: 'art-4',
    category: 'Guides',
    title: 'A guide to Paycircle: bringing traditional Ajo thrift into a licensed room',
    summary: 'A clear walkthrough of rotational contributions, escrow protection, member turns, and why Paycircle is purely communal thrift, not a loan.',
    readTime: '5 min read',
    date: 'August 2026',
    author: 'Customer Experience',
  },
  {
    id: 'art-5',
    category: 'Engineering',
    title: 'Virtual card isolation and dynamic rolling CVV architecture',
    summary: 'How isolating dollar card transactions prevents cross-border fraud while allowing Nigerian businesses and consumers to settle global SaaS subscriptions safely.',
    readTime: '6 min read',
    date: 'July 2026',
    author: 'Card Systems Group',
  },
  {
    id: 'art-6',
    category: 'Business',
    title: 'The dignity of informal commerce: banking the market trader properly',
    summary: 'Why moving beyond pity narratives to deliver professional merchant NUBANs, transparent fees, and reliable POS terminals transforms local enterprise.',
    readTime: '5 min read',
    date: 'July 2026',
    author: 'Market Operations',
  },
];

export const FAQ_LIST: FaqItem[] = [
  {
    id: 'faq-transfer-pending',
    category: 'Sending Money',
    question: 'My transfer is still pending. What now?',
    answer:
      'A stalled transfer gets a deadline. It settles by then, or it is reversed to your wallet.',
    order: 1,
    isActive: true,
    tags: ['transfer', 'pending', 'stalled', 'reversal'],
  },
  {
    id: 'faq-name-mismatch',
    category: 'Sending Money',
    question: 'The name on the account did not match. Can I still send?',
    answer:
      'You will see the name the bank returned. If it is not who you meant, stop and check before you approve.',
    order: 2,
    isActive: true,
    tags: ['transfer', 'name', 'verification', 'account'],
  },
  {
    id: 'faq-raise-limit',
    category: 'Account & Limits',
    question: 'How do I raise my limit?',
    answer:
      'Your tier sets your limit. Account in the app shows your tier and what the next one gives you.',
    order: 3,
    isActive: true,
    tags: ['tier', 'limit', 'kyc', 'upgrade'],
  },
  {
    id: 'faq-money-not-arrive',
    category: 'Account & Limits',
    question: 'Someone sent money and it did not arrive.',
    answer:
      'If it would push you past your tier cap it is turned back at the sender, so it never lands.',
    order: 4,
    isActive: true,
    tags: ['tier', 'cap', 'incoming', 'transfer'],
  },
  {
    id: 'faq-fee-transparency',
    category: 'Fees & Transfers',
    question: 'Will I ever be charged without seeing it first?',
    answer:
      'No. Any fee appears on the confirm screen, next to the amount, before you approve the payment.',
    order: 5,
    isActive: true,
    tags: ['fees', 'charges', 'transparency'],
  },
  {
    id: 'faq-failed-transfer-fee',
    category: 'Fees & Transfers',
    question: 'What happens to the fee if a transfer fails?',
    answer:
      'A failure tells you whether you were charged. If you were, it comes back with the money.',
    order: 6,
    isActive: true,
    tags: ['fees', 'failed', 'refund', 'reversal'],
  },
  {
    id: 'faq-dollar-card-pricing',
    category: 'Cards',
    question: 'Is the Dollar card priced in dollars?',
    answer:
      'The card spends from its own dollar balance. How it is priced is still to be confirmed.',
    order: 7,
    isActive: true,
    tags: ['cards', 'dollar', 'usd', 'pricing'],
  },
];
