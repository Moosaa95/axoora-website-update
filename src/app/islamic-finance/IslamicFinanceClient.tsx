'use client';

import { useEffect } from 'react';
import { IslamicFinanceProductView } from '../../components/IslamicFinanceProductView';
import { useNavigation } from '../../context/NavigationContext';

export default function IslamicFinanceClient() {
  const { setHomeMode } = useNavigation();

  useEffect(() => {
    setHomeMode('business');
  }, [setHomeMode]);

  return <IslamicFinanceProductView />;
}
