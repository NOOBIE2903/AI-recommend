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
  { id: 'prod_13', name: 'Precision Pro Gaming Mouse', category: 'Electronics', price: 59.99, rating: 4.7, tags: ['gaming', 'esports', 'rgb'], reviews: 580, description: 'Gain a competitive edge with the Precision Pro Gaming Mouse, featuring a high-precision sensor and customizable RGB lighting.' },
  { id: 'prod_14', name: 'TypeMaster Mechanical Keyboard', category: 'Electronics', price: 119.99, rating: 4.8, tags: ['typing', 'mechanical', 'office'], reviews: 750, description: 'Enjoy a superior typing experience with tactile mechanical switches and a durable aluminum frame.' },
  { id: 'prod_15', name: 'SoundWave Portable Speaker', category: 'Electronics', price: 89.99, rating: 4.6, tags: ['audio', 'bluetooth', 'portable'], reviews: 920, description: 'Take your music anywhere with this compact yet powerful Bluetooth speaker, offering 12 hours of playtime.' },
  { id: 'prod_16', name: 'CineBeam Mini Projector', category: 'Electronics', price: 299.99, rating: 4.5, tags: ['home theater', 'portable', 'entertainment'], reviews: 430, description: 'Turn any room into a home theater with this portable projector, supporting 1080p resolution and multiple inputs.' },
  { id: 'prod_17', name: 'XtremeView Action Camera', category: 'Electronics', price: 199.99, rating: 4.7, tags: ['video', 'sports', 'waterproof'], reviews: 610, description: 'Capture all your adventures in stunning 4K. Waterproof up to 30 meters and built to withstand the elements.' },
  { id: 'prod_18', name: 'Digital Scribe E-Reader', category: 'Electronics', price: 129.99, rating: 4.9, tags: ['reading', 'e-ink', 'portable'], reviews: 1150, description: 'Carry your entire library in one lightweight device. The glare-free E-ink display reads just like paper.' },
  { id: 'prod_19', name: 'Aether Graphic Hoodie', category: 'Apparel', price: 69.99, rating: 4.6, tags: ['streetwear', 'hoodie', 'fashion'], reviews: 480, description: 'Stay warm and stylish with this soft fleece-lined hoodie featuring a unique, artistic graphic print.' },
  { id: 'prod_20', name: 'Breezy Linen Shirt', category: 'Apparel', price: 49.99, rating: 4.7, tags: ['summer', 'casual', 'breathable'], reviews: 650, description: 'Perfect for warm weather, this shirt is made from 100% breathable linen for ultimate comfort.' },
  { id: 'prod_21', name: 'Trailblazer Leather Boots', category: 'Apparel', price: 159.99, rating: 4.8, tags: ['boots', 'leather', 'durable'], reviews: 710, description: 'Handcrafted from genuine leather, these boots are built to last and provide all-day comfort and support.' },
  { id: 'prod_22', name: 'Everyday Chino Pants', category: 'Apparel', price: 59.99, rating: 4.5, tags: ['pants', 'casual', 'versatile'], reviews: 880, description: 'A wardrobe essential. These chinos offer a modern fit and are made from a comfortable cotton-stretch blend.' },
  { id: 'prod_23', name: 'Cozy Knit Wool Scarf', category: 'Apparel', price: 39.99, rating: 4.9, tags: ['winter', 'accessory', 'warm'], reviews: 530, description: 'Wrap yourself in warmth with this luxuriously soft scarf made from 100% merino wool.' },
  { id: 'prod_24', name: 'Artisan Canvas Tote', category: 'Apparel', price: 34.99, rating: 4.7, tags: ['bag', 'tote', 'eco-friendly'], reviews: 410, description: 'Durable, spacious, and stylish, this canvas tote is perfect for groceries, books, or a day at the beach.' },
  { id: 'prod_25', name: 'CrispCook Air Fryer', category: 'Home Goods', price: 99.99, rating: 4.8, tags: ['kitchen', 'cooking', 'healthy'], reviews: 1500, description: 'Enjoy your favorite fried foods with less oil. The CrispCook Air Fryer makes cooking fast, easy, and healthy.' },
  { id: 'prod_26', name: 'BakeRight Stand Mixer', category: 'Home Goods', price: 279.99, rating: 4.9, tags: ['baking', 'kitchen', 'appliance'], reviews: 850, description: 'The ultimate tool for any baker. This powerful stand mixer can handle everything from bread dough to delicate meringues.' },
  { id: 'prod_27', name: 'Serenity Scented Candle', category: 'Home Goods', price: 24.99, rating: 4.7, tags: ['decor', 'fragrance', 'relax'], reviews: 980, description: 'Create a calming atmosphere with notes of lavender and chamomile. Made with natural soy wax for a clean burn.' },
  { id: 'prod_28', name: 'Abstract Horizon Wall Art', category: 'Home Goods', price: 149.99, rating: 4.6, tags: ['decor', 'art', 'modern'], reviews: 320, description: 'Add a touch of modern elegance to your home with this stunning abstract canvas print.' },
  { id: 'prod_29', name: 'SnuggleSoft Throw Blanket', category: 'Home Goods', price: 59.99, rating: 4.9, tags: ['decor', 'blanket', 'cozy'], reviews: 1100, description: 'Incredibly soft and plush, this throw blanket is perfect for cozying up on the couch on a chilly evening.' },
  { id: 'prod_30', name: 'CleanSweep Robot Vacuum', category: 'Home Goods', price: 399.99, rating: 4.7, tags: ['cleaning', 'smart home', 'automated'], reviews: 680, description: 'Keep your floors spotless with minimal effort. The CleanSweep features smart navigation and self-charging capabilities.' },
  { id: 'prod_31', name: 'Chronicles of Eldoria', category: 'Books', price: 18.99, rating: 4.8, tags: ['fantasy', 'epic', 'series'], reviews: 1800, description: 'Dive into a world of magic, dragons, and adventure in the first installment of this epic fantasy series.' },
  { id: 'prod_32', name: 'The Global Kitchen Cookbook', category: 'Books', price: 29.99, rating: 4.9, tags: ['cooking', 'recipes', 'international'], reviews: 950, description: 'Explore flavors from around the world with over 100 authentic recipes for the home cook.' },
  { id: 'prod_33', name: 'Innovator\'s Journey: A Biography', category: 'Books', price: 22.50, rating: 4.7, tags: ['biography', 'non-fiction', 'inspirational'], reviews: 700, description: 'The inspiring story of a tech visionary who changed the world, from garage startup to global icon.' },
  { id: 'prod_34', name: 'Whispers of the Dawn: A Poetry Collection', category: 'Books', price: 14.99, rating: 4.6, tags: ['poetry', 'contemporary', 'literature'], reviews: 450, description: 'A moving collection of poems exploring themes of love, loss, and the beauty of the natural world.' },
  { id: 'prod_35', name: 'Cybernetic City Graphic Novel', category: 'Books', price: 24.99, rating: 4.8, tags: ['graphic novel', 'sci-fi', 'dystopian'], reviews: 620, description: 'In a neon-drenched metropolis, a detective uncovers a conspiracy that could shake the city to its core.' },
  { id: 'prod_36', name: 'The Silent Witness: A Mystery Thriller', category: 'Books', price: 16.99, rating: 4.7, tags: ['mystery', 'thriller', 'suspense'], reviews: 1300, description: 'A detective must solve a locked-room mystery where the only witness cannot speak. A true page-turner.' },
  { id: 'prod_37', name: 'Pro-Court Basketball', category: 'Sports & Outdoors', price: 29.99, rating: 4.8, tags: ['sports', 'basketball', 'outdoor'], reviews: 800, description: 'Official size and weight basketball with a durable composite cover for indoor and outdoor play.' },
  { id: 'prod_38', name: 'Summit Explorer 4-Person Tent', category: 'Sports & Outdoors', price: 179.99, rating: 4.7, tags: ['camping', 'outdoor', 'tent'], reviews: 550, description: 'Spacious and easy to set up, this tent is perfect for family camping trips. Features weather-resistant materials.' },
  { id: 'prod_39', name: 'RiverGlide Inflatable Kayak', category: 'Sports & Outdoors', price: 349.99, rating: 4.6, tags: ['kayaking', 'water sports', 'inflatable'], reviews: 380, description: 'Explore calm rivers and lakes with this durable and portable inflatable kayak. Includes paddle and pump.' },
  { id: 'prod_40', name: 'RidgeRunner Hiking Boots', category: 'Sports & Outdoors', price: 139.99, rating: 4.9, tags: ['hiking', 'footwear', 'waterproof'], reviews: 920, description: 'Conquer any trail with these waterproof hiking boots, offering excellent ankle support and superior traction.' },
  { id: 'prod_41', name: 'Velocity Hybrid Bicycle', category: 'Sports & Outdoors', price: 499.99, rating: 4.7, tags: ['cycling', 'bike', 'commuter'], reviews: 610, description: 'The perfect blend of a road bike\'s speed and a mountain bike\'s comfort. Ideal for commuting and fitness rides.' },
  { id: 'prod_42', name: 'AnglerPro Fishing Rod Combo', category: 'Sports & Outdoors', price: 89.99, rating: 4.5, tags: ['fishing', 'outdoor', 'recreation'], reviews: 470, description: 'A complete rod and reel combo that\'s perfect for both beginners and experienced anglers.' },
  { id: 'prod_43', name: 'PureGlow Vitamin C Serum', category: 'Beauty & Health', price: 35.00, rating: 4.8, tags: ['skincare', 'serum', 'anti-aging'], reviews: 1200, description: 'Brighten your complexion and reduce fine lines with this potent Vitamin C and Hyaluronic Acid serum.' },
  { id: 'prod_44', name: 'HydraBoost Daily Moisturizer', category: 'Beauty & Health', price: 28.00, rating: 4.7, tags: ['skincare', 'moisturizer', 'hydrating'], reviews: 1100, description: 'A lightweight, non-greasy moisturizer that provides all-day hydration for soft, supple skin.' },
  { id: 'prod_45', name: 'SonicClean Electric Toothbrush', category: 'Beauty & Health', price: 79.99, rating: 4.9, tags: ['oral care', 'toothbrush', 'electric'], reviews: 1500, description: 'Achieve a dentist-clean feeling every day. Removes up to 10x more plaque than a manual toothbrush.' },
  { id: 'prod_46', name: 'SunShield Broad Spectrum SPF 50', category: 'Beauty & Health', price: 22.00, rating: 4.8, tags: ['skincare', 'sunscreen', 'protection'], reviews: 950, description: 'Protect your skin from harmful UVA/UVB rays with this lightweight, non-greasy sunscreen.' },
  { id: 'prod_47', name: 'WheyStrong Protein Powder', category: 'Beauty & Health', price: 45.00, rating: 4.7, tags: ['fitness', 'supplement', 'protein'], reviews: 850, description: 'Support muscle growth and recovery with 25g of high-quality whey protein per serving. Tastes great, mixes easily.' },
  { id: 'prod_48', name: 'Calming Lavender Essential Oil', category: 'Beauty & Health', price: 12.99, rating: 4.9, tags: ['aromatherapy', 'essential oil', 'relax'], reviews: 1300, description: '100% pure lavender essential oil to promote relaxation and restful sleep. Perfect for diffusers.' },
  { id: 'prod_49', name: 'Kingdoms of Candor Board Game', category: 'Toys & Games', price: 49.99, rating: 4.8, tags: ['board game', 'strategy', 'family game'], reviews: 520, description: 'A strategy board game of resource management and diplomacy for 2-4 players. Fun for the whole family.' },
  { id: 'prod_50', name: 'Artisan Collection 1000-Piece Jigsaw Puzzle', category: 'Toys & Games', price: 19.99, rating: 4.7, tags: ['puzzle', 'jigsaw', 'hobby'], reviews: 680, description: 'Challenge yourself with this beautifully illustrated 1000-piece puzzle. Made from high-quality recycled materials.' },
  { id: 'prod_51', name: 'Galaxy Guardian Action Figure', category: 'Toys & Games', price: 14.99, rating: 4.6, tags: ['toy', 'action figure', 'collectible'], reviews: 410, description: 'Highly detailed and articulated 6-inch action figure from the hit animated series.' },
  { id: 'prod_52', name: 'Creative Blox Building Set', category: 'Toys & Games', price: 39.99, rating: 4.9, tags: ['toy', 'building blocks', 'stem'], reviews: 750, description: 'Unleash creativity with this 500-piece building block set. Compatible with major brands.' },
  { id: 'prod_53', name: 'Velocity RC Stunt Car', category: 'Toys & Games', price: 59.99, rating: 4.5, tags: ['toy', 'rc car', 'remote control'], reviews: 490, description: 'Performs amazing flips, spins, and wheelies. A durable and exciting remote control car for all ages.' },
  { id: 'prod_54', name: 'CuddleCub Teddy Bear', category: 'Toys & Games', price: 24.99, rating: 4.9, tags: ['toy', 'plush', 'teddy bear'], reviews: 900, description: 'An irresistibly soft and cuddly classic teddy bear, ready for a lifetime of hugs.' },
  { id: 'prod_55', name: 'GlossGuard Carnauba Car Wax', category: 'Automotive', price: 22.99, rating: 4.7, tags: ['car care', 'wax', 'detailing'], reviews: 560, description: 'Achieve a deep, wet-look shine and durable protection with this premium carnauba wax.' },
  { id: 'prod_56', name: 'AirPro Portable Tire Inflator', category: 'Automotive', price: 49.99, rating: 4.8, tags: ['car care', 'tool', 'safety'], reviews: 710, description: 'A compact and powerful air compressor to inflate your tires anywhere. Features an auto-shutoff digital gauge.' },
  { id: 'prod_57', name: 'DriveView 1080p Dash Cam', category: 'Automotive', price: 79.99, rating: 4.6, tags: ['car tech', 'dash cam', 'safety'], reviews: 630, description: 'Record your drives in crisp 1080p. Features a wide-angle lens, loop recording, and G-sensor for incident detection.' },
  { id: 'prod_58',
    name: 'GripTight Universal Car Phone Mount',
    category: 'Automotive',
    price: 19.99,
    rating: 4.5,
    tags: ['car accessory', 'phone mount', 'hands-free'],
    reviews: 1200,
    description: 'Securely holds your smartphone for easy navigation and hands-free calls. Fits most air vents.'
  },
  { id: 'prod_59',
    name: 'ComfortLuxe Car Seat Covers',
    category: 'Automotive',
    price: 99.99,
    rating: 4.4,
    tags: ['car interior', 'seat cover', 'protection'],
    reviews: 450,
    description: 'Protect and upgrade your car\'s interior with these stylish and comfortable faux leather seat covers.'
  },
  { id: 'prod_60',
    name: 'PowerUp Portable Jump Starter',
    category: 'Automotive',
    price: 89.99,
    rating: 4.9,
    tags: ['car safety', 'battery', 'emergency'],
    reviews: 820,
    description: 'Never get stranded with a dead battery again. This compact jump starter can also charge your mobile devices.'
  }
];

const imageMap = new Map(PlaceHolderImages.map(img => [img.id, img]));

export const products: Product[] = productsData.map(product => {
  const image = imageMap.get(product.id);
  if (!image) {
    console.warn(`No image found for product ID: ${product.id}`);
    return {
      ...product,
      image: {
        id: product.id,
        imageUrl: 'https://placehold.co/600x400/EEE/31343C',
        imageHint: 'placeholder image'
      }
    };
  }
  return { ...product, image };
});

export const getProducts = async (): Promise<Product[]> => {
  // In a real app, this would fetch from a database.
  return Promise.resolve(products);
};

export const getProductById = async (id: string): Promise<Product | undefined> => {
  // In a real app, this would fetch from a database.
  return Promise.resolve(products.find(p => p.id === id));
};
