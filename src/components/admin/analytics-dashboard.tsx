'use client';

import { Activity, Server, Timer, Users } from 'lucide-react';
import { LatencyChart, LoadChart } from './charts';
import StatsCard from './stats-card';
import { AnalyticsProvider } from '@/services/analytics-provider';

const AnalyticsDashboard = () => {
  return (
    <AnalyticsProvider>
        <div className="container mx-auto py-10">
        <h1 className="text-3xl font-bold font-headline mb-8">
            Real-time Analytics
        </h1>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
            <StatsCard
            title="Active Users"
            icon={<Users className="h-4 w-4 text-muted-foreground" />}
            metric="activeUsers"
            />
            <StatsCard
            title="Recommendation Latency"
            icon={<Timer className="h-4 w-4 text-muted-foreground" />}
            metric="latency"
            unit="ms"
            />
            <StatsCard
            title="Success Rate"
            icon={<Activity className="h-4 w-4 text-muted-foreground" />}
            metric="successRate"
            unit="%"
            />
            <StatsCard
            title="Server Load"
            icon={<Server className="h-4 w-4 text-muted-foreground" />}
            metric="serverLoad"
            unit="%"
            />
        </div>
        <div className="grid gap-8 md:grid-cols-2">
            <LatencyChart />
            <LoadChart />
        </div>
        </div>
    </AnalyticsProvider>
  );
};

export default AnalyticsDashboard;
