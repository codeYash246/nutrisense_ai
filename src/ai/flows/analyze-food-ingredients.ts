'use server';

/**
 * @fileOverview Analyzes food ingredients and provides a health risk score with explanations.
 *
 * - analyzeFoodIngredients - Analyzes the ingredients and returns a health risk score.
 * - AnalyzeFoodIngredientsInput - The input type for the analyzeFoodIngredients function.
 * - AnalyzeFoodIngredientsOutput - The return type for the analyzeFoodIngredients function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeFoodIngredientsInputSchema = z.object({
  ingredients: z
    .string()
    .describe('A list of food ingredients to analyze.'),
});
export type AnalyzeFoodIngredientsInput = z.infer<typeof AnalyzeFoodIngredientsInputSchema>;

const AnalyzeFoodIngredientsOutputSchema = z.object({
  riskScore: z
    .number()
    .describe('A score indicating the health risk of the ingredients (0-100, higher is worse).'),
  riskLevel: z.enum(['low', 'medium', 'high']).describe('The risk level based on the score.'),
  explanation: z
    .string()
    .describe('An explanation of why the ingredients received the given risk score.'),
});
export type AnalyzeFoodIngredientsOutput = z.infer<typeof AnalyzeFoodIngredientsOutputSchema>;

export async function analyzeFoodIngredients(
  input: AnalyzeFoodIngredientsInput
): Promise<AnalyzeFoodIngredientsOutput> {
  return analyzeFoodIngredientsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeFoodIngredientsPrompt',
  input: {schema: AnalyzeFoodIngredientsInputSchema},
  output: {schema: AnalyzeFoodIngredientsOutputSchema},
  prompt: `You are a nutrition expert analyzing a list of food ingredients and determining the health risks.

Analyze the following ingredients and provide a risk score (0-100), risk level (low, medium, high), and an explanation of the score.

Ingredients: {{{ingredients}}}

Respond in JSON format. The riskLevel should be determined according to these boundaries: low <= 30, medium <= 70, high > 70.
`,
});

const analyzeFoodIngredientsFlow = ai.defineFlow(
  {
    name: 'analyzeFoodIngredientsFlow',
    inputSchema: AnalyzeFoodIngredientsInputSchema,
    outputSchema: AnalyzeFoodIngredientsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
