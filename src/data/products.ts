// Mock product data for The GF Enterprise storefront
// This serves as the data layer until the database is connected

export interface ProductVariant {
  id: string;
  sku: string;
  name: string;
  color: string;
  size: string;
  price: number;
  compareAtPrice?: number;
  stock: number;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  brand: string;
  category: string;
  categorySlug: string;
  tags: string[];
  isFeatured: boolean;
  isNew: boolean;
  images: string[];
  variants: ProductVariant[];
  rating: number;
  reviewCount: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  productCount: number;
}

export const categories: Category[] = [
  {
    id: "cat-1",
    name: "Men's Collection",
    slug: "mens",
    description: "Elevate your wardrobe with our curated men's collection",
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=600&h=800&fit=crop",
    productCount: 48,
  },
  {
    id: "cat-2",
    name: "Women's Collection",
    slug: "womens",
    description: "Discover the latest trends in women's fashion",
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=600&h=800&fit=crop",
    productCount: 62,
  },
  {
    id: "cat-3",
    name: "Accessories",
    slug: "accessories",
    description: "Complete your look with premium accessories",
    image: "https://images.unsplash.com/photo-1611923134239-b9be5816e23c?w=600&h=800&fit=crop",
    productCount: 35,
  },
  {
    id: "cat-4",
    name: "Footwear",
    slug: "footwear",
    description: "Step out in style with our footwear range",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=800&fit=crop",
    productCount: 28,
  },
];

