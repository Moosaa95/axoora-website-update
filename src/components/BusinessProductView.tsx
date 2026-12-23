'use client';

import React from 'react';
import { ScreenType } from '../types';
import { useTheme } from '../context/ThemeContext';
import { useNavigation } from '../context/NavigationContext';
import { BusinessHome } from './home/BusinessHome';

interface BusinessProductViewProps {
  onNavigate?: (screen: ScreenType) => void;
  onOpenWaitlist: (interest?: 'personal' | 'business' | 'pos-agent' | 'aggregator') => void;
  onOpenWhatsApp: () => void;
  onOpenDownloadApp?: () => void;
}

export const BusinessProductView: React.FC<BusinessProductViewProps> = ({
  onOpenWhatsApp,
  onOpenDownloadApp,
}) => {
  const { theme } = useTheme();
  const { openDownloadApp } = useNavigation();
  const isLight = theme === 'light';

  return (
    <div
      className={`w-full min-h-screen font-['DM_Sans',sans-serif] transition-colors duration-200 ${
        isLight ? 'bg-[#f7f9fb] text-[#161c22]' : 'bg-[#020F2E] text-[#F2F5F9]'
      }`}
    >
      <BusinessHome
        onOpenDownloadApp={onOpenDownloadApp ?? openDownloadApp}
        onOpenWhatsApp={onOpenWhatsApp}
      />
    </div>
  );
};
