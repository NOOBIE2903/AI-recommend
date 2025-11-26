
'use client';

import { Activity, Timer } from 'lucide-react';
import { LatencyChart } from './charts';
import StatsCard from './stats-card';
import { AnalyticsProvider } from '@/services/analytics-provider';
import { RealtimeUsersStatsCard } from './realtime-users-stats-card';

const AnalyticsDashboard = () => {
  return (
    <AnalyticsProvider>
        <div className="container mx-auto py-10">
        <h1 className="text-3xl font-bold font-headline mb-8">
            Real-time Analytics
        </h1>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-8">
            <RealtimeUsersStatsCard />
            <StatsCard
            title="Avg. Recommendation Latency"
            icon={<Timer className="h-4 w-4 text-muted-foreground" />}
            metric="avgLatency"
            unit="ms"
            />
            <StatsCard
            title="Success Rate"
            icon={<Activity className="h-4 w-4 text-muted-foreground" />}
            metric="successRate"
            unit="%"
            />
        </div>
        <div className="grid gap-8 md:grid-cols-1">
            <LatencyChart />
        </div>
        </div>
    </AnalyticsProvider>
  );
};

export default AnalyticsDashboard;
