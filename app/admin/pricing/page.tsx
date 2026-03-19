"use client";

import { useState, useMemo } from "react";
import { products, type Product, type ProductVariant } from "@/src/data/products";
import { cn, formatPrice } from "@/src/lib/utils";
import {
  Tag,
  TrendingDown,
  DollarSign,
  Percent,
  Search,
  ChevronDown,
  Edit2,
  Check,
  X,
} from "lucide-react";

interface FlatPricingVariant {
  productName: string;
  productSlug: string;
  category: string;
  brand: string;
  sku: string;
  color: string;
  size: string;
  price: number;
  compareAtPrice: number | undefined;
  discount: number | null;
}

interface EditState {
  sku: string;
  field: "price" | "compareAt";
  value: string;
}

export default function AdminPricingPage() {
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [editState, setEditState] = useState<EditState | null>(null);

  const allVariants = useMemo((): FlatPricingVariant[] => {
    return products.flatMap((product: Product) =>
      product.variants.map((v: ProductVariant) => ({
        productName: product.name,
        productSlug: product.slug,
        category: product.category,
        brand: product.brand,
        sku: v.sku,
        color: v.color,
        size: v.size,
        price: v.price,
        compareAtPrice: v.compareAtPrice,
        discount:
          v.compareAtPrice && v.compareAtPrice > v.price
            ? Math.round(((v.compareAtPrice - v.price) / v.compareAtPrice) * 100)
            : null,
      }))
    );
  }, []);

  const categories = useMemo(
    () => ["all", ...Array.from(new Set(allVariants.map((v) => v.category)))],
    [allVariants]
  );

  const filtered = useMemo((): FlatPricingVariant[] => {
    return allVariants.filter((v: FlatPricingVariant) => {
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        v.productName.toLowerCase().includes(q) ||
        v.sku.toLowerCase().includes(q) ||
        v.brand.toLowerCase().includes(q);
      const matchCategory =
        filterCategory === "all" || v.category === filterCategory;
      return matchSearch && matchCategory;
    });
  }, [allVariants, search, filterCategory]);

  const stats = useMemo(() => {
    const avgPrice =
      allVariants.reduce((s: number, v: FlatPricingVariant) => s + v.price, 0) /
      allVariants.length;
    const onSale = allVariants.filter(
      (v: FlatPricingVariant) => v.discount !== null
    ).length;
    const saleVariants = allVariants.filter(
      (v: FlatPricingVariant) => v.discount !== null
    );
    const avgDiscount =
      saleVariants.length > 0
        ? saleVariants.reduce(
            (s: number, v: FlatPricingVariant) => s + (v.discount ?? 0),
            0
          ) / saleVariants.length
        : 0;
    const highestPrice = Math.max(
      ...allVariants.map((v: FlatPricingVariant) => v.price)
    );
    return { avgPrice, onSale, avgDiscount, highestPrice };
  }, [allVariants]);

  function startEdit(
    sku: string,
    field: "price" | "compareAt",
    current: number | undefined
  ) {
    setEditState({ sku, field, value: String(current ?? "") });
  }

  function cancelEdit() {
    setEditState(null);
  }

  function saveEdit() {
    // In production this would call an API / update DB via Prisma
    console.log("Save:", editState);
    setEditState(null);
  }

  const statCards = [
    {
      label: "Avg. Variant Price",
      value: formatPrice(stats.avgPrice),
      icon: DollarSign,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
    },
    {
      label: "Highest Price",
      value: formatPrice(stats.highestPrice),
      icon: TrendingDown,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
    },
    {
      label: "On Sale Variants",
      value: String(stats.onSale),
      icon: Tag,
      color: "text-amber-400",
      bg: "bg-amber-500/10",
    },
    {
      label: "Avg. Discount",
      value: `${Math.round(stats.avgDiscount)}%`,
      icon: Percent,
      color: "text-rose-400",
      bg: "bg-rose-500/10",
    },
  ];

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white">Pricing Management</h1>
        <p className="text-neutral-400 text-sm mt-1">
          View and manage variant prices, compare-at prices, and discounts
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map(({ label, value, icon: Icon, color, bg }) => (
          <div
            key={label}
            className="bg-neutral-800 border border-neutral-700 rounded-xl p-5"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-neutral-400 text-sm">{label}</span>
              <div
                className={cn(
                  "w-8 h-8 rounded-lg flex items-center justify-center",
                  bg
                )}
              >
                <Icon className={cn("w-4 h-4", color)} />
              </div>
            </div>
            <p className="text-2xl font-bold text-white">{value}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
          <input
            type="text"
            placeholder="Search by product, SKU, brand…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-neutral-800 border border-neutral-700 rounded-lg text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-neutral-500"
          />
        </div>

        <div className="relative">
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="appearance-none pl-3 pr-8 py-2 bg-neutral-800 border border-neutral-700 rounded-lg text-sm text-white capitalize focus:outline-none focus:border-neutral-500"
          >
            {categories.map((c) => (
              <option key={c} value={c} className="capitalize">
                {c === "all" ? "All Categories" : c}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400 pointer-events-none" />
        </div>
      </div>

      {/* Table */}
      <div className="bg-neutral-800 border border-neutral-700 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-neutral-700">
                {[
                  "Product",
                  "SKU",
                  "Variant",
                  "Category",
                  "Sale Price",
                  "Compare-At",
                  "Discount",
                  "Actions",
                ].map((h) => (
                  <th
                    key={h}
                    className="text-left px-4 py-3 text-xs font-semibold text-neutral-400 uppercase tracking-wide whitespace-nowrap"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-700/50">
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
                    className="text-center py-12 text-neutral-500"
                  >
                    No variants match your filters.
                  </td>
                </tr>
              ) : (
                filtered.map((v: FlatPricingVariant, i: number) => {
                  const isEditingPrice =
                    editState?.sku === v.sku && editState.field === "price";
                  const isEditingCompare =
                    editState?.sku === v.sku && editState.field === "compareAt";

                  return (
                    <tr
                      key={`${v.sku}-${i}`}
                      className="hover:bg-neutral-750 transition-colors"
                    >
                      <td className="px-4 py-3 font-medium text-white whitespace-nowrap">
                        {v.productName}
                      </td>
                      <td className="px-4 py-3 font-mono text-neutral-300 text-xs">
                        {v.sku}
                      </td>
                      <td className="px-4 py-3 text-neutral-300 whitespace-nowrap">
                        {[v.color, v.size].filter(Boolean).join(" / ") || "—"}
                      </td>
                      <td className="px-4 py-3 capitalize text-neutral-400">
                        {v.category}
                      </td>

                      {/* Sale Price Cell */}
                      <td className="px-4 py-3">
                        {isEditingPrice && editState ? (
                          <div className="flex items-center gap-1">
                            <span className="text-neutral-400 text-xs">₹</span>
                            <input
                              type="number"
                              value={editState.value}
                              onChange={(e) =>
                                setEditState((s) =>
                                  s ? { ...s, value: e.target.value } : s
                                )
                              }
                              className="w-24 px-2 py-1 bg-neutral-700 border border-blue-500 rounded text-white text-sm focus:outline-none"
                              autoFocus
                            />
                            <button
                              onClick={saveEdit}
                              className="text-emerald-400 hover:text-emerald-300"
                            >
                              <Check className="w-4 h-4" />
                            </button>
                            <button
                              onClick={cancelEdit}
                              className="text-neutral-400 hover:text-neutral-300"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2 group">
                            <span className="font-semibold text-white">
                              {formatPrice(v.price)}
                            </span>
                            <button
                              onClick={() => startEdit(v.sku, "price", v.price)}
                              className="opacity-0 group-hover:opacity-100 transition-opacity text-neutral-400 hover:text-white"
                            >
                              <Edit2 className="w-3 h-3" />
                            </button>
                          </div>
                        )}
                      </td>

                      {/* Compare-At Price Cell */}
                      <td className="px-4 py-3">
                        {isEditingCompare && editState ? (
                          <div className="flex items-center gap-1">
                            <span className="text-neutral-400 text-xs">₹</span>
                            <input
                              type="number"
                              value={editState.value}
                              onChange={(e) =>
                                setEditState((s) =>
                                  s ? { ...s, value: e.target.value } : s
                                )
                              }
                              className="w-24 px-2 py-1 bg-neutral-700 border border-blue-500 rounded text-white text-sm focus:outline-none"
                              autoFocus
                            />
                            <button
                              onClick={saveEdit}
                              className="text-emerald-400 hover:text-emerald-300"
                            >
                              <Check className="w-4 h-4" />
                            </button>
                            <button
                              onClick={cancelEdit}
                              className="text-neutral-400 hover:text-neutral-300"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2 group">
                            <span className="text-neutral-400 line-through text-xs">
                              {v.compareAtPrice
                                ? formatPrice(v.compareAtPrice)
                                : "—"}
                            </span>
                            <button
                              onClick={() =>
                                startEdit(v.sku, "compareAt", v.compareAtPrice)
                              }
                              className="opacity-0 group-hover:opacity-100 transition-opacity text-neutral-400 hover:text-white"
                            >
                              <Edit2 className="w-3 h-3" />
                            </button>
                          </div>
                        )}
                      </td>

                      {/* Discount */}
                      <td className="px-4 py-3">
                        {v.discount !== null ? (
                          <span className="text-xs bg-rose-500/15 text-rose-400 px-2 py-1 rounded-full font-medium">
                            -{v.discount}%
                          </span>
                        ) : (
                          <span className="text-neutral-600 text-xs">—</span>
                        )}
                      </td>

                      {/* Actions */}
                      <td className="px-4 py-3">
                        <button
                          onClick={() => startEdit(v.sku, "price", v.price)}
                          className="text-xs text-blue-400 hover:text-blue-300 border border-blue-500/30 hover:border-blue-400/50 px-2 py-1 rounded-lg transition-colors"
                        >
                          Edit Price
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 border-t border-neutral-700 text-xs text-neutral-500">
          Showing {filtered.length} of {allVariants.length} variants
        </div>
      </div>

      {/* Note */}
      <p className="text-xs text-neutral-600">
        ⓘ Price edits are UI-only in mock mode. Connect Prisma + PostgreSQL to
        persist changes.
      </p>
    </div>
  );
}
