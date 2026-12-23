'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useAppSelector } from '../../store';
import {
  Building2,
  Sun,
  CreditCard,
  ShieldCheck,
  Fingerprint,
  ArrowRight,
  Network,
  PackageCheck,
  Sparkles,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import {
  StoreButtons,
  Card,
  SectionHeading,
  Eyebrow,
  SectionWrap,
  CheckBullet,
} from './shared';
import { BusinessOverviewPhone } from './BusinessOverviewPhone';

export type BusinessHeroVariant = 'business' | 'pos-agents' | 'islamic-finance';

interface BusinessHomeProps {
  onOpenDownloadApp: () => void;
  onOpenWhatsApp: () => void;
}

/** Axoora Business Home: Business Banking, Sharia-Compliant SME & Asset Financing, and POS & Aggregator Network. */
export const BusinessHome: React.FC<BusinessHomeProps> = ({
  onOpenDownloadApp,
  onOpenWhatsApp,
}) => {
  const router = useRouter();
  const heroConfig = useAppSelector((state) => state.content.hero);
  const businessHero = heroConfig.pageHeroes?.business;
  const tag = businessHero?.tag || 'Axoora Business';
  const headline =
    businessHero?.headline ||
    heroConfig.headlineBusiness ||
    'Built for Businesses That Move Money.';
  const subheadline =
    businessHero?.subheadline ||
    heroConfig.subheadlineBusiness ||
    'Business banking, Sharia-compliant SME & equipment financing, and intelligent POS terminals with aggregator networks — built to grow Nigerian commerce.';

  return (
    <>
      {/* ─── Hero Section: Business Home ─── */}
      <SectionWrap className="pt-2 lg:px-6">
        <div className="bg-[#043e97] rounded-[28px] overflow-hidden px-6 sm:px-12 lg:px-16 pt-12 sm:pt-14 lg:pt-0 text-white grid grid-cols-1 lg:grid-cols-[minmax(0,557px)_1fr] gap-10 lg:min-h-[580px] shadow-[0_20px_50px_rgba(2,15,46,0.1)]">
          {/* Left Column: Copy & Store Buttons */}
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
                {tag}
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
              {headline}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-5 text-[18px] leading-[1.6] text-[#d6ebff] max-w-[540px]"
            >
              {subheadline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <StoreButtons
                tone="onBlueAlt"
                onApp={onOpenDownloadApp}
                onWhatsApp={onOpenWhatsApp}
                className="mt-[30px]"
              />
            </motion.div>
          </motion.div>

          {/* Right Column: Animated Business Overview Phone */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
            className="flex items-end justify-center pt-4 lg:pt-[50px] lg:ml-3"
          >
            <BusinessOverviewPhone />
          </motion.div>
        </div>
      </SectionWrap>

      {/* ─── Core Business Solutions (Moniepoint-style 3-pillar layout) ─── */}
      <SectionWrap className="pt-16 lg:pt-[100px]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <Eyebrow>Business Suite</Eyebrow>
            <SectionHeading className="mt-2">
              One Platform for Every Stage of Commerce
            </SectionHeading>
          </div>
          <span className="inline-flex items-center gap-1.5 self-start sm:self-auto px-3 py-1 rounded-full bg-[#ebf5ff] text-[#043e97] text-xs font-bold">
            <Clock className="w-3.5 h-3.5" />
            Coming Soon
          </span>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              Icon: Building2,
              badge: 'Coming Soon',
              title: 'Business Banking',
              body: 'Dedicated business NUBANs, instant payment collection, real-time cashflow visibility, and clean reconciliation across branches.',
              cta: null,
            },
            {
              Icon: Sun,
              badge: 'Coming Soon',
              title: 'SME & Asset Financing',
              body: 'Structured through a Sharia-compliant investment vehicle tailored to each transaction — zero compound interest. Finance stock, solar panels, and hybrid energy systems.',
              cta: { label: 'Explore Islamic Finance', href: '/islamic-finance' },
            },
            {
              Icon: CreditCard,
              badge: 'Coming Soon',
              title: 'POS & Aggregator Network',
              body: 'Smart terminals for merchants, field agents, and fleet aggregators. Your POS transaction activity helps unlock inventory financing.',
              cta: { label: 'Explore POS & Aggregator', href: '/pos-agents' },
            },
          ].map(({ Icon, badge, title, body, cta }) => (
            <Card key={title} className="p-8 flex flex-col justify-between gap-6 min-h-[280px]">
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="w-11 h-11 rounded-2xl bg-[#ebf5ff] dark:bg-slate-800 flex items-center justify-center text-[#0976da]">
                    <Icon className="w-5 h-5" strokeWidth={1.8} />
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#f1f5f9] dark:bg-slate-800 text-[#4c5866] dark:text-slate-300 text-[11px] font-bold">
                    {badge}
                  </span>
                </div>
                <h3 className="text-[22px] leading-[28px] font-bold text-[#161c22] dark:text-white">
                  {title}
                </h3>
                <p className="text-[15px] leading-[25px] text-[#4c5866] dark:text-slate-300">
                  {body}
                </p>
              </div>

              {cta && (
                <button
                  type="button"
                  onClick={() => {
                    router.push(cta.href);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#043e97] dark:text-[#53a8f5] hover:gap-2.5 transition-all cursor-pointer w-fit"
                >
                  <span>{cta.label}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </Card>
          ))}
        </div>
      </SectionWrap>

      {/* ─── Showcase 1: Sharia-Compliant SME & Solar/Energy Asset Financing ─── */}
      <SectionWrap className="pt-16 lg:pt-[112px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <Eyebrow>Sharia-Compliant Investment Vehicle</Eyebrow>
            <SectionHeading className="mt-2">
              SME &amp; Equipment Financing. Zero Compound Interest.
            </SectionHeading>
            <p className="mt-4 text-[16px] leading-[26px] text-[#4c5866] dark:text-slate-300">
              Every business transaction is different. Axoora structures SME working capital and equipment financing using the right Sharia-compliant investment vehicle for your specific transaction — transparent terms upfront, with strictly zero compound interest.
            </p>
            <ul className="mt-6 flex flex-col gap-3.5 text-[15px] font-medium text-[#161c22] dark:text-white">
              <li className="flex items-center gap-3">
                <CheckBullet />
                <span>Solar panels &amp; hybrid energy systems for uninterrupted power</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckBullet />
                <span>Inventory &amp; wholesale restocking paid directly to suppliers</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckBullet />
                <span>Fixed agreed schedule — no compounding interest or rollover traps</span>
              </li>
            </ul>

            <button
              type="button"
              onClick={() => {
                router.push('/islamic-finance');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="mt-7 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#043e97] hover:bg-[#0651c2] text-white text-sm font-bold transition cursor-pointer shadow-xs"
            >
              <span>Explore Islamic Finance</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="lg:col-span-7 bg-[#ebf5ff] dark:bg-slate-800/60 rounded-[28px] p-5 sm:p-8 lg:p-10">
            <div className="bg-white dark:bg-slate-900 border border-[#dde3ea] dark:border-slate-800 rounded-[20px] p-6 sm:p-8 shadow-md flex flex-col gap-5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#edf1f7] dark:border-slate-800">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#0976da]">
                    Asset &amp; Trade Financing
                  </span>
                  <h3 className="text-[19px] font-bold text-[#161c22] dark:text-white mt-0.5">
                    What Businesses Can Finance
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#e6f4ea] text-[#137333] text-xs font-bold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  No Compound Interest
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-[#f7f9fb] dark:bg-slate-800/60 border border-[#edf1f7] dark:border-slate-700">
                  <div className="w-9 h-9 rounded-xl bg-[#fef7e0] text-[#b06000] flex items-center justify-center mb-3">
                    <Sun className="w-4.5 h-4.5" />
                  </div>
                  <h4 className="font-bold text-[15px] text-[#161c22] dark:text-white">
                    Solar &amp; Hybrid Energy
                  </h4>
                  <p className="text-xs text-[#4c5866] dark:text-slate-300 mt-1 leading-relaxed">
                    Finance solar panels, inverters, and lithium battery systems to cut diesel costs and keep operations running 24/7.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#f7f9fb] dark:bg-slate-800/60 border border-[#edf1f7] dark:border-slate-700">
                  <div className="w-9 h-9 rounded-xl bg-[#ebf5ff] text-[#043e97] flex items-center justify-center mb-3">
                    <PackageCheck className="w-4.5 h-4.5" />
                  </div>
                  <h4 className="font-bold text-[15px] text-[#161c22] dark:text-white">
                    Inventory &amp; Equipment
                  </h4>
                  <p className="text-xs text-[#4c5866] dark:text-slate-300 mt-1 leading-relaxed">
                    Restock fast-moving trade goods or acquire shop machinery under a Sharia-compliant investment vehicle tailored to your deal.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectionWrap>

      {/* ─── Showcase 2: Intelligent POS & Aggregator System ─── */}
      <SectionWrap className="pt-16 lg:pt-[112px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7 order-2 lg:order-1 bg-[#ebf5ff] dark:bg-slate-800/60 rounded-[28px] p-5 sm:p-8 lg:p-10">
            <div className="bg-white dark:bg-slate-900 border border-[#dde3ea] dark:border-slate-800 rounded-[20px] p-6 sm:p-8 shadow-md flex flex-col gap-5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#edf1f7] dark:border-slate-800">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#0976da]">
                    Beyond Conventional POS
                  </span>
                  <h3 className="text-[19px] font-bold text-[#161c22] dark:text-white mt-0.5">
                    Sales-to-Financing Intelligence
                  </h3>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#ebf5ff] text-[#043e97] text-xs font-bold">
                  Coming Soon
                </span>
              </div>

              {/* 3-step visual flow: POS -> Verified Data -> Inventory Financing */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  {
                    step: '01',
                    title: 'Collect Payments',
                    desc: 'Merchants & agents accept card, transfer, and smart checkout payments.',
                  },
                  {
                    step: '02',
                    title: 'Build Trade Profile',
                    desc: 'Every settled transaction builds verified business cashflow history.',
                  },
                  {
                    step: '03',
                    title: 'Unlock Financing',
                    desc: 'POS activity helps inform inventory & equipment financing offers.',
                  },
                ].map((item) => (
                  <div
                    key={item.step}
                    className="p-4 rounded-2xl bg-[#f7f9fb] dark:bg-slate-800/60 border border-[#edf1f7] dark:border-slate-700"
                  >
                    <span className="text-[11px] font-bold text-[#0976da]">{item.step}</span>
                    <h4 className="text-[14px] font-bold text-[#161c22] dark:text-white mt-1">
                      {item.title}
                    </h4>
                    <p className="text-xs text-[#4c5866] dark:text-slate-300 mt-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>

              {/* Aggregator + Biometric Future Strip */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#edf1f7] dark:border-slate-800 text-xs">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#161c22] dark:text-white">
                  <Network className="w-4 h-4 text-[#0976da]" />
                  Built-in Aggregator Fleet &amp; Commission Management
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#f7f9fb] dark:bg-slate-800 border border-[#dde3ea] dark:border-slate-700 text-[#4c5866] dark:text-slate-300 font-semibold">
                  <Fingerprint className="w-3.5 h-3.5 text-[#0976da]" />
                  Biometric / Fingerprint Pay Roadmap
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 order-1 lg:order-2">
            <Eyebrow>POS &amp; Aggregator Network</Eyebrow>
            <SectionHeading className="mt-2">
              A Smarter POS Built for Merchants, Agents &amp; Aggregators.
            </SectionHeading>
            <p className="mt-4 text-[16px] leading-[26px] text-[#4c5866] dark:text-slate-300">
              Axoora POS is more than a conventional card terminal. It powers merchants and field agents under a unified aggregator system—and turns daily transaction activity into verified data that can inform inventory and equipment financing.
            </p>
            <ul className="mt-6 flex flex-col gap-3.5 text-[15px] font-medium text-[#161c22] dark:text-white">
              <li className="flex items-center gap-3">
                <CheckBullet />
                <span>Merchant POS &amp; Agent Banking on one resilient network</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckBullet />
                <span>Aggregator console for managing fleets and commissions</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckBullet />
                <span>Built for next-generation checkout, including future fingerprint payments</span>
              </li>
            </ul>

            <button
              type="button"
              onClick={() => {
                router.push('/pos-agents');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="mt-7 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#043e97] hover:bg-[#0651c2] text-white text-sm font-bold transition cursor-pointer shadow-xs"
            >
              <span>Explore POS &amp; Aggregator</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </SectionWrap>

      {/* ─── Three Product Areas & Rollout Overview ─── */}
      <SectionWrap className="pt-16 lg:pt-[112px]">
        <div className="max-w-2xl">
          <Eyebrow>The Axoora Ecosystem</Eyebrow>
          <SectionHeading className="mt-2">
            Three Pillars, Rolled Out With Care
          </SectionHeading>
          <p className="mt-3 text-[16px] leading-[26px] text-[#4c5866] dark:text-slate-300">
            We are building Nigeria&apos;s complete financial stack in deliberate stages so every product works reliably from day one.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              phase: 'Pillar 01',
              status: 'Available',
              live: true,
              title: 'Personal & Axoora Lifestyle',
              desc: 'Instant transfers with bank health checks, savings, Ajo circles, cards, and bookings for flights, rides, events, and hotels.',
              href: '/personal',
            },
            {
              phase: 'Pillar 02',
              status: 'Coming Soon',
              live: false,
              title: 'Axoora Business & Financing',
              desc: 'Dedicated business accounts paired with Sharia-compliant SME working capital and solar/hybrid energy asset financing.',
              href: '/islamic-finance',
            },
            {
              phase: 'Pillar 03',
              status: 'Coming Soon',
              live: false,
              title: 'POS & Aggregator Network',
              desc: 'Next-generation POS for merchants and agents with aggregator fleet tools and sales-informed inventory financing.',
              href: '/pos-agents',
            },
          ].map((pillar) => (
            <Card key={pillar.title} className="p-7 flex flex-col justify-between gap-5">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0976da]">
                    {pillar.phase}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                      pillar.live
                        ? 'bg-[#e6f4ea] text-[#137333]'
                        : 'bg-[#ebf5ff] text-[#043e97]'
                    }`}
                  >
                    {pillar.live ? (
                      <CheckCircle2 className="w-3 h-3" />
                    ) : (
                      <Sparkles className="w-3 h-3" />
                    )}
                    {pillar.status}
                  </span>
                </div>
                <h3 className="text-[20px] font-bold text-[#161c22] dark:text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-[24px] text-[#4c5866] dark:text-slate-300">
                  {pillar.desc}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  router.push(pillar.href);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#043e97] dark:text-[#53a8f5] hover:gap-2.5 transition-all cursor-pointer w-fit"
              >
                <span>Learn more</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </Card>
          ))}
        </div>
      </SectionWrap>

      {/* ─── Closing Banner ─── */}
      <SectionWrap className="pt-16 pb-16 lg:pt-[112px] lg:pb-24">
        <div className="bg-[#043e97] rounded-[28px] text-white px-6 py-16 sm:py-20 flex flex-col items-center text-center shadow-lg">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-bold text-white mb-4">
            <Clock className="w-3.5 h-3.5" />
            Axoora Business · Coming Soon
          </span>
          <h2 className="text-[36px] sm:text-[48px] lg:text-[54px] font-bold leading-[1.08] tracking-[-0.03em] text-white! max-w-2xl">
            Ready to Power Your Business With Axoora?
          </h2>
          <p className="text-base sm:text-lg text-[#d6ebff] mt-4 max-w-lg">
            Download the Axoora app or chat with our team on WhatsApp to get notified first as Business Banking, Sharia-Compliant Financing, and POS launch.
          </p>
          <StoreButtons
            tone="onBlueAlt"
            onApp={onOpenDownloadApp}
            onWhatsApp={onOpenWhatsApp}
            className="mt-8 justify-center"
          />
        </div>
      </SectionWrap>
    </>
  );
};
