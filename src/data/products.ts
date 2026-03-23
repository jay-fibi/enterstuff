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
    name: "Jeans",
    slug: "jeans",
    description: "Classic and modern denim jeans for every occasion",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&h=800&fit=crop",
    productCount: 12,
  },
  {
    id: "cat-2",
    name: "Trouser",
    slug: "trouser",
    description: "Versatile trousers for work and weekend",
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&h=800&fit=crop",
    productCount: 10,
  },
  {
    id: "cat-3",
    name: "Shirt",
    slug: "shirt",
    description: "Premium shirts crafted for style and comfort",
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=800&fit=crop",
    productCount: 15,
  },
  {
    id: "cat-4",
    name: "T-Shirt",
    slug: "tshirt",
    description: "Everyday essentials — relaxed, bold, comfortable",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=800&fit=crop",
    productCount: 20,
  },
  {
    id: "cat-5",
    name: "Formals",
    slug: "formals",
    description: "Sharp formal wear for the modern professional",
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=600&h=800&fit=crop",
    productCount: 8,
  },
  {
    id: "cat-6",
    name: "Unique",
    slug: "unique",
    description: "One-of-a-kind statement pieces that set you apart",
    image: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=600&h=800&fit=crop",
    productCount: 6,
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
