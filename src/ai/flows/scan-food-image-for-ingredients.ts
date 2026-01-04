'use server';
/**
 * @fileOverview An AI agent that scans a food image and infers the ingredients.
 *
 * - scanFoodImageForIngredients - A function that handles the food image scanning and ingredient inference process.
 * - ScanFoodImageForIngredientsInput - The input type for the scanFoodImageForIngredients function.
 * - ScanFoodImageForIngredientsOutput - The return type for the scanFoodImageForIngredients function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ScanFoodImageForIngredientsInputSchema = z.object({
  foodPhotoDataUri: z
    .string()
    .describe(
      "A photo of a food item, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type ScanFoodImageForIngredientsInput = z.infer<typeof ScanFoodImageForIngredientsInputSchema>;

const ScanFoodImageForIngredientsOutputSchema = z.object({
  estimatedIngredients: z.string().describe('A list of estimated ingredients in the food item.'),
  nutritionSummary: z.string().describe('A summary of the nutritional content of the food item.'),
  healthRiskScore: z.number().describe('A score indicating the health risk associated with the food item.'),
  warnings: z.string().describe('Any warnings or recommendations related to the food item.'),
});
export type ScanFoodImageForIngredientsOutput = z.infer<typeof ScanFoodImageForIngredientsOutputSchema>;

export async function scanFoodImageForIngredients(input: ScanFoodImageForIngredientsInput): Promise<ScanFoodImageForIngredientsOutput> {
  return scanFoodImageForIngredientsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'scanFoodImageForIngredientsPrompt',
  input: {schema: ScanFoodImageForIngredientsInputSchema},
  output: {schema: ScanFoodImageForIngredientsOutputSchema},
  prompt: `You are an AI food scanner that analyzes food images and infers the ingredients, nutrition summary, health risk score, and warnings.

  Analyze the following food image to provide:
  - A list of estimated ingredients.
  - A summary of the nutritional content.
  - A health risk score (between 0 and 100).
  - Any relevant warnings or recommendations.
  
  Use the following as the primary source of information about the food.

  Photo: {{media url=foodPhotoDataUri}}
  
  Output the result in JSON format.
  `,
});

const scanFoodImageForIngredientsFlow = ai.defineFlow(
  {
    name: 'scanFoodImageForIngredientsFlow',
    inputSchema: ScanFoodImageForIngredientsInputSchema,
    outputSchema: ScanFoodImageForIngredientsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
