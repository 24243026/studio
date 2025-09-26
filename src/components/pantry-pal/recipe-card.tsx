'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Heart, Eye } from 'lucide-react';
import { useFavorites } from '@/hooks/use-favorites';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';

type RecipeCardProps = {
  recipeName: string;
};

export default function RecipeCard({ recipeName }: RecipeCardProps) {
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const favorite = isFavorite(recipeName);
  const placeholderImage = PlaceHolderImages.find(img => img.id === 'recipe-placeholder');

  const handleFavoriteClick = () => {
    if (favorite) {
      removeFavorite(recipeName);
    } else {
      addFavorite(recipeName);
    }
  };

  return (
    <Card className="flex flex-col overflow-hidden">
      {placeholderImage && (
        <div className="relative h-48 w-full">
            <Image
                src={placeholderImage.imageUrl}
                alt={placeholderImage.description}
                data-ai-hint={placeholderImage.imageHint}
                fill
                className="object-cover"
            />
        </div>
      )}
      <CardHeader>
        <CardTitle className="text-lg font-headline">{recipeName}</CardTitle>
      </CardHeader>
      <CardContent className="flex-grow"></CardContent>
      <CardFooter className="flex justify-between gap-2">
        <Button asChild variant="outline" size="sm">
          <Link href={`/recipe/${encodeURIComponent(recipeName)}`}>
            <Eye className="mr-2 h-4 w-4" />
            View Recipe
          </Link>
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleFavoriteClick}
          aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Heart className={cn('h-5 w-5', favorite ? 'fill-red-500 text-red-500' : 'text-muted-foreground')} />
        </Button>
      </CardFooter>
    </Card>
  );
}
