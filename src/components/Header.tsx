'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ScreenType } from '../types';
import { AxooraLogo } from './AxooraLogo';
import { useTheme } from '../context/ThemeContext';
import { PersonalNavHeroType, BusinessNavHeroType } from '../context/NavigationContext';
import { User, Briefcase, Menu, X, ArrowUpRight } from 'lucide-react';

interface HeaderProps {
  currentScreen: ScreenType;
  onNavigate: (screen: ScreenType) => void;
  onOpenWaitlist: (interest?: 'personal' | 'business' | 'pos-agent' | 'aggregator') => void;
  onOpenWhatsApp: () => void;
  onOpenDownloadApp?: () => void;
  homeMode?: 'business' | 'personal';
  onHomeModeChange?: (mode: 'business' | 'personal') => void;
  personalHeroNav?: PersonalNavHeroType;
  onPersonalHeroNavChange?: (hero: PersonalNavHeroType) => void;
  businessHeroNav?: BusinessNavHeroType;
  onBusinessHeroNavChange?: (hero: BusinessNavHeroType) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentScreen,
  onNavigate,
  onOpenWaitlist,
  onOpenWhatsApp,
  onOpenDownloadApp,
  homeMode = 'personal',
  onHomeModeChange,
  personalHeroNav = 'send',
  onPersonalHeroNavChange,
  businessHeroNav = 'business',
  onBusinessHeroNavChange,
}) => {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isBusiness =
    homeMode === 'business' ||
    currentScreen === 'business' ||
    currentScreen === 'pos-agents' ||
    currentScreen === 'islamic-finance';

  const handleNav = (screen: ScreenType) => {
    onNavigate(screen);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isSendActive = !isBusiness && (currentScreen === 'send' || currentScreen === 'personal');
  const isCardsActive = !isBusiness && currentScreen === 'cards';
  const isSavingsActive = !isBusiness && (currentScreen === 'savings' || currentScreen === 'ajo');
  const isLifestyleActive = !isBusiness && currentScreen === 'lifestyle';

  const handleSendClick = () => {
    if (isBusiness) {
      onHomeModeChange?.('personal');
    }
    handleNav('send');
  };

  const handleCardsClick = () => {
    if (isBusiness) {
      onHomeModeChange?.('personal');
    }
    handleNav('cards');
  };

  const handleSavingsClick = () => {
    if (isBusiness) {
      onHomeModeChange?.('personal');
    }
    handleNav('savings');
  };

  const handleLifestyleClick = () => {
    if (isBusiness) {
      onHomeModeChange?.('personal');
    }
    handleNav('lifestyle');
  };

  const handleHeroNav = (nav: PersonalNavHeroType) => {
    onPersonalHeroNavChange?.(nav);
    if (isBusiness) {
      onHomeModeChange?.('personal');
    }
    if (currentScreen !== 'home') {
      onNavigate('home');
    }
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJoinWaitlistClick = () => {
    setMobileMenuOpen(false);
    if (typeof window !== 'undefined') {
      const el = document.getElementById('waitlist');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.history.replaceState(null, '', '#waitlist');
        return;
      }
      window.location.href = '/#waitlist';
    }
  };

  const handleToggleMode = (mode: 'personal' | 'business') => {
    onHomeModeChange?.(mode);
    if (mode === 'business') {
      onNavigate('business');
    } else {
      onNavigate('home');
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        isScrolled
          ? isLight
            ? 'bg-[#f7f9fb]/95 backdrop-blur-md border-b border-[#dde3ea] shadow-xs'
            : 'bg-[#020F2E]/95 backdrop-blur-md border-b border-slate-800 shadow-xs'
          : isLight
          ? 'bg-[#f7f9fb] border-b border-transparent'
          : 'bg-[#020F2E] border-b border-transparent'
      }`}
    >
      <div className="max-w-[1280px] h-[80px] mx-auto px-4 sm:px-8 lg:px-16 flex items-center justify-between font-['DM_Sans',sans-serif]">
        {/* Left: Brand Lockup Logo */}
        <div className="flex items-center gap-10">
          <button
            onClick={() => handleNav('home')}
            className="cursor-pointer focus:outline-none flex items-center shrink-0"
            aria-label="Axoora Home"
          >
            {isLight ? (
              <img src="/brand/lockup-light.svg" alt="Axoora" width={132} height={33} className="h-[33.206px] w-[132px] block" />
            ) : (
              <AxooraLogo size="md" theme="auto" />
            )}
          </button>

          {/* Desktop Navigation Links matching Figma node 3216:645 */}
          <nav className="hidden md:flex items-center gap-5 lg:gap-7 text-[14px] lg:text-[15px] font-normal text-[#343e4a] dark:text-slate-300 whitespace-nowrap">
            {!isBusiness ? (
              <>
                <button
                  type="button"
                  onClick={handleSendClick}
                  className={`transition cursor-pointer relative py-1 ${
                    isSendActive
                      ? 'font-bold text-[#0976da] dark:text-[#53a8f5]'
                      : 'hover:text-blue-600 dark:hover:text-white'
                  }`}
                >
                  Send
                </button>
                <button
                  type="button"
                  onClick={handleCardsClick}
                  className={`transition cursor-pointer relative py-1 ${
                    isCardsActive
                      ? 'font-bold text-[#0976da] dark:text-[#53a8f5]'
                      : 'hover:text-blue-600 dark:hover:text-white'
                  }`}
                >
                  Cards
                </button>
                <button
                  type="button"
                  onClick={handleSavingsClick}
                  className={`transition cursor-pointer relative py-1 ${
                    isSavingsActive
                      ? 'font-bold text-[#0976da] dark:text-[#53a8f5]'
                      : 'hover:text-blue-600 dark:hover:text-white'
                  }`}
                >
                  Savings
                </button>
                <button
                  type="button"
                  onClick={handleLifestyleClick}
                  className={`transition cursor-pointer relative py-1 ${
                    isLifestyleActive
                      ? 'font-bold text-[#0976da] dark:text-[#53a8f5]'
                      : 'hover:text-blue-600 dark:hover:text-white'
                  }`}
                >
                  Axoora Lifestyle
                </button>
                <button
                  type="button"
                  onClick={() => handleNav('help')}
                  className="hover:text-blue-600 dark:hover:text-white transition cursor-pointer"
                >
                  Help
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => handleNav('pos-agents')}
                  className={`transition cursor-pointer relative py-1 ${
                    currentScreen === 'pos-agents'
                      ? 'font-bold text-[#0976da] dark:text-[#53a8f5]'
                      : 'hover:text-blue-600 dark:hover:text-white'
                  }`}
                >
                  POS &amp; Aggregator
                </button>
                <button
                  type="button"
                  onClick={() => handleNav('islamic-finance')}
                  className={`transition cursor-pointer relative py-1 ${
                    currentScreen === 'islamic-finance'
                      ? 'font-bold text-[#0976da] dark:text-[#53a8f5]'
                      : 'hover:text-blue-600 dark:hover:text-white'
                  }`}
                >
                  Islamic Finance
                </button>
                <button
                  type="button"
                  onClick={() => handleNav('help')}
                  className="hover:text-blue-600 dark:hover:text-white transition cursor-pointer"
                >
                  Help
                </button>
              </>
            )}
          </nav>
        </div>

        {/* Right: Join the Waitlist CTA + Audience Toggle */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleJoinWaitlistClick}
            className="hidden lg:inline-flex items-center justify-center h-10 px-4 rounded-full bg-[#043e97] hover:bg-[#0976da] text-white text-sm font-bold transition shadow-xs cursor-pointer whitespace-nowrap"
          >
            Join the Waitlist
          </button>

          <div className="hidden sm:flex bg-[#eef1f5] dark:bg-slate-800 p-1 rounded-full items-center shadow-inner">
            <button
              type="button"
              onClick={() => handleToggleMode('personal')}
              className={`flex items-center gap-2 h-10 px-[18px] rounded-full text-base transition-all cursor-pointer ${
                !isBusiness
                  ? 'bg-white dark:bg-slate-900 font-bold text-[#161c22] dark:text-white shadow-sm'
                  : 'font-medium text-[#4c5866] dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <User className="w-4 h-4" />
              <span>Personal</span>
            </button>
            <button
              type="button"
              onClick={() => handleToggleMode('business')}
              className={`flex items-center gap-2 h-10 px-[18px] rounded-full text-base transition-all cursor-pointer ${
                isBusiness
                  ? 'bg-white dark:bg-slate-900 font-bold text-[#161c22] dark:text-white shadow-sm'
                  : 'font-medium text-[#4c5866] dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Briefcase className="w-4 h-4" />
              <span>Business</span>
            </button>
          </div>

          {/* Mobile Menu Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-700 dark:text-slate-300 hover:text-black dark:hover:text-white transition"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#f7f9fb] dark:bg-[#020F2E] border-b border-[#dde3ea] dark:border-slate-800 px-6 py-6 font-['DM_Sans',sans-serif]"
          >
            {/* Mobile Mode Switcher */}
            <div className="flex bg-[#eef1f5] dark:bg-slate-800 p-1 rounded-full items-center mb-6">
              <button
                type="button"
                onClick={() => handleToggleMode('personal')}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-full text-sm font-semibold transition cursor-pointer ${
                  !isBusiness
                    ? 'bg-white dark:bg-slate-900 text-[#161c22] dark:text-white shadow-sm'
                    : 'text-[#4c5866] dark:text-slate-400'
                }`}
              >
                <User className="w-4 h-4" />
                <span>Personal</span>
              </button>
              <button
                type="button"
                onClick={() => handleToggleMode('business')}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-full text-sm font-semibold transition cursor-pointer ${
                  isBusiness
                    ? 'bg-white dark:bg-slate-900 text-[#161c22] dark:text-white shadow-sm'
                    : 'text-[#4c5866] dark:text-slate-400'
                }`}
              >
                <Briefcase className="w-4 h-4" />
                <span>Business</span>
              </button>
            </div>

            {/* Mobile Links */}
            <div className="flex flex-col space-y-4 text-base font-medium text-[#161c22] dark:text-white mb-6">
              {!isBusiness ? (
                <>
                  <button onClick={handleSendClick} className={`text-left py-1 ${isSendActive ? 'text-[#0976da] font-bold' : 'hover:text-blue-600'}`}>Send (Bank on WhatsApp)</button>
                  <button onClick={handleCardsClick} className={`text-left py-1 ${isCardsActive ? 'text-[#0976da] font-bold' : 'hover:text-blue-600'}`}>Cards (Naira & USD)</button>
                  <button onClick={handleSavingsClick} className={`text-left py-1 ${isSavingsActive ? 'text-[#0976da] font-bold' : 'hover:text-blue-600'}`}>Savings & Ajo</button>
                  <button onClick={handleLifestyleClick} className={`text-left py-1 ${isLifestyleActive ? 'text-[#0976da] font-bold' : 'hover:text-blue-600'}`}>Axoora Lifestyle</button>
                  <button onClick={() => handleNav('help')} className="text-left py-1 hover:text-blue-600">Help & Support</button>
                  <button onClick={() => handleNav('about')} className="text-left py-1 hover:text-blue-600">About Us</button>
                </>
              ) : (
                <>
                  <button onClick={() => handleNav('business')} className={`text-left py-1 ${currentScreen === 'business' ? 'text-[#0976da] font-bold' : 'hover:text-blue-600'}`}>Business Home</button>
                  <button onClick={() => handleNav('pos-agents')} className={`text-left py-1 ${currentScreen === 'pos-agents' ? 'text-[#0976da] font-bold' : 'hover:text-blue-600'}`}>POS &amp; Aggregator</button>
                  <button onClick={() => handleNav('islamic-finance')} className={`text-left py-1 ${currentScreen === 'islamic-finance' ? 'text-[#0976da] font-bold' : 'hover:text-blue-600'}`}>Islamic Finance</button>
                  <button onClick={() => handleNav('help')} className="text-left py-1 hover:text-blue-600">Business Help Desk</button>
                  <button onClick={() => handleNav('about')} className="text-left py-1 hover:text-blue-600">About Axoora</button>
                </>
              )}
            </div>

            <div className="flex flex-col gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={handleJoinWaitlistClick}
                className="w-full py-3 bg-[#043e97] hover:bg-[#0976da] text-white rounded-xl font-bold text-center text-sm"
              >
                Join the Waitlist
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenDownloadApp?.();
                }}
                className="w-full py-3 bg-[#161c22] dark:bg-white text-white dark:text-[#161c22] rounded-xl font-bold text-center text-sm"
              >
                Get Mobile App
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenWhatsApp();
                }}
                className="w-full py-3 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white rounded-xl font-bold text-center text-sm"
              >
                Start on WhatsApp
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
