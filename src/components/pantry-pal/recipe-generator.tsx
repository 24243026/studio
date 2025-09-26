'use client';

import { useState } from 'react';
import { getRecipes } from '@/app/actions';

import IngredientForm from './ingredient-form';
import RecipeList from './recipe-list';
import FavoritesList from './favorites-list';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { UtensilsCrossed } from 'lucide-react';

export default function RecipeGenerator() {
  const [recipes, setRecipes] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerateRecipes = async (ingredients: string) => {
    setIsLoading(true);
    setRecipes([]);
    const result = await getRecipes(ingredients);
    setIsLoading(false);

    if (result.error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error,
      });
    } else if (result.recipes) {
      setRecipes(result.recipes);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-8">
        <IngredientForm onSubmit={handleGenerateRecipes} isLoading={isLoading} />
        <RecipeList recipes={recipes} isLoading={isLoading} />
      </div>

      <div className="space-y-8">
         <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2 font-headline">
                    <UtensilsCrossed className="h-6 w-6" />
                    My Favorite Recipes
                </CardTitle>
            </CardHeader>
            <CardContent>
                <FavoritesList />
            </CardContent>
         </Card>
      </div>
    </div>
  );
}
