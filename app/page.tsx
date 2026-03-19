import { Hero } from "@/src/components/home/hero";
import { FeaturedProducts } from "@/src/components/home/featured-products";
import { Categories } from "@/src/components/home/categories";
import { Truck, RefreshCw, Shield, Headphones } from "lucide-react";

const features = [
  {
    icon: Truck,
    title: "Free Shipping",
    description: "On orders above ₹1,999",
  },
  {
    icon: RefreshCw,
    title: "Easy Returns",
    description: "30-day hassle-free returns",
  },
  {
    icon: Shield,
    title: "Secure Payment",
    description: "100% secure transactions",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Dedicated customer service",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProducts />
      <Categories />

      {/* Trust Bar */}
      <section className="py-12 md:py-16 bg-white border-t border-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="flex flex-col items-center text-center"
                >
                  <div className="w-12 h-12 rounded-full bg-neutral-100 flex items-center justify-center mb-3">
                    <Icon size={22} className="text-neutral-700" />
                  </div>
                  <h3 className="text-sm font-semibold text-neutral-900">
                    {feature.title}
                  </h3>
                  <p className="text-xs text-neutral-500 mt-0.5">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Banner CTA */}
      <section className="py-16 md:py-24 bg-neutral-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight">
            Your Style, Your Story
          </h2>
          <p className="mt-4 text-neutral-400 max-w-lg mx-auto text-sm md:text-base">
            Join thousands of fashion-forward individuals who trust The GF
            Enterprise for quality, style, and unmatched service.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="/products"
              className="inline-flex items-center px-8 py-3.5 bg-white text-neutral-900 text-sm font-semibold rounded-lg hover:bg-neutral-100 transition-colors"
            >
              Shop Now
            </a>
            <a
              href="/about"
              className="inline-flex items-center px-8 py-3.5 border-2 border-white/30 text-white text-sm font-semibold rounded-lg hover:bg-white/10 transition-colors"
            >
              Our Story
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
