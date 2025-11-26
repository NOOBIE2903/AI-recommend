
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Skeleton } from '../ui/skeleton';
import { useAnalytics } from '@/services/analytics-provider';
import type { AnalyticsData } from '@/services/analytics-provider';

type MetricType = keyof AnalyticsData;

type StatsCardProps = {
  title: string;
  icon: React.ReactNode;
  metric: MetricType;
  unit?: string;
};

const StatsCard = ({ title, icon, metric, unit = '' }: StatsCardProps) => {
  const { data, loading } = useAnalytics();
  const value = data && metric in data ? data[metric] : null;

  const displayValue = () => {
    if (value === null || typeof value !== 'number') {
      return 'N/A';
    }
    // Format percentages to have 1 decimal place, others as integers.
    if (unit === '%') {
      return `${value.toFixed(1)}${unit}`;
    }
    return `${Math.round(value).toLocaleString()}${unit}`;
  };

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
                {displayValue()}
            </div>
        )}
        <p className="text-xs text-muted-foreground pt-1">
          {loading && value === null ? 'Loading...' : 'Based on the last 50 interactions'}
        </p>
      </CardContent>
    </Card>
  );
};

export default StatsCard;
