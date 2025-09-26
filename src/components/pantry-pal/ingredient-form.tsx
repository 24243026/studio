'use client';

import { useState } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Wand2, Loader2, ShoppingCart } from 'lucide-react';

type IngredientFormProps = {
  onSubmit: (ingredients: string) => void;
  isLoading: boolean;
};

export default function IngredientForm({ onSubmit, isLoading }: IngredientFormProps) {
  const [ingredients, setIngredients] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(ingredients);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
            <ShoppingCart className="h-6 w-6"/>
            What's in your pantry?
        </CardTitle>
        <CardDescription>Enter the ingredients you have, separated by commas.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Textarea
            value={ingredients}
            onChange={(e) => setIngredients(e.target.value)}
            placeholder="e.g., chicken breast, broccoli, soy sauce, rice..."
            rows={5}
            disabled={isLoading}
            className="text-base"
          />
          <Button type="submit" disabled={isLoading || !ingredients.trim()} className="w-full sm:w-auto">
            {isLoading ? (
              <Loader2 className="animate-spin" />
            ) : (
              <Wand2 />
            )}
            <span>Generate Recipes</span>
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
