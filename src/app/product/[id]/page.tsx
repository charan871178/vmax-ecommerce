import { notFound } from "next/navigation";
import Image from "next/image";
import { Star, Truck, ShieldCheck, ArrowLeft } from "lucide-react";
import Link from "next/link";
import AddToCartButton from "./AddToCartButton";
import { Product } from "@/types";
import WishlistButton from "./WishlistButton";
import { createClient } from "@/utils/supabase/server";

export const revalidate = 0;

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabaseServer = await createClient();
  const { data: { user } } = await supabaseServer.auth.getUser();

  // Check if wishlisted
  let isWishlisted = false;
  if (user) {
    const { data: wishlistData } = await supabaseServer
      .from("wishlist")
      .select("id")
      .eq("user_id", user.id)
      .eq("product_id", id)
      .single();
    isWishlisted = !!wishlistData;
  }
  
  const { data } = await supabaseServer
    .from("products")
    .select("*")
    .eq("id", id)
    .single();

  const product = data as Product | null;

  if (!product) {
    notFound();
  }

  const fullStars = Math.floor(product.rating || 0);

  return (
    <main className="min-h-screen bg-white pb-20">
      <div className="bg-gray-100 py-2 mb-6">
        <div className="max-w-[1600px] mx-auto px-4">
          <Link href="/products" className="text-sm text-cyan-700 hover:text-orange-500 hover:underline flex items-center gap-1 w-fit">
            <ArrowLeft size={16} />
            Back to results
          </Link>
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
        {/* Product Image Section */}
        <div className="lg:col-span-2 flex justify-center sticky top-24 h-fit">
          <div className="relative w-full aspect-square max-w-lg bg-gray-50 rounded-lg p-8 border border-gray-100">
            <Image
              src={product.image_url || "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600"}
              alt={product.name}
              fill
              className="object-contain"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </div>
        </div>

        {/* Product Info Section */}
        <div className="lg:col-span-2 flex flex-col pt-4">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-tight mb-2">
            {product.name}
          </h1>
          
          {/* Rating */}
          <div className="flex items-center gap-4 mb-4 pb-4 border-b border-gray-200">
            <div className="flex items-center gap-1">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={18} 
                    fill={i < fullStars ? "currentColor" : "none"} 
                    className={i < fullStars ? "text-amber-400" : "text-gray-300"} 
                  />
                ))}
              </div>
              <span className="text-sm font-medium ml-1">{product.rating}</span>
            </div>
            <span className="text-sm text-cyan-700 hover:text-orange-500 hover:underline cursor-pointer">
              {product.reviews ? product.reviews.toLocaleString() : 0} ratings
            </span>
          </div>

          {/* Price */}
          <div className="mb-6">
            <div className="flex items-start">
              <span className="text-lg font-medium relative top-1 text-gray-900">₹</span>
              <span className="text-4xl font-bold text-gray-900">{Math.floor(product.price).toLocaleString('en-IN')}</span>
              <span className="text-lg font-medium relative top-1 text-gray-900">
                {((product.price % 1) * 100).toFixed(0).padStart(2, '0')}
              </span>
            </div>
            <p className="text-sm text-gray-500 mt-1">FREE Returns</p>
          </div>

          {/* Description */}
          <div className="mb-8">
            <h3 className="font-bold text-lg mb-2">About this item</h3>
            <p className="text-gray-700 leading-relaxed">
              {product.description}
            </p>
            <ul className="list-disc pl-5 mt-4 text-gray-700 space-y-1">
              <li>Category: {product.category}</li>
              <li>100% Authentic product</li>
              <li>Manufactured with premium materials</li>
            </ul>
          </div>
        </div>

        {/* Buy Box Section */}
        <div className="lg:col-span-1">
          <div className="border border-gray-300 rounded-lg p-5 sticky top-24">
            <div className="text-xl font-bold text-gray-900 mb-2">
              ₹{product.price.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            <div className="text-sm text-gray-600 mb-4">
              <span className="text-cyan-700 hover:underline cursor-pointer">FREE delivery</span> 
              <span className="font-bold text-gray-900"> Thursday, Oct 24.</span>
            </div>
            <div className="text-green-700 text-lg font-medium mb-4">
              In Stock
            </div>

            <AddToCartButton product={product} />
            <WishlistButton productId={product.id} initialIsWishlisted={isWishlisted} />

            <div className="mt-6 flex flex-col gap-3 text-sm text-gray-600">
              <div className="flex items-start gap-3">
                <Truck size={18} className="text-gray-400 mt-0.5" />
                <div className="flex flex-col">
                  <span className="text-gray-500">Ships from</span>
                  <span className="text-gray-900">Vmax</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck size={18} className="text-gray-400 mt-0.5" />
                <div className="flex flex-col">
                  <span className="text-gray-500">Sold by</span>
                  <span className="text-gray-900">Vmax</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
