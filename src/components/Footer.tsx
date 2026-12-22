'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { ScreenType } from '../types';
import { AxooraLogo } from './AxooraLogo';
import { useTheme } from '../context/ThemeContext';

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
                Lifestyle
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
                onClick={() => handleNav('apply')}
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
                NDPR License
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

          {/* Column 4: Help */}
          <div className="flex flex-col gap-3.5">
            <h4 className="font-bold text-[14px] sm:text-[15px] leading-[22px] text-[#161c22] dark:text-white">
              Help
            </h4>
            <div className="flex flex-col gap-3 text-[14px] sm:text-[15px] text-[#4c5866] dark:text-slate-400">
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
                onClick={() => handleNav('help')}
                className="text-left hover:text-blue-600 dark:hover:text-white transition cursor-pointer"
              >
                Complaints
              </button>
            </div>
          </div>
        </div>

        {/* Legal Statement Row */}
        <div className="mt-14 pt-8 border-t border-slate-200/60 dark:border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] sm:text-[14px] text-[#6c7a89] dark:text-slate-400">
          <p>Axoora Financial Technologies Limited · axoora.ai</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <button
              type="button"
              onClick={() => handleLegalTab('ndpr')}
              className="hover:text-blue-600 dark:hover:text-white transition cursor-pointer underline-offset-4 hover:underline"
            >
              NDPR Certified
            </button>
            <span className="opacity-40">·</span>
            <button
              type="button"
              onClick={() => handleLegalTab('lender')}
              className="hover:text-blue-600 dark:hover:text-white transition cursor-pointer underline-offset-4 hover:underline"
            >
              Authorized Lender Licence
            </button>
            <span className="opacity-40">·</span>
            <button
              type="button"
              onClick={() => handleLegalTab('terms')}
              className="hover:text-blue-600 dark:hover:text-white transition cursor-pointer underline-offset-4 hover:underline"
            >
              Terms &amp; Conditions
            </button>
            <span className="opacity-40">·</span>
            <button
              type="button"
              onClick={() => handleLegalTab('privacy')}
              className="hover:text-blue-600 dark:hover:text-white transition cursor-pointer underline-offset-4 hover:underline"
            >
              Privacy Policy
            </button>
          </div>
        </div>

        {/* Logo Lockup */}
        <div className="mt-6">
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="cursor-pointer focus:outline-none flex items-center shrink-0"
            aria-label="Axoora Home"
          >
            {isLight ? (
              <img
                src="/brand/lockup-light.svg"
                alt="Axoora"
                width={108}
                height={27}
                className="h-[27px] w-auto block"
              />
            ) : (
              <AxooraLogo size="sm" theme="auto" />
            )}
          </button>
        </div>
      </div>
    </footer>
  );
};
