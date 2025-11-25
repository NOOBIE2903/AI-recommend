'use client';

import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { useAnalytics } from '@/services/analytics-provider';
import { Skeleton } from '../ui/skeleton';

const LatencyChart = () => {
  const { data, loading } = useAnalytics();
  const chartData = data?.latencyHistory || [];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recommendation Latency (ms)</CardTitle>
      </CardHeader>
      <CardContent>
        {loading && !chartData.length ? (
            <Skeleton className="w-full h-[300px]" />
        ) : (
            <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
                <XAxis dataKey="time" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} domain={['dataMin - 20', 'dataMax + 20']}/>
                <Tooltip
                contentStyle={{
                    backgroundColor: 'hsl(var(--background))',
                    borderColor: 'hsl(var(--border))',
                }}
                />
                <Line type="monotone" dataKey="value" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
            </LineChart>
            </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
};

const LoadChart = () => {
    const { data, loading } = useAnalytics();
    const chartData = data?.loadHistory || [];

    return (
        <Card>
          <CardHeader>
            <CardTitle>Server Load (%)</CardTitle>
          </CardHeader>
          <CardContent>
            {loading && !chartData.length ? (
                <Skeleton className="w-full h-[300px]" />
            ) : (
                <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                    <XAxis dataKey="time" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} domain={[0, 100]} />
                    <Tooltip
                    contentStyle={{
                        backgroundColor: 'hsl(var(--background))',
                        borderColor: 'hsl(var(--border))',
                    }}
                    />
                    <Line type="monotone" dataKey="value" stroke="hsl(var(--accent))" strokeWidth={2} dot={false} />
                </LineChart>
                </ResponsiveContainer>
            )}
          </CardContent>
        </Card>
      );
}

export { LatencyChart, LoadChart };
