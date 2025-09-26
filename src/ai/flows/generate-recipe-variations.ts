// src/ai/flows/generate-recipe-variations.ts
'use server';

/**
 * @fileOverview Generates recipe variations based on user feedback.
 *
 * - generateRecipeVariations - A function that generates recipe variations based on user feedback.
 * - GenerateRecipeVariationsInput - The input type for the generateRecipeVariations function.
 * - GenerateRecipeVariationsOutput - The return type for the generateRecipeVariations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateRecipeVariationsInputSchema = z.object({
  recipe: z.string().describe('The original recipe.'),
  feedback: z.string().describe('User feedback on the recipe (e.g., make it healthier, make it spicier).'),
});

export type GenerateRecipeVariationsInput = z.infer<typeof GenerateRecipeVariationsInputSchema>;

const GenerateRecipeVariationsOutputSchema = z.object({
  variations: z.string().describe('Variations of the recipe based on user feedback.'),
});

export type GenerateRecipeVariationsOutput = z.infer<typeof GenerateRecipeVariationsOutputSchema>;

export async function generateRecipeVariations(input: GenerateRecipeVariationsInput): Promise<GenerateRecipeVariationsOutput> {
  return generateRecipeVariationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateRecipeVariationsPrompt',
  input: {schema: GenerateRecipeVariationsInputSchema},
  output: {schema: GenerateRecipeVariationsOutputSchema},
  prompt: `You are a recipe adaptation expert. Given a recipe and user feedback, you will generate variations of the recipe based on the feedback.

Original Recipe:
{{{recipe}}}

User Feedback:
{{{feedback}}}

Recipe Variations:`, // Updated prompt to specify recipe variations
});

const generateRecipeVariationsFlow = ai.defineFlow(
  {
    name: 'generateRecipeVariationsFlow',
    inputSchema: GenerateRecipeVariationsInputSchema,
    outputSchema: GenerateRecipeVariationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
