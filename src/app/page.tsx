import ProductList from '@/components/products/product-list';
import RecommendationsCarousel from '@/components/products/recommendations-carousel';
import SimilaritySearchDialog from '@/components/search/similarity-search-dialog';
import { getProducts } from '@/lib/products';
import ProductCategories from '@/components/products/product-categories';

export default async function Home() {
  const products = await getProducts();
  const productsByCategory = products.reduce((acc, product) => {
    acc[product.category] = (acc[product.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const categories = Object.entries(productsByCategory).map(([name, count]) => ({
    name,
    count,
  }));

  return (
    <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <section className="py-12 md:py-24 text-center">
        <h1 className="text-4xl md:text-6xl font-bold font-headline tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
          Discover Your Next Favorite Thing
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80">
          Recommendo uses AI to find products you'll love. Get personalized
          recommendations and find similar items with a single click.
        </p>
        <div className="mt-8">
          <SimilaritySearchDialog />
        </div>
      </section>
      
      <section className="py-12">
        <h2 className="text-3xl font-bold font-headline tracking-tight mb-8">
          Shop by Category
        </h2>
        <ProductCategories categories={categories} />
      </section>

      <section className="py-12">
        <h2 className="text-3xl font-bold font-headline tracking-tight mb-8">
          Recommended For You
        </h2>
        <RecommendationsCarousel />
      </section>

      <section className="py-12">
        <h2 className="text-3xl font-bold font-headline tracking-tight mb-8">
          Explore Our Products
        </h2>
        <ProductList products={products} />
      </section>
    </div>
  );
}
