'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDownToLine } from 'lucide-react';
import { isAppleDevice } from '../../lib/appStore';

interface MobileStickyDownloadBarProps {
  onOpenDownloadApp: () => void;
}

/**
 * Appears cleanly on mobile once the visitor scrolls past the Hero section,
 * positioned bottom-left so it never overlaps the floating Axoora AI button on bottom-right.
 */
export const MobileStickyDownloadBar: React.FC<MobileStickyDownloadBarProps> = ({
  onOpenDownloadApp,
}) => {
  const [visible, setVisible] = useState(false);
  const [isApple, setIsApple] = useState(false);

  useEffect(() => {
    setIsApple(isAppleDevice());
    const onScroll = () => {
      setVisible(window.scrollY > 480);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.22 }}
          className="md:hidden fixed bottom-5 left-4 z-40"
        >
          <button
            type="button"
            onClick={onOpenDownloadApp}
            className="inline-flex items-center gap-2 h-11 px-4 rounded-full bg-[#043e97] hover:bg-[#0976da] text-white text-[13px] font-bold shadow-[0_12px_30px_rgba(4,62,151,0.38)] border border-white/20 cursor-pointer active:scale-95 transition"
          >
            <ArrowDownToLine className="w-4 h-4" />
            <span>{isApple ? 'Get AXOORA · iOS' : 'Get AXOORA Free'}</span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
