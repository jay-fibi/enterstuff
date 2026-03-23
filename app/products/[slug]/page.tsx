"use client";

import { use, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { motion } from "framer-motion";
import {
  ShoppingBag,
  Heart,
  Share2,
  Star,
  ChevronRight,
  Truck,
  RefreshCw,
  Shield,
  Minus,
  Plus,
} from "lucide-react";
import { getProductBySlug, products } from "@/src/data/products";
import { Button } from "@/src/components/ui/button";
import { Badge } from "@/src/components/ui/badge";
import { ProductCard } from "@/src/components/products/product-card";
import { cn } from "@/src/lib/utils";

// Use formatPrice from data file
function price(n: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
  }).format(n);
}

interface Props {
  params: Promise<{ slug: string }>;
}

export default function ProductDetailPage({ params }: Props) {
  const { slug } = use(params);
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const uniqueColors = [...new Set(product.variants.map((v) => v.color))];
  const uniqueSizes = [...new Set(product.variants.map((v) => v.size))];

  const [selectedColor, setSelectedColor] = useState(uniqueColors[0]);
  const [selectedSize, setSelectedSize] = useState(uniqueSizes[0]);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const selectedVariant = product.variants.find(
    (v) => v.color === selectedColor && v.size === selectedSize
  ) || product.variants[0];

  const isInStock = selectedVariant.stock > 0;
  const isLowStock = selectedVariant.stock > 0 && selectedVariant.stock <= 5;
  const discount = selectedVariant.compareAtPrice
    ? Math.round(
        ((selectedVariant.compareAtPrice - selectedVariant.price) /
          selectedVariant.compareAtPrice) *
          100
      )
    : 0;

  // Related products (same category, different)
  const related = products
    .filter(
      (p) => p.categorySlug === product.categorySlug && p.id !== product.id
    )
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center gap-1.5 text-xs text-neutral-500">
            <Link href="/" className="hover:text-neutral-900 transition-colors">
              Home
            </Link>
            <ChevronRight size={12} />
            <Link
              href="/products"
              className="hover:text-neutral-900 transition-colors"
            >
              Products
            </Link>
            <ChevronRight size={12} />
            <Link
              href={`/products?category=${product.categorySlug}`}
              className="hover:text-neutral-900 transition-colors"
            >
              {product.category}
            </Link>
            <ChevronRight size={12} />
            <span className="text-neutral-900 font-medium truncate">
              {product.name}
            </span>
          </nav>
        </div>
      </div>

      {/* Main Product Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Image Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            {/* Main Image */}
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-neutral-100">
              <Image
                src={product.images[selectedImage]}
                alt={product.name}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {discount > 0 && (
                <div className="absolute top-4 left-4">
                  <Badge variant="danger">-{discount}%</Badge>
                </div>
              )}
              {product.isNew && (
                <div className="absolute top-4 right-4">
                  <Badge variant="info">New</Badge>
                </div>
              )}
            </div>

            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={cn(
                      "relative w-20 h-24 rounded-xl overflow-hidden border-2 transition-all cursor-pointer",
                      selectedImage === i
                        ? "border-neutral-900"
                        : "border-transparent hover:border-neutral-300"
                    )}
                  >
                    <Image
                      src={img}
                      alt={`${product.name} view ${i + 1}`}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col"
          >
            {/* Brand & Title */}
            <p className="text-sm font-semibold text-neutral-500 uppercase tracking-wider">
              {product.brand}
            </p>
            <h1 className="mt-2 text-2xl md:text-3xl font-black text-neutral-900 leading-tight">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="mt-3 flex items-center gap-3">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    size={14}
                    className={
                      s <= Math.floor(product.rating)
                        ? "fill-amber-400 text-amber-400"
                        : "fill-neutral-200 text-neutral-200"
                    }
                  />
                ))}
                <span className="ml-1 text-sm font-semibold text-neutral-800">
                  {product.rating}
                </span>
              </div>
              <span className="text-sm text-neutral-500">
                {product.reviewCount} reviews
              </span>
            </div>

            {/* Price */}
            <div className="mt-5 flex items-baseline gap-3">
              <span className="text-2xl md:text-3xl font-black text-neutral-900">
                {price(selectedVariant.price)}
              </span>
              {selectedVariant.compareAtPrice && (
                <>
                  <span className="text-lg text-neutral-400 line-through">
                    {price(selectedVariant.compareAtPrice)}
                  </span>
                  <span className="text-sm font-bold text-emerald-600">
                    Save {discount}%
                  </span>
                </>
              )}
            </div>

            {/* Stock Status */}
            <div className="mt-2">
              {isLowStock && (
                <p className="text-xs font-semibold text-amber-600">
                  ⚡ Only {selectedVariant.stock} left in stock
                </p>
              )}
              {!isInStock && (
                <p className="text-xs font-semibold text-red-600">
                  Out of Stock
                </p>
              )}
            </div>

            <div className="mt-6 space-y-5">
              {/* Color Selector */}
              <div>
                <p className="text-sm font-semibold text-neutral-800 mb-2">
                  Color:{" "}
                  <span className="font-normal text-neutral-600">
                    {selectedColor}
                  </span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {uniqueColors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={cn(
                        "px-4 py-2 text-xs font-medium rounded-lg border-2 transition-all cursor-pointer",
                        selectedColor === color
                          ? "border-neutral-900 bg-neutral-900 text-white"
                          : "border-neutral-200 text-neutral-600 hover:border-neutral-400"
                      )}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selector */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-semibold text-neutral-800">
                    Size:{" "}
                    <span className="font-normal text-neutral-600">
                      {selectedSize}
                    </span>
                  </p>
                  <Link
                    href="/size-guide"
                    className="text-xs text-neutral-500 underline underline-offset-2 hover:text-neutral-800 transition-colors"
                  >
                    Size Guide
                  </Link>
                </div>
                <div className="flex flex-wrap gap-2">
                  {uniqueSizes.map((size) => {
                    const variantForSize = product.variants.find(
                      (v) => v.color === selectedColor && v.size === size
                    );
                    const outOfStock = variantForSize?.stock === 0;
                    return (
                      <button
                        key={size}
                        onClick={() => !outOfStock && setSelectedSize(size)}
                        disabled={outOfStock}
                        className={cn(
                          "min-w-[48px] px-3 py-2 text-xs font-medium rounded-lg border-2 transition-all",
                          selectedSize === size && !outOfStock
                            ? "border-neutral-900 bg-neutral-900 text-white cursor-pointer"
                            : outOfStock
                            ? "border-neutral-100 text-neutral-300 line-through cursor-not-allowed"
                            : "border-neutral-200 text-neutral-600 hover:border-neutral-400 cursor-pointer"
                        )}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity */}
              <div>
                <p className="text-sm font-semibold text-neutral-800 mb-2">
                  Quantity
                </p>
                <div className="inline-flex items-center border-2 border-neutral-200 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-2.5 text-neutral-600 hover:bg-neutral-50 transition-colors cursor-pointer"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="px-5 py-2.5 text-sm font-semibold text-neutral-900 border-x-2 border-neutral-200">
                    {quantity}
                  </span>
                  <button
                    onClick={() =>
                      setQuantity(
                        Math.min(selectedVariant.stock, quantity + 1)
                      )
                    }
                    className="px-3 py-2.5 text-neutral-600 hover:bg-neutral-50 transition-colors cursor-pointer"
                    disabled={quantity >= selectedVariant.stock}
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <Button
                size="lg"
                className="flex-1 gap-2"
                disabled={!isInStock}
              >
                <ShoppingBag size={18} />
                {isInStock ? "Add to Cart" : "Out of Stock"}
              </Button>
              <Button variant="outline" size="lg" className="gap-2">
                <Heart size={18} />
                Wishlist
              </Button>
              <button className="p-3.5 border-2 border-neutral-200 rounded-lg text-neutral-600 hover:border-neutral-400 hover:text-neutral-900 transition-colors cursor-pointer">
                <Share2 size={18} />
              </button>
            </div>

            {/* Trust features */}
            <div className="mt-7 grid grid-cols-3 gap-3 pt-6 border-t border-neutral-100">
              {[
                { icon: Truck, text: "Free shipping above ₹1,999" },
                { icon: RefreshCw, text: "30-day easy returns" },
                { icon: Shield, text: "Secure checkout" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex flex-col items-center text-center gap-1.5">
                  <div className="w-9 h-9 rounded-full bg-neutral-100 flex items-center justify-center">
                    <Icon size={16} className="text-neutral-600" />
                  </div>
                  <p className="text-[11px] text-neutral-500 leading-tight">{text}</p>
                </div>
              ))}
            </div>

            {/* Description */}
            <div className="mt-7 pt-6 border-t border-neutral-100">
              <h3 className="text-sm font-semibold text-neutral-800 mb-2">
                Description
              </h3>
              <p className="text-sm text-neutral-600 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Tags */}
            <div className="mt-5 flex flex-wrap gap-2">
              {product.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-neutral-100 text-neutral-600 text-xs rounded-full capitalize"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="py-16 bg-neutral-50 border-t border-neutral-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl md:text-2xl font-black text-neutral-900 mb-8">
              You May Also Like
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
