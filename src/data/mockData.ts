import { JournalArticle, FaqItem } from '../types';

export const BRAND_LOGO_URL = 'https://raw.githubusercontent.com/shadcn-ui/ui/main/apps/www/public/apple-touch-icon.png';

export const COMPANY_INFO = {
  name: 'AXOORA FINANCIAL TECHNOLOGIES LTD',
  brand: 'Axoora',
  rcNumber: 'RC 9375796',
  scumlNumber: 'SC 151515497',
  ndpcNumber: 'NDPC/DCP/14747',
  lenderLicences: 'MLK/W22/157/2026 & MLK/W22/107/2026',
  office: 'Suite 08 Block C, Cappador Mall. 85 Aguiyi Ironsi Street Maitama. Abuja',
  supportEmail: 'Support@axoora.ai',
  pressEmail: 'press@axoora.ai',
  careersEmail: 'careers@axoora.ai',
  whatsappNumber: '08138076729',
  whatsappUrl: 'https://wa.me/2348138076729?text=Hello%20Axoora%20AI%2C%20I%20want%20to%20bank%20with%20you',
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
    id: 'faq-what-is-axoora',
    category: 'General',
    question: 'What is AXOORA AI?',
    answer:
      'AXOORA AI is your intelligent, AI-powered financial assistant that makes money management simple and affordable. You can chat naturally to send instant transfers, pay bills, track expenses, save smarter, access solar financing, get a global eSIM, or join group savings (Pay Circles)—all with transparent, competitive fees.',
    order: 1,
    isActive: true,
    tags: ['axoora', 'ai', 'assistant', 'transfers', 'esim', 'solar'],
  },
  {
    id: 'faq-safe-secure',
    category: 'Security',
    question: 'Is AXOORA AI safe and secure?',
    answer:
      'Yes, AXOORA AI is highly secure. We protect your data and funds using bank-grade encryption on every transaction, biometric authentication (Face ID/fingerprint), and real-time AI-powered fraud detection. All banking services are provided in partnership with Rubies Microfinance Bank Limited, a CBN-licensed and NDIC-insured institution.',
    order: 2,
    isActive: true,
    tags: ['security', 'safe', 'cbn', 'ndic', 'rubies', 'encryption'],
  },
  {
    id: 'faq-how-to-save',
    category: 'Savings & Ajo',
    question: 'How do I save with AXOORA?',
    answer:
      'Our AI assistant makes saving easy with personalized insights, automations (like round-ups and scheduled transfers), goal suggestions, and lock options (time-based or amount-goal) to help you secure funds for milestones. For groups, you can create or join Pay Circles to save and track contributions transparently with friends, family, or colleagues.',
    order: 3,
    isActive: true,
    tags: ['savings', 'pay circles', 'ajo', 'round-ups', 'goals'],
  },
  {
    id: 'faq-pay-bills',
    category: 'Sending Money',
    question: 'Can I pay my bills on AXOORA?',
    answer:
      'Yes! You can pay all your bills instantly via chat commands or the bills menu. We support airtime and data top-ups (MTN, Airtel, Glo, 9mobile), electricity tokens (IKEDC, EKEDC, etc.), cable TV subscriptions (DSTV, GOTV, StarTimes), and other services with full transparency and no hidden fees.',
    order: 4,
    isActive: true,
    tags: ['bills', 'airtime', 'data', 'electricity', 'dstv', 'gotv'],
  },
  {
    id: 'faq-transaction-limits',
    category: 'Account & Limits',
    question: 'What are the transaction limits?',
    answer:
      'Limits are tier-based depending on your KYC level:\n• Tier 1 (Basic): Daily limit of ₦50,000\n• Tier 2 (Standard — BVN and NIN verified): Daily limit of ₦200,000\n• Tier 3 (Full KYC — including address verification): Daily limit of ₦5,000,000\nYou can upgrade your tier in the app by submitting your government-issued ID, BVN, and proof of address. Tier 3 customers may also request a higher single transfer limit by completing an in-app verification process.',
    order: 5,
    isActive: true,
    tags: ['limits', 'tier', 'kyc', 'bvn', 'nin'],
  },
  {
    id: 'faq-automations',
    category: 'Sending Money',
    question: 'How do automations work?',
    answer:
      'You can schedule recurring transfers, automated bill payments, or set up round-up savings. Simply choose your frequency, amount, and source account in the app or chat "Set up automation." You\'ll receive pre-execution notifications and can edit or pause any automation at any time.',
    order: 6,
    isActive: true,
    tags: ['automations', 'recurring', 'schedule', 'round-up'],
  },
  {
    id: 'faq-currencies',
    category: 'General',
    question: 'What currencies can I use?',
    answer:
      'AXOORA AI primarily supports Nigerian Naira (₦) for local transfers, bills, and wallets. For international travel, our built-in global eSIM feature allows you to buy high-speed travel data plans for over 190 countries using your Naira balance.',
    order: 7,
    isActive: true,
    tags: ['currency', 'naira', 'esim', 'international', 'travel'],
  },
  {
    id: 'faq-hidden-fees',
    category: 'Fees & Transfers',
    question: 'Are there any hidden fees?',
    answer:
      'No, we believe in complete transparency. All transaction costs, transfer fees, applicable stamp duty, and bill payment charges are clearly displayed upfront before you confirm any payment, so you always know exactly what will be debited.',
    order: 8,
    isActive: true,
    tags: ['fees', 'charges', 'transparency', 'stamp duty'],
  },
  {
    id: 'faq-business-use',
    category: 'Business',
    question: 'Can I use AXOORA for business?',
    answer:
      'Yes! You can apply to become an approved AXOORA Merchant directly in the app or by emailing support@axoora.ai. Once verified, you can accept secure payments from customers via @username or QR scan, and access a dedicated admin dashboard to manage sales, payouts, and analytics.',
    order: 9,
    isActive: true,
    tags: ['business', 'merchant', 'qr', 'dashboard'],
  },
  {
    id: 'faq-get-started',
    category: 'Account & Limits',
    question: 'How do I get started?',
    answer:
      'Download the AXOORA AI app on iOS or Android, sign up with your phone number or email, and get your dedicated account number instantly. From there, you can start using all standard app features or chatting with the AI. To unlock higher transaction limits, complete identity verification (BVN, NIN, and proof of address) at your convenience.',
    order: 10,
    isActive: true,
    tags: ['onboarding', 'signup', 'download', 'ios', 'android'],
  },
];
