'use client';

import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Skeleton } from '../ui/skeleton';
import { useAnalyticsSimulation } from '@/services/analytics-simulation-service';
import type { AnalyticsData } from '@/services/analytics-simulation-service';

type MetricType = keyof AnalyticsData;

type StatsCardProps = {
  title: string;
  icon: React.ReactNode;
  metric: MetricType;
  unit?: string;
};

const StatsCard = ({ title, icon, metric, unit = '' }: StatsCardProps) => {
  const { data, isRunning } = useAnalyticsSimulation();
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

  const hasStarted = data.latencyHistory.length > 0;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        {!hasStarted ? (
            <div className="text-2xl font-bold font-headline">N/A</div>
        ) : (
            <div className="text-2xl font-bold font-headline">
                {displayValue()}
            </div>
        )}
        <p className="text-xs text-muted-foreground pt-1">
          {isRunning ? 'Simulation running...' : 'Simulation stopped'}
        </p>
      </CardContent>
    </Card>
  );
};

export default StatsCard;
