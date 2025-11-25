'use server';
/**
 * @fileOverview This flow allows users to upload an image of a product or style,
 * so the application can find similar products in the catalog.
 *
 * - similaritySearchFromImage - A function that handles the similarity search process based on an image.
 * - SimilaritySearchFromImageInput - The input type for the similaritySearchFromImage function.
 * - SimilaritySearchFromImageOutput - The return type for the similaritySearchFromImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SimilaritySearchFromImageInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a product or style, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type SimilaritySearchFromImageInput = z.infer<typeof SimilaritySearchFromImageInputSchema>;

const SimilaritySearchFromImageOutputSchema = z.object({
  productRecommendations: z.array(z.string()).describe('A list of product IDs that are visually similar to the image.'),
});
export type SimilaritySearchFromImageOutput = z.infer<typeof SimilaritySearchFromImageOutputSchema>;

export async function similaritySearchFromImage(input: SimilaritySearchFromImageInput): Promise<SimilaritySearchFromImageOutput> {
  return similaritySearchFromImageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'similaritySearchFromImagePrompt',
  input: {schema: SimilaritySearchFromImageInputSchema},
  output: {schema: SimilaritySearchFromImageOutputSchema},
  prompt: `You are a product recommendation expert. Given an image of a product, you will identify visually similar products from a catalog.

  Return a list of product IDs that are visually similar to the image. The product IDs should be comma separated.

  Here is the image:
  {{media url=photoDataUri}}`,
});

const similaritySearchFromImageFlow = ai.defineFlow(
  {
    name: 'similaritySearchFromImageFlow',
    inputSchema: SimilaritySearchFromImageInputSchema,
    outputSchema: SimilaritySearchFromImageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
