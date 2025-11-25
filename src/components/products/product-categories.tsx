'use client';

import {
  BookOpen,
  Car,
  Shirt,
  Gamepad2,
  Home,
  HeartPulse,
  Tv,
  Bike,
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import Link from 'next/link';

const categoryIcons = {
  Electronics: <Tv className="w-8 h-8" />,
  Apparel: <Shirt className="w-8 h-8" />,
  'Home Goods': <Home className="w-8 h-8" />,
  Books: <BookOpen className="w-8 h-8" />,
  'Sports & Outdoors': <Bike className="w-8 h-8" />,
  'Beauty & Health': <HeartPulse className="w-8 h-8" />,
  'Toys & Games': <Gamepad2 className="w-8 h-8" />,
  Automotive: <Car className="w-8 h-8" />,
};

type ProductCategoryProps = {
  name: string;
  productCount: number;
};

const ProductCategoryCard = ({ name, productCount }: ProductCategoryProps) => {
  const icon =
    categoryIcons[name as keyof typeof categoryIcons] || (
      <Gamepad2 className="w-8 h-8" />
    );

  return (
    <Link href="#" className="group">
      <Card className="flex flex-col items-center justify-center p-6 text-center transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1 h-full bg-card/50 hover:bg-card">
        <div className="text-primary mb-3">{icon}</div>
        <h3 className="font-bold text-lg text-foreground">{name}</h3>
        <p className="text-sm text-muted-foreground">{productCount} products</p>
      </Card>
    </Link>
  );
};

type ProductCategoriesProps = {
  categories: { name: string; count: number }[];
};

const ProductCategories = ({ categories }: ProductCategoriesProps) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
      {categories.map((category) => (
        <ProductCategoryCard
          key={category.name}
          name={category.name}
          productCount={category.count}
        />
      ))}
    </div>
  );
};

export default ProductCategories;
