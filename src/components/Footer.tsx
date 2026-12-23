'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { ScreenType } from '../types';
import { AxooraLogo } from './AxooraLogo';
import { useTheme } from '../context/ThemeContext';
import { useNavigation } from '../context/NavigationContext';
import { useCms } from '../context/CmsContext';

interface FooterProps {
  onNavigate: (screen: ScreenType) => void;
  onOpenWaitlist: () => void;
  onOpenWhatsApp: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenWaitlist,
  onOpenWhatsApp,
}) => {
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const router = useRouter();
  const { openDownloadApp } = useNavigation();
  const { hero } = useCms();
  const social = {
    instagram:
      hero.siteSettings?.instagramUrl ||
      'https://www.instagram.com/ai.axoora?knvt=YjBqZ2QzODE5Z2ht',
    x: hero.siteSettings?.xUrl || 'https://x.com/axoora_ai?s=11',
    facebook:
      hero.siteSettings?.facebookUrl ||
      'https://www.facebook.com/share/1DqN5nWgGj/?mibextid=wwXIfr',
    linkedin:
      hero.siteSettings?.linkedinUrl ||
      'https://www.linkedin.com/company/orange-pay-nigeria/',
  };
  const officeAddress =
    hero.siteSettings?.officeAddress ||
    'Suite 08 Block C, Cappador Mall. 85 Aguiyi Ironsi Street Maitama. Abuja';
  const supportEmail = hero.siteSettings?.supportEmail || 'Support@axoora.ai';
  const whatsappNumber = hero.siteSettings?.whatsappNumber || '08138076729';
  const whatsappUrl = hero.siteSettings?.whatsappUrl || 'https://wa.me/2348138076729';

  const handleNav = (screen: ScreenType) => {
    onNavigate(screen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLegalTab = (tab: string) => {
    router.push(`/legal?tab=${tab}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className={`w-full transition-colors font-['DM_Sans',sans-serif] ${
        isLight
          ? 'bg-[#f7f9fb] text-[#161c22]'
          : 'bg-[#020F2E] border-slate-800 text-[#F2F5F9]'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-6 sm:px-12 lg:px-16 pt-16 pb-16 flex flex-col">
        {/* 4 Navigation Columns matching Figma design */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-14 w-full text-left">
          {/* Column 1: Products */}
          <div className="flex flex-col gap-3.5">
            <h4 className="font-bold text-[14px] sm:text-[15px] leading-[22px] text-[#161c22] dark:text-white">
              Products
            </h4>
            <div className="flex flex-col gap-3 text-[14px] sm:text-[15px] text-[#4c5866] dark:text-slate-400">
              <button
                type="button"
                onClick={() => handleNav('personal')}
                className="text-left hover:text-blue-600 dark:hover:text-white transition cursor-pointer"
              >
                Current Account
              </button>
              <button
                type="button"
                onClick={() => handleNav('savings')}
                className="text-left hover:text-blue-600 dark:hover:text-white transition cursor-pointer"
              >
                Savings
              </button>
              <button
                type="button"
                onClick={() => handleNav('cards')}
                className="text-left hover:text-blue-600 dark:hover:text-white transition cursor-pointer"
              >
                Cards
              </button>
              <button
                type="button"
                onClick={() => handleNav('savings')}
                className="text-left hover:text-blue-600 dark:hover:text-white transition cursor-pointer"
              >
                Ajo
              </button>
              <button
                type="button"
                onClick={() => handleNav('lifestyle')}
                className="text-left hover:text-blue-600 dark:hover:text-white transition cursor-pointer"
              >
                Axoora Lifestyle
              </button>
              <button
                type="button"
                onClick={() => handleNav('islamic-finance')}
                className="text-left hover:text-blue-600 dark:hover:text-white transition cursor-pointer"
              >
                Islamic Finance
              </button>
            </div>
          </div>

          {/* Column 2: Using Axoora */}
          <div className="flex flex-col gap-3.5">
            <h4 className="font-bold text-[14px] sm:text-[15px] leading-[22px] text-[#161c22] dark:text-white">
              Using Axoora
            </h4>
            <div className="flex flex-col gap-3 text-[14px] sm:text-[15px] text-[#4c5866] dark:text-slate-400">
              <button
                type="button"
                onClick={() => openDownloadApp()}
                className="text-left hover:text-blue-600 dark:hover:text-white transition cursor-pointer"
              >
                Getting Started
              </button>
              <button
                type="button"
                onClick={onOpenWhatsApp}
                className="text-left hover:text-blue-600 dark:hover:text-white transition cursor-pointer"
              >
                Refer a Friend
              </button>
              <button
                type="button"
                onClick={() => handleNav('security')}
                className="text-left hover:text-blue-600 dark:hover:text-white transition cursor-pointer"
              >
                Security
              </button>
              <button
                type="button"
                onClick={() => handleNav('fees')}
                className="text-left hover:text-blue-600 dark:hover:text-white transition cursor-pointer"
              >
                Fees
              </button>
            </div>
          </div>

          {/* Column 3: Company */}
          <div className="flex flex-col gap-3.5">
            <h4 className="font-bold text-[14px] sm:text-[15px] leading-[22px] text-[#161c22] dark:text-white">
              Company
            </h4>
            <div className="flex flex-col gap-3 text-[14px] sm:text-[15px] text-[#4c5866] dark:text-slate-400">
              <button
                type="button"
                onClick={() => handleNav('about')}
                className="text-left hover:text-blue-600 dark:hover:text-white transition cursor-pointer"
              >
                About
              </button>
              <button
                type="button"
                onClick={() => handleNav('careers')}
                className="text-left hover:text-blue-600 dark:hover:text-white transition cursor-pointer"
              >
                Careers
              </button>
              <button
                type="button"
                onClick={() => handleNav('press')}
                className="text-left hover:text-blue-600 dark:hover:text-white transition cursor-pointer"
              >
                Press
              </button>
              <button
                type="button"
                onClick={() => handleLegalTab('ndpr')}
                className="text-left hover:text-blue-600 dark:hover:text-white transition cursor-pointer"
              >
                NDPC License
              </button>
              <button
                type="button"
                onClick={() => handleLegalTab('lender')}
                className="text-left hover:text-blue-600 dark:hover:text-white transition cursor-pointer"
              >
                Lender License
              </button>
              <button
                type="button"
                onClick={() => handleLegalTab('terms')}
                className="text-left hover:text-blue-600 dark:hover:text-white transition cursor-pointer"
              >
                Terms &amp; Conditions
              </button>
              <button
                type="button"
                onClick={() => handleLegalTab('privacy')}
                className="text-left hover:text-blue-600 dark:hover:text-white transition cursor-pointer"
              >
                Privacy Policy
              </button>
            </div>
          </div>

          {/* Column 4: Axoora AI & Support */}
          <div className="flex flex-col gap-3.5">
            <h4 className="font-bold text-[14px] sm:text-[15px] leading-[22px] text-[#161c22] dark:text-white">
              Axoora AI
            </h4>
            <div className="flex flex-col gap-3 text-[14px] sm:text-[15px] text-[#4c5866] dark:text-slate-400">
              <button
                type="button"
                onClick={onOpenWhatsApp}
                className="text-left hover:text-blue-600 dark:hover:text-white transition cursor-pointer"
              >
                Ask Axoora AI
              </button>
              <button
                type="button"
                onClick={() => handleNav('help')}
                className="text-left hover:text-blue-600 dark:hover:text-white transition cursor-pointer"
              >
                Support
              </button>
              <button
                type="button"
                onClick={() => handleNav('help')}
                className="text-left hover:text-blue-600 dark:hover:text-white transition cursor-pointer"
              >
                Status
              </button>
              <button
                type="button"
                onClick={() => handleNav('contact')}
                className="text-left hover:text-blue-600 dark:hover:text-white transition cursor-pointer"
              >
                Contact
              </button>
              <button
                type="button"
                onClick={() => handleLegalTab('complaints')}
                className="text-left hover:text-blue-600 dark:hover:text-white transition cursor-pointer"
              >
                Complaints
              </button>
            </div>
          </div>
        </div>

        {/* Legal & Compliance Badges Row */}
        <div className="mt-14 pt-8 border-t border-slate-700/60 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5 text-[13px] sm:text-[14px] text-slate-300">
          <div className="flex flex-col gap-1.5">
            <p className="text-slate-200 font-medium">Axoora Financial Technologies Limited · axoora.ai</p>
            <p className="text-xs text-slate-400">
              {officeAddress}
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-300">
              <a
                href={`mailto:${supportEmail}`}
                className="hover:text-white underline-offset-4 hover:underline transition"
              >
                {supportEmail}
              </a>
              <span className="text-slate-600">·</span>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white underline-offset-4 hover:underline transition"
              >
                WhatsApp: {whatsappNumber}
              </a>
              <span className="text-slate-600">·</span>
              <span className="text-slate-400">Banking via CBN-licensed Rubies MFB · Insured by NDIC</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Official CBN Logo Badge */}
            <button
              type="button"
              onClick={() => handleLegalTab('lender')}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white hover:bg-slate-100 border border-white/20 text-[#161c22] transition cursor-pointer shadow-xs"
              title="Central Bank of Nigeria (CBN) Licensed Partner"
            >
              <img
                src="/images/regulatory/cbn.svg"
                alt="Central Bank of Nigeria (CBN)"
                className="h-5 w-auto object-contain shrink-0"
              />
              <span className="text-[11px] font-bold text-[#161c22]">CBN</span>
            </button>

            {/* Official NDIC Logo Badge */}
            <button
              type="button"
              onClick={() => handleLegalTab('lender')}
              className="inline-flex items-center px-2.5 py-2 rounded-xl bg-white hover:bg-slate-100 border border-white/20 transition cursor-pointer shadow-xs"
              title="Nigeria Deposit Insurance Corporation (NDIC)"
            >
              <img
                src="/images/regulatory/ndic.svg"
                alt="Nigeria Deposit Insurance Corporation (NDIC)"
                className="h-4 w-auto object-contain shrink-0"
              />
            </button>

            {/* Official NDPC Logo Badge */}
            <button
              type="button"
              onClick={() => handleLegalTab('ndpr')}
              className="inline-flex items-center px-2.5 py-1.5 rounded-xl bg-white hover:bg-slate-100 border border-white/20 text-[#161c22] transition cursor-pointer shadow-xs"
              title="Nigeria Data Protection Commission (NDPC)"
            >
              <img
                src="/images/regulatory/ndpc-logo.jpg"
                alt="NDPC - Nigeria Data Protection Commission"
                className="h-5 w-auto object-contain shrink-0"
              />
            </button>

            <button
              type="button"
              onClick={() => handleLegalTab('terms')}
              className="px-2 py-1 text-xs font-medium text-slate-300 hover:text-white transition cursor-pointer underline-offset-4 hover:underline"
            >
              Terms &amp; Conditions
            </button>
            <span className="text-slate-600">·</span>
            <button
              type="button"
              onClick={() => handleLegalTab('privacy')}
              className="px-2 py-1 text-xs font-medium text-slate-300 hover:text-white transition cursor-pointer underline-offset-4 hover:underline"
            >
              Privacy Policy
            </button>
          </div>
        </div>

        {/* Bottom Row: High-Contrast Axoora Logo Lockup + Social Links */}
        <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="cursor-pointer focus:outline-none flex items-center shrink-0"
            aria-label="Axoora Home"
          >
            <AxooraLogo size="sm" theme="dark" />
          </button>

          {/* Official Social Links: Instagram, X (Twitter), Facebook, LinkedIn */}
          <div className="flex items-center gap-2.5">
            {/* Instagram */}
            <a
              href={social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Axoora on Instagram"
              className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/15 border border-white/15 text-slate-200 hover:text-white flex items-center justify-center transition"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>

            {/* X (formerly Twitter) */}
            <a
              href={social.x}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Axoora on X (Twitter)"
              className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/15 border border-white/15 text-slate-200 hover:text-white flex items-center justify-center transition"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>

            {/* Facebook */}
            <a
              href={social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Axoora on Facebook"
              className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/15 border border-white/15 text-slate-200 hover:text-white flex items-center justify-center transition"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H7.7v3h2.5V21h3.3z" />
              </svg>
            </a>

            {/* LinkedIn */}
            <a
              href={social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Axoora on LinkedIn"
              className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/15 border border-white/15 text-slate-200 hover:text-white flex items-center justify-center transition"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
