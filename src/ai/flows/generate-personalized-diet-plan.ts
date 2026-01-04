'use server';
/**
 * @fileOverview Generates a personalized diet plan based on user input.
 *
 * - generatePersonalizedDietPlan - A function that generates a personalized diet plan.
 * - DietPlanInput - The input type for the generatePersonalizedDietPlan function.
 * - DietPlanOutput - The return type for the generatePersonalizedDietPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DietPlanInputSchema = z.object({
  height: z.number().describe('Your height in centimeters.'),
  weight: z.number().describe('Your weight in kilograms.'),
  age: z.number().describe('Your age in years.'),
  gender: z.enum(['male', 'female']).describe('Your gender.'),
  activityLevel: z
    .enum(['sedentary', 'lightly active', 'moderately active', 'very active', 'extra active'])
    .describe('Your typical daily activity level.'),
  goal:
    z.enum(['weight loss', 'weight gain', 'maintain weight', 'muscle recovery'])
      .describe('Your desired health outcome.'),
});
export type DietPlanInput = z.infer<typeof DietPlanInputSchema>;

const DietPlanOutputSchema = z.object({
  dailyCalorieRequirement: z.number().describe('Your recommended daily calorie intake.'),
  macronutrientSplit: z
    .object({
      protein: z.number().describe('Percentage of protein in your diet.'),
      carbohydrates: z.number().describe('Percentage of carbohydrates in your diet.'),
      fat: z.number().describe('Percentage of fat in your diet.'),
    })
    .describe('Your recommended macronutrient split.'),
  sampleMealPlan: z.string().describe('A sample meal plan for a day.'),
  foodRecommendations: z.string().describe('Food recommendations with do and don\u2019ts.'),
  explanation: z.string().describe('An explanation of why this diet was generated.'),
});
export type DietPlanOutput = z.infer<typeof DietPlanOutputSchema>;

export async function generatePersonalizedDietPlan(
  input: DietPlanInput
): Promise<DietPlanOutput> {
  return generatePersonalizedDietPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePersonalizedDietPlanPrompt',
  input: {schema: DietPlanInputSchema},
  output: {schema: DietPlanOutputSchema},
  prompt: `You are a registered dietitian specializing in creating personalized diet plans.

  Based on the user's personal data (height, weight, age, gender, activity level, and goal), you will generate a custom diet plan. This plan should include:
  - Daily calorie requirement (in kcal)
  - Macronutrient split (percentage of protein, carbohydrates, and fat)
  - A sample meal plan for a day (breakfast, lunch, dinner, snacks)
  - Food recommendations with do's and don'ts
  - An explanation of why this diet was generated, explaining how the calorie and macro targets will help the user achieve their goal.

  Here is the user's information:
  Height: {{{height}}} cm
  Weight: {{{weight}}} kg
  Age: {{{age}}} years
  Gender: {{{gender}}}
  Activity Level: {{{activityLevel}}}
  Goal: {{{goal}}}

  Make sure that the sample meal plan is consistent with the user's activity level and goal.

  Make sure that all numerical values and percentages are clearly stated.

  The output should be easily understood by someone with no nutritional background.`,
});

const generatePersonalizedDietPlanFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedDietPlanFlow',
    inputSchema: DietPlanInputSchema,
    outputSchema: DietPlanOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
