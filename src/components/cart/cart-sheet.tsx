
'use client';

import { ShoppingCart } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query } from 'firebase/firestore';
import { Badge } from '../ui/badge';
import CartItem, { type CartItemDataWithProduct } from './cart-item';
import { useEffect, useState } from 'react';
import { getProductById, type Product } from '@/lib/products';

type CartItemData = {
    id: string;
    productId: string;
    quantity: number;
}

const CartSheet = () => {
    const { user } = useUser();
    const firestore = useFirestore();
    const [cartItemsWithProducts, setCartItemsWithProducts] = useState<CartItemDataWithProduct[]>([]);
    const [isProductLoading, setIsProductLoading] = useState(true);

    const cartQuery = useMemoFirebase(() => {
        if (!user || !firestore) return null;
        return query(collection(firestore, `users/${user.uid}/cart`));
    }, [user, firestore]);

    const { data: cartItems, isLoading: isCartLoading } = useCollection<CartItemData>(cartQuery);
    
    useEffect(() => {
      const fetchProductsForCart = async () => {
        if (!cartItems) return;
        setIsProductLoading(true);
        const itemsWithProducts = await Promise.all(
          cartItems.map(async (item) => {
            const product = await getProductById(item.productId);
            return { ...item, product };
          })
        );
        setCartItemsWithProducts(itemsWithProducts.filter(item => item.product) as CartItemDataWithProduct[]);
        setIsProductLoading(false);
      };

      fetchProductsForCart();
    }, [cartItems]);

    const itemCount = cartItems?.reduce((sum, item) => sum + item.quantity, 0) || 0;
    
    const subtotal = cartItemsWithProducts.reduce((sum, item) => {
        return sum + (item.product.price * item.quantity);
    }, 0);

  const isLoading = isCartLoading || (cartItems && cartItems.length > 0 && isProductLoading);

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon" className="relative">
          <ShoppingCart className="h-5 w-5" />
          {itemCount > 0 && (
            <Badge variant="destructive" className="absolute -right-2 -top-2 h-5 w-5 justify-center rounded-full p-0">
              {itemCount}
            </Badge>
          )}
          <span className="sr-only">Open Cart</span>
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Your Cart ({itemCount})</SheetTitle>
        </SheetHeader>
        <Separator className="my-4" />
        {isLoading ? (
            <p>Loading cart...</p>
        ) : cartItemsWithProducts && cartItemsWithProducts.length > 0 ? (
          <div className="flex flex-col h-full">
            <div className="flex-1 overflow-y-auto pr-4">
                {cartItemsWithProducts.map(item => (
                    <CartItem key={item.id} item={item} />
                ))}
            </div>
            <SheetFooter className="mt-auto pt-6 bg-background">
                <div className="w-full space-y-4">
                    <Separator />
                    <div className="flex justify-between text-lg font-semibold">
                        <span>Subtotal</span>
                        <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <Button className="w-full" size="lg">Proceed to Checkout</Button>
                </div>
            </SheetFooter>
          </div>
        ) : (
          <div className='flex flex-col items-center justify-center h-full text-center'>
            <ShoppingCart className='h-16 w-16 text-muted-foreground mb-4' />
            <p className="text-lg font-semibold">Your cart is empty</p>
            <p className='text-sm text-muted-foreground'>Add some products to get started!</p>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
};

export default CartSheet;
