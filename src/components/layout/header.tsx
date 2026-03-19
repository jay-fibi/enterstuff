"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingBag,
  Search,
  User,
  Menu,
  X,
  Heart,
} from "lucide-react";

const navLinks = [
  { label: "New Arrivals", href: "/products?filter=new" },
  { label: "Men", href: "/products?category=mens" },
  { label: "Women", href: "/products?category=womens" },
  { label: "Accessories", href: "/products?category=accessories" },
  { label: "Footwear", href: "/products?category=footwear" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-neutral-900 text-white text-center text-xs py-2 px-4 font-medium tracking-wide">
        FREE SHIPPING ON ORDERS ABOVE ₹1,999 | USE CODE{" "}
        <span className="underline font-bold">GFNEW</span> FOR 15% OFF
      </div>

      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Mobile Menu Toggle */}
            <button
              className="lg:hidden p-2 -ml-2 text-neutral-700 hover:text-neutral-900 cursor-pointer"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="flex flex-col items-center"
              >
                <span className="text-xl md:text-2xl font-black tracking-tighter text-neutral-900">
                  THE GF
                </span>
                <span className="text-[10px] md:text-xs font-medium tracking-[0.35em] text-neutral-500 -mt-1">
                  ENTERPRISE
                </span>
              </motion.div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-neutral-900 transition-all duration-300 group-hover:w-full" />
                </Link>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-1 sm:gap-3">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2 text-neutral-600 hover:text-neutral-900 transition-colors cursor-pointer"
                aria-label="Search"
              >
                <Search size={20} />
              </button>
              <Link
                href="/wishlist"
                className="hidden sm:flex p-2 text-neutral-600 hover:text-neutral-900 transition-colors"
              >
                <Heart size={20} />
              </Link>
              <Link
                href="/account"
                className="hidden sm:flex p-2 text-neutral-600 hover:text-neutral-900 transition-colors"
              >
                <User size={20} />
              </Link>
              <Link
                href="/cart"
                className="relative p-2 text-neutral-600 hover:text-neutral-900 transition-colors"
              >
                <ShoppingBag size={20} />
                <span className="absolute -top-0.5 -right-0.5 w-4.5 h-4.5 bg-neutral-900 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  0
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="border-t border-neutral-100 overflow-hidden"
            >
              <div className="max-w-2xl mx-auto px-4 py-4">
                <div className="relative">
                  <Search
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400"
                  />
                  <input
                    type="text"
                    placeholder="Search for products, brands, categories..."
                    className="w-full pl-12 pr-4 py-3 bg-neutral-50 rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent text-sm"
                    autoFocus
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden border-t border-neutral-100 overflow-hidden bg-white"
            >
              <nav className="px-4 py-4 space-y-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block px-3 py-3 text-sm font-medium text-neutral-700 hover:text-neutral-900 hover:bg-neutral-50 rounded-lg transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="pt-3 border-t border-neutral-100 flex gap-4">
                  <Link
                    href="/wishlist"
                    className="flex items-center gap-2 px-3 py-2 text-sm text-neutral-600"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <Heart size={16} /> Wishlist
                  </Link>
                  <Link
                    href="/account"
                    className="flex items-center gap-2 px-3 py-2 text-sm text-neutral-600"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <User size={16} /> Account
                  </Link>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
