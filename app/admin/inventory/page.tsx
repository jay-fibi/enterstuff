"use client";

import { useState, useMemo } from "react";
import { products, type Product, type ProductVariant } from "@/src/data/products";
import { cn } from "@/src/lib/utils";
import {
  Package,
  AlertTriangle,
  TrendingDown,
  TrendingUp,
  RefreshCcw,
  Search,
  Filter,
  ChevronDown,
} from "lucide-react";

const LOW_STOCK_THRESHOLD = 10;

interface FlatVariant {
  productName: string;
  productSlug: string;
  category: string;
  sku: string;
  color: string;
  size: string;
  stock: number;
  price: number;
  status: "ok" | "low" | "out";
}

export default function AdminInventoryPage() {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<"all" | "low" | "out" | "ok">("all");
  const [sortBy, setSortBy] = useState<"name" | "stock-asc" | "stock-desc">("name");

  const allVariants = useMemo((): FlatVariant[] => {
    return products.flatMap((product: Product) =>
      product.variants.map((v: ProductVariant) => ({
        productName: product.name,
        productSlug: product.slug,
        category: product.category,
        sku: v.sku,
        color: v.color,
        size: v.size,
        stock: v.stock,
        price: v.price,
        status: (
          v.stock === 0 ? "out" : v.stock <= LOW_STOCK_THRESHOLD ? "low" : "ok"
        ) as "ok" | "low" | "out",
      }))
    );
  }, []);

  const filtered = useMemo((): FlatVariant[] => {
    const list = allVariants.filter((v: FlatVariant) => {
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        v.productName.toLowerCase().includes(q) ||
        v.sku.toLowerCase().includes(q) ||
        v.color.toLowerCase().includes(q) ||
        v.size.toLowerCase().includes(q);
      const matchFilter = filterStatus === "all" || v.status === filterStatus;
      return matchSearch && matchFilter;
    });

    return [...list].sort((a: FlatVariant, b: FlatVariant) => {
      if (sortBy === "stock-asc") return a.stock - b.stock;
      if (sortBy === "stock-desc") return b.stock - a.stock;
      return a.productName.localeCompare(b.productName);
    });
  }, [allVariants, search, filterStatus, sortBy]);

  const stats = useMemo(() => {
    const total = allVariants.reduce((s: number, v: FlatVariant) => s + v.stock, 0);
    const lowCount = allVariants.filter((v: FlatVariant) => v.status === "low").length;
    const outCount = allVariants.filter((v: FlatVariant) => v.status === "out").length;
    return { total, lowCount, outCount, variants: allVariants.length };
  }, [allVariants]);

  const statusLabel: Record<string, { label: string; className: string }> = {
    ok: { label: "In Stock", className: "bg-emerald-500/15 text-emerald-400" },
    low: { label: "Low Stock", className: "bg-amber-500/15 text-amber-400" },
    out: { label: "Out of Stock", className: "bg-red-500/15 text-red-400" },
  };

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white">Inventory Management</h1>
        <p className="text-neutral-400 text-sm mt-1">
          Monitor stock levels across all product variants
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: "Total Stock Units",
            value: stats.total.toLocaleString(),
            icon: Package,
            color: "text-blue-400",
            bg: "bg-blue-500/10",
          },
          {
            label: "Total Variants",
            value: stats.variants,
            icon: TrendingUp,
            color: "text-emerald-400",
            bg: "bg-emerald-500/10",
          },
          {
            label: "Low Stock Variants",
            value: stats.lowCount,
            icon: TrendingDown,
            color: "text-amber-400",
            bg: "bg-amber-500/10",
          },
          {
            label: "Out of Stock",
            value: stats.outCount,
            icon: AlertTriangle,
            color: "text-red-400",
            bg: "bg-red-500/10",
          },
        ].map(({ label, value, icon: Icon, color, bg }) => (
          <div
            key={label}
            className="bg-neutral-800 border border-neutral-700 rounded-xl p-5"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-neutral-400 text-sm">{label}</span>
              <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center", bg)}>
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
            placeholder="Search by product, SKU, color, size…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-neutral-800 border border-neutral-700 rounded-lg text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-neutral-500"
          />
        </div>

        <div className="flex gap-2 flex-wrap">
          {(["all", "ok", "low", "out"] as const).map((s) => (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              className={cn(
                "px-3 py-2 rounded-lg text-xs font-medium border transition-colors",
                filterStatus === s
                  ? "bg-white text-neutral-900 border-white"
                  : "bg-neutral-800 text-neutral-400 border-neutral-700 hover:border-neutral-500"
              )}
            >
              <Filter className="w-3 h-3 inline mr-1" />
              {s === "all" ? "All" : s === "ok" ? "In Stock" : s === "low" ? "Low Stock" : "Out of Stock"}
            </button>
          ))}
        </div>

        <div className="relative">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="appearance-none pl-3 pr-8 py-2 bg-neutral-800 border border-neutral-700 rounded-lg text-sm text-white focus:outline-none focus:border-neutral-500"
          >
            <option value="name">Sort: Name</option>
            <option value="stock-asc">Stock: Low → High</option>
            <option value="stock-desc">Stock: High → Low</option>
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
                {["Product", "SKU", "Color / Size", "Category", "Stock", "Status", "Actions"].map(
                  (h) => (
                    <th
                      key={h}
                      className="text-left px-4 py-3 text-xs font-semibold text-neutral-400 uppercase tracking-wide"
                    >
                      {h}
                    </th>
                  )
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-700/50">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-12 text-neutral-500">
                    No variants match your filters.
                  </td>
                </tr>
              ) : (
                filtered.map((v: FlatVariant, i: number) => {
                  const { label, className } = statusLabel[v.status];
                  return (
                    <tr
                      key={`${v.sku}-${i}`}
                      className="hover:bg-neutral-750 transition-colors"
                    >
                      <td className="px-4 py-3 font-medium text-white">
                        {v.productName}
                      </td>
                      <td className="px-4 py-3 font-mono text-neutral-300 text-xs">
                        {v.sku}
                      </td>
                      <td className="px-4 py-3 text-neutral-300">
                        {[v.color, v.size].filter(Boolean).join(" / ") || "—"}
                      </td>
                      <td className="px-4 py-3 capitalize text-neutral-400">
                        {v.category}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={cn(
                            "font-semibold",
                            v.stock === 0
                              ? "text-red-400"
                              : v.stock <= LOW_STOCK_THRESHOLD
                              ? "text-amber-400"
                              : "text-white"
                          )}
                        >
                          {v.stock}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={cn(
                            "text-xs px-2 py-1 rounded-full font-medium",
                            className
                          )}
                        >
                          {label}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <button className="flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300 transition-colors border border-blue-500/30 hover:border-blue-400/50 px-2 py-1 rounded-lg">
                          <RefreshCcw className="w-3 h-3" />
                          Restock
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
    </div>
  );
}
