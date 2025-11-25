
'use client';

import { doc, setDoc, Firestore, serverTimestamp } from 'firebase/firestore';

export type AnalyticsData = {
    activeUsers: number;
    latency: number;
    successRate: number;
    serverLoad: number;
    latencyHistory: Array<{ time: string; value: number }>;
    loadHistory: Array<{ time: string; value: number }>;
    lastUpdated?: any;
};

const HISTORY_LENGTH = 12;

let analyticsData: AnalyticsData = {
    activeUsers: 0,
    latency: 0,
    successRate: 0,
    serverLoad: 0,
    latencyHistory: [],
    loadHistory: [],
};

const getInitialData = (count: number, generator: () => number, key: 'latency' | 'load') => {
    const data: Array<{ time: string; value: number }> = [];
    const now = new Date();
    for (let i = count - 1; i >= 0; i--) {
        const time = new Date(now.getTime() - i * 5000);
        data.push({
            time: time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
            value: generator(),
        });
    }
    if (key === 'latency') {
        analyticsData.latencyHistory = data;
        analyticsData.latency = Math.round(data[data.length - 1].value);
    } else {
        analyticsData.loadHistory = data;
        analyticsData.serverLoad = Math.round(data[data.length - 1].value);
    }
};

const updateAnalytics = () => {
    // Only count user as active if they are not on the admin page
    if (typeof window !== 'undefined' && window.location.pathname.startsWith('/admin')) {
        analyticsData.activeUsers = 0;
    } else {
        analyticsData.activeUsers = 1;
    }

    // Simulate latency
    const newLatency = 150 + Math.random() * 100;
    analyticsData.latency = Math.round(newLatency);
    analyticsData.latencyHistory.push({
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        value: newLatency,
    });
    if (analyticsData.latencyHistory.length > HISTORY_LENGTH) {
        analyticsData.latencyHistory.shift();
    }
    
    // Simulate success rate
    analyticsData.successRate = parseFloat((98.5 + Math.random() * 1.4).toFixed(1));
    
    // Simulate server load
    const newLoad = 30 + Math.random() * 40;
    analyticsData.serverLoad = Math.round(newLoad);
    analyticsData.loadHistory.push({
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        value: newLoad,
    });
    if (analyticsData.loadHistory.length > HISTORY_LENGTH) {
        analyticsData.loadHistory.shift();
    }
};

let intervalId: NodeJS.Timeout | null = null;

export const startAnalyticsService = (firestore: Firestore) => {
    if (intervalId) {
        return () => {}; // Service already running
    }

    // Initialize history
    getInitialData(HISTORY_LENGTH, () => 150 + Math.random() * 100, 'latency');
    getInitialData(HISTORY_LENGTH, () => 30 + Math.random() * 40, 'load');
    
    const analyticsRef = doc(firestore, 'admin', 'analytics');
    
    const updateFirestore = () => {
        updateAnalytics();
        setDoc(analyticsRef, { ...analyticsData, lastUpdated: serverTimestamp() }, { merge: true })
            .catch(err => console.error("Failed to write analytics data:", err));
    };
    
    // Initial update
    updateFirestore();

    intervalId = setInterval(updateFirestore, 5000);

    // Return a function to stop the service
    return () => {
        if (intervalId) {
            clearInterval(intervalId);
            intervalId = null;
        }
    };
};
