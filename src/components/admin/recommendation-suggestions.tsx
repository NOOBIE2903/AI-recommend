'use client';

import { useEffect, useState } from 'react';
import { useAnalyticsSimulation } from '@/services/analytics-simulation-service';
import { generateSystemRecommendations, type GenerateSystemRecommendationsOutput } from '@/ai/flows/generate-system-recommendations';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Lightbulb, Server, Database, BrainCircuit, Zap, Loader2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const categoryIcons = {
    'Caching': <Server className="h-5 w-5" />,
    'Database': <Database className="h-5 w-5" />,
    'Model Optimization': <BrainCircuit className="h-5 w-5" />,
    'Infrastructure': <Zap className="h-5 w-5" />,
};

const RecommendationSuggestions = () => {
    const { data, isRunning } = useAnalyticsSimulation();
    const { successRate, activeUsers, avgLatency, serverLoad } = data;
    const [suggestions, setSuggestions] = useState<GenerateSystemRecommendationsOutput['suggestions']>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const SUCCESS_RATE_THRESHOLD = 95;

    useEffect(() => {
        // This function will be called when the `isRunning` state changes.
        const fetchSuggestions = async () => {
            // Only run if the simulation has just stopped and the success rate is low.
            if (!isRunning && successRate > 0 && successRate < SUCCESS_RATE_THRESHOLD) {
                setIsLoading(true);
                setError(null);
                try {
                    const result = await generateSystemRecommendations({
                        activeUsers,
                        avgLatency,
                        successRate,
                        serverLoad,
                    });
                    setSuggestions(result.suggestions);
                } catch (err) {
                    console.error('Error fetching suggestions:', err);
                    setError('Failed to load AI recommendations. Please try again later.');
                    setSuggestions([]);
                } finally {
                    setIsLoading(false);
                }
            } else if (isRunning) {
                // Clear suggestions when a new simulation starts
                setSuggestions([]);
                setError(null);
            }
        };

        fetchSuggestions();
        // We only want this effect to re-run when `isRunning` changes.
    }, [isRunning]);

    const getCardDescription = () => {
        if (isRunning) {
            return 'Simulation in progress. Suggestions will be generated when it stops.';
        }
        if (successRate === 100 && avgLatency > 0) {
             return 'System is healthy. No suggestions at this time.';
        }
        if (suggestions.length > 0) {
            return 'Success rate is low. Here are some suggestions to improve performance.';
        }
        if (isLoading) {
            return 'Simulation stopped. Analyzing final metrics...';
        }
        if (error) {
            return 'An error occurred while generating suggestions.';
        }
        return 'Run a simulation to generate performance suggestions.';
    };

    return (
        <Card className="h-full">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Lightbulb className="h-5 w-5 text-accent" />
                    AI-Powered Suggestions
                </CardTitle>
                <CardDescription>
                    {getCardDescription()}
                </CardDescription>
            </CardHeader>
            <CardContent>
                {isLoading && (
                    <div className="flex items-center justify-center py-8">
                        <Loader2 className="h-8 w-8 animate-spin text-primary" />
                        <span className="ml-2">Analyzing metrics...</span>
                    </div>
                )}
                {error && (
                    <div className="text-destructive text-center py-8">
                        {error}
                    </div>
                )}
                {!isLoading && !error && suggestions.length > 0 && (
                    <div className="space-y-4">
                        {suggestions.map((suggestion, index) => (
                            <div key={index} className="border-l-4 p-4 rounded-r-md bg-secondary/50" style={{ borderColor: 'hsl(var(--accent))'}}>
                                <div className="flex items-center gap-3 mb-2">
                                     <Badge variant="outline" className="gap-1.5 pr-2.5">
                                        {categoryIcons[suggestion.category as keyof typeof categoryIcons] || <Server className="h-5 w-5" />}
                                        {suggestion.category}
                                    </Badge>
                                    <h4 className="font-semibold text-md">{suggestion.title}</h4>
                                </div>
                                <p className="text-sm text-muted-foreground">{suggestion.description}</p>
                            </div>
                        ))}
                    </div>
                )}
                 {!isLoading && !error && suggestions.length === 0 && !isRunning && avgLatency > 0 && (
                     <div className="text-center text-muted-foreground py-8">
                        {successRate >= SUCCESS_RATE_THRESHOLD ? 'System performed well under load.' : 'No suggestions generated.'}
                    </div>
                 )}
                  {!isRunning && avgLatency === 0 && (
                     <div className="text-center text-muted-foreground py-8">
                        Start a simulation to see suggestions.
                    </div>
                 )}
            </CardContent>
        </Card>
    );
};

export default RecommendationSuggestions;
