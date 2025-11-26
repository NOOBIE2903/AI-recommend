'use client';

import React, { createContext, useContext, useState, useMemo, useRef, useCallback } from 'react';

const SIMULATION_INTERVAL = 2000; // ms
const HISTORY_LENGTH = 50; // Number of data points to show in charts

type Interaction = {
    productId: string;
    name: string;
    category: string;
    price: number;
    rating: number;
    user_interaction: 'purchase' | 'view' | 'search' | 'add_to_cart' | 'click' | string;
};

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
  loadCsvData: (file: File) => void;
  interactionCount: number;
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

const parseCsv = (csvText: string): Interaction[] => {
    const lines = csvText.trim().split('\n');
    const headers = lines[0].split(',').map(h => h.trim());
    const interactions: Interaction[] = [];

    for (let i = 1; i < lines.length; i++) {
        const values = lines[i].split(',').map(v => v.trim());
        const interaction: any = {};
        headers.forEach((header, index) => {
            interaction[header] = values[index];
        });
        interactions.push(interaction as Interaction);
    }
    return interactions;
};

export const AnalyticsSimulationProvider = ({ children }: { children: React.ReactNode }) => {
  const [data, setData] = useState<AnalyticsData>(initialData);
  const [isRunning, setIsRunning] = useState(false);
  const [activeUsers, setActiveUsers] = useState(1000);
  const [interactionData, setInteractionData] = useState<Interaction[]>([]);
  const interactionIndexRef = useRef(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const simulateMetrics = useCallback((users: number, interactions: Interaction[], index: number) => {
    let currentUsers = users;
    let baseLatency = 120;
    
    // If we have interaction data, use it to drive the simulation
    if(interactions.length > 0) {
        const interaction = interactions[index % interactions.length];
        // Simulate higher latency for more "expensive" operations
        switch(interaction.user_interaction) {
            case 'purchase': baseLatency = 250; break;
            case 'add_to_cart': baseLatency = 180; break;
            case 'search': baseLatency = 200; break;
            default: baseLatency = 120;
        }
        // Use the number of interactions to represent the user load
        currentUsers = interactions.length;
    }

    // --- Simulation Logic ---
    const stressFactor = Math.pow(currentUsers / 1000, 2);

    // Latency: increases non-linearly with users, with some random jitter
    let latency = baseLatency + (stressFactor * 200) + (Math.random() * 50);
    if (currentUsers > 7000) {
        latency += (currentUsers - 7000) * 0.2; // Sharply increase latency at high load
    }
     if (currentUsers > 9500) { // System gets overloaded
        latency = 2000 + Math.random() * 500; // Simulate timeouts
    }


    // Server Load: increases with users, capped at 100%
    let load = 10 + (stressFactor * 50) + (Math.random() * 5);
    load = Math.min(load, 100);
     if (currentUsers > 9500) {
        load = 100;
    }

    // Success Rate: drops as the system gets stressed
    let successRate = 100;
    if (currentUsers > 5000) {
        successRate = 100 - (currentUsers - 5000) / 400;
    }
     if (currentUsers > 9500) {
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
            activeUsers: currentUsers,
            latency: parseFloat(latency.toFixed(2)),
            successRate: parseFloat(successRate.toFixed(2)),
            serverLoad: parseFloat(load.toFixed(2)),
        };

        const newLog = [...prevData.log, newLogEntry];

        const recentEvents = newLog.slice(-HISTORY_LENGTH);
        const avgLatency = recentEvents.reduce((acc, curr) => acc + curr.latency, 0) / recentEvents.length;


        return {
            activeUsers: currentUsers,
            avgLatency: avgLatency,
            successRate: successRate,
            serverLoad: load,
            latencyHistory: newLatencyHistory,
            loadHistory: newLoadHistory,
            log: newLog,
        }
    });

  }, []);

  const loadCsvData = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
        const text = e.target?.result as string;
        if(text) {
            const parsedData = parseCsv(text);
            setInteractionData(parsedData);
            setActiveUsers(parsedData.length); // Set active users based on CSV length
            resetSimulation(false); // Reset stats but keep data
        }
    };
    reader.readAsText(file);
  };

  const startSimulation = () => {
    if (intervalRef.current) return;
    setIsRunning(true);
    intervalRef.current = setInterval(() => {
        simulateMetrics(activeUsers, interactionData, interactionIndexRef.current);
        interactionIndexRef.current += 1;
    }, SIMULATION_INTERVAL);
  };

  const stopSimulation = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setIsRunning(false);
  };
  
  const resetSimulation = (fullReset = true) => {
    stopSimulation();
    setData(initialData);
    interactionIndexRef.current = 0;
    if (fullReset) {
      setActiveUsers(1000);
      setInteractionData([]);
    }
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
    setInteractionData([]); // Clear CSV data when setting a scenario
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
    setScenario,
    loadCsvData,
    interactionCount: interactionData.length
  }), [data, isRunning, activeUsers, interactionData, simulateMetrics]);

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
