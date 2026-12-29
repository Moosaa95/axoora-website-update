'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  CheckCircle2,
  Zap,
  Plane,
  Send,
  ShieldCheck,
  ArrowRight,
  MessageCircle,
  Activity,
} from 'lucide-react';

interface InteractiveTapDemoProps {
  onOpenDownloadApp: () => void;
  onOpenWhatsApp: () => void;
}

type ScenarioId = 'transfer' | 'nepa' | 'flight';

interface Scenario {
  id: ScenarioId;
  chipLabel: string;
  userPrompt: string;
  icon: React.ComponentType<{ className?: string }>;
  step1: string;
  badgeText: string;
  badgeTone: 'green' | 'blue';
  receiptTitle: string;
  receiptAmount: string;
  receiptMeta: string;
  receiptCode?: string;
}

const SCENARIOS: Scenario[] = [
  {
    id: 'transfer',
    chipLabel: 'Send ₦15k to Chidi',
    userPrompt: 'Send ₦15,000 to Chidi GTBank for fuel',
    icon: Send,
    step1: 'Checking GTBank live rail health...',
    badgeText: 'GTBank · Fast (2s)',
    badgeTone: 'green',
    receiptTitle: 'Sent to CHIDI OKONKWO',
    receiptAmount: '₦15,000.00',
    receiptMeta: 'Fee: ₦25 · Settled in 2 seconds',
  },
  {
    id: 'nepa',
    chipLabel: 'Buy ₦5k Ikeja Electric',
    userPrompt: 'Buy ₦5,000 Ikeja Electric for meter 45012338',
    icon: Zap,
    step1: 'Verifying Ikeja Electric meter...',
    badgeText: 'IKEDC · Instant Token',
    badgeTone: 'green',
    receiptTitle: 'Ikeja Electric Prepaid',
    receiptAmount: '₦5,000.00',
    receiptMeta: '68.4 kWh · Meter 45012338',
    receiptCode: '4821 - 9034 - 1120 - 5509',
  },
  {
    id: 'flight',
    chipLabel: 'Abuja → Lagos Friday',
    userPrompt: 'Book Abuja to Lagos flight this Friday morning',
    icon: Plane,
    step1: 'Finding best Friday morning seat...',
    badgeText: 'Axoora Lifestyle · Wallet Pay',
    badgeTone: 'blue',
    receiptTitle: 'ABV → LOS · Air Peace',
    receiptAmount: '₦92,000.00',
    receiptMeta: 'Fri 07:30 AM · E-ticket sent to WhatsApp',
  },
];

