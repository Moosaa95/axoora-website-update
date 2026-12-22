'use client';

import { useEffect } from 'react';
import { LifestyleProductView } from '../../components/LifestyleProductView';
import { useNavigation } from '../../context/NavigationContext';

export default function LifestyleClient() {
  const { setHomeMode } = useNavigation();

  useEffect(() => {
    setHomeMode('personal');
  }, [setHomeMode]);

  return <LifestyleProductView />;
}
