'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck,
  FileCheck2,
  Scale,
  Store,
  Building2,
  CheckCircle2,
  Sun,
  Clock,
  ReceiptText,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useNavigation } from '../context/NavigationContext';
import { useCms } from '../context/CmsContext';
import { StoreButtons, CheckBullet, PhoneFrame, PhoneStatusBar } from './home/shared';

const IslamicFinancePhone: React.FC = () => {
  // Automated demo step: 0 = asset review, 1 = Sharia-compliant agreement signed, 2 = supplier settled
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStep((prev) => (prev + 1) % 3);
    }, 3600);
    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
      className="relative will-change-transform"
    >
      <div className="absolute -inset-4 bg-gradient-to-tr from-blue-400/20 via-sky-300/10 to-transparent rounded-[52px] blur-xl -z-10 pointer-events-none" />

      <PhoneFrame width={315} height={530} radius={44} className="shadow-[0_25px_60px_rgba(2,15,46,0.35)]">
        <div className="h-full flex flex-col justify-between p-5 bg-white text-[#161c22] select-none font-sans overflow-hidden">
          <div>
            <PhoneStatusBar />

            {/* Header */}
            <div className="flex items-center justify-between mt-3 pb-2 border-b border-[#edf1f7]">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#0976da] block">
                  Sharia-Compliant Vehicle
                </span>
                <h4 className="text-[15px] font-bold text-[#161c22]">SME &amp; Asset Finance</h4>
              </div>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#e6f4ea] text-[#137333] text-[9.5px] font-bold">
                <ShieldCheck className="w-3 h-3" />
                0% Compound
              </span>
            </div>

            {/* Facility Amount */}
            <div className="mt-4 bg-[#f7f9fb] rounded-2xl p-3.5 border border-[#edf1f7]">
              <span className="text-[10px] text-[#6c7a89] font-medium block">
                Approved Equipment / Stock Value
              </span>
              <div className="text-[24px] font-bold tracking-tight text-[#161c22] mt-0.5">
                ₦2,500,000<span className="text-[16px] text-[#4c5866] font-normal">.00</span>
              </div>
              <div className="mt-2 flex items-center justify-between text-[10px]">
                <span className="text-[#4c5866]">Agreed Fixed Margin</span>
                <span className="font-bold text-[#043e97]">₦225,000.00 (Fixed)</span>
              </div>
            </div>

            {/* Contract Breakdown */}
            <div className="mt-3.5 divide-y divide-[#edf1f7] text-[11px]">
              <div className="py-2 flex justify-between gap-2">
                <span className="text-[#6c7a89]">Structure</span>
                <span className="font-bold text-[#161c22] text-right">Sharia-Compliant Vehicle</span>
              </div>
              <div className="py-2 flex justify-between gap-2">
                <span className="text-[#6c7a89]">Asset Example</span>
                <span className="font-bold text-[#161c22] text-right">Hybrid Solar System</span>
              </div>
              <div className="py-2 flex justify-between gap-2">
                <span className="text-[#6c7a89]">Compound Interest</span>
                <span className="font-bold text-[#0f6b45]">Strictly Zero</span>
              </div>
              <div className="py-2 flex justify-between gap-2">
                <span className="text-[#6c7a89]">Repayment Tenor</span>
                <span className="font-bold text-[#161c22]">6 Monthly Instalments</span>
              </div>
            </div>
          </div>

          {/* Animated Live Status Footer */}
          <div className="pt-2">
            <AnimatePresence mode="wait">
              {step === 0 && (
                <motion.div
                  key="step-review"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="w-full py-2.5 px-3 rounded-xl bg-[#ebf5ff] text-[#043e97] text-[11px] font-bold flex items-center justify-between"
                >
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    Vehicle matched to transaction
                  </span>
                  <span>Step 1/3</span>
                </motion.div>
              )}
              {step === 1 && (
                <motion.div
                  key="step-signed"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="w-full py-2.5 px-3 rounded-xl bg-[#043e97] text-white text-[11px] font-bold flex items-center justify-between"
                >
                  <span className="flex items-center gap-1.5">
                    <FileCheck2 className="w-3.5 h-3.5" />
                    Fixed terms signed upfront
                  </span>
                  <span>Step 2/3</span>
                </motion.div>
              )}
              {step === 2 && (
                <motion.div
                  key="step-paid"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="w-full py-2.5 px-3 rounded-xl bg-[#e6f4ea] text-[#137333] text-[11px] font-bold flex items-center justify-between"
                >
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Supplier Paid · Asset Delivered
                  </span>
                  <span>Done</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </PhoneFrame>
    </motion.div>
  );
};

