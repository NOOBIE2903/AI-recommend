
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getProductById, type Product } from '@/lib/products';
import { Skeleton } from '../ui/skeleton';
import { X, Minus, Plus } from 'lucide-react';
import { Button } from '../ui/button';
import { useUser, useFirestore } from '@/firebase';
import { doc, runTransaction } from 'firebase/firestore';

type CartItemProps = {
  productId: string;
  quantity: number;
};

const CartItem = ({ productId, quantity }: CartItemProps) => {
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { user } = useUser();
  const firestore = useFirestore();

  useEffect(() => {
    const fetchProduct = async () => {
      setIsLoading(true);
      const fetchedProduct = await getProductById(productId);
      if (fetchedProduct) {
        setProduct(fetchedProduct);
      }
      setIsLoading(false);
    };
    fetchProduct();
  }, [productId]);

  const updateQuantity = async (newQuantity: number) => {
    if (!user || !firestore || !product) return;
    const itemRef = doc(firestore, `users/${user.uid}/cart/${product.id}`);
    try {
      await runTransaction(firestore, async (transaction) => {
        if (newQuantity > 0) {
          transaction.update(itemRef, { quantity: newQuantity });
        } else {
          transaction.delete(itemRef);
        }
      });
    } catch (e) {
      console.error("Failed to update cart item:", e);
    }
  };

  if (isLoading) {
    return <div className="flex gap-4 mb-4"><Skeleton className="h-24 w-24" /><div className="space-y-2"><Skeleton className="h-4 w-[150px]" /><Skeleton className="h-4 w-[100px]" /></div></div>;
  }

  if (!product) {
    return null; // Or some error/placeholder state
  }

  return (
    <div className="flex gap-4 mb-6">
      <Image
        src={product.image.imageUrl}
        alt={product.name}
        width={96}
        height={96}
        className="rounded-md object-cover"
        data-ai-hint={product.image.imageHint}
      />
      <div className="flex-1 flex flex-col justify-between">
        <div>
            <Link href={`/products/${product.id}`} className="font-semibold hover:underline">
                {product.name}
            </Link>
            <p className="text-sm text-muted-foreground">${product.price.toFixed(2)}</p>
        </div>
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
                <Button variant="outline" size="icon" className="h-6 w-6" onClick={() => updateQuantity(quantity - 1)}>
                    <Minus className="h-4 w-4" />
                </Button>
                <span>{quantity}</span>
                 <Button variant="outline" size="icon" className="h-6 w-6" onClick={() => updateQuantity(quantity + 1)}>
                    <Plus className="h-4 w-4" />
                </Button>
            </div>
            <p className="font-semibold">${(product.price * quantity).toFixed(2)}</p>
        </div>
      </div>
      <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground" onClick={() => updateQuantity(0)}>
        <X className="h-4 w-4" />
      </Button>
    </div>
  );
};

export default CartItem;
