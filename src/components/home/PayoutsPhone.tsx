'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Search,
  Send,
  Landmark,
  Calendar,
  Zap,
  CheckCircle2,
} from 'lucide-react';
import { PhoneFrame, PhoneStatusBar } from './shared';

export const PayoutsPhone: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'recents' | 'beneficiaries' | 'contacts'>('recents');
  
  // Automated demo animation step:
  // 0: Search input empty
  // 1: Typing account number (0123456789)
  // 2: Resolved against GTBank (Musa Okonkwo)
  // 3: Ready for batch run
  const [step, setStep] = useState<number>(0);
  const [typedAccount, setTypedAccount] = useState<string>('');
  const targetAccount = '0123456789';

  useEffect(() => {
    const cycle = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 3400);

    return () => clearInterval(cycle);
  }, []);

  useEffect(() => {
    if (step === 1) {
      setTypedAccount('');
      let idx = 0;
      const t = setInterval(() => {
        if (idx <= targetAccount.length) {
          setTypedAccount(targetAccount.slice(0, idx));
          idx++;
        } else {
          clearInterval(t);
        }
      }, 100);
      return () => clearInterval(t);
    } else if (step === 2 || step === 3) {
      setTypedAccount(targetAccount);
    } else {
      setTypedAccount('');
    }
  }, [step]);

  return (
    <motion.div
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
      className="relative will-change-transform"
    >
      {/* Ambient background glow */}
      <div className="absolute -inset-4 bg-gradient-to-tr from-blue-400/20 via-sky-300/10 to-transparent rounded-[52px] blur-xl -z-10 pointer-events-none" />

      <PhoneFrame width={315} height={530} radius={44} className="shadow-[0_25px_60px_rgba(2,15,46,0.35)]">
        <div className="h-full flex flex-col justify-start p-5 bg-white text-[#161c22] select-none font-sans overflow-hidden relative">
          {/* Top Status Bar */}
          <PhoneStatusBar />

          {/* Nav Header: Back Arrow + Send Money */}
          <div className="flex items-center gap-2.5 mt-3 pb-1">
            <ArrowLeft className="w-4 h-4 text-[#161c22] cursor-pointer" />
            <h4 className="text-[15px] font-bold text-[#161c22]">Send Money</h4>
          </div>

          {/* Search Bar matching Image 2 */}
          <div className="mt-3.5 relative">
            <Search className="w-3.5 h-3.5 text-[#8492a6] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <div className="w-full bg-[#f4f7fa] text-[12px] text-[#161c22] pl-8 pr-3 py-2 rounded-xl border border-transparent flex items-center justify-between">
              {step === 0 ? (
                <span className="text-[#8492a6]">Account Number or Phone</span>
              ) : (
                <span className="font-mono font-medium">
                  {typedAccount}
                  {step === 1 && <span className="animate-pulse inline-block w-1 h-3.5 bg-[#0976da] ml-0.5 align-middle" />}
                </span>
              )}

              {step >= 2 && (
                <motion.span
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-[9.5px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded flex items-center gap-0.5"
                >
                  <CheckCircle2 className="w-2.5 h-2.5" />
                  GTBank
                </motion.span>
              )}
            </div>
          </div>

          {/* Where Is It Going? matching Image 2 */}
          <div className="mt-4">
            <span className="text-[12px] font-bold text-[#161c22] block mb-2.5">
              Where Is It Going?
            </span>

            <div className="grid grid-cols-3 gap-2 text-center">
              {/* Axoora */}
              <div className="flex flex-col items-center gap-1.5 p-1 rounded-xl transition cursor-pointer">
                <div className="w-12 h-12 rounded-full bg-[#f4f7fa] text-[#161c22] flex items-center justify-center">
                  <Send className="w-4 h-4" />
                </div>
                <span className="text-[11px] font-medium text-[#4c5866]">Axoora</span>
              </div>

              {/* Bank (Active) */}
              <div className="flex flex-col items-center gap-1.5 p-1 rounded-xl transition cursor-pointer">
                <div className="w-12 h-12 rounded-full bg-[#eef4fc] text-[#043e97] flex items-center justify-center shadow-xs border border-[#d6ebff]">
                  <Landmark className="w-4 h-4" />
                </div>
                <span className="text-[11px] font-bold text-[#043e97]">Bank</span>
              </div>

              {/* Schedule */}
              <div className="flex flex-col items-center gap-1.5 p-1 rounded-xl transition cursor-pointer">
                <div className="w-12 h-12 rounded-full bg-[#f4f7fa] text-[#161c22] flex items-center justify-center">
                  <Calendar className="w-4 h-4" />
                </div>
                <span className="text-[11px] font-medium text-[#4c5866]">Schedule</span>
              </div>
            </div>
          </div>

          {/* Tabs: Recents, Beneficiaries, Contacts matching Image 2 */}
          <div className="mt-4 flex items-center border-b border-[#edf1f7] text-[12px] relative">
            <button
              type="button"
              onClick={() => setActiveTab('recents')}
              className={`pb-2 mr-5 font-bold relative transition ${
                activeTab === 'recents' ? 'text-[#0976da]' : 'text-[#8492a6]'
              }`}
            >
              Recents
              {activeTab === 'recents' && (
                <motion.div
                  layoutId="payoutTabActive"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0976da] rounded-full"
                />
              )}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('beneficiaries')}
              className={`pb-2 mr-5 font-medium relative transition ${
                activeTab === 'beneficiaries' ? 'text-[#0976da]' : 'text-[#8492a6]'
              }`}
            >
              Beneficiaries
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('contacts')}
              className={`pb-2 font-medium relative transition ${
                activeTab === 'contacts' ? 'text-[#0976da]' : 'text-[#8492a6]'
              }`}
            >
              Contacts
            </button>
          </div>

          {/* Recipient List matching Image 2 */}
          <div className="mt-2 divide-y divide-[#edf1f7]">
            {/* Row 1: Chidinma Okafor */}
            <div className="py-2 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-full bg-[#043e97] text-white flex items-center justify-center text-[10px] font-bold shrink-0 shadow-xs">
                  CO
                </div>
                <div>
                  <div className="text-[12px] font-bold text-[#161c22]">
                    Chidinma Okafor
                  </div>
                  <div className="text-[10px] text-[#8492a6]">Axoora</div>
                </div>
              </div>
              <Zap className="w-3.5 h-3.5 text-[#b45309] fill-[#b45309]" />
            </div>

            {/* Row 2: Musa Okonkwo (Active / Resolved Target) */}
            <motion.div
              animate={
                step >= 2
                  ? { backgroundColor: ['#ffffff', '#f0fdf4', '#ffffff'] }
                  : {}
              }
              transition={{ duration: 1.5, repeat: step >= 2 ? Infinity : 0 }}
              className={`py-2 px-1 -mx-1 rounded-lg flex items-center justify-between transition ${
                step >= 2 ? 'bg-[#f0fdf4]' : ''
              }`}
            >
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-full bg-[#0f6b45] text-white flex items-center justify-center text-[10px] font-bold shrink-0 shadow-xs">
                  MO
                </div>
                <div>
                  <div className="text-[12px] font-bold text-[#161c22] flex items-center gap-1">
                    Musa Okonkwo
                    {step >= 2 && <CheckCircle2 className="w-3 h-3 text-emerald-600 inline" />}
                  </div>
                  <div className="text-[10px] text-[#8492a6]">
                    GTBank · 0123456789
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                {step >= 3 ? (
                  <span className="text-[9.5px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded">
                    Ready
                  </span>
                ) : (
                  <Zap className="w-3.5 h-3.5 text-[#b45309] fill-[#b45309]" />
                )}
              </div>
            </motion.div>

            {/* Row 3: Ngozi Adeyemi */}
            <div className="py-2 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-full bg-[#b45309] text-white flex items-center justify-center text-[10px] font-bold shrink-0 shadow-xs">
                  NA
                </div>
                <div>
                  <div className="text-[12px] font-bold text-[#161c22]">
                    Ngozi Adeyemi
                  </div>
                  <div className="text-[10px] text-[#8492a6]">
                    Zenith · 1014882057
                  </div>
                </div>
              </div>
            </div>

            {/* Row 4: Tunde Eze */}
            <div className="py-2 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-full bg-[#bd2735] text-white flex items-center justify-center text-[10px] font-bold shrink-0 shadow-xs">
                  TE
                </div>
                <div>
                  <div className="text-[12px] font-bold text-[#161c22]">
                    Tunde Eze
                  </div>
                  <div className="text-[10px] text-[#8492a6]">Axoora</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </PhoneFrame>
    </motion.div>
  );
};
