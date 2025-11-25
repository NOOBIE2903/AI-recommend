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
  Sparkles,
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

const categoryIcons = {
  All: <Sparkles className="w-8 h-8" />,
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
  isSelected: boolean;
  onSelect: () => void;
};

const ProductCategoryCard = ({ name, productCount, isSelected, onSelect }: ProductCategoryProps) => {
  const icon =
    categoryIcons[name as keyof typeof categoryIcons] || (
      <Gamepad2 className="w-8 h-8" />
    );

  return (
    <button onClick={onSelect} className="group w-full h-full text-left">
      <Card 
        className={cn(
            "flex flex-col items-center justify-center p-6 text-center transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1 h-full bg-card/50 hover:bg-card",
            isSelected && "ring-2 ring-primary shadow-lg bg-card"
        )}
      >
        <div className={cn("mb-3", isSelected ? "text-primary" : "text-muted-foreground group-hover:text-primary")}>{icon}</div>
        <h3 className="font-bold text-lg text-foreground">{name}</h3>
        <p className="text-sm text-muted-foreground">{productCount} products</p>
      </Card>
    </button>
  );
};

type ProductCategoriesProps = {
  categories: { name: string; count: number }[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
};

const ProductCategories = ({ categories, selectedCategory, onSelectCategory }: ProductCategoriesProps) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-9 gap-4">
      {categories.map((category) => (
        <ProductCategoryCard
          key={category.name}
          name={category.name}
          productCount={category.count}
          isSelected={category.name === selectedCategory}
          onSelect={() => onSelectCategory(category.name)}
        />
      ))}
    </div>
  );
};

export default ProductCategories;
