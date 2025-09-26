'use client';

import Link from 'next/link';
import { useFavorites } from '@/hooks/use-favorites';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';

export default function FavoritesList() {
  const { favorites, removeFavorite } = useFavorites();

  if (favorites.length === 0) {
    return (
      <div className="text-center text-muted-foreground py-4">
        <p>Your saved recipes will appear here.</p>
      </div>
    );
  }

  return (
    <ul className="space-y-3">
      {favorites.map((recipe) => (
        <li key={recipe} className="flex items-center justify-between gap-2 bg-secondary/50 p-3 rounded-lg">
          <Link
            href={`/recipe/${encodeURIComponent(recipe)}`}
            className="flex-1 font-medium text-sm hover:underline truncate"
            title={recipe}
          >
            {recipe}
          </Link>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 shrink-0"
            onClick={() => removeFavorite(recipe)}
            aria-label={`Remove ${recipe} from favorites`}
          >
            <Trash2 className="h-4 w-4 text-muted-foreground" />
          </Button>
        </li>
      ))}
    </ul>
  );
}
