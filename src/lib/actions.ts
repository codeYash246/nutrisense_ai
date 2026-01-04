'use server';

import {
  analyzeFoodIngredients,
  type AnalyzeFoodIngredientsInput,
} from '@/ai/flows/analyze-food-ingredients';
import {
  scanFoodImageForIngredients,
  type ScanFoodImageForIngredientsInput,
} from '@/ai/flows/scan-food-image-for-ingredients';
import {
  generatePersonalizedDietPlan,
  type DietPlanInput,
} from '@/ai/flows/generate-personalized-diet-plan';
import {
  explainAIOutput,
  type ExplainAIOutputInput,
} from '@/ai/flows/explain-ai-output';

export async function analyzeIngredientsAction(
  input: AnalyzeFoodIngredientsInput
) {
  try {
    const result = await analyzeFoodIngredients(input);
    return { success: true, data: result };
  } catch (error) {
    console.error('Error in analyzeIngredientsAction:', error);
    return { success: false, error: 'Failed to analyze ingredients. Please try again.' };
  }
}

export async function scanFoodImageAction(
  input: ScanFoodImageForIngredientsInput
) {
  try {
    const result = await scanFoodImageForIngredients(input);
    return { success: true, data: result };
  } catch (error) {
    console.error('Error in scanFoodImageAction:', error);
    return { success: false, error: 'Failed to scan food image. Please try again.' };
  }
}

export async function generateDietPlanAction(input: DietPlanInput) {
  try {
    const result = await generatePersonalizedDietPlan(input);
    return { success: true, data: result };
  } catch (error) {
    console.error('Error in generateDietPlanAction:', error);
    return { success: false, error: 'Failed to generate diet plan. Please try again.' };
  }
}

export async function explainAIOutputAction(input: ExplainAIOutputInput) {
  try {
    const result = await explainAIOutput(input);
    return { success: true, data: result };
  } catch (error) {
    console.error('Error in explainAIOutputAction:', error);
    return { success: false, error: 'Failed to get explanation. Please try again.' };
  }
}
