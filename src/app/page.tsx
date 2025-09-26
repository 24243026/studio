import Header from '@/components/pantry-pal/header';
import RecipeGenerator from '@/components/pantry-pal/recipe-generator';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 container mx-auto p-4 md:p-6 lg:p-8">
        <RecipeGenerator />
      </main>
    </div>
  );
}
