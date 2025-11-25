'use client';

import React, { createContext, useContext, useEffect } from 'react';
import { doc } from 'firebase/firestore';
import { useFirestore, useMemoFirebase } from '@/firebase';
import { useDoc } from '@/firebase/firestore/use-doc';
import { startAnalyticsService, type AnalyticsData } from './analytics-service';

type AnalyticsContextType = {
  data: AnalyticsData | null;
  loading: boolean;
};

const AnalyticsContext = createContext<AnalyticsContextType>({
  data: null,
  loading: true,
});

export const AnalyticsProvider = ({ children }: { children: React.ReactNode }) => {
  const firestore = useFirestore();

  const analyticsRef = useMemoFirebase(
    () => doc(firestore, 'admin', 'analytics'),
    [firestore]
  );
  
  const { data, isLoading } = useDoc<AnalyticsData>(analyticsRef);

  useEffect(() => {
    const stopService = startAnalyticsService(firestore);
    return () => stopService();
  }, [firestore]);

  return (
    <AnalyticsContext.Provider value={{ data, loading: isLoading }}>
      {children}
    </AnalyticsContext.Provider>
  );
};

export const useAnalytics = () => {
  const context = useContext(AnalyticsContext);
  if (!context) {
    throw new Error('useAnalytics must be used within an AnalyticsProvider');
  }
  return context;
};
