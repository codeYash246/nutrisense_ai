'use server';

/**
 * @fileOverview This file defines a Genkit flow for explaining AI outputs, such as risk scores, recommendations, and diet plans, to enhance user trust.
 *
 * - `explainAIOutput` - A function that takes an AI output and context as input and returns an explanation.
 * - `ExplainAIOutputInput` - The input type for the `explainAIOutput` function.
 * - `ExplainAIOutputOutput` - The return type for the `explainAIOutput` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExplainAIOutputInputSchema = z.object({
  outputType: z
    .string()
    .describe("The type of AI output to explain (e.g., 'risk score', 'recommendation', 'diet plan')."),
  outputValue: z.string().describe('The actual AI output value to explain.'),
  context: z.string().describe('Contextual information relevant to the AI output.'),
});
export type ExplainAIOutputInput = z.infer<typeof ExplainAIOutputInputSchema>;

const ExplainAIOutputOutputSchema = z.object({
  explanation: z
    .string()
    .describe('A detailed explanation of why the AI produced the given output.'),
});
export type ExplainAIOutputOutput = z.infer<typeof ExplainAIOutputOutputSchema>;

export async function explainAIOutput(
  input: ExplainAIOutputInput
): Promise<ExplainAIOutputOutput> {
  return explainAIOutputFlow(input);
}

const prompt = ai.definePrompt({
  name: 'explainAIOutputPrompt',
  input: {schema: ExplainAIOutputInputSchema},
  output: {schema: ExplainAIOutputOutputSchema},
  prompt: `You are an AI explanation specialist. Your task is to provide clear and concise explanations for AI outputs, ensuring users understand the reasoning behind the AI's decisions.

  You will receive the type of AI output, the value of the output, and any relevant context. Use this information to generate an explanation that is easy to understand and increases user trust.

  Output Type: {{{outputType}}}
  Output Value: {{{outputValue}}}
  Context: {{{context}}}

  Explanation:`,
});

const explainAIOutputFlow = ai.defineFlow(
  {
    name: 'explainAIOutputFlow',
    inputSchema: ExplainAIOutputInputSchema,
    outputSchema: ExplainAIOutputOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
