'use client';

import { useEffect } from 'react';
import { BusinessProductView } from '../../components/BusinessProductView';
import { useNavigation } from '../../context/NavigationContext';

export default function BusinessClient() {
  const { navigate, openWaitlist, openWhatsApp, openDownloadApp, setHomeMode } = useNavigation();

  useEffect(() => {
    setHomeMode('business');
  }, [setHomeMode]);

  return (
    <BusinessProductView
      onNavigate={navigate}
      onOpenWaitlist={openWaitlist}
      onOpenWhatsApp={openWhatsApp}
      onOpenDownloadApp={openDownloadApp}
    />
  );
}