export const WhySwitchProofStrip: React.FC = () => {
  const items = [
    {
      pill: '● GTBank Fast',
      pillClass: 'bg-[#e6f4ea] text-[#137333]',
      title: 'Know before you send',
      sub: 'See live bank uptime before money leaves.',
    },
    {
      pill: '3 Secs',
      pillClass: 'bg-[#ebf5ff] text-[#043e97]',
      title: 'Just type or speak it',
      sub: 'No 8-menu hunting. App or WhatsApp.',
    },
    {
      pill: '₦0',
      pillClass: 'bg-[#ebf5ff] text-[#043e97]',
      title: 'Zero hidden fees',
      sub: '₦0 maintenance, ₦0 SMS or WhatsApp alerts.',
    },
    {
      pill: 'All-in-One',
      pillClass: 'bg-[#f3e8ff] text-[#6b21a8]',
      title: 'Money + Real Life',
      sub: 'Bills, Ajo circles, flights & travel eSIM.',
    },
  ];

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-16 pb-8 font-['DM_Sans',sans-serif]">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {items.map((item) => (
          <div
            key={item.title}
            className="bg-white dark:bg-slate-900 border border-[#dde3ea] dark:border-slate-800 rounded-[20px] p-5 sm:p-6 flex flex-col gap-2.5 shadow-2xs"
          >
            <span
              className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold w-fit ${item.pillClass}`}
            >
              {item.pill}
            </span>
            <h3 className="text-[16px] sm:text-[18px] font-bold text-[#161c22] dark:text-white leading-snug tracking-tight">
              {item.title}
            </h3>
            <p className="text-[12.5px] sm:text-[13.5px] text-[#4c5866] dark:text-slate-300 leading-snug">
              {item.sub}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export const InteractiveTapDemo: React.FC<InteractiveTapDemoProps> = ({
  onOpenDownloadApp,
  onOpenWhatsApp,
}) => {
  const [selectedId, setSelectedId] = useState<ScenarioId>('transfer');
  const [phase, setPhase] = useState<'parsing' | 'done'>('done');

  const scenario = SCENARIOS.find((s) => s.id === selectedId) || SCENARIOS[0];

  useEffect(() => {
    setPhase('parsing');
    const t = setTimeout(() => setPhase('done'), 900);
    return () => clearTimeout(t);
  }, [selectedId]);

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-16 pt-4 pb-8 font-['DM_Sans',sans-serif]">
      <div className="bg-white dark:bg-slate-900 border border-[#dde3ea] dark:border-slate-800 rounded-[28px] p-6 sm:p-10 lg:p-12 shadow-[0_16px_44px_rgba(2,15,46,0.05)] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left: Tap a real Nigerian prompt */}
        <div className="lg:col-span-6 flex flex-col gap-5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ebf5ff] text-[#043e97] text-[11.5px] font-bold uppercase tracking-wider w-fit">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Try Axoora in 3 Seconds</span>
          </div>

          <h2 className="text-[32px] sm:text-[42px] font-bold leading-[1.06] tracking-[-0.03em] text-[#161c22] dark:text-white">
            Tap a Prompt. Watch It Happen.
          </h2>

          <p className="text-[15.5px] text-[#4c5866] dark:text-slate-300 leading-relaxed max-w-md">
            No long menus. Just tap any everyday moment below to see how Axoora AI handles it in seconds.
          </p>

          {/* 3 Interactive Scenario Chips */}
          <div className="flex flex-wrap gap-2.5 pt-1">
            {SCENARIOS.map((item) => {
              const Icon = item.icon;
              const active = selectedId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-[13.5px] font-bold transition-all cursor-pointer border ${
                    active
                      ? 'bg-[#043e97] text-white border-[#043e97] shadow-md scale-[1.02]'
                      : 'bg-[#f7f9fb] dark:bg-slate-800 text-[#161c22] dark:text-slate-200 border-[#dde3ea] dark:border-slate-700 hover:border-[#0976da]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.chipLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Direct Download Closer */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={onOpenDownloadApp}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#161c22] hover:bg-[#043e97] text-white text-[14px] font-bold transition cursor-pointer shadow-xs"
            >
              <span>Do this for real — Get AXOORA</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onOpenWhatsApp}
              className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-[#f7f9fb] hover:bg-[#ebf5ff] border border-[#dde3ea] text-[#161c22] text-[13.5px] font-bold transition cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 text-[#0f6b45]" />
              <span>Try on WhatsApp</span>
            </button>
          </div>
        </div>

        {/* Right: Live Instant Chat & Receipt Simulation */}
        <div className="lg:col-span-6">
          <div className="bg-[#f7f9fb] dark:bg-slate-800/70 border border-[#dde3ea] dark:border-slate-700 rounded-[24px] p-5 sm:p-6 flex flex-col gap-4 min-h-[290px] justify-between">
            {/* Top Mini Bar */}
            <div className="flex items-center justify-between border-b border-[#e2e8f0] dark:border-slate-700 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-[#043e97] text-white text-[11px] font-bold flex items-center justify-center">
                  AI
                </div>
                <div>
                  <div className="text-[12.5px] font-bold text-[#161c22] dark:text-white leading-none">
                    Axoora AI
                  </div>
                  <div className="text-[10.5px] text-[#0f6b45] font-semibold mt-0.5 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#16a34a]" />
                    Instant Execution · PIN Protected
                  </div>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white dark:bg-slate-900 border border-[#dde3ea] dark:border-slate-700 text-[10.5px] font-bold text-[#043e97] dark:text-[#53a8f5]">
                <Activity className="w-3 h-3" />
                Live Demo
              </span>
            </div>

            {/* User Chat Bubble */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`prompt-${scenario.id}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="flex justify-end"
              >
                <div className="px-4 py-2.5 rounded-2xl rounded-tr-sm bg-[#043e97] text-white text-[13.5px] font-medium max-w-[85%] shadow-xs">
                  “{scenario.userPrompt}”
                </div>
              </motion.div>
            </AnimatePresence>

            {/* AI Response / Receipt */}
            <AnimatePresence mode="wait">
              {phase === 'parsing' ? (
                <motion.div
                  key="parsing"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="bg-white dark:bg-slate-900 border border-[#dde3ea] dark:border-slate-700 rounded-2xl p-4 flex items-center gap-3"
                >
                  <div className="w-4 h-4 rounded-full border-2 border-[#0976da] border-t-transparent animate-spin shrink-0" />
                  <span className="text-[13px] font-medium text-[#4c5866] dark:text-slate-300">
                    {scenario.step1}
                  </span>
                </motion.div>
              ) : (
                <motion.div
                  key={`done-${scenario.id}`}
                  initial={{ opacity: 0, scale: 0.97, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="bg-white dark:bg-slate-900 border border-[#dde3ea] dark:border-slate-700 rounded-2xl p-4 shadow-xs space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                        scenario.badgeTone === 'green'
                          ? 'bg-[#e6f4ea] text-[#137333]'
                          : 'bg-[#ebf5ff] text-[#043e97]'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {scenario.badgeText}
                    </span>
                    <span className="text-[11px] font-mono text-[#6c7a89]">Just now</span>
                  </div>

                  <div className="flex items-baseline justify-between gap-3">
                    <div>
                      <div className="text-[14px] font-bold text-[#161c22] dark:text-white">
                        {scenario.receiptTitle}
                      </div>
                      <div className="text-[12px] text-[#4c5866] dark:text-slate-400 mt-0.5">
                        {scenario.receiptMeta}
                      </div>
                    </div>
                    <div className="text-[18px] font-extrabold text-[#161c22] dark:text-white tabular-nums shrink-0">
                      {scenario.receiptAmount}
                    </div>
                  </div>

                  {scenario.receiptCode && (
                    <div className="px-3 py-2 rounded-xl bg-[#ebf5ff] border border-[#0976da]/20 flex items-center justify-between">
                      <span className="text-[10.5px] font-bold uppercase text-[#043e97]">Token</span>
                      <span className="text-[13px] font-mono font-extrabold text-[#043e97] tracking-wider">
                        {scenario.receiptCode}
                      </span>
                    </div>
                  )}

                  <div className="pt-2 border-t border-[#edf1f7] dark:border-slate-800 flex items-center justify-between text-[11px] text-[#4c5866] dark:text-slate-400">
                    <span className="inline-flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#0f6b45]" />
                      Confirmed with Face ID / PIN
                    </span>
                    <span className="font-bold text-[#0f6b45]">Completed ✓</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};
