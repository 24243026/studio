import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getRecipeDetails } from '@/app/actions';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import FavoriteButton from '@/components/pantry-pal/favorite-button';
import { ArrowLeft, ChefHat } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

type RecipePageProps = {
  params: {
    slug: string;
  };
};

export default async function RecipePage({ params }: RecipePageProps) {
  const recipeName = decodeURIComponent(params.slug);
  const { details, error } = await getRecipeDetails(recipeName);

  if (error || !details) {
    // We could show an error page here
    notFound();
  }

  const placeholderImage = PlaceHolderImages.find(img => img.id === 'recipe-placeholder');

  return (
    <div className="bg-background min-h-screen">
      <div className="container mx-auto p-4 md:p-6 lg:p-8">
        <div className="max-w-4xl mx-auto">
            <Button asChild variant="ghost" className="mb-4">
                <Link href="/">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Recipes
                </Link>
            </Button>
          <Card>
            {placeholderImage && (
                <div className="relative h-64 sm:h-80 w-full">
                    <Image
                        src={placeholderImage.imageUrl}
                        alt={placeholderImage.description}
                        data-ai-hint={placeholderImage.imageHint}
                        fill
                        className="object-cover rounded-t-lg"
                    />
                </div>
            )}
            <CardHeader className="flex flex-row items-start justify-between gap-4">
                <div>
                    <CardTitle className="text-3xl font-headline">{recipeName}</CardTitle>
                    <CardDescription className="flex items-center gap-2 pt-2">
                        <ChefHat className="h-4 w-4 text-muted-foreground" />
                        <span>AI-generated recipe</span>
                    </CardDescription>
                </div>
              <FavoriteButton recipeName={recipeName} />
            </CardHeader>
            <CardContent>
              <div className="prose prose-sm sm:prose-base max-w-none text-foreground prose-headings:text-foreground prose-strong:text-foreground">
                <p className="whitespace-pre-wrap font-body text-base leading-relaxed">
                    {details}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
