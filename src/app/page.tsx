'use client';

import { useEffect, useState } from 'react';
import ProductList from '@/components/products/product-list';
import RecommendationsCarousel from '@/components/products/recommendations-carousel';
import { getProducts, type Product } from '@/lib/products';
import ProductCategories from '@/components/products/product-categories';
import { Skeleton } from '@/components/ui/skeleton';

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<{ name: string; count: number }[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      const fetchedProducts = await getProducts();
      setProducts(fetchedProducts);

      const productsByCategory = fetchedProducts.reduce((acc, product) => {
        acc[product.category] = (acc[product.category] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

      const categoryList = Object.entries(productsByCategory).map(([name, count]) => ({
        name,
        count,
      }));
      
      const totalProducts = fetchedProducts.length;
      setCategories([{ name: 'All', count: totalProducts }, ...categoryList]);
      
      setLoading(false);
    };
    fetchProducts();
  }, []);

  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter(p => p.category === selectedCategory);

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
      </section>
      
      <section className="py-12">
        <h2 className="text-3xl font-bold font-headline tracking-tight mb-8">
          Shop by Category
        </h2>
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
            {[...Array(8)].map((_, i) => <Skeleton key={i} className="h-32 w-full" />)}
          </div>
        ) : (
          <ProductCategories 
            categories={categories} 
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory} 
          />
        )}
      </section>

      <section className="py-12">
        <h2 className="text-3xl font-bold font-headline tracking-tight mb-8">
          Recommended For You
        </h2>
        <RecommendationsCarousel />
      </section>

      <section className="py-12">
        <h2 className="text-3xl font-bold font-headline tracking-tight mb-8">
          {selectedCategory === 'All' ? 'Explore Our Products' : `Products in ${selectedCategory}`}
        </h2>
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
             {[...Array(8)].map((_, i) => (
                <div key={i} className="w-full">
                  <Skeleton className="aspect-[4/3] w-full rounded-lg" />
                  <Skeleton className="h-4 w-3/4 mt-4" />
                  <Skeleton className="h-4 w-1/2 mt-2" />
                </div>
              ))}
          </div>
        ) : (
          <ProductList products={filteredProducts} />
        )}
      </section>
    </div>
  );
}
