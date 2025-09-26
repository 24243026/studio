import { config } from 'dotenv';
config();

import '@/ai/flows/generate-recipes-from-ingredients.ts';
import '@/ai/flows/generate-recipe-variations.ts';
import '@/ai/flows/generate-recipe-image.ts';
