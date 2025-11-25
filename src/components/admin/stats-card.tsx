'use client';

import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Skeleton } from '../ui/skeleton';
import { useAnalytics } from '@/services/analytics-provider';
import type { AnalyticsData } from '@/services/analytics-service';

type MetricType = keyof AnalyticsData;

type StatsCardProps = {
  title: string;
  icon: React.ReactNode;
  metric: MetricType;
  unit?: string;
};

const StatsCard = ({ title, icon, metric, unit = '' }: StatsCardProps) => {
  const { data, loading } = useAnalytics();
  // We can now remove activeUsers from this component's responsibility.
  const value = data && metric in data ? data[metric as keyof typeof data] : null;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        {loading && value === null ? (
            <Skeleton className="h-8 w-1/2" />
        ) : (
            <div className="text-2xl font-bold font-headline">
                {value !== null && typeof value === 'number' ? value.toLocaleString() : 'N/A'}{unit}
            </div>
        )}
        <p className="text-xs text-muted-foreground pt-1">
          {loading && value === null ? 'Loading...' : 'Real-time data from Firestore'}
        </p>
      </CardContent>
    </Card>
  );
};

export default StatsCard;
