'use client';

import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, Area, AreaChart } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Skeleton } from '../ui/skeleton';
import { useAnalyticsSimulation } from '@/services/analytics-simulation-service';

const LatencyChart = () => {
  const { data, isRunning } = useAnalyticsSimulation();
  const chartData = data.latencyHistory || [];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recommendation Latency (ms)</CardTitle>
      </CardHeader>
      <CardContent>
        {chartData.length === 0 ? (
            <div className="flex items-center justify-center h-[300px] text-muted-foreground">
                <p>{isRunning ? 'Generating data...' : 'Start simulation to see data'}</p>
            </div>
        ) : (
            <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
                <XAxis dataKey="time" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} domain={['dataMin - 20', 'auto']} allowDataOverflow/>
                <Tooltip
                contentStyle={{
                    backgroundColor: 'hsl(var(--background))',
                    borderColor: 'hsl(var(--border))',
                }}
                />
                <Line type="monotone" dataKey="value" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} name="Latency"/>
            </LineChart>
            </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
};

const LoadChart = () => {
  const { data, isRunning } = useAnalyticsSimulation();
  const chartData = data.loadHistory || [];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Simulated Server Load (%)</CardTitle>
      </CardHeader>
      <CardContent>
        {chartData.length === 0 ? (
           <div className="flex items-center justify-center h-[300px] text-muted-foreground">
                <p>{isRunning ? 'Generating data...' : 'Start simulation to see data'}</p>
           </div>
        ) : (
            <ResponsiveContainer width="100%" height={300}>
             <AreaChart data={chartData}>
                 <defs>
                    <linearGradient id="colorLoad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                    </linearGradient>
                </defs>
                <XAxis dataKey="time" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} domain={[0, 100]} />
                <Tooltip
                contentStyle={{
                    backgroundColor: 'hsl(var(--background))',
                    borderColor: 'hsl(var(--border))',
                }}
                />
                <Area type="monotone" dataKey="value" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorLoad)" name="Load"/>
            </AreaChart>
            </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
}

export { LatencyChart, LoadChart };
