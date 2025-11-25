import { getProductById, getProducts } from "@/lib/products";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";
import ProductList from "@/components/products/product-list";

type ProductPageProps = {
    params: {
        id: string;
    }
}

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

export default async function ProductPage({ params }: ProductPageProps) {
    const product = await getProductById(params.id);
    if (!product) {
        notFound();
    }

    // For "You might also like" section
    const allProducts = await getProducts();
    const relatedProducts = allProducts
        .filter(p => p.category === product.category && p.id !== product.id)
        .slice(0, 4);

    return (
        <div className="container max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-start">
                <div className="aspect-square w-full relative overflow-hidden rounded-lg shadow-lg">
                    <Image 
                        src={product.image.imageUrl} 
                        alt={product.name} 
                        fill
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
                    <Button size="lg" className="w-full md:w-auto">
                        <ShoppingCart className="mr-2 h-5 w-5" />
                        Add to Cart
                    </Button>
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
