import HeroBanner from "@/components/home/HeroBanner";
import ProductGrid from "@/components/product/ProductGrid";
import { supabase } from "@/lib/supabase";
import { Product } from "@/types";

export default async function Home({
  searchParams
}: {
  searchParams: Promise<{ error?: string }>
}) {
  const params = await searchParams;
  const error = params.error;

  // Fetch up to 5 featured products from Supabase
  const { data } = await supabase.from("products").select("*").limit(5);
  const featuredProducts = (data || []) as Product[];

  return (
    <main className="min-h-screen bg-white pb-10 relative">
      <HeroBanner />
      
      <div className="max-w-[1400px] mx-auto px-4">
        {/* Category Cards overlapping the hero banner */}
        <div className="relative z-20 -mt-20 md:-mt-32 lg:-mt-48 mb-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {[
          { title: "Gaming Accessories", img: "https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?w=400&h=300&fit=crop" },
          { title: "Shop Laptops & Tablets", img: "https://images.unsplash.com/photo-1531297172867-4d6537f05218?w=400&h=300&fit=crop" },
          { title: "Smart Home", img: "https://images.unsplash.com/photo-1558002038-1055907df827?w=400&h=300&fit=crop" },
          { title: "Fitness Tracking", img: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400&h=300&fit=crop" }
        ].map((cat, idx) => (
          <div key={idx} className="bg-white p-4 rounded-lg shadow-md flex flex-col h-full hover:shadow-xl transition-shadow cursor-pointer">
            <h3 className="text-xl font-bold text-gray-900 mb-4">{cat.title}</h3>
            <div className="relative w-full flex-1 aspect-[4/3] bg-gray-100 mb-4 overflow-hidden rounded-md">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={cat.img} alt={cat.title} className="object-cover w-full h-full" />
            </div>
            <span className="text-sm text-cyan-700 hover:text-orange-500 hover:underline font-medium mt-auto">
              Shop now
            </span>
          </div>
        ))}
      </div>

        <ProductGrid title="Top Deals of the Day" products={featuredProducts} />
      </div>
    </main>
  );
}
