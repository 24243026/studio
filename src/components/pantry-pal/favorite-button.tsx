'use client';

import { Heart } from 'lucide-react';
import { useFavorites } from '@/hooks/use-favorites';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export default function FavoriteButton({ recipeName }: { recipeName: string }) {
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const favorite = isFavorite(recipeName);

  const handleFavoriteClick = () => {
    if (favorite) {
      removeFavorite(recipeName);
    } else {
      addFavorite(recipeName);
    }
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      className="h-10 w-10 shrink-0"
      onClick={handleFavoriteClick}
      aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
    >
      <Heart className={cn('h-6 w-6', favorite ? 'fill-red-500 text-red-500' : 'text-muted-foreground')} />
    </Button>
  );
}
