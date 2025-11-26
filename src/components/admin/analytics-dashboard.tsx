'use client';

import { SlidersHorizontal, Users, Timer, Activity, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { LatencyChart, LoadChart } from './charts';
import StatsCard from './stats-card';
import { AnalyticsSimulationProvider, useAnalyticsSimulation } from '@/services/analytics-simulation-service';

const SimulatorControls = () => {
  const {
    activeUsers,
    setActiveUsers,
    isRunning,
    startSimulation,
    stopSimulation,
    resetSimulation,
    exportData,
    setScenario,
  } = useAnalyticsSimulation();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <SlidersHorizontal className="h-5 w-5" />
          Simulation Controls
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="active-users">Active Users: {activeUsers.toLocaleString()}</Label>
            <Slider
              id="active-users"
              min={0}
              max={10000}
              step={100}
              value={[activeUsers]}
              onValueChange={(value) => setActiveUsers(value[0])}
            />
          </div>
          <div className="grid grid-cols-3 gap-2">
            <Button variant="outline" onClick={() => setScenario('low')}>Low Load</Button>
            <Button variant="outline" onClick={() => setScenario('medium')}>Medium Load</Button>
            <Button variant="outline" onClick={() => setScenario('high')}>High Load</Button>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button onClick={startSimulation} disabled={isRunning} className="flex-grow sm:flex-grow-0">Start Simulation</Button>
          <Button onClick={stopSimulation} disabled={!isRunning} variant="destructive" className="flex-grow sm:flex-grow-0">Stop Simulation</Button>
          <Button onClick={resetSimulation} variant="secondary" className="flex-grow sm:flex-grow-0">Reset</Button>
          <div className="flex-1"></div>
          <Button onClick={exportData} variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export Data
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};


const AnalyticsDashboard = () => {
  return (
    <AnalyticsSimulationProvider>
        <div className="container mx-auto py-10">
        <h1 className="text-3xl font-bold font-headline mb-8">
            AI System Stress Test Simulation
        </h1>
        <div className="mb-8">
            <SimulatorControls />
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
             <StatsCard
                title="Simulated Active Users"
                icon={<Users className="h-4 w-4 text-muted-foreground" />}
                metric="activeUsers"
                unit=""
            />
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
            <StatsCard
                title="Simulated Server Load"
                icon={<Activity className="h-4 w-4 text-muted-foreground" />}
                metric="serverLoad"
                unit="%"
            />
        </div>
        <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-2">
            <LatencyChart />
            <LoadChart />
        </div>
        </div>
    </AnalyticsSimulationProvider>
  );
};

export default AnalyticsDashboard;
