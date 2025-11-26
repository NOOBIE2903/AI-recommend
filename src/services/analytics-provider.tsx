
'use client';

import React, { createContext, useContext, useMemo } from 'react';
import { collection, query, orderBy, limit } from 'firebase/firestore';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';

const HISTORY_LENGTH = 50; // Number of events to calculate stats from

// Represents a single analytics event document in Firestore
type AnalyticsEvent = {
  type: 'recommendation';
  latency: number;
  success: boolean;
  timestamp: any; // Firestore Timestamp
};

// The calculated data we will provide to components
export type AnalyticsData = {
  avgLatency: number;
  successRate: number;
  latencyHistory: Array<{ time: string; value: number }>;
};

type AnalyticsContextType = {
  data: AnalyticsData;
  loading: boolean;
};

const AnalyticsContext = createContext<AnalyticsContextType>({
  data: {
    avgLatency: 0,
    successRate: 0,
    latencyHistory: [],
  },
  loading: true,
});

export const AnalyticsProvider = ({ children }: { children: React.ReactNode }) => {
  const firestore = useFirestore();

  const analyticsQuery = useMemoFirebase(
    () => query(
        collection(firestore, 'analytics_events'), 
        orderBy('timestamp', 'desc'), 
        limit(HISTORY_LENGTH)
    ),
    [firestore]
  );
  
  const { data: events, isLoading } = useCollection<AnalyticsEvent>(analyticsQuery);

  const aggregatedData = useMemo((): AnalyticsData => {
    if (!events || events.length === 0) {
      return { avgLatency: 0, successRate: 100, latencyHistory: [] };
    }

    let totalLatency = 0;
    let successfulEvents = 0;
    const latencyHistory: Array<{ time: string; value: number }> = [];

    // Events are ordered newest to oldest, so we reverse to process chronologically
    const sortedEvents = [...events].reverse();

    for (const event of sortedEvents) {
      totalLatency += event.latency;
      if (event.success) {
        successfulEvents++;
      }
      if (event.timestamp) {
         latencyHistory.push({
            time: event.timestamp.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
            value: event.latency
        });
      }
    }

    const avgLatency = totalLatency / events.length;
    const successRate = (successfulEvents / events.length) * 100;

    return { 
        avgLatency, 
        successRate,
        latencyHistory
    };
  }, [events]);

  return (
    <AnalyticsContext.Provider value={{ data: aggregatedData, loading: isLoading }}>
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
