import RecipeCard from './recipe-card';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Skeleton } from '../ui/skeleton';
import { Soup } from 'lucide-react';

type RecipeListProps = {
  recipes: string[];
  isLoading: boolean;
};

const SkeletonLoader = () => (
  <div className="space-y-4">
      <Skeleton className="h-[200px] w-full rounded-lg" />
      <Skeleton className="h-6 w-3/4" />
      <Skeleton className="h-10 w-1/2" />
  </div>
);

export default function RecipeList({ recipes, isLoading }: RecipeListProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
            <Soup className="h-6 w-6" />
            Recipe Suggestions
        </CardTitle>
        <CardDescription>Here are some ideas based on your ingredients.</CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <SkeletonLoader />
                <SkeletonLoader />
            </div>
        )}
        {!isLoading && recipes.length === 0 && (
          <div className="text-center text-muted-foreground py-12">
            <p>Your recipe suggestions will appear here.</p>
          </div>
        )}
        {!isLoading && recipes.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {recipes.map((recipe, index) => (
              <RecipeCard key={`${recipe}-${index}`} recipeName={recipe} />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
