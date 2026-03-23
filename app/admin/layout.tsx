import type { Metadata } from "next";
import { cookies } from "next/headers";
import Link from "next/link";
import { LayoutDashboard, Package, Warehouse, Tag, Settings, ChevronRight } from "lucide-react";
import { LogoutButton } from "@/src/components/admin/logout-button";

export const metadata: Metadata = {
  title: "Admin | The GF Enterprise",
  description: "Admin dashboard for The GF Enterprise",
};

const adminNav = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Products", href: "/admin/products", icon: Package },
  { label: "Inventory", href: "/admin/inventory", icon: Warehouse },
  { label: "Pricing", href: "/admin/pricing", icon: Tag },
  { label: "Settings", href: "/admin/settings", icon: Settings },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const adminSession = cookieStore.get("admin_session");
  const isAuthenticated = adminSession?.value === "authenticated";

  // If not authenticated, render just the children (login page)
  if (!isAuthenticated) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-neutral-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-neutral-900 text-white fixed inset-y-0 left-0 flex flex-col z-40">
        <div className="flex flex-col px-6 py-6 border-b border-neutral-800">
          <span className="text-sm font-black tracking-tighter text-white">THE GF</span>
          <span className="text-[10px] font-medium tracking-[0.3em] text-neutral-400 -mt-0.5">ENTERPRISE ADMIN</span>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1">
          {adminNav.map(({ label, href, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-neutral-300 hover:bg-neutral-800 hover:text-white transition-colors group"
            >
              <Icon size={16} className="text-neutral-400 group-hover:text-white transition-colors" />
              {label}
            </Link>
          ))}
        </nav>
        <div className="px-6 py-4 border-t border-neutral-800 flex items-center justify-between">
          <Link href="/" className="text-xs text-neutral-500 hover:text-neutral-300 transition-colors flex items-center gap-1">
            Back to Storefront <ChevronRight size={12} />
          </Link>
          <LogoutButton />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 min-h-screen">
        {children}
      </main>
    </div>
  );
}
