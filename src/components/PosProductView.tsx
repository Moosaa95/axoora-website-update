'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CreditCard,
  Network,
  TrendingUp,
  Fingerprint,
  Store,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Wifi,
  Zap,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useNavigation } from '../context/NavigationContext';
import { StoreButtons, CheckBullet, PhoneFrame, PhoneStatusBar } from './home/shared';

interface PosProductViewProps {
  onOpenWaitlist: (interest?: 'personal' | 'business' | 'pos-agent' | 'aggregator') => void;
  onOpenWhatsApp: () => void;
  onOpenDownloadApp?: () => void;
}

const SmartPosTerminalPhone: React.FC = () => {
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

            <div className="flex items-center justify-between mt-3 pb-2 border-b border-[#edf1f7]">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#0976da] block">
                  Axoora Smart POS
                </span>
                <h4 className="text-[15px] font-bold text-[#161c22]">Merchant &amp; Agent Hub</h4>
              </div>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#ebf5ff] text-[#043e97] text-[9.5px] font-bold">
                <Wifi className="w-3 h-3" />
                4G Dual-SIM
              </span>
            </div>

            {/* Today's Terminal Settlement */}
            <div className="mt-4 bg-[#f7f9fb] rounded-2xl p-3.5 border border-[#edf1f7]">
              <span className="text-[10px] text-[#6c7a89] font-medium block">
                Today&apos;s Settled Volume
              </span>
              <div className="text-[24px] font-bold tracking-tight text-[#161c22] mt-0.5">
                ₦1,482,000<span className="text-[16px] text-[#4c5866] font-normal">.00</span>
              </div>
              <div className="mt-2 flex items-center justify-between text-[10px]">
                <span className="text-[#4c5866]">Inventory Finance Signal</span>
                <span className="font-bold text-[#137333]">Strong · Pre-Qualified</span>
              </div>
            </div>

            {/* Aggregator & Payment Capabilities */}
            <div className="mt-3.5 divide-y divide-[#edf1f7] text-[11px]">
              <div className="py-2 flex justify-between">
                <span className="text-[#6c7a89]">Settlement Speed</span>
                <span className="font-bold text-[#161c22]">Instant to Business NUBAN</span>
              </div>
              <div className="py-2 flex justify-between">
                <span className="text-[#6c7a89]">Aggregator Fleet</span>
                <span className="font-bold text-[#161c22]">24 Active Agents</span>
              </div>
              <div className="py-2 flex justify-between">
                <span className="text-[#6c7a89]">Financing Link</span>
                <span className="font-bold text-[#043e97]">Sales-Backed Stock</span>
              </div>
              <div className="py-2 flex justify-between">
                <span className="text-[#6c7a89]">Next-Gen Checkout</span>
                <span className="font-bold text-[#0976da]">Fingerprint Ready</span>
              </div>
            </div>
          </div>

          <div className="pt-2">
            <AnimatePresence mode="wait">
              {step === 0 && (
                <motion.div
                  key="pos-card"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="w-full py-2.5 px-3 rounded-xl bg-[#ebf5ff] text-[#043e97] text-[11px] font-bold flex items-center justify-between"
                >
                  <span className="flex items-center gap-1.5">
                    <CreditCard className="w-3.5 h-3.5" />
                    Card &amp; Transfer Settled
                  </span>
                  <span>Live</span>
                </motion.div>
              )}
              {step === 1 && (
                <motion.div
                  key="pos-agg"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="w-full py-2.5 px-3 rounded-xl bg-[#043e97] text-white text-[11px] font-bold flex items-center justify-between"
                >
                  <span className="flex items-center gap-1.5">
                    <Network className="w-3.5 h-3.5" />
                    Aggregator Split Credited
                  </span>
                  <span>Auto</span>
                </motion.div>
              )}
              {step === 2 && (
                <motion.div
                  key="pos-fin"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="w-full py-2.5 px-3 rounded-xl bg-[#e6f4ea] text-[#137333] text-[11px] font-bold flex items-center justify-between"
                >
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Inventory Finance Updated
                  </span>
                  <span>Ready</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </PhoneFrame>
    </motion.div>
  );
};

export const PosProductView: React.FC<PosProductViewProps> = ({
  onOpenWhatsApp,
  onOpenDownloadApp,
}) => {
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const { openDownloadApp } = useNavigation();
  const handleApp = onOpenDownloadApp ?? openDownloadApp;

  return (
    <div
      className={`w-full min-h-screen font-['DM_Sans',sans-serif] transition-colors duration-200 ${
        isLight ? 'bg-[#f7f9fb] text-[#161c22]' : 'bg-[#020F2E] text-[#F2F5F9]'
      }`}
    >
      {/* ═══════════════════════════════════════════════════════════
          SECTION 1: HERO · POS & Aggregator Network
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
                POS &amp; Aggregator Network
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
              Smarter POS. Built to Grow Your Trade.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-5 text-[18px] leading-[1.6] text-[#d6ebff] max-w-[540px]"
            >
              More than a conventional terminal. Axoora POS connects merchants, agents, and aggregators on one intelligent network—where daily sales activity helps inform inventory financing.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <StoreButtons
                tone="onBlueAlt"
                onApp={handleApp}
                onWhatsApp={onOpenWhatsApp}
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
            <SmartPosTerminalPhone />
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SECTION 2: Built for Merchants, Agents & Aggregators
          ═══════════════════════════════════════════════════════════ */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-16 pt-6 pb-12">
        <h2 className="text-[34px] sm:text-[40px] font-bold tracking-tight text-[#161c22] dark:text-white mb-8">
          Three Roles, One Connected Network
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              Icon: Store,
              title: 'Merchants & Retailers',
              body: 'Accept cards and bank transfers with instant settlement into your business account. Every transaction builds a verified sales record that can inform inventory financing.',
            },
            {
              Icon: Zap,
              title: 'POS Field Agents',
              body: 'Serve cash-in, cash-out, and bill payments reliably with dual-SIM 4G connectivity, live bank network visibility, and transparent per-transaction earnings.',
            },
            {
              Icon: Network,
              title: 'Aggregator System',
              body: 'Deploy and manage entire fleets of merchant and agent terminals from one dashboard with automated commission tracking, terminal health, and settlement oversight.',
            },
          ].map(({ Icon, title, body }) => (
            <div
              key={title}
              className="bg-white dark:bg-slate-900 border border-[#dde3ea] dark:border-slate-800 rounded-[20px] p-8 shadow-xs flex flex-col justify-between min-h-[230px]"
            >
              <div>
                <div className="w-11 h-11 rounded-2xl bg-[#ebf5ff] dark:bg-slate-800 flex items-center justify-center text-[#0976da]">
                  <Icon className="w-5 h-5 stroke-[1.8]" />
                </div>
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
          SECTION 3: Why It Is Not Just a Conventional POS
          ═══════════════════════════════════════════════════════════ */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-16 pt-6 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0976da] block mb-2">
              Beyond Conventional Terminals
            </span>

            <h2 className="text-[36px] sm:text-[46px] font-bold tracking-tight text-[#161c22] dark:text-white leading-[1.08] mb-4">
              Every Swipe Works Harder for Your Business.
            </h2>

            <p className="text-[16px] leading-[1.65] text-[#4c5866] dark:text-slate-300 mb-7">
              Conventional POS machines only print receipts. Axoora POS turns verified store activity into a bridge for Sharia-compliant inventory and asset financing—and is designed for next-generation checkout experiences.
            </p>

            <ul className="flex flex-col gap-3.5">
              {[
                'Transaction history informs inventory & restock financing',
                'Unified aggregator controls for multi-agent networks',
                'Future-ready architecture designed for biometric & fingerprint payments',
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
            <div className="bg-white dark:bg-slate-900 border border-[#dde3ea] dark:border-slate-800 rounded-[20px] p-6 sm:p-8 shadow-md grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="p-5 rounded-2xl bg-[#f7f9fb] dark:bg-slate-800/60 border border-[#edf1f7] dark:border-slate-700">
                <TrendingUp className="w-5 h-5 text-[#0976da] mb-3" />
                <h4 className="font-bold text-[16px] text-[#161c22] dark:text-white">
                  Sales-Informed Inventory Finance
                </h4>
                <p className="text-xs text-[#4c5866] dark:text-slate-300 mt-1.5 leading-relaxed">
                  Consistent POS settlements demonstrate real store demand, helping merchants qualify for Sharia-compliant stock financing without heavy collateral.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#f7f9fb] dark:bg-slate-800/60 border border-[#edf1f7] dark:border-slate-700">
                <Fingerprint className="w-5 h-5 text-[#0976da] mb-3" />
                <h4 className="font-bold text-[16px] text-[#161c22] dark:text-white">
                  Next-Gen Biometric Vision
                </h4>
                <p className="text-xs text-[#4c5866] dark:text-slate-300 mt-1.5 leading-relaxed">
                  Built with a roadmap toward fast, cardless fingerprint-authenticated checkout so customers can pay seamlessly even without a physical card.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#f7f9fb] dark:bg-slate-800/60 border border-[#edf1f7] dark:border-slate-700 sm:col-span-2 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-[#137333] shrink-0" />
                  <div>
                    <h4 className="font-bold text-[15px] text-[#161c22] dark:text-white">
                      Request Terminals Directly Inside the Axoora Business App
                    </h4>
                    <p className="text-xs text-[#4c5866] dark:text-slate-300 mt-0.5">
                      No web forms required — onboard, request terminals, and manage aggregators right inside the app once launched.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SECTION 4: CLOSING CTA
          ═══════════════════════════════════════════════════════════ */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-16 pt-4 pb-20">
        <div className="bg-[#043e97] rounded-[28px] text-white px-6 py-16 sm:py-20 flex flex-col items-center text-center shadow-lg">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-bold text-white mb-4">
            <Clock className="w-3.5 h-3.5" />
            POS &amp; Aggregator · Coming Soon
          </span>
          <h2 className="text-[38px] sm:text-[52px] font-bold leading-tight tracking-tight text-white!">
            Be First on the Axoora POS Network.
          </h2>
          <p className="text-base sm:text-lg text-[#d6ebff] mt-4 max-w-md">
            Download the Axoora app or message our team on WhatsApp to stay ahead of our merchant, agent, and aggregator rollout.
          </p>

          <StoreButtons
            tone="onBlueAlt"
            onApp={handleApp}
            onWhatsApp={onOpenWhatsApp}
            className="mt-8 justify-center"
          />
        </div>
      </section>
    </div>
  );
};
