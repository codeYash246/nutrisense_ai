import { config } from 'dotenv';
config();

import '@/ai/flows/explain-ai-output.ts';
import '@/ai/flows/generate-personalized-diet-plan.ts';
import '@/ai/flows/scan-food-image-for-ingredients.ts';
import '@/ai/flows/analyze-food-ingredients.ts';