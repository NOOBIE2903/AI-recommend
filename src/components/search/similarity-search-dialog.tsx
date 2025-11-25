'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Camera, Loader2, Search, Upload, X } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { similaritySearchFromImage } from '@/ai/flows/similarity-search-from-image';
import ProductList from '../products/product-list';
import { getProductById, type Product } from '@/lib/products';

const formSchema = z.object({
  image: z
    .any()
    .refine((files) => files?.length === 1, 'An image is required.')
    .refine((files) => files?.[0]?.type.startsWith('image/'), 'Only image files are accepted.')
    .refine((files) => files?.[0]?.size <= 4 * 1024 * 1024, 'Image size must be less than 4MB.'),
});

const SimilaritySearchDialog = () => {
  const [open, setOpen] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [similarProducts, setSimilarProducts] = useState<Product[]>([]);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
      setSimilarProducts([]);
    }
  };

  const resetForm = () => {
    form.reset();
    setImagePreview(null);
    setSimilarProducts([]);
    setIsLoading(false);
  };
  
  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    const file = data.image[0];
    if (!file) return;

    setIsLoading(true);
    setSimilarProducts([]);

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      try {
        const base64DataUri = reader.result as string;
        const result = await similaritySearchFromImage({ photoDataUri: base64DataUri });
        
        if (result.productRecommendations && result.productRecommendations.length > 0) {
            const foundProducts = (await Promise.all(
                result.productRecommendations.map(id => getProductById(id))
            )).filter((p): p is Product => p !== undefined);

            setSimilarProducts(foundProducts);
        } else {
            toast({
              title: 'No similar products found.',
              description: 'Try a different image for better results.',
            });
        }
      } catch (error) {
        console.error('Similarity search failed:', error);
        toast({
          variant: 'destructive',
          title: 'Uh oh! Something went wrong.',
          description: 'There was a problem with the similarity search.',
        });
      } finally {
        setIsLoading(false);
      }
    };
  };

  return (
    <Dialog open={open} onOpenChange={(isOpen) => {
        setOpen(isOpen);
        if (!isOpen) {
            resetForm();
        }
    }}>
      <DialogTrigger asChild>
        <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
          <Camera className="mr-2 h-5 w-5" />
          Search by Image
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] md:max-w-[800px]">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl">Visual Search</DialogTitle>
          <DialogDescription>
            Upload an image to find visually similar products in our catalog.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div className="flex items-center justify-center w-full">
            <label
              htmlFor="dropzone-file"
              className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer bg-card hover:bg-secondary transition-colors"
            >
              {imagePreview ? (
                <div className="relative w-full h-full">
                  <Image src={imagePreview} alt="Image preview" layout="fill" objectFit="contain" className="rounded-lg p-2"/>
                  <Button
                    type="button"
                    variant="destructive"
                    size="icon"
                    className="absolute top-2 right-2 h-6 w-6"
                    onClick={(e) => {
                      e.preventDefault();
                      resetForm();
                    }}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <Upload className="w-8 h-8 mb-4 text-muted-foreground" />
                  <p className="mb-2 text-sm text-muted-foreground">
                    <span className="font-semibold">Click to upload</span> or drag and drop
                  </p>
                  <p className="text-xs text-muted-foreground">SVG, PNG, JPG or GIF (MAX. 4MB)</p>
                </div>
              )}
              <Input 
                id="dropzone-file" 
                type="file" 
                className="hidden" 
                accept="image/*"
                {...form.register('image')}
                onChange={handleFileChange}
              />
            </label>
          </div>
          {form.formState.errors.image && (
            <p className="text-sm font-medium text-destructive">{String(form.formState.errors.image.message)}</p>
          )}

          <Button type="submit" className="w-full" disabled={isLoading || !imagePreview}>
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Search className="mr-2 h-4 w-4" />
            )}
            Find Similar Products
          </Button>
        </form>
        {similarProducts.length > 0 && (
          <div className="mt-6">
            <h3 className="text-lg font-bold font-headline mb-4">Similar Products Found</h3>
            <div className="max-h-[400px] overflow-y-auto pr-2">
              <ProductList products={similarProducts} />
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default SimilaritySearchDialog;
