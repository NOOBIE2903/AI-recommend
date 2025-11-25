import Image from 'next/image';
import Link from 'next/link';
import { Star } from 'lucide-react';
import type { Product } from '@/lib/products';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '../ui/badge';

type ProductCardProps = {
  product: Product;
};

const Rating = ({ rating, reviewCount }: { rating: number, reviewCount: number }) => (
  <div className="flex items-center gap-1">
    <Star className="w-4 h-4 text-accent fill-accent" />
    <span className="text-sm font-medium">{rating.toFixed(1)}</span>
    <span className="text-sm text-muted-foreground">({reviewCount})</span>
  </div>
);

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <Link href={`/products/${product.id}`} className="group">
      <Card className="h-full overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1">
        <CardHeader className="p-0">
          <div className="aspect-[4/3] overflow-hidden">
            <Image
              src={product.image.imageUrl}
              alt={product.name}
              width={600}
              height={400}
              className="object-cover w-full h-full transition-transform duration-300 ease-in-out group-hover:scale-105"
              data-ai-hint={product.image.imageHint}
            />
          </div>
        </CardHeader>
        <CardContent className="p-4">
          <Badge variant="secondary" className="mb-2">{product.category}</Badge>
          <CardTitle className="text-lg leading-tight mb-2 h-12">
            {product.name}
          </CardTitle>
          <Rating rating={product.rating} reviewCount={product.reviews} />
        </CardContent>
        <CardFooter className="p-4 pt-0">
          <p className="text-xl font-bold font-headline text-primary">
            ${product.price.toFixed(2)}
          </p>
        </CardFooter>
      </Card>
    </Link>
  );
};

export default ProductCard;