export const IslamicFinanceProductView: React.FC = () => {
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const { openWhatsApp, openDownloadApp } = useNavigation();
  const { hero } = useCms();
  const islamicHero = hero.pageHeroes?.['islamic-finance'];
  const sampleCost = hero.siteSettings?.murabahaSampleAmount || '₦2,500,000.00';
  const sampleMarkup = hero.siteSettings?.murabahaSampleMarkup || '₦225,000.00';
  const sampleTenor = hero.siteSettings?.murabahaSampleTenor || '6 Monthly Instalments';

  return (
    <div
      className={`w-full min-h-screen font-['DM_Sans',sans-serif] transition-colors duration-200 ${
        isLight ? 'bg-[#f7f9fb] text-[#161c22]' : 'bg-[#020F2E] text-[#F2F5F9]'
      }`}
    >
      {/* ═══════════════════════════════════════════════════════════
          SECTION 1: HERO · Islamic Finance
          ═══════════════════════════════════════════════════════════ */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-2 pb-12">
        <div className="bg-[#043e97] rounded-[28px] overflow-hidden px-6 sm:px-12 lg:px-16 pt-12 sm:pt-14 lg:pt-0 text-white grid grid-cols-1 lg:grid-cols-[minmax(0,557px)_1fr] gap-10 lg:min-h-[580px] shadow-[0_20px_50px_rgba(2,15,46,0.1)]">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="flex flex-col justify-center lg:pt-[52px] lg:pb-[48px]"
          >
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="flex flex-wrap items-center gap-2.5"
            >
              <span className="text-[13px] font-bold leading-[17px] tracking-[0.04em] text-[#d6ebff]">
                {islamicHero?.tag || 'Islamic Finance'}
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/15 border border-white/25 text-[11px] font-bold text-white">
                <Clock className="w-3 h-3" />
                Coming Soon
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-[20px] text-[44px] sm:text-[56px] lg:text-[64px] leading-[1.04] tracking-[-0.04em] font-bold text-white!"
            >
              {islamicHero?.headline || 'Grow Your Business. Zero Compound Interest.'}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-5 text-[18px] leading-[1.6] text-[#d6ebff] max-w-[540px]"
            >
              {islamicHero?.subheadline ||
                'SME working capital and equipment asset financing structured through the appropriate Sharia-compliant investment vehicle for your transaction — including solar panels, hybrid energy systems, and inventory restocking.'}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <StoreButtons
                tone="onBlueAlt"
                onApp={openDownloadApp ?? (() => {})}
                onWhatsApp={openWhatsApp}
                className="mt-[30px]"
              />
            </motion.div>
          </motion.div>

          {/* Right Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
            className="flex items-end justify-center pt-4 lg:pt-[50px] lg:ml-3"
          >
            <IslamicFinancePhone />
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SECTION 2: How Sharia-Compliant Business Financing Works
          ═══════════════════════════════════════════════════════════ */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-16 pt-6 pb-12">
        <h2 className="text-[34px] sm:text-[40px] font-bold tracking-tight text-[#161c22] dark:text-white mb-8">
          How It Works
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-slate-900 border border-[#dde3ea] dark:border-slate-800 rounded-[20px] p-8 shadow-xs flex flex-col justify-between min-h-[220px]">
            <div>
              <Scale className="w-6 h-6 text-[#0976da] stroke-[1.8]" />
              <h3 className="text-[22px] font-bold text-[#161c22] dark:text-white mt-4 mb-2">
                Sharia-Compliant Investment Vehicle
              </h3>
              <p className="text-[15px] leading-relaxed text-[#4c5866] dark:text-slate-300">
                Because every business deal is different, we match your transaction to the appropriate Sharia-compliant investment vehicle with transparent terms agreed upfront.
              </p>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-[#dde3ea] dark:border-slate-800 rounded-[20px] p-8 shadow-xs flex flex-col justify-between min-h-[220px]">
            <div>
              <ShieldCheck className="w-6 h-6 text-[#0976da] stroke-[1.8]" />
              <h3 className="text-[22px] font-bold text-[#161c22] dark:text-white mt-4 mb-2">
                Zero Compound Interest
              </h3>
              <p className="text-[15px] leading-relaxed text-[#4c5866] dark:text-slate-300">
                Your agreed total never snowballs over time. No compounding interest, no predatory rollover charges, and no hidden fees.
              </p>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-[#dde3ea] dark:border-slate-800 rounded-[20px] p-8 shadow-xs flex flex-col justify-between min-h-[220px]">
            <div>
              <ReceiptText className="w-6 h-6 text-[#0976da] stroke-[1.8]" />
              <h3 className="text-[22px] font-bold text-[#161c22] dark:text-white mt-4 mb-2">
                Direct Supplier &amp; Installer Settlement
              </h3>
              <p className="text-[15px] leading-relaxed text-[#4c5866] dark:text-slate-300">
                Once approved, Axoora settles your verified equipment vendor, solar installer, or wholesale supplier directly and shares your fixed schedule in-app.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SECTION 3: Transparent Contract Breakdown
          ═══════════════════════════════════════════════════════════ */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-16 pt-6 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0976da] block mb-2">
              Plain-English Agreement
            </span>

            <h2 className="text-[36px] sm:text-[46px] font-bold tracking-tight text-[#161c22] dark:text-white leading-[1.08] mb-4">
              Every Naira Agreed Before You Sign.
            </h2>

            <p className="text-[16px] leading-[1.65] text-[#4c5866] dark:text-slate-300 mb-7">
              You see the asset or invoice cost, the agreed fixed margin, and every monthly instalment date on one screen before accepting.
            </p>

            <ul className="flex flex-col gap-3.5">
              {[
                'Structured via a Sharia-compliant investment vehicle per transaction',
                'Backed by real equipment, solar systems, or trade inventory',
                'Zero compound interest and clear early-settlement terms',
              ].map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-center gap-3 text-[15px] font-medium text-[#161c22] dark:text-white"
                >
                  <CheckBullet />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7 bg-[#ebf5ff] dark:bg-slate-800/60 rounded-[28px] p-5 sm:p-8 lg:p-10 shadow-xs">
            <div className="bg-white dark:bg-slate-900 border border-[#dde3ea] dark:border-slate-800 rounded-[20px] p-6 sm:p-8 shadow-md">
              <div className="flex justify-between items-center pb-4 border-b border-[#edf1f7] dark:border-slate-800">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#0976da]">
                    Sample Financing Breakdown
                  </span>
                  <h3 className="text-[18px] font-bold text-[#161c22] dark:text-white mt-0.5">
                    Solar &amp; Equipment / Inventory Facility
                  </h3>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#e6f4ea] text-[#137333] dark:bg-emerald-950/60 dark:text-emerald-400 font-bold text-[11px]">
                  Sharia-Compliant
                </span>
              </div>

              <div className="divide-y divide-[#edf1f7] dark:divide-slate-800 mt-2 text-[14px]">
                {[
                  { label: 'Asset / Supplier Invoice Cost', value: sampleCost },
                  { label: 'Agreed Fixed Financing Margin', value: sampleMarkup },
                  { label: 'Repayment Schedule', value: sampleTenor },
                  { label: 'Compound Interest / Hidden Fees', value: '₦0.00' },
                ].map((row) => (
                  <div key={row.label} className="py-3.5 flex items-center justify-between gap-4">
                    <span className="text-[#4c5866] dark:text-slate-300">{row.label}</span>
                    <span className="font-bold text-[#161c22] dark:text-white text-right">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SECTION 4: What We Finance (SMEs, Solar & Hybrid Energy, Inventory)
          ═══════════════════════════════════════════════════════════ */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-16 pt-6 pb-12">
        <h2 className="text-[34px] sm:text-[40px] font-bold tracking-tight text-[#161c22] dark:text-white mb-8">
          Built for Real Nigerian SMEs
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              Icon: Sun,
              title: 'Solar Panels & Hybrid Energy',
              body: 'Asset financing for solar panels, inverters, and hybrid energy systems so shops, clinics, and SMEs cut fuel expenses and stay powered.',
            },
            {
              Icon: Store,
              title: 'Inventory & Trade Restocking',
              body: 'Restock fast-moving goods ahead of peak demand. Active Axoora POS transaction activity helps inform your financing eligibility.',
            },
            {
              Icon: Building2,
              title: 'SME Equipment & Machinery',
              body: 'Finance cold-room units, point-of-sale tools, workshop machinery, or delivery assets under clear asset-backed Sharia-compliant agreements.',
            },
          ].map(({ Icon, title, body }) => (
            <div
              key={title}
              className="bg-white dark:bg-slate-900 border border-[#dde3ea] dark:border-slate-800 rounded-[20px] p-8 shadow-xs flex flex-col justify-between min-h-[210px]"
            >
              <div>
                <Icon className="w-6 h-6 text-[#0976da] stroke-[1.8]" />
                <h3 className="text-[22px] font-bold text-[#161c22] dark:text-white mt-4 mb-2">
                  {title}
                </h3>
                <p className="text-[15px] leading-relaxed text-[#4c5866] dark:text-slate-300">
                  {body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SECTION 5: CLOSING CTA
          ═══════════════════════════════════════════════════════════ */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-16 pt-4 pb-20">
        <div className="bg-[#043e97] rounded-[28px] text-white px-6 py-16 sm:py-20 flex flex-col items-center text-center shadow-lg">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-bold text-white mb-4">
            <Clock className="w-3.5 h-3.5" />
            Coming Soon
          </span>
          <h2 className="text-[38px] sm:text-[52px] font-bold leading-tight tracking-tight text-white!">
            Finance Growth With Peace of Mind.
          </h2>
          <p className="text-base sm:text-lg text-[#d6ebff] mt-4 max-w-md">
            Get early access to Axoora Business &amp; Sharia-compliant SME financing through the Axoora app or WhatsApp.
          </p>

          <StoreButtons
            tone="onBlueAlt"
            onApp={openDownloadApp ?? (() => {})}
            onWhatsApp={openWhatsApp}
            className="mt-8 justify-center"
          />
        </div>
      </section>
    </div>
  );
};
