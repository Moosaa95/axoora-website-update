'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Sparkles, Users, ShieldCheck } from 'lucide-react';

/**
 * Compact, zero-lag animated visual reels for the Personal Home feature tiles.
 * Supports optional real MP4/WebM screen recordings via `videoSrc`, with
 * crisp animated Nigerian banking micro-demos as instant-loading default.
 */
interface FeatureVisualReelProps {
  variant: 'assistant' | 'ajo' | 'savings';
  videoSrc?: string;
}

export const FeatureVisualReel: React.FC<FeatureVisualReelProps> = ({ variant, videoSrc }) => {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setTick((n) => (n + 1) % 3), 2600);
    return () => clearInterval(t);
  }, []);

  if (videoSrc) {
    return (
      <div className="w-full rounded-2xl overflow-hidden border border-[#e2e8f0] bg-[#020F2E] aspect-video">
        <video
          src={videoSrc}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  if (variant === 'assistant') {
    const replies = [
      { q: 'How much did I spend on data?', a: '₦14,500 this month · ₦3,200 less than July.' },
      { q: 'Send ₦20k to Mama GTBank', a: 'GTBank is Fast (2s) · Confirm with PIN?' },
      { q: 'Remind me on rent day', a: 'Scheduled: ₦150,000 on the 1st every month ✓' },
    ];
    const current = replies[tick];
    return (
      <div className="mt-2 rounded-2xl bg-[#f7f9fb] dark:bg-slate-800/70 border border-[#e2e8f0] dark:border-slate-700 p-4 flex flex-col gap-2.5">
        <div className="flex justify-end">
          <motion.span
            key={`q-${tick}`}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="px-3 py-1.5 rounded-2xl rounded-tr-xs bg-[#043e97] text-white text-[12px] font-medium"
          >
            {current.q}
          </motion.span>
        </div>
        <motion.div
          key={`a-${tick}`}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12 }}
          className="flex items-start gap-2 bg-white dark:bg-slate-900 border border-[#dde3ea] dark:border-slate-700 rounded-2xl rounded-tl-xs px-3 py-2"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#0976da] shrink-0 mt-0.5" />
          <span className="text-[12px] font-semibold text-[#161c22] dark:text-white leading-snug">
            {current.a}
          </span>
        </motion.div>
      </div>
    );
  }

  if (variant === 'ajo') {
    const members = [
      { name: 'Amina', status: 'Paid ✓', done: true },
      { name: 'Tunde', status: 'Paid ✓', done: true },
      { name: 'Zainab', status: tick >= 1 ? 'Paid ✓' : 'Sending...', done: tick >= 1 },
    ];
    return (
      <div className="mt-2 rounded-2xl bg-[#f7f9fb] dark:bg-slate-800/70 border border-[#e2e8f0] dark:border-slate-700 p-4 space-y-2.5">
        <div className="flex items-center justify-between text-[11.5px]">
          <span className="font-bold text-[#161c22] dark:text-white inline-flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-[#0976da]" />
            Office Ajo · ₦300,000 Pot
          </span>
          <span className="px-2 py-0.5 rounded-full bg-[#e6f4ea] text-[#137333] font-bold text-[10px]">
            {tick >= 1 ? '3/3 Paid' : '2/3 Paid'}
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {members.map((m) => (
            <div
              key={m.name}
              className="bg-white dark:bg-slate-900 border border-[#dde3ea] dark:border-slate-700 rounded-xl px-2.5 py-2 text-center"
            >
              <div className="text-[11.5px] font-bold text-[#161c22] dark:text-white">{m.name}</div>
              <div
                className={`text-[10px] font-bold mt-0.5 ${
                  m.done ? 'text-[#0f6b45]' : 'text-[#0976da]'
                }`}
              >
                {m.status}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Non-interest savings reel
  return (
    <div className="mt-2 rounded-2xl bg-[#f7f9fb] dark:bg-slate-800/70 border border-[#e2e8f0] dark:border-slate-700 p-4 flex items-center justify-between gap-3">
      <div>
        <div className="inline-flex items-center gap-1 text-[10.5px] font-bold text-[#0f6b45]">
          <ShieldCheck className="w-3.5 h-3.5" />
          Zero Riba · Asset-Backed
        </div>
        <div className="text-[20px] font-extrabold text-[#161c22] dark:text-white tabular-nums mt-0.5">
          ₦{tick === 0 ? '420,000' : tick === 1 ? '428,400' : '436,900'}
        </div>
        <div className="text-[11px] text-[#4c5866] dark:text-slate-400">
          Transparent monthly profit statement
        </div>
      </div>
      <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#e6f4ea] text-[#137333] text-[11px] font-bold shrink-0">
        <CheckCircle2 className="w-3.5 h-3.5" />
        Halal
      </div>
    </div>
  );
};
