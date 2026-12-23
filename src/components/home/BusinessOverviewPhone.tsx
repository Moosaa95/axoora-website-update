'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Eye,
  EyeOff,
  CheckCircle2,
  Sun,
  CreditCard,
  TrendingUp,
  ShieldCheck,
} from 'lucide-react';
import { PhoneFrame, PhoneStatusBar } from './shared';

export const BusinessOverviewPhone: React.FC = () => {
  const [hideBalance, setHideBalance] = useState(false);

  // Automated sequence stage:
  // 0 = Business balance + POS settlement landed
  // 1 = POS sales feeding inventory financing eligibility
  // 2 = Solar & hybrid energy asset financing approved
  const [step, setStep] = useState<number>(0);

  useEffect(() => {
    const cycle = setInterval(() => {
      setStep((prev) => (prev + 1) % 3);
    }, 3600);

    return () => clearInterval(cycle);
  }, []);

  return (
    <motion.div
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      className="relative will-change-transform"
    >
      {/* Ambient background glow */}
      <div className="absolute -inset-4 bg-gradient-to-tr from-blue-400/20 via-sky-300/10 to-transparent rounded-[52px] blur-xl -z-10 pointer-events-none" />

      <PhoneFrame width={315} height={530} radius={44} className="shadow-[0_25px_60px_rgba(2,15,46,0.35)]">
        <div className="h-full flex flex-col justify-between p-5 bg-white text-[#161c22] select-none font-sans overflow-hidden relative">
          <div>
            {/* Top Status Bar */}
            <PhoneStatusBar />

            {/* Business Account Header */}
            <div className="mt-3 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#0976da]">
                Axoora Business
              </span>
              <span className="px-2 py-0.5 rounded-full bg-[#ebf5ff] text-[#043e97] text-[9.5px] font-bold">
                Coming Soon
              </span>
            </div>

            {/* Balance */}
            <div className="mt-1.5">
              <div className="flex items-center gap-2">
                <span className="text-[26px] font-bold tracking-tight text-[#161c22] flex items-center">
                  {hideBalance ? (
                    '₦ ••••••••'
                  ) : (
                    <>
                      <span className="text-[20px] font-semibold mr-0.5">₦</span>
                      {step === 0 ? '4,820,500' : step === 1 ? '4,965,500' : '4,965,500'}
                      <span className="text-[18px] text-[#4c5866] font-normal">.00</span>
                    </>
                  )}
                </span>

                <button
                  type="button"
                  aria-label="Toggle balance visibility"
                  onClick={() => setHideBalance(!hideBalance)}
                  className="text-[#8492a6] hover:text-[#161c22] transition cursor-pointer p-0.5 rounded-full"
                >
                  {hideBalance ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                </button>
              </div>
              <p className="text-[11px] text-[#8492a6] mt-0.5">
                Business Operating Account
              </p>
            </div>

            {/* Financing & POS Intelligence Card */}
            <div className="mt-4 bg-[#f7f9fb] border border-[#edf1f7] rounded-2xl p-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-[#4c5866] uppercase tracking-wider">
                  POS-Backed Financing Limit
                </span>
                <span className="inline-flex items-center gap-1 text-[9.5px] font-bold text-[#137333] bg-[#e6f4ea] px-1.5 py-0.5 rounded-full">
                  <ShieldCheck className="w-2.5 h-2.5" />
                  Sharia-Compliant
                </span>
              </div>
              <div className="mt-1 text-[17px] font-bold text-[#043e97]">
                Up to ₦5,000,000
              </div>
              <div className="mt-1.5 h-1.5 w-full rounded-full bg-[#dde3ea] overflow-hidden">
                <motion.div
                  animate={{ width: step === 0 ? '72%' : step === 1 ? '86%' : '100%' }}
                  transition={{ duration: 0.7 }}
                  className="h-full rounded-full bg-[#0976da]"
                />
              </div>
              <p className="mt-1 text-[9.5px] text-[#6c7a89]">
                Informed by verified POS sales · Zero compound interest
              </p>
            </div>

            {/* Live Activity Rows */}
            <div className="mt-4 space-y-2.5">
              <div className="flex justify-between items-center text-[10.5px] font-bold pb-1 border-b border-[#edf1f7]">
                <span className="text-[#161c22]">Business Activity</span>
                <span className="text-[#0976da]">Live Feed</span>
              </div>

              {/* Row 1: POS Settlement */}
              <motion.div
                animate={step === 0 ? { backgroundColor: '#eef4fc' } : { backgroundColor: '#ffffff' }}
                className="flex items-center justify-between p-1.5 rounded-xl transition"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-[#ebf5ff] text-[#043e97] flex items-center justify-center shrink-0">
                    <CreditCard className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11.5px] font-bold text-[#161c22]">POS Terminal #04</div>
                    <div className="text-[9.5px] text-[#6c7a89]">Instant merchant settlement</div>
                  </div>
                </div>
                <div className="text-[11.5px] font-bold text-emerald-700">+ ₦145,000</div>
              </motion.div>

              {/* Row 2: Solar & Hybrid Energy Asset */}
              <motion.div
                animate={step === 2 ? { backgroundColor: '#eef4fc' } : { backgroundColor: '#ffffff' }}
                className="flex items-center justify-between p-1.5 rounded-xl transition"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-[#fef7e0] text-[#b06000] flex items-center justify-center shrink-0">
                    <Sun className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11.5px] font-bold text-[#161c22]">5kVA Hybrid Solar</div>
                    <div className="text-[9.5px] text-[#6c7a89]">Asset financing · Fixed terms</div>
                  </div>
                </div>
                <div className="text-[10px] font-bold text-[#043e97]">Approved</div>
              </motion.div>

              {/* Row 3: Aggregator Commission */}
              <motion.div
                animate={step === 1 ? { backgroundColor: '#eef4fc' } : { backgroundColor: '#ffffff' }}
                className="flex items-center justify-between p-1.5 rounded-xl transition"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-[#e6f4ea] text-[#137333] flex items-center justify-center shrink-0">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11.5px] font-bold text-[#161c22]">Aggregator Fleet (18)</div>
                    <div className="text-[9.5px] text-[#6c7a89]">Daily commission settled</div>
                  </div>
                </div>
                <div className="text-[11.5px] font-bold text-emerald-700">+ ₦38,400</div>
              </motion.div>
            </div>
          </div>

          {/* Animated Status Pill */}
          <div className="pt-2">
            <AnimatePresence mode="wait">
              {step === 0 && (
                <motion.div
                  key="pos-settled"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="w-full py-2 px-3 rounded-xl bg-[#ebf5ff] text-[#043e97] text-[10.5px] font-bold flex items-center justify-between"
                >
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    POS sales settled instantly
                  </span>
                  <span>Live</span>
                </motion.div>
              )}
              {step === 1 && (
                <motion.div
                  key="inventory-unlock"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="w-full py-2 px-3 rounded-xl bg-[#043e97] text-white text-[10.5px] font-bold flex items-center justify-between"
                >
                  <span className="flex items-center gap-1.5">
                    <TrendingUp className="w-3.5 h-3.5" />
                    POS activity unlocks stock finance
                  </span>
                  <span>Ready</span>
                </motion.div>
              )}
              {step === 2 && (
                <motion.div
                  key="solar-approved"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="w-full py-2 px-3 rounded-xl bg-[#e6f4ea] text-[#137333] text-[10.5px] font-bold flex items-center justify-between"
                >
                  <span className="flex items-center gap-1.5">
                    <Sun className="w-3.5 h-3.5" />
                    Solar asset finance · 0% interest
                  </span>
                  <span>Active</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </PhoneFrame>
    </motion.div>
  );
};
