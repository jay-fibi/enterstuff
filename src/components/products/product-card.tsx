"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { formatPrice } from "@/src/lib/utils";
import { Badge } from "@/src/components/ui/badge";
import type { Product } from "@/src/data/products";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const minPrice = Math.min(...product.variants.map((v) => v.price));
  const comparePrice = product.variants[0]?.compareAtPrice;
  const discount = comparePrice
    ? Math.round(((comparePrice - minPrice) / comparePrice) * 100)
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="group"
    >
      <Link href={`/products/${product.slug}`} className="block">
        {/* Image Container */}
        <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-neutral-100">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.isNew && <Badge variant="info">New</Badge>}
            {discount > 0 && (
              <Badge variant="danger">-{discount}%</Badge>
            )}
          </div>

          {/* Quick Actions */}
          <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button
              onClick={(e) => {
                e.preventDefault();
                // Add to wishlist
              }}
              className="w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-neutral-50 transition-colors cursor-pointer"
              aria-label="Add to wishlist"
            >
              <Heart size={16} className="text-neutral-700" />
            </button>
            <button
              onClick={(e) => {
                e.preventDefault();
                // Quick add to cart
              }}
              className="w-9 h-9 bg-neutral-900 rounded-full flex items-center justify-center shadow-md hover:bg-neutral-800 transition-colors cursor-pointer"
              aria-label="Add to cart"
            >
              <ShoppingBag size={16} className="text-white" />
            </button>
          </div>

          {/* Quick View Bar */}
          <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <div className="bg-white/90 backdrop-blur-sm rounded-lg py-2 text-center text-xs font-semibold text-neutral-900">
              Quick View
            </div>
          </div>
        </div>

        {/* Info */}
        <div className="mt-3.5 space-y-1">
          <p className="text-xs text-neutral-500 font-medium uppercase tracking-wider">
            {product.brand}
          </p>
          <h3 className="text-sm font-semibold text-neutral-900 group-hover:text-neutral-600 transition-colors line-clamp-1">
            {product.name}
          </h3>
          <div className="flex items-center gap-1.5">
            <div className="flex items-center gap-0.5">
              <Star size={12} className="fill-amber-400 text-amber-400" />
              <span className="text-xs font-medium text-neutral-700">
                {product.rating}
              </span>
            </div>
            <span className="text-xs text-neutral-400">
              ({product.reviewCount})
            </span>
          </div>
          <div className="flex items-center gap-2 pt-0.5">
            <span className="text-sm font-bold text-neutral-900">
              {formatPrice(minPrice)}
            </span>
            {comparePrice && (
              <span className="text-xs text-neutral-400 line-through">
                {formatPrice(comparePrice)}
              </span>
            )}
          </div>
          {/* Color Swatches */}
          <div className="flex gap-1 pt-1">
            {[...new Set(product.variants.map((v) => v.color))]
              .slice(0, 4)
              .map((color) => (
                <span
                  key={color}
                  className="text-[10px] text-neutral-400 border border-neutral-200 rounded px-1.5 py-0.5"
                >
                  {color}
                </span>
              ))}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
