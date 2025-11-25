import { PlaceHolderImages, type ImagePlaceholder } from './placeholder-images';

export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  rating: number;
  tags: string[];
  reviews: number;
  description: string;
  image: ImagePlaceholder;
};

const productsData: Omit<Product, 'image'>[] = [
  {
    id: 'prod_1',
    name: 'AuraSound Wireless Headphones',
    category: 'Electronics',
    price: 199.99,
    rating: 4.8,
    tags: ['audio', 'wireless', 'noise-cancelling'],
    reviews: 1245,
    description: 'Immerse yourself in pure audio bliss with AuraSound. Featuring active noise-cancellation, a 40-hour battery life, and crystal-clear microphone quality.',
  },
  {
    id: 'prod_2',
    name: 'CloudStride Running Shoes',
    category: 'Apparel',
    price: 129.50,
    rating: 4.6,
    tags: ['footwear', 'sports', 'running'],
    reviews: 876,
    description: 'Feel like you\'re running on clouds with CloudStride. Engineered for maximum comfort and performance, these shoes are perfect for both casual jogs and marathon training.',
  },
  {
    id: 'prod_3',
    name: 'ChronoTrack Smartwatch',
    category: 'Electronics',
    price: 249.00,
    rating: 4.7,
    tags: ['wearable', 'tech', 'fitness'],
    reviews: 932,
    description: 'Stay connected and track your fitness goals with the ChronoTrack Smartwatch. It features a vibrant AMOLED display, heart rate monitoring, and seamless smartphone integration.',
  },
  {
    id: 'prod_4',
    name: 'Urban Voyager Denim Jacket',
    category: 'Apparel',
    price: 89.99,
    rating: 4.5,
    tags: ['outerwear', 'fashion', 'denim'],
    reviews: 543,
    description: 'A timeless classic reimagined. The Urban Voyager jacket is made from premium stretch denim, offering a perfect blend of style and comfort for any occasion.',
  },
  {
    id: 'prod_5',
    name: 'MorningBrew Coffee Maker',
    category: 'Home Goods',
    price: 75.00,
    rating: 4.4,
    tags: ['kitchen', 'appliance', 'coffee'],
    reviews: 689,
    description: 'Start your day right with the MorningBrew. This programmable coffee maker delivers a perfectly brewed pot every time, with a sleek design that complements any kitchen.',
  },
  {
    id: 'prod_6',
    name: 'The Last Horizon',
    category: 'Books',
    price: 15.99,
    rating: 4.9,
    tags: ['sci-fi', 'novel', 'bestseller'],
    reviews: 2310,
    description: 'From award-winning author Eva Rostova, The Last Horizon is a gripping tale of exploration and survival at the edge of the known universe.',
  },
  {
    id: 'prod_7',
    name: 'Zenith Pro Laptop',
    category: 'Electronics',
    price: 1399.00,
    rating: 4.8,
    tags: ['computer', 'tech', 'productivity'],
    reviews: 712,
    description: 'Unleash your creativity with the Zenith Pro. Packed with a powerful M3 chip, a stunning liquid retina display, and all-day battery life, it\'s the ultimate tool for professionals.',
  },
  {
    id: 'prod_8',
    name: 'ErgoComfort Office Chair',
    category: 'Home Goods',
    price: 349.99,
    rating: 4.7,
    tags: ['furniture', 'office', 'ergonomic'],
    reviews: 450,
    description: 'Experience unparalleled comfort during your workday. The ErgoComfort chair offers fully adjustable lumbar support, armrests, and a breathable mesh back.',
  },
  {
    id: 'prod_9',
    name: 'SkyHawk 4K Drone',
    category: 'Electronics',
    price: 499.00,
    rating: 4.6,
    tags: ['camera', 'drone', '4k'],
    reviews: 321,
    description: 'Capture breathtaking aerial footage with the SkyHawk drone. It features a 4K HDR camera, 30 minutes of flight time, and intelligent flight modes.',
  },
  {
    id: 'prod_10',
    name: 'Nomad Leather Backpack',
    category: 'Apparel',
    price: 179.00,
    rating: 4.8,
    tags: ['bag', 'travel', 'leather'],
    reviews: 621,
    description: 'Travel in style with the Nomad backpack. Crafted from full-grain leather, it features a padded laptop compartment and multiple pockets for organization.',
  },
  {
    id: 'prod_11',
    name: 'Solis Yoga Mat',
    category: 'Home Goods',
    price: 45.50,
    rating: 4.5,
    tags: ['fitness', 'yoga', 'eco-friendly'],
    reviews: 499,
    description: 'Find your flow on the Solis yoga mat. Made from sustainable, non-slip materials, it provides the perfect grip and cushioning for your practice.',
  },
  {
    id: 'prod_12',
    name: 'Veridia Indoor Plant',
    category: 'Home Goods',
    price: 29.99,
    rating: 4.7,
    tags: ['decor', 'plant', 'home'],
    reviews: 301,
    description: 'Bring a touch of nature indoors with Veridia. This low-maintenance snake plant not only looks beautiful but also helps purify the air in your home.',
  },
];

const imageMap = new Map(PlaceHolderImages.map(img => [img.id, img]));

export const products: Product[] = productsData.map(product => ({
  ...product,
  image: imageMap.get(product.id)!,
}));

export const getProducts = async (): Promise<Product[]> => {
  // In a real app, this would fetch from a database.
  return Promise.resolve(products);
};

export const getProductById = async (id: string): Promise<Product | undefined> => {
  // In a real app, this would fetch from a database.
  return Promise.resolve(products.find(p => p.id === id));
};
