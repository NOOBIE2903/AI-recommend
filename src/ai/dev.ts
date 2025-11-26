import { config } from 'dotenv';
config();

import '@/ai/flows/generate-product-recommendations.ts';
import '@/ai<hange>
    <file>src/ai/flows/generate-system-recommendations.ts</file>
    <content><![CDATA['use server';
/**
 * @fileOverview This file defines a Genkit flow for generating system optimization recommendations.
 *
 * - generateSystemRecommendations - A function that takes system metrics and returns optimization suggestions.
 * - GenerateSystemRecommendationsInput - The input type for the function.
 * - GenerateSystemRecommendationsOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateSystemRecommendationsInputSchema = z.object({
  activeUsers: z.number().describe('The number of simulated active users.'),
  avgLatency: z.number().describe('The average recommendation latency in milliseconds.'),
  successRate: z.number().describe('The success rate of recommendations as a percentage.'),
  serverLoad: z.number().describe('The simulated server load as a percentage.'),
});
export type GenerateSystemRecommendationsInput = z.infer<
  typeof GenerateSystemRecommendationsInputSchema
>;

const GenerateSystemRecommendationsOutputSchema = z.object({
  suggestions: z.array(z.object({
    title: z.string().describe('A short, actionable title for the suggestion.'),
    description: z.string().describe('A more detailed explanation of the suggestion and its benefits.'),
    category: z.enum(['Caching', 'Database', 'Model Optimization', 'Infrastructure']).describe('The category of the suggestion.'),
  })).describe('A list of actionable recommendations to improve system performance.'),
});
export type GenerateSystemRecommendationsOutput = z.infer<
  typeof GenerateSystemRecommendationsOutputSchema
>;

export async function generateSystemRecommendations(
  input: GenerateSystemRecommendationsInput
): Promise<GenerateSystemRecommendationsOutput> {
  return generateSystemRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateSystemRecommendationsPrompt',
  input: {schema: GenerateSystemRecommendationsInputSchema},
  output: {schema: GenerateSystemRecommendationsOutputSchema},
  prompt: `You are an expert Site Reliability Engineer (SRE) specializing in scalable AI systems.
You have been given the following real-time metrics from an AI-powered product recommendation system. The success rate is dropping, and you need to provide actionable recommendations to improve performance.

Current Metrics:
- Simulated Active Users: {{{activeUsers}}}
- Average Recommendation Latency: {{{avgLatency}}}ms
- Recommendation Success Rate: {{{successRate}}}%
- Simulated Server Load: {{{serverLoad}}}%

Based on these metrics, provide 3-4 concise, actionable, and technical recommendations. For each recommendation, provide a title, a brief description of the implementation, and categorize it into one of the following: 'Caching', 'Database', 'Model Optimization', or 'Infrastructure'. Focus on high-impact solutions relevant to the current performance bottleneck. Do not suggest client-side changes.`,
});

const generateSystemRecommendationsFlow = ai.defineFlow(
  {
    name: 'generateSystemRecommendationsFlow',
    inputSchema: GenerateSystemRecommendationsInputSchema,
    outputSchema: GenerateSystemRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
