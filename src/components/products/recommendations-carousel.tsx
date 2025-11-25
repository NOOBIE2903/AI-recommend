
'use client';

import { useState, useEffect } from 'react';
import ProductCard from './product-card';
import { getProducts, type Product } from '@/lib/products';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { generateProductRecommendations } from '@/ai/flows/generate-product-recommendations';
import { Skeleton } from '../ui/skeleton';
import { useUser, useFirestore } from '@/firebase';
import { collection, query, where, getDocs, limit } from 'firebase/firestore';

const RecommendationsCarousel = () => {
  const [recommendedProducts, setRecommendedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useUser();
  const firestore = useFirestore();

  useEffect(() => {
    const fetchRecommendations = async () => {
      setLoading(true);
      try {
        const allProducts = await getProducts();
        
        let interactionData = 'No interactions yet.';
        if (user && firestore) {
          const interactionsQuery = query(
            collection(firestore, 'user_interactions'),
            where('userId', '==', user.uid),
            limit(50) // Fetch latest 50, we will sort on client
          );
          
          const snapshot = await getDocs(interactionsQuery);
          if (!snapshot.empty) {
            const interactions = snapshot.docs.map(doc => doc.data());
            // Sort on the client side
            interactions.sort((a, b) => (b.timestamp?.toMillis() || 0) - (a.timestamp?.toMillis() || 0));
            
            interactionData = interactions.slice(0, 20) // Use top 20 for the prompt
              .map(data => {
                return `${data.interactionType} on product ${data.productId}`;
              })
              .join(', ');
          }
        }

        const input = {
          userInteractions: interactionData,
          productCatalog: JSON.stringify(allProducts.map(p => ({id: p.id, name: p.name, category: p.category, tags: p.tags}))),
        };

        const result = await generateProductRecommendations(input);
        const recommendedNames: string[] = JSON.parse(result.recommendations);
        
        const filteredProducts = allProducts.filter(p => recommendedNames.includes(p.name));
        
        // If AI gives fewer than expected, fill with other products
        const finalProducts = [...filteredProducts];
        if (finalProducts.length < 5) {
          const otherProducts = allProducts.filter(p => !recommendedNames.includes(p.name));
          finalProducts.push(...otherProducts.slice(0, 5 - finalProducts.length));
        }

        setRecommendedProducts(finalProducts.slice(0, 8)); // show up to 8 recommendations

      } catch (error) {
        console.error('Failed to get recommendations:', error);
        // Fallback to showing some popular products
        const allProducts = await getProducts();
        setRecommendedProducts(allProducts.sort((a,b) => b.rating - a.rating).slice(0, 8));
      } finally {
        setLoading(false);
      }
    };

    fetchRecommendations();
  }, [user, firestore]);

  if (loading) {
    return (
      <div className="flex space-x-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="w-full sm:w-1/2 md:w-1/3 lg:w-1/4">
            <Skeleton className="aspect-[4/3] w-full rounded-lg" />
            <Skeleton className="h-4 w-3/4 mt-4" />
            <Skeleton className="h-4 w-1/2 mt-2" />
          </div>
        ))}
      </div>
    );
  }
  
  if (recommendedProducts.length === 0) {
    return null;
  }

  return (
    <Carousel
      opts={{
        align: 'start',
        loop: true,
      }}
      className="w-full"
    >
      <CarouselContent>
        {recommendedProducts.map((product) => (
          <CarouselItem key={product.id} className="md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
            <div className="p-1">
              <ProductCard product={product} />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="hidden sm:flex" />
      <CarouselNext className="hidden sm:flex" />
    </Carousel>
  );
};

export default RecommendationsCarousel;
