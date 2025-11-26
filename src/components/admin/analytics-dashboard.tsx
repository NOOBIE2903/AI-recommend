'use client';

import { SlidersHorizontal, Users, Timer, Activity, Download, FileUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Input } from '@/components/ui/input';
import { LatencyChart, LoadChart } from './charts';
import StatsCard from './stats-card';
import { AnalyticsSimulationProvider, useAnalyticsSimulation } from '@/services/analytics-simulation-service';
import { useRef } from 'react';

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
    loadCsvData,
    interactionCount,
  } = useAnalyticsSimulation();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      loadCsvData(file);
    }
  };
  
  const triggerFileSelect = () => fileInputRef.current?.click();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <SlidersHorizontal className="h-5 w-5" />
          Simulation Controls
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
            <div>
                <Label htmlFor="active-users">Abstract User Load: {activeUsers.toLocaleString()}</Label>
                <Slider
                id="active-users"
                min={0}
                max={10000}
                step={100}
                value={[activeUsers]}
                onValueChange={(value) => setActiveUsers(value[0])}
                />
                <CardDescription className="text-xs pt-2">Simulate a general user load. Overwritten if a CSV is loaded.</CardDescription>
                 <div className="grid grid-cols-3 gap-2 pt-4">
                    <Button variant="outline" onClick={() => setScenario('low')}>Low Load</Button>
                    <Button variant="outline" onClick={() => setScenario('medium')}>Medium Load</Button>
                    <Button variant="outline" onClick={() => setScenario('high')}>High Load</Button>
                </div>
            </div>
             <div>
                <Label>Load From CSV</Label>
                <Card className="p-4 flex flex-col items-center justify-center border-dashed mt-2">
                    <FileUp className="h-8 w-8 text-muted-foreground mb-2" />
                    <p className="text-sm text-muted-foreground mb-2">
                        {interactionCount > 0 ? `${interactionCount} interactions loaded` : 'Upload a CSV file to simulate.'}
                    </p>
                    <Input type="file" accept=".csv" ref={fileInputRef} onChange={handleFileChange} className="hidden" />
                    <Button variant="outline" onClick={triggerFileSelect}>Select File</Button>
                </Card>
                 <CardDescription className="text-xs pt-2">CSV should have columns: productId, name, category, price, rating, user_interaction</CardDescription>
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
