export type ScreenType = 
  | 'home'
  | 'personal'
  | 'send'
  | 'cards'
  | 'savings'
  | 'ajo'
  | 'lifestyle'
  | 'security'
  | 'fees'
  | 'pricing'
  | 'business'
  | 'payouts'
  | 'islamic-finance'
  | 'pos-agents'
  | 'governance'
  | 'about'
  | 'impact'
  | 'stories'
  | 'journal'
  | 'press'
  | 'events'
  | 'careers'
  | 'help'
  | 'legal'
  | 'contact'
  | 'admin'
  | 'apply';

export interface WaitlistSubmission {
  fullName: string;
  whatsappNumber: string;
  email: string;
  city?: string;
  interest: 'personal' | 'business' | 'pos-agent' | 'aggregator';
  consent: boolean;
}

export interface BankAccount {
  accountNumber: string;
  accountName: string;
  bankName: string;
  balance: number;
  currency: string;
  tier: string;
}

export interface JournalArticle {
  id: string;
  category: 'Engineering' | 'Technology' | 'Business' | 'Guides' | 'News' | 'Press' | 'Product' | string;
  title: string;
  summary: string;
  content?: string;
  readTime: string;
  date: string;
  author: string;
  slug?: string;
}

export interface FaqItem {
  id?: string;
  question: string;
  answer: string;
  category: 'General' | 'Personal & Cards' | 'Save and Earn' | 'Paycircle' | 'Business & POS' | 'Security' | string;
  order?: number;
  isActive?: boolean;
  tags?: string[];
  actionLink?: {
    label: string;
    action: 'whatsapp' | 'waitlist' | 'navigate' | 'email';
    screen?: ScreenType;
    interest?: 'personal' | 'business' | 'pos-agent' | 'aggregator';
  };
}
