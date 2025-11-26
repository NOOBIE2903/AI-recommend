'use client';

import React, { createContext, useContext, useState, useMemo, useRef, useCallback } from 'react';

const SIMULATION_INTERVAL = 2000; // ms
const HISTORY_LENGTH = 50; // Number of data points to show in charts

export type AnalyticsData = {
  activeUsers: number;
  avgLatency: number;
  successRate: number;
  serverLoad: number;
  latencyHistory: Array<{ time: string; value: number }>;
  loadHistory: Array<{ time: string; value: number }>;
  log: Array<any>;
};

type AnalyticsContextType = {
  data: AnalyticsData;
  isRunning: boolean;
  activeUsers: number;
  setActiveUsers: (users: number) => void;
  startSimulation: () => void;
  stopSimulation: () => void;
  resetSimulation: () => void;
  exportData: () => void;
  setScenario: (scenario: 'low' | 'medium' | 'high') => void;
};

const AnalyticsContext = createContext<AnalyticsContextType | undefined>(undefined);

const initialData: AnalyticsData = {
    activeUsers: 1000,
    avgLatency: 0,
    successRate: 100,
    serverLoad: 0,
    latencyHistory: [],
    loadHistory: [],
    log: [],
};

export const AnalyticsSimulationProvider = ({ children }: { children: React.ReactNode }) => {
  const [data, setData] = useState<AnalyticsData>(initialData);
  const [isRunning, setIsRunning] = useState(false);
  const [activeUsers, setActiveUsers] = useState(1000);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const simulateMetrics = useCallback((users: number) => {
    // --- Simulation Logic ---
    const baseLatency = 120;
    const baseLoad = 10;
    const stressFactor = Math.pow(users / 1000, 2);

    // Latency: increases non-linearly with users, with some random jitter
    let latency = baseLatency + (stressFactor * 200) + (Math.random() * 50);
    if (users > 7000) {
        latency += (users - 7000) * 0.2; // Sharply increase latency at high load
    }
     if (users > 9500) { // System gets overloaded
        latency = 2000 + Math.random() * 500; // Simulate timeouts
    }


    // Server Load: increases with users, capped at 100%
    let load = baseLoad + (stressFactor * 50) + (Math.random() * 5);
    load = Math.min(load, 100);
     if (users > 9500) {
        load = 100;
    }

    // Success Rate: drops as the system gets stressed
    let successRate = 100;
    if (users > 5000) {
        successRate = 100 - (users - 5000) / 400;
    }
     if (users > 9500) {
        successRate = 10 + Math.random() * 10; // High failure rate
    }
    successRate = Math.max(successRate, 0);

    const now = new Date();
    const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

    setData(prevData => {
        const newLatencyHistory = [...prevData.latencyHistory, { time, value: latency }].slice(-HISTORY_LENGTH);
        const newLoadHistory = [...prevData.loadHistory, { time, value: load }].slice(-HISTORY_LENGTH);

        const newLogEntry = {
            timestamp: now.toISOString(),
            activeUsers: users,
            latency: parseFloat(latency.toFixed(2)),
            successRate: parseFloat(successRate.toFixed(2)),
            serverLoad: parseFloat(load.toFixed(2)),
        };

        const newLog = [...prevData.log, newLogEntry];

        const recentEvents = newLog.slice(-HISTORY_LENGTH);
        const avgLatency = recentEvents.reduce((acc, curr) => acc + curr.latency, 0) / recentEvents.length;


        return {
            activeUsers: users,
            avgLatency: avgLatency,
            successRate: successRate,
            serverLoad: load,
            latencyHistory: newLatencyHistory,
            loadHistory: newLoadHistory,
            log: newLog,
        }
    });

  }, []);

  const startSimulation = () => {
    if (intervalRef.current) return;
    setIsRunning(true);
    intervalRef.current = setInterval(() => {
        // Use a callback with setActiveUsers to get the latest state
        // This is important because setInterval closes over the initial state
        setActiveUsers(currentUsers => {
            simulateMetrics(currentUsers);
            return currentUsers; // Return the same users, as the slider is the source of truth
        })
    }, SIMULATION_INTERVAL);
  };

  const stopSimulation = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setIsRunning(false);
  };
  
  const resetSimulation = () => {
    stopSimulation();
    setData(initialData);
    setActiveUsers(1000);
  }

  const exportData = () => {
    if(data.log.length === 0) {
        alert("No data to export. Run a simulation first.");
        return;
    }
    const headers = Object.keys(data.log[0]);
    const csvContent = [
        headers.join(','),
        ...data.log.map(row => headers.map(header => row[header]).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    if (link.href) {
        URL.revokeObjectURL(link.href);
    }
    link.href = URL.createObjectURL(blob);
    link.setAttribute('download', `analytics_simulation_export_${new Date().toISOString()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  const setScenario = (scenario: 'low' | 'medium' | 'high') => {
    switch(scenario) {
        case 'low':
            setActiveUsers(500);
            break;
        case 'medium':
            setActiveUsers(5000);
            break;
        case 'high':
            setActiveUsers(8500);
            break;
    }
  }


  const value = useMemo(() => ({
    data,
    isRunning,
    activeUsers,
    setActiveUsers,
    startSimulation,
    stopSimulation,
    resetSimulation,
    exportData,
    setScenario
  }), [data, isRunning, activeUsers, simulateMetrics]);

  return (
    <AnalyticsContext.Provider value={value}>
      {children}
    </AnalyticsContext.Provider>
  );
};

export const useAnalyticsSimulation = () => {
  const context = useContext(AnalyticsContext);
  if (context === undefined) {
    throw new Error('useAnalyticsSimulation must be used within an AnalyticsSimulationProvider');
  }
  return context;
};
