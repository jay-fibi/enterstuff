import Link from "next/link";
import { Package, Warehouse, Tag, ShoppingBag, TrendingUp, Users, ArrowRight } from "lucide-react";
import { products } from "@/src/data/products";

const totalProducts = products.length;
const totalVariants = products.reduce((s, p) => s + p.variants.length, 0);
const totalStock = products.reduce((s, p) => s + p.variants.reduce((vs, v) => vs + v.stock, 0), 0);
const lowStockVariants = products.flatMap((p) => p.variants).filter((v) => v.stock > 0 && v.stock <= 5).length;

const stats = [
  { label: "Total Products", value: totalProducts, icon: Package, color: "bg-blue-50 text-blue-600" },
  { label: "Total Variants", value: totalVariants, icon: Tag, color: "bg-purple-50 text-purple-600" },
  { label: "Units in Stock", value: totalStock, icon: Warehouse, color: "bg-emerald-50 text-emerald-600" },
  { label: "Low Stock Alerts", value: lowStockVariants, icon: TrendingUp, color: "bg-amber-50 text-amber-600" },
];

const quickLinks = [
  { label: "Manage Products", desc: "Add, edit or remove products", href: "/admin/products", icon: Package },
  { label: "Adjust Inventory", desc: "Update stock levels and restock", href: "/admin/inventory", icon: Warehouse },
  { label: "Manage Pricing", desc: "Set prices, sales and discounts", href: "/admin/pricing", icon: Tag },
  { label: "View Orders", desc: "Track and manage customer orders", href: "/admin/orders", icon: ShoppingBag },
];

export default function AdminDashboard() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-black text-neutral-900">Dashboard</h1>
        <p className="text-neutral-500 text-sm mt-1">Welcome back. Here&apos;s what&apos;s happening with your store.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white rounded-xl p-5 border border-neutral-100">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${stat.color}`}>
                <Icon size={18} />
              </div>
              <p className="text-2xl font-black text-neutral-900">{stat.value}</p>
              <p className="text-xs text-neutral-500 mt-0.5">{stat.label}</p>
            </div>
          );
        })}
      </div>

      {/* Quick Links */}
      <h2 className="text-sm font-semibold text-neutral-700 uppercase tracking-wider mb-4">Quick Actions</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {quickLinks.map((link) => {
          const Icon = link.icon;
          return (
            <Link key={link.href} href={link.href} className="bg-white rounded-xl p-5 border border-neutral-100 hover:border-neutral-300 hover:shadow-sm transition-all group flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-neutral-100 rounded-lg flex items-center justify-center">
                  <Icon size={18} className="text-neutral-600" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-neutral-900">{link.label}</p>
                  <p className="text-xs text-neutral-500">{link.desc}</p>
                </div>
              </div>
              <ArrowRight size={16} className="text-neutral-400 group-hover:text-neutral-700 group-hover:translate-x-1 transition-all" />
            </Link>
          );
        })}
      </div>

      {/* Recent Products */}
      <h2 className="text-sm font-semibold text-neutral-700 uppercase tracking-wider mb-4">Recent Products</h2>
      <div className="bg-white rounded-xl border border-neutral-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-neutral-50 border-b border-neutral-100">
              <th className="text-left px-5 py-3 text-xs font-semibold text-neutral-500 uppercase tracking-wider">Product</th>
              <th className="text-left px-5 py-3 text-xs font-semibold text-neutral-500 uppercase tracking-wider">Category</th>
              <th className="text-right px-5 py-3 text-xs font-semibold text-neutral-500 uppercase tracking-wider">Variants</th>
              <th className="text-right px-5 py-3 text-xs font-semibold text-neutral-500 uppercase tracking-wider">Stock</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-50">
            {products.slice(0, 5).map((product) => {
              const stock = product.variants.reduce((s, v) => s + v.stock, 0);
              return (
                <tr key={product.id} className="hover:bg-neutral-50 transition-colors">
                  <td className="px-5 py-3.5 font-medium text-neutral-900">{product.name}</td>
                  <td className="px-5 py-3.5 text-neutral-500">{product.category}</td>
                  <td className="px-5 py-3.5 text-right text-neutral-600">{product.variants.length}</td>
                  <td className={`px-5 py-3.5 text-right font-semibold ${stock <= 10 ? "text-amber-600" : "text-emerald-600"}`}>{stock}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <div className="px-5 py-3 border-t border-neutral-100">
          <Link href="/admin/products" className="text-xs font-semibold text-neutral-600 hover:text-neutral-900 transition-colors">View all products →</Link>
        </div>
      </div>
    </div>
  );
}
