'use client';

import { PosProductView } from '../../components/PosProductView';
import { useNavigation } from '../../context/NavigationContext';

export default function PosAgentsClient() {
  const { openWaitlist, openWhatsApp, openDownloadApp } = useNavigation();

  return (
    <PosProductView
      onOpenWaitlist={openWaitlist}
      onOpenWhatsApp={openWhatsApp}
      onOpenDownloadApp={openDownloadApp}
    />
  );
}
