'use server';

import { generateRecipes } from '@/ai/flows/generate-recipes-from-ingredients';
import { generateRecipeVariations } from '@/ai/flows/generate-recipe-variations';
import { generateRecipeImage } from '@/ai/flows/generate-recipe-image';

export async function getRecipes(ingredients: string) {
  if (!ingredients) {
    return { error: 'Please enter some ingredients.' };
  }
  try {
    const result = await generateRecipes({ ingredients });
    return { recipes: result.recipes };
  } catch (e) {
    console.error(e);
    return { error: 'Failed to generate recipes. Please try again.' };
  }
}

export async function getRecipeDetails(recipeName: string) {
  try {
    const result = await generateRecipeVariations({
      recipe: recipeName,
      feedback:
        'Provide a detailed recipe for this dish. Include a list of ingredients with quantities, and clear, step-by-step instructions. Format the response nicely.',
    });
    return { details: result.variations };
  } catch (e) {
    console.error(e);
    return { error: 'Failed to load recipe details. Please try again.' };
  }
}

export async function getRecipeImage(recipeName: string) {
    try {
        const result = await generateRecipeImage({ recipeName });
        return { imageUrl: result.imageUrl };
    } catch (e) {
        console.error(e);
        return { error: 'Failed to generate recipe image. Please try again.' };
    }
}
