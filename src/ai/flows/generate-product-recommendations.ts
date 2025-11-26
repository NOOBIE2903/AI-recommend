
'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating personalized product recommendations.
 *
 * - generateProductRecommendations - A function that takes user interactions and purchase history as input and returns product recommendations.
 * - GenerateProductRecommendationsInput - The input type for the generateProductRecommendations function.
 * - GenerateProductRecommendationsOutput - The return type for the generateProductRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateProductRecommendationsInputSchema = z.object({
  userInteractions: z
    .string()
    .describe(
      'A string summarizing the user\'s recent interactions, like "product_view on product prod_2, add_to_cart on product prod_5".'
    ),
  productCatalog: z
    .string()
    .describe(
      'A JSON string of all available products and their details (id, name, category, tags).'
    ),
});
export type GenerateProductRecommendationsInput = z.infer<
  typeof GenerateProductRecommendationsInputSchema
>;

const GenerateProductRecommendationsOutputSchema = z.object({
  recommendations: z
    .string()
    .describe(
      'A string containing a list of recommended products, formatted as a JSON array of product names.'
    ),
  latency: z.number().describe('The time taken to generate the recommendations in milliseconds.'),
  success: z.boolean().describe('Whether the recommendation generation was successful.'),
});
export type GenerateProductRecommendationsOutput = z.infer<
  typeof GenerateProductRecommendationsOutputSchema
>;

export async function generateProductRecommendations(
  input: GenerateProductRecommendationsInput
): Promise<GenerateProductRecommendationsOutput> {
  return generateProductRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateProductRecommendationsPrompt',
  input: {schema: GenerateProductRecommendationsInputSchema},
  output: {schema: z.object({
    recommendations: z
    .string()
    .describe(
      'A string containing a list of recommended products, formatted as a JSON array of product names.'
    )})
  },
  prompt: `You are a product recommendation expert. Based on the user's recent interaction history and the full product catalog, you will provide 5-8 personalized product recommendations.

Analyze the user's recent interactions to understand their interests. Pay attention to viewed products and items added to the cart. Recommend products that are similar or complementary to what they've shown interest in.

User Interaction History: {{{userInteractions}}}

Product Catalog: {{{productCatalog}}}

Based on this, provide a list of recommended product names.`,
});

const generateProductRecommendationsFlow = ai.defineFlow(
  {
    name: 'generateProductRecommendationsFlow',
    inputSchema: GenerateProductRecommendationsInputSchema,
    outputSchema: GenerateProductRecommendationsOutputSchema,
  },
  async input => {
    const startTime = Date.now();
    try {
      const {output} = await prompt(input);
      const endTime = Date.now();
      return {
        recommendations: output!.recommendations,
        latency: endTime - startTime,
        success: true,
      };
    } catch (error) {
      const endTime = Date.now();
      console.error('Recommendation flow failed:', error);
      return {
        recommendations: '[]',
        latency: endTime - startTime,
        success: false,
      };
    }
  }
);
