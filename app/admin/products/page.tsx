import Link from "next/link";
import { Plus, Edit, Eye, Package } from "lucide-react";
import { products } from "@/src/data/products";
import { Badge } from "@/src/components/ui/badge";

function price(n: number) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", minimumFractionDigits: 0 }).format(n);
}

export default function AdminProductsPage() {
  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-black text-neutral-900">Products</h1>
          <p className="text-neutral-500 text-sm mt-1">{products.length} total products</p>
        </div>
        <button className="inline-flex items-center gap-2 px-4 py-2.5 bg-neutral-900 text-white text-sm font-semibold rounded-lg hover:bg-neutral-800 transition-colors cursor-pointer">
          <Plus size={16} /> Add Product
        </button>
      </div>

      <div className="bg-white rounded-xl border border-neutral-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-neutral-50 border-b border-neutral-100">
              <th className="text-left px-5 py-3 text-xs font-semibold text-neutral-500 uppercase tracking-wider">Product</th>
              <th className="text-left px-5 py-3 text-xs font-semibold text-neutral-500 uppercase tracking-wider">Category</th>
              <th className="text-left px-5 py-3 text-xs font-semibold text-neutral-500 uppercase tracking-wider">Brand</th>
              <th className="text-right px-5 py-3 text-xs font-semibold text-neutral-500 uppercase tracking-wider">Min Price</th>
              <th className="text-right px-5 py-3 text-xs font-semibold text-neutral-500 uppercase tracking-wider">Stock</th>
              <th className="text-center px-5 py-3 text-xs font-semibold text-neutral-500 uppercase tracking-wider">Status</th>
              <th className="text-right px-5 py-3 text-xs font-semibold text-neutral-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-50">
            {products.map((product) => {
              const stock = product.variants.reduce((s, v) => s + v.stock, 0);
              const minPrice = Math.min(...product.variants.map((v) => v.price));
              return (
                <tr key={product.id} className="hover:bg-neutral-50 transition-colors">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-neutral-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Package size={16} className="text-neutral-400" />
                      </div>
                      <div>
                        <p className="font-semibold text-neutral-900 line-clamp-1">{product.name}</p>
                        <p className="text-xs text-neutral-500">{product.variants.length} variants</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-neutral-600">{product.category}</td>
                  <td className="px-5 py-4 text-neutral-600">{product.brand}</td>
                  <td className="px-5 py-4 text-right font-semibold text-neutral-900">{price(minPrice)}</td>
                  <td className={`px-5 py-4 text-right font-semibold ${stock <= 10 ? "text-amber-600" : "text-emerald-600"}`}>{stock}</td>
                  <td className="px-5 py-4 text-center">
                    <div className="flex items-center justify-center gap-1.5 flex-wrap">
                      {product.isFeatured && <Badge variant="info">Featured</Badge>}
                      {product.isNew && <Badge variant="success">New</Badge>}
                      {!product.isFeatured && !product.isNew && <Badge>Active</Badge>}
                    </div>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link href={`/products/${product.slug}`} className="p-1.5 text-neutral-500 hover:text-neutral-900 transition-colors" title="View">
                        <Eye size={15} />
                      </Link>
                      <button className="p-1.5 text-neutral-500 hover:text-neutral-900 transition-colors cursor-pointer" title="Edit">
                        <Edit size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
