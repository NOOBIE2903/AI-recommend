
'use client';

import { getProductById, getProducts, type Product } from "@/lib/products";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Star } from "lucide-react";
import ProductList from "@/components/products/product-list";
import { useEffect, useState } from "react";
import AddToCartButton from "@/components/cart/add-to-cart-button";
import { useUser, useFirestore } from "@/firebase";
import { addDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { collection, serverTimestamp } from "firebase/firestore";
import { use } from "react"

const Rating = ({ rating, reviewCount }: { rating: number, reviewCount: number }) => (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-1">
        {[...Array(5)].map((_, i) => (
            <Star key={i} className={`w-5 h-5 ${i < Math.round(rating) ? 'text-accent fill-accent' : 'text-gray-300'}`}/>
        ))}
      </div>
      <span className="text-sm text-muted-foreground">{rating.toFixed(1)} ({reviewCount} reviews)</span>
    </div>
  );

  export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params); 
    const [product, setProduct] = useState<Product | null>(null);
    const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    
    const { user } = useUser();
    const firestore = useFirestore();

    useEffect(() => {
        const fetchProductData = async () => {
            setLoading(true);
            const productData = await getProductById(id);
            if (!productData) {
                notFound();
                return;
            }
            setProduct(productData);

            // Log product view interaction
            if (user && firestore) {
                const interactionsRef = collection(firestore, 'user_interactions');
                addDocumentNonBlocking(interactionsRef, {
                    userId: user.uid,
                    productId: productData.id,
                    interactionType: 'product_view',
                    timestamp: serverTimestamp(),
                });
            }

            const allProducts = await getProducts();
            const related = allProducts
                .filter(p => p.category === productData.category && p.id !== productData.id)
                .slice(0, 4);
            setRelatedProducts(related);
            setLoading(false);
        };

        if (id) {
            fetchProductData();
        }
    }, [id, user, firestore]);

    if (loading || !product) {
        return <div className="container max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">Loading...</div>
    }

    return (
        <div className="container max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-start">
                <div className="aspect-square w-full relative overflow-hidden rounded-lg shadow-lg">
                    <Image 
                        src={product.image.imageUrl} 
                        alt={product.name} 
                        fill
                        priority
                        className="object-cover"
                        data-ai-hint={product.image.imageHint}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                </div>
                <div className="space-y-6">
                    <Badge variant="outline">{product.category}</Badge>
                    <h1 className="text-4xl font-bold font-headline tracking-tight">{product.name}</h1>
                    <Rating rating={product.rating} reviewCount={product.reviews} />
                    <p className="text-3xl font-bold text-primary">${product.price.toFixed(2)}</p>
                    <div className="prose text-foreground/80">
                        <p>{product.description}</p>
                    </div>
                    <div className="flex items-center gap-2">
                        {product.tags.map(tag => (
                            <Badge key={tag} variant="secondary">{tag}</Badge>
                        ))}
                    </div>
                    <AddToCartButton productId={product.id} />
                </div>
            </div>

            {relatedProducts.length > 0 && (
                <section className="mt-24">
                     <h2 className="text-3xl font-bold font-headline tracking-tight mb-8">
                        You Might Also Like
                    </h2>
                    <ProductList products={relatedProducts} />
                </section>
            )}
        </div>
    );
}
