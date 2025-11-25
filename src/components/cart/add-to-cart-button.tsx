
'use client';

import { useState } from 'react';
import { ShoppingCart, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useUser, useFirestore } from '@/firebase';
import { useToast } from '@/hooks/use-toast';
import { doc, collection, runTransaction, serverTimestamp } from 'firebase/firestore';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';

type AddToCartButtonProps = {
  productId: string;
};

const AddToCartButton = ({ productId }: AddToCartButtonProps) => {
  const { user } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handleAddToCart = async () => {
    if (!user || !firestore) {
      toast({
        variant: 'destructive',
        title: 'Not Logged In',
        description: 'Please log in to add items to your cart.',
      });
      return;
    }

    setIsLoading(true);

    try {
      const cartItemRef = doc(firestore, `users/${user.uid}/cart/${productId}`);
      const interactionsRef = collection(firestore, 'user_interactions');

      // Run a transaction to safely update the quantity
      await runTransaction(firestore, async (transaction) => {
        const cartItemDoc = await transaction.get(cartItemRef);
        if (!cartItemDoc.exists()) {
          transaction.set(cartItemRef, { productId, quantity: 1, addedAt: serverTimestamp() });
        } else {
          const newQuantity = cartItemDoc.data().quantity + 1;
          transaction.update(cartItemRef, { quantity: newQuantity });
        }
      });
      
      // Log the 'add_to_cart' interaction (non-blocking)
      addDocumentNonBlocking(interactionsRef, {
        userId: user.uid,
        productId: productId,
        interactionType: 'add_to_cart',
        timestamp: serverTimestamp(),
      });

      toast({
        title: 'Added to Cart!',
        description: 'The item has been successfully added to your cart.',
      });
    } catch (error) {
      console.error('Error adding to cart:', error);
      toast({
        variant: 'destructive',
        title: 'Uh oh! Something went wrong.',
        description: 'Could not add item to cart. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Button size="lg" className="w-full md:w-auto" onClick={handleAddToCart} disabled={isLoading}>
      {isLoading ? (
        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
      ) : (
        <ShoppingCart className="mr-2 h-5 w-5" />
      )}
      Add to Cart
    </Button>
  );
};

export default AddToCartButton;