export const products: Product[] = [
  {
    id: "prod-1",
    name: "Premium Cotton Oxford Shirt",
    slug: "premium-cotton-oxford-shirt",
    description:
      "Crafted from the finest Egyptian cotton, this Oxford shirt combines classic styling with modern comfort. Features a button-down collar, chest pocket, and a relaxed yet tailored fit that transitions effortlessly from office to evening.",
    brand: "GF Essentials",
    category: "Men's Collection",
    categorySlug: "mens",
    tags: ["cotton", "formal", "bestseller"],
    isFeatured: true,
    isNew: false,
    images: [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600&h=800&fit=crop",
    ],
    variants: [
      { id: "v1-1", sku: "GFE-OXF-WHT-S", name: "White / S", color: "White", size: "S", price: 2499, compareAtPrice: 3499, stock: 24 },
      { id: "v1-2", sku: "GFE-OXF-WHT-M", name: "White / M", color: "White", size: "M", price: 2499, compareAtPrice: 3499, stock: 38 },
      { id: "v1-3", sku: "GFE-OXF-WHT-L", name: "White / L", color: "White", size: "L", price: 2499, compareAtPrice: 3499, stock: 15 },
      { id: "v1-4", sku: "GFE-OXF-BLU-M", name: "Sky Blue / M", color: "Sky Blue", size: "M", price: 2499, compareAtPrice: 3499, stock: 20 },
      { id: "v1-5", sku: "GFE-OXF-BLU-L", name: "Sky Blue / L", color: "Sky Blue", size: "L", price: 2499, compareAtPrice: 3499, stock: 12 },
    ],
    rating: 4.6,
    reviewCount: 128,
  },
  {
    id: "prod-2",
    name: "Silk Blend Wrap Dress",
    slug: "silk-blend-wrap-dress",
    description:
      "A timeless wrap dress in luxurious silk blend that drapes beautifully. The adjustable waist tie creates a flattering silhouette, while the midi length adds elegance for any occasion.",
    brand: "GF Luxe",
    category: "Women's Collection",
    categorySlug: "womens",
    tags: ["silk", "evening", "elegant"],
    isFeatured: true,
    isNew: true,
    images: [
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&h=800&fit=crop",
    ],
    variants: [
      { id: "v2-1", sku: "GFE-WRP-BLK-XS", name: "Black / XS", color: "Black", size: "XS", price: 4999, compareAtPrice: 6999, stock: 8 },
      { id: "v2-2", sku: "GFE-WRP-BLK-S", name: "Black / S", color: "Black", size: "S", price: 4999, compareAtPrice: 6999, stock: 14 },
      { id: "v2-3", sku: "GFE-WRP-BLK-M", name: "Black / M", color: "Black", size: "M", price: 4999, compareAtPrice: 6999, stock: 22 },
      { id: "v2-4", sku: "GFE-WRP-BRG-S", name: "Burgundy / S", color: "Burgundy", size: "S", price: 4999, compareAtPrice: 6999, stock: 10 },
      { id: "v2-5", sku: "GFE-WRP-BRG-M", name: "Burgundy / M", color: "Burgundy", size: "M", price: 4999, compareAtPrice: 6999, stock: 6 },
    ],
    rating: 4.8,
    reviewCount: 89,
  },
  {
    id: "prod-3",
    name: "Relaxed Fit Denim Jacket",
    slug: "relaxed-fit-denim-jacket",
    description:
      "A wardrobe essential. This relaxed-fit denim jacket features a classic wash, brass-tone buttons, and multiple pockets. Layer it over anything for effortless cool.",
    brand: "GF Street",
    category: "Men's Collection",
    categorySlug: "mens",
    tags: ["denim", "casual", "streetwear"],
    isFeatured: true,
    isNew: false,
    images: [
      "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=600&h=800&fit=crop",
    ],
    variants: [
      { id: "v3-1", sku: "GFE-DNM-IND-M", name: "Indigo / M", color: "Indigo", size: "M", price: 3999, stock: 18 },
      { id: "v3-2", sku: "GFE-DNM-IND-L", name: "Indigo / L", color: "Indigo", size: "L", price: 3999, stock: 25 },
      { id: "v3-3", sku: "GFE-DNM-IND-XL", name: "Indigo / XL", color: "Indigo", size: "XL", price: 3999, stock: 12 },
      { id: "v3-4", sku: "GFE-DNM-LGH-M", name: "Light Wash / M", color: "Light Wash", size: "M", price: 3999, stock: 9 },
      { id: "v3-5", sku: "GFE-DNM-LGH-L", name: "Light Wash / L", color: "Light Wash", size: "L", price: 3999, stock: 14 },
    ],
    rating: 4.5,
    reviewCount: 67,
  },
  {
    id: "prod-4",
    name: "Cashmere Blend Turtleneck",
    slug: "cashmere-blend-turtleneck",
    description:
      "Wrap yourself in luxury with this cashmere-blend turtleneck. Incredibly soft and warm, with a refined fit that layers beautifully under blazers or stands perfectly on its own.",
    brand: "GF Luxe",
    category: "Women's Collection",
    categorySlug: "womens",
    tags: ["cashmere", "winter", "premium"],
    isFeatured: true,
    isNew: true,
    images: [
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1434389677669-e08b4cda3a0a?w=600&h=800&fit=crop",
    ],
    variants: [
      { id: "v4-1", sku: "GFE-CSH-CRM-S", name: "Cream / S", color: "Cream", size: "S", price: 5499, compareAtPrice: 7499, stock: 11 },
      { id: "v4-2", sku: "GFE-CSH-CRM-M", name: "Cream / M", color: "Cream", size: "M", price: 5499, compareAtPrice: 7499, stock: 16 },
      { id: "v4-3", sku: "GFE-CSH-CHR-S", name: "Charcoal / S", color: "Charcoal", size: "S", price: 5499, compareAtPrice: 7499, stock: 8 },
      { id: "v4-4", sku: "GFE-CSH-CHR-M", name: "Charcoal / M", color: "Charcoal", size: "M", price: 5499, compareAtPrice: 7499, stock: 20 },
    ],
    rating: 4.9,
    reviewCount: 45,
  },
  {
    id: "prod-5",
    name: "Leather Crossbody Bag",
    slug: "leather-crossbody-bag",
    description:
      "Handcrafted from genuine full-grain leather, this crossbody bag features adjustable strap, zip closure, and multiple compartments. The perfect everyday companion.",
    brand: "GF Accessories",
    category: "Accessories",
    categorySlug: "accessories",
    tags: ["leather", "bags", "everyday"],
    isFeatured: true,
    isNew: false,
    images: [
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&h=800&fit=crop",
    ],
    variants: [
      { id: "v5-1", sku: "GFE-BAG-TAN-OS", name: "Tan / One Size", color: "Tan", size: "One Size", price: 3299, compareAtPrice: 4499, stock: 30 },
      { id: "v5-2", sku: "GFE-BAG-BLK-OS", name: "Black / One Size", color: "Black", size: "One Size", price: 3299, compareAtPrice: 4499, stock: 22 },
      { id: "v5-3", sku: "GFE-BAG-OLV-OS", name: "Olive / One Size", color: "Olive", size: "One Size", price: 3299, compareAtPrice: 4499, stock: 15 },
    ],
    rating: 4.7,
    reviewCount: 93,
  },
  {
    id: "prod-6",
    name: "Slim Fit Chino Pants",
    slug: "slim-fit-chino-pants",
    description:
      "These versatile slim-fit chinos are made from stretch cotton twill for all-day comfort. Clean lines and a modern cut make them perfect for work or weekend.",
    brand: "GF Essentials",
    category: "Men's Collection",
    categorySlug: "mens",
    tags: ["cotton", "casual", "office"],
    isFeatured: false,
    isNew: false,
    images: [
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&h=800&fit=crop",
    ],
    variants: [
      { id: "v6-1", sku: "GFE-CHN-KHK-30", name: "Khaki / 30", color: "Khaki", size: "30", price: 1999, stock: 35 },
      { id: "v6-2", sku: "GFE-CHN-KHK-32", name: "Khaki / 32", color: "Khaki", size: "32", price: 1999, stock: 42 },
      { id: "v6-3", sku: "GFE-CHN-NVY-30", name: "Navy / 30", color: "Navy", size: "30", price: 1999, stock: 28 },
      { id: "v6-4", sku: "GFE-CHN-NVY-32", name: "Navy / 32", color: "Navy", size: "32", price: 1999, stock: 31 },
      { id: "v6-5", sku: "GFE-CHN-OLV-32", name: "Olive / 32", color: "Olive", size: "32", price: 1999, stock: 19 },
    ],
    rating: 4.4,
    reviewCount: 156,
  },
  {
    id: "prod-7",
    name: "Floral Print Maxi Skirt",
    slug: "floral-print-maxi-skirt",
    description:
      "Flow through the season in this stunning floral maxi skirt. Made from lightweight georgette with an elastic waistband and graceful side slit.",
    brand: "GF Bloom",
    category: "Women's Collection",
    categorySlug: "womens",
    tags: ["floral", "summer", "elegant"],
    isFeatured: false,
    isNew: true,
    images: [
      "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&h=800&fit=crop",
    ],
    variants: [
      { id: "v7-1", sku: "GFE-FLR-MLT-XS", name: "Multi / XS", color: "Multi", size: "XS", price: 2799, compareAtPrice: 3999, stock: 14 },
      { id: "v7-2", sku: "GFE-FLR-MLT-S", name: "Multi / S", color: "Multi", size: "S", price: 2799, compareAtPrice: 3999, stock: 22 },
      { id: "v7-3", sku: "GFE-FLR-MLT-M", name: "Multi / M", color: "Multi", size: "M", price: 2799, compareAtPrice: 3999, stock: 18 },
    ],
    rating: 4.3,
    reviewCount: 34,
  },
  {
    id: "prod-8",
    name: "Minimalist Leather Sneakers",
    slug: "minimalist-leather-sneakers",
    description:
      "Clean, contemporary sneakers crafted from premium leather with a cushioned insole and durable rubber outsole. The minimalist design pairs with everything.",
    brand: "GF Stride",
    category: "Footwear",
    categorySlug: "footwear",
    tags: ["leather", "sneakers", "minimal"],
    isFeatured: true,
    isNew: false,
    images: [
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=600&h=800&fit=crop",
    ],
    variants: [
      { id: "v8-1", sku: "GFE-SNK-WHT-8", name: "White / 8", color: "White", size: "8", price: 4499, stock: 20 },
      { id: "v8-2", sku: "GFE-SNK-WHT-9", name: "White / 9", color: "White", size: "9", price: 4499, stock: 26 },
      { id: "v8-3", sku: "GFE-SNK-WHT-10", name: "White / 10", color: "White", size: "10", price: 4499, stock: 18 },
      { id: "v8-4", sku: "GFE-SNK-BLK-9", name: "Black / 9", color: "Black", size: "9", price: 4499, stock: 15 },
      { id: "v8-5", sku: "GFE-SNK-BLK-10", name: "Black / 10", color: "Black", size: "10", price: 4499, stock: 12 },
    ],
    rating: 4.7,
    reviewCount: 211,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.isFeatured);
}

export function getNewArrivals(): Product[] {
  return products.filter((p) => p.isNew);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter((p) => p.categorySlug === categorySlug);
}

export function getMinPrice(product: Product): number {
  return Math.min(...product.variants.map((v) => v.price));
}

export function getTotalStock(product: Product): number {
  return product.variants.reduce((sum, v) => sum + v.stock, 0);
}

export function getUniqueColors(product: Product): string[] {
  return [...new Set(product.variants.map((v) => v.color))];
}

export function getUniqueSizes(product: Product): string[] {
  return [...new Set(product.variants.map((v) => v.size))];
}
