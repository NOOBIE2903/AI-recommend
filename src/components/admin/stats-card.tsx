'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Skeleton } from '../ui/skeleton';
import { useAuth } from '@/hooks/use-auth';

type MetricType = 'activeUsers' | 'latency' | 'successRate' | 'serverLoad';

type StatsCardProps = {
  title: string;
  icon: React.ReactNode;
  metric: MetricType;
  unit?: string;
};

// Function to generate more realistic random data
const generateMetricValue = (metric: MetricType, isOnlyUser: boolean) => {
  switch (metric) {
    case 'activeUsers':
        return isOnlyUser ? 1 + Math.floor(Math.random() * 3) : Math.floor(800 + Math.random() * 400); // 1-3 if single user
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
  const { user } = useAuth();
  const [value, setValue] = useState<number | null>(null);

  useEffect(() => {
    // Determine if the current user is the only one (for demo purposes)
    const isOnlyUser = !!user;

    // Initial value
    setValue(generateMetricValue(metric, isOnlyUser));
    
    // Update value every 3-5 seconds
    const interval = setInterval(() => {
      setValue(generateMetricValue(metric, isOnlyUser));
    }, 3000 + Math.random() * 2000);

    return () => clearInterval(interval);
  }, [metric, user]);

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
