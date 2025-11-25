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
      'A string containing the history of user interactions, such as product views, adds to cart, and purchases.'
    ),
  purchaseHistory: z
    .string()
    .describe('A string containing the user purchase history.'),
  productCatalog: z
    .string()
    .describe(
      'A string containing the list of products in the catalog and their details.'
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
  output: {schema: GenerateProductRecommendationsOutputSchema},
  prompt: `You are a product recommendation expert. Based on the user's interaction history, purchase history and the product catalog, you will provide personalized product recommendations.

User Interaction History: {{{userInteractions}}}

Purchase History: {{{purchaseHistory}}}

Product Catalog: {{{productCatalog}}}

Recommendations:`, // The prompt should directly ask for recommendations
});

const generateProductRecommendationsFlow = ai.defineFlow(
  {
    name: 'generateProductRecommendationsFlow',
    inputSchema: GenerateProductRecommendationsInputSchema,
    outputSchema: GenerateProductRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
