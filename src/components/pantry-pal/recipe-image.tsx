import Image from 'next/image';
import { getRecipeImage } from '@/app/actions';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type RecipeImageProps = {
    recipeName: string;
};

export default async function RecipeImage({ recipeName }: RecipeImageProps) {
    const { imageUrl, error } = await getRecipeImage(recipeName);

    const placeholderImage = PlaceHolderImages.find(img => img.id === 'recipe-placeholder');

    const imageSrc = !error && imageUrl ? imageUrl : placeholderImage?.imageUrl;
    const altText = `Image of ${recipeName}`;
    const imageHint = !error && imageUrl ? 'food dish' : placeholderImage?.imageHint;


    if (!imageSrc) {
        return null;
    }

    return (
        <div className="relative h-64 sm:h-80 w-full">
            <Image
                src={imageSrc}
                alt={altText}
                data-ai-hint={imageHint}
                fill
                className="object-cover rounded-t-lg"
                unoptimized={!error && imageUrl ? true : false}
            />
        </div>
    );
}
