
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
import CartItem from './cart-item';

type CartItemData = {
    productId: string;
    quantity: number;
}

const CartSheet = () => {
    const { user } = useUser();
    const firestore = useFirestore();

    const cartQuery = useMemoFirebase(() => {
        if (!user || !firestore) return null;
        return query(collection(firestore, `users/${user.uid}/cart`));
    }, [user, firestore]);

    const { data: cartItems, isLoading } = useCollection<CartItemData>(cartQuery);
    
    const itemCount = cartItems?.reduce((sum, item) => sum + item.quantity, 0) || 0;
    
    // In a real app, you would calculate this properly based on product prices
    const subtotal = cartItems ? (cartItems.length * 49.99).toFixed(2) : '0.00';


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
        ) : cartItems && cartItems.length > 0 ? (
          <div className="flex flex-col h-full">
            <div className="flex-1 overflow-y-auto pr-4">
                {cartItems.map(item => (
                    <CartItem key={item.productId} productId={item.productId} quantity={item.quantity} />
                ))}
            </div>
            <SheetFooter className="mt-auto pt-6 bg-background">
                <div className="w-full space-y-4">
                    <Separator />
                    <div className="flex justify-between text-lg font-semibold">
                        <span>Subtotal</span>
                        <span>${subtotal}</span>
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
