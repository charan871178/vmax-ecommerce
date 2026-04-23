import ProductGrid from "@/components/product/ProductGrid";
import { supabase } from "@/lib/supabase";
import { Product } from "@/types";
import { Flame } from "lucide-react";

export const metadata = {
  title: "Today's Deals | Vmax",
  description: "Discover amazing deals and discounted products on Vmax.",
};

export const revalidate = 0;

export default async function DealsPage() {
  // Fetch products sorted by price (lowest first) — future: filter by discount/on_sale column
  const { data } = await supabase
    .from("products")
    .select("*")
    .order("price", { ascending: true })
    .limit(20);

  const dealProducts = (data || []) as Product[];

  return (
    <main className="min-h-screen bg-gray-100 pb-10">
      {/* Deals Banner */}
      <div className="bg-gradient-to-r from-red-600 via-orange-500 to-yellow-500 py-8 mb-4">
        <div className="max-w-[1600px] mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-3 mb-2">
            <Flame size={32} className="text-white" />
            <h1 className="text-4xl font-extrabold text-white tracking-tight">
              Today&apos;s Deals
            </h1>
            <Flame size={32} className="text-white" />
          </div>
          <p className="text-white/90 text-lg">
            Incredible prices on top products — updated daily
          </p>
        </div>
      </div>

      {/* Deal Stats Bar */}
      <div className="max-w-[1600px] mx-auto px-4 mb-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: "Active Deals", value: `${dealProducts.length}+`, color: "bg-red-50 text-red-700 border-red-200" },
            { label: "Categories", value: "All", color: "bg-orange-50 text-orange-700 border-orange-200" },
            { label: "Updated", value: "Daily", color: "bg-yellow-50 text-yellow-700 border-yellow-200" },
          ].map((stat) => (
            <div key={stat.label} className={`${stat.color} border rounded-lg p-4 text-center`}>
              <p className="text-2xl font-extrabold">{stat.value}</p>
              <p className="text-sm font-medium opacity-80">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {dealProducts.length === 0 ? (
        <div className="max-w-[1600px] mx-auto px-4">
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <div className="text-6xl mb-4">🔥</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Deals Coming Soon</h2>
            <p className="text-gray-500">
              We&apos;re preparing incredible deals for you. Check back soon!
            </p>
          </div>
        </div>
      ) : (
        <ProductGrid title="Best Prices Right Now" products={dealProducts} />
      )}
    </main>
  );
}
