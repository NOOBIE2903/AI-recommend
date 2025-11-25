'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Skeleton } from '../ui/skeleton';

type MetricType = 'activeUsers' | 'latency' | 'successRate' | 'serverLoad';

type StatsCardProps = {
  title: string;
  icon: React.ReactNode;
  metric: MetricType;
  unit?: string;
};

// Function to generate more realistic random data
const generateMetricValue = (metric: MetricType) => {
  switch (metric) {
    case 'activeUsers':
      return Math.floor(800 + Math.random() * 400); // 800-1200
    case 'latency':
      return Math.floor(150 + Math.random() * 100); // 150-250
    case 'successRate':
      return parseFloat((98.5 + Math.random() * 1.4).toFixed(1)); // 98.5-99.9
    case 'serverLoad':
      return Math.floor(30 + Math.random() * 40); // 30-70
    default:
      return 0;
  }
};

const StatsCard = ({ title, icon, metric, unit = '' }: StatsCardProps) => {
  const [value, setValue] = useState<number | null>(null);

  useEffect(() => {
    // Initial value
    setValue(generateMetricValue(metric));
    
    // Update value every 3-5 seconds
    const interval = setInterval(() => {
      setValue(generateMetricValue(metric));
    }, 3000 + Math.random() * 2000);

    return () => clearInterval(interval);
  }, [metric]);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        {value === null ? (
            <Skeleton className="h-8 w-1/2" />
        ) : (
            <div className="text-2xl font-bold font-headline">
                {value.toLocaleString()}{unit}
            </div>
        )}
        <p className="text-xs text-muted-foreground pt-1">
          Real-time updates
        </p>
      </CardContent>
    </Card>
  );
};

export default StatsCard;
