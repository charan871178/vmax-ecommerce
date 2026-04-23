import ProductGrid from "@/components/product/ProductGrid";
import { supabase } from "@/lib/supabase";
import { Product } from "@/types";
import Link from "next/link";

export const metadata = {
  title: "All Products | Vmax",
  description: "Browse all available products on Vmax.",
};

export const revalidate = 0; // Disable static caching for live data

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string; category?: string }>;
}) {
  const params = await searchParams;
  const searchQuery = params.search?.trim() || "";
  const categoryFilter = params.category?.trim() || "";

  // Build query
  let query = supabase.from("products").select("*");

  if (searchQuery) {
    query = query.ilike("name", `%${searchQuery}%`);
  }
  if (categoryFilter) {
    query = query.ilike("category", `%${categoryFilter}%`);
  }

  const { data } = await query;
  const allProducts = (data || []) as Product[];

  const isSearching = !!(searchQuery || categoryFilter);

  return (
    <main className="min-h-screen bg-white pb-10">
      <div className="bg-white border-b border-gray-100 py-6 mb-8">
        <div className="max-w-[1400px] mx-auto px-4">
          {isSearching ? (
            <>
              <div className="flex items-center gap-3 mb-1">
                <h1 className="text-3xl font-bold text-gray-900">
                  {searchQuery ? `Results for "${searchQuery}"` : `Category: ${categoryFilter}`}
                </h1>
              </div>
              <div className="flex items-center gap-4">
                <p className="text-gray-500">
                  {allProducts.length} {allProducts.length === 1 ? "result" : "results"} found
                  {categoryFilter && searchQuery ? ` in ${categoryFilter}` : ""}
                </p>
                <Link
                  href="/products"
                  className="text-sm text-cyan-700 hover:text-orange-500 hover:underline font-medium"
                >
                  ← Clear filters
                </Link>
              </div>
            </>
          ) : (
            <>
              <h1 className="text-3xl font-bold text-gray-900">All Products</h1>
              <p className="text-gray-500 mt-1">Showing {allProducts.length} results</p>
            </>
          )}
        </div>
      </div>

      {allProducts.length === 0 && isSearching ? (
        <div className="max-w-[1600px] mx-auto px-4">
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <div className="text-6xl mb-4">🔍</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">No products found</h2>
            <p className="text-gray-500 mb-6">
              We couldn&apos;t find any products matching &quot;{searchQuery}&quot;.
              Try different keywords or browse all products.
            </p>
            <Link
              href="/products"
              className="inline-block bg-orange-400 hover:bg-orange-500 text-white font-bold px-6 py-3 rounded-lg transition-colors"
            >
              Browse All Products
            </Link>
          </div>
        </div>
      ) : (
        <div className="max-w-[1400px] mx-auto px-4">
          <ProductGrid title={isSearching ? "Matching Products" : "Featured Items"} products={allProducts} />
        </div>
      )}
    </main>
  );
}
