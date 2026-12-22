'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, Search, Clock, CheckCircle2 } from 'lucide-react';
import { PhoneFrame, PhoneStatusBar } from './shared';

export const BusinessOverviewPhone: React.FC = () => {
  const [hideBalance, setHideBalance] = useState(false);

  // Automated sequence stage:
  // 0 = resting state (exact Image 1)
  // 1 = batch scheduled row clearing
  // 2 = payout disbursed
  // 3 = inflow settlement
  const [step, setStep] = useState<number>(0);

  useEffect(() => {
    const cycle = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 3500);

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
        <div className="h-full flex flex-col justify-start p-5 bg-white text-[#161c22] select-none font-sans overflow-hidden relative">
          {/* Top Status Bar */}
          <PhoneStatusBar />

          {/* Current Balance matching Image 1 */}
          <div className="mt-3">
            <div className="flex items-center gap-2">
              <span className="text-[28px] font-bold tracking-tight text-[#161c22] flex items-center">
                {hideBalance ? (
                  '₦ ••••••••'
                ) : (
                  <>
                    <span className="text-[22px] font-semibold mr-0.5">₦</span>
                    {step === 2 ? '83,030' : '112,430'}
                    <span className="text-[20px] text-[#4c5866] font-normal">.00</span>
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

            <p className="text-[12px] text-[#8492a6] font-normal mt-0.5">
              Current Balance
            </p>
          </div>

          {/* Search Bar matching Image 1 */}
          <div className="mt-4 relative">
            <Search className="w-3.5 h-3.5 text-[#8492a6] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              readOnly
              placeholder="Search"
              className="w-full bg-[#f4f7fa] text-[12px] text-[#161c22] placeholder:text-[#8492a6] pl-8 pr-3 py-2 rounded-xl border border-transparent focus:outline-none cursor-default transition"
            />
          </div>

          {/* Transactions List matching Image 1 */}
          <div className="mt-5 space-y-4">
            {/* ── Section: Tomorrow ── */}
            <div>
              <div className="flex justify-between items-center text-[11px] font-bold pb-1.5 border-b border-[#edf1f7]">
                <span className="text-[#161c22]">Tomorrow</span>
                <span className="text-[#9a6000] font-bold">
                  {step === 2 ? '− ₦ 5,500 .00' : '− ₦ 34,900 .00'}
                </span>
              </div>

              <div className="pt-2 space-y-2.5">
                {/* Row 1: Chidinma Okafor */}
                <motion.div
                  animate={
                    step === 1
                      ? { backgroundColor: ['#ffffff', '#eef4fc', '#ffffff'] }
                      : step === 2
                      ? { backgroundColor: '#f0fdf4' }
                      : {}
                  }
                  transition={{ duration: 1.2, repeat: step === 1 ? Infinity : 0 }}
                  className="flex items-center justify-between p-1 rounded-lg transition"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-[#043e97] text-white flex items-center justify-center text-[11px] font-bold shrink-0 shadow-xs">
                      CO
                    </div>
                    <div>
                      <div className="text-[12px] font-bold text-[#161c22]">
                        Chidinma Okafor
                      </div>
                      <div className="text-[10px] text-[#8492a6] flex items-center gap-1">
                        {step === 1 ? (
                          <span className="text-[#0976da] font-medium flex items-center gap-1">
                            <span className="animate-spin w-2 h-2 border border-[#0976da] border-t-transparent rounded-full" />
                            Clearing via NIBSS...
                          </span>
                        ) : step === 2 ? (
                          <span className="text-emerald-600 font-medium flex items-center gap-1">
                            <CheckCircle2 className="w-2.5 h-2.5" />
                            Disbursed · 08:00
                          </span>
                        ) : (
                          'Scheduled · 08:00'
                        )}
                      </div>
                    </div>
                  </div>
                  <span
                    className={`text-[12px] font-bold transition-colors ${
                      step === 2 ? 'text-emerald-600 line-through' : 'text-[#9a6000]'
                    }`}
                  >
                    − ₦ 29,400 .00
                  </span>
                </motion.div>

                {/* Row 2: DStv */}
                <div className="flex items-center justify-between p-1 rounded-lg">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-[#0082c8] text-white flex items-center justify-center text-[9px] font-extrabold tracking-tight shrink-0 shadow-xs">
                      DStv
                    </div>
                    <div>
                      <div className="text-[12px] font-bold text-[#161c22]">
                        DStv
                      </div>
                      <div className="text-[10px] text-[#8492a6]">
                        Subscription · 08:00
                      </div>
                    </div>
                  </div>
                  <span className="text-[12px] font-bold text-[#9a6000]">
                    − ₦ 5,500 .00
                  </span>
                </div>
              </div>
            </div>

            {/* ── Section: Today ── */}
            <div>
              <div className="flex justify-between items-center text-[11px] font-bold pb-1.5 border-b border-[#edf1f7]">
                <span className="text-[#161c22]">Today</span>
                <span className="text-[#0f6b45] font-bold">+ ₦ 25,000 .00</span>
              </div>

              <div className="pt-2">
                <motion.div
                  animate={
                    step === 3
                      ? { backgroundColor: ['#ffffff', '#ecfdf5', '#ffffff'] }
                      : {}
                  }
                  transition={{ duration: 1.2 }}
                  className="flex items-center justify-between p-1 rounded-lg transition"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-[#043e97] text-white flex items-center justify-center text-[11px] font-bold shrink-0 shadow-xs">
                      CO
                    </div>
                    <div>
                      <div className="text-[12px] font-bold text-[#161c22]">
                        Chidinma Okafor
                      </div>
                      <div className="text-[10px] text-[#8492a6]">
                        {step === 3 ? (
                          <span className="text-[#0f6b45] font-medium flex items-center gap-1">
                            <CheckCircle2 className="w-2.5 h-2.5" />
                            Settled · 14:08
                          </span>
                        ) : (
                          '14:08'
                        )}
                      </div>
                    </div>
                  </div>
                  <span className="text-[12px] font-bold text-[#0f6b45]">
                    + ₦ 25,000 .00
                  </span>
                </motion.div>
              </div>
            </div>

            {/* ── Section: Yesterday ── */}
            <div>
              <div className="flex justify-between items-center text-[11px] font-bold pb-1.5 border-b border-[#edf1f7]">
                <span className="text-[#161c22]">Yesterday</span>
                <span className="text-[#6c7a89]">− ₦ 10,500 .00</span>
              </div>
            </div>
          </div>
        </div>
      </PhoneFrame>
    </motion.div>
  );
};
