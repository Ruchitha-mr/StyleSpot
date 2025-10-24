'use server';
/**
 * @fileOverview Implements image-based product search using Genkit and Gemini.
 *
 * - imageBasedProductSearch - A function that handles the image-based product search flow.
 * - ImageBasedProductSearchInput - The input type for the imageBasedProductSearch function.
 * - ImageBasedProductSearchOutput - The return type for the imageBasedProductSearch function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ImageBasedProductSearchInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a fashion item, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type ImageBasedProductSearchInput = z.infer<typeof ImageBasedProductSearchInputSchema>;

const ImageBasedProductSearchOutputSchema = z.object({
  productMatches: z.array(z.string()).describe('Array of product IDs that are visually similar to the input image.'),
});
export type ImageBasedProductSearchOutput = z.infer<typeof ImageBasedProductSearchOutputSchema>;

export async function imageBasedProductSearch(input: ImageBasedProductSearchInput): Promise<ImageBasedProductSearchOutput> {
  return imageBasedProductSearchFlow(input);
}

const prompt = ai.definePrompt({
  name: 'imageBasedProductSearchPrompt',
  input: {schema: ImageBasedProductSearchInputSchema},
  output: {schema: ImageBasedProductSearchOutputSchema},
  prompt: `You are a fashion product search assistant. Given an image of a fashion item, you will find visually similar products in the store.  You will return a list of product IDs of the visually similar products.

Here is the image of the fashion item:

{{media url=photoDataUri}}

Return only a list of product IDs.  Do not return any other text or explanation.  For example:
[ "product123", "product456", "product789" ]`,
});

const imageBasedProductSearchFlow = ai.defineFlow(
  {
    name: 'imageBasedProductSearchFlow',
    inputSchema: ImageBasedProductSearchInputSchema,
    outputSchema: ImageBasedProductSearchOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
