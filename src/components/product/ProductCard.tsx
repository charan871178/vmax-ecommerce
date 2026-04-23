"use client";

import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { Product } from "@/types";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  
  const fullStars = Math.floor(product.rating || 0);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigating to product detail if button is inside link area (though it's not here)
    addToCart(product);
  };

  return (
    <div className="bg-white rounded-lg p-4 flex flex-col hover:shadow-xl transition-all duration-300 border border-gray-100 group h-full">
      <Link href={`/product/${product.id}`} className="block relative w-full aspect-square mb-4 overflow-hidden rounded-md bg-gray-50 flex items-center justify-center">
        <Image
          src={product.image_url || "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600"}
          alt={product.name}
          fill
          className="object-contain p-4 group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </Link>
      
      <div className="flex-1 flex flex-col">
        <Link href={`/product/${product.id}`} className="hover:text-orange-500 transition-colors">
          <h3 className="font-medium text-gray-900 line-clamp-2 text-sm leading-tight mb-1">
            {product.name}
          </h3>
        </Link>
        
        {/* Rating */}
        <div className="flex items-center gap-1 mb-2">
          <div className="flex text-amber-400">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                size={14} 
                fill={i < fullStars ? "currentColor" : "none"} 
                className={i < fullStars ? "text-amber-400" : "text-gray-300"} 
              />
            ))}
          </div>
          <span className="text-xs text-cyan-700 hover:text-orange-500 hover:underline cursor-pointer">
            {product.reviews ? product.reviews.toLocaleString() : 0}
          </span>
        </div>

        {/* Price */}
        <div className="flex items-start mt-auto">
          <span className="text-sm font-medium relative top-1">₹</span>
          <span className="text-2xl font-bold">{Math.floor(product.price).toLocaleString('en-IN')}</span>
          <span className="text-sm font-medium relative top-1">
            {((product.price % 1) * 100).toFixed(0).padStart(2, '0')}
          </span>
        </div>
        
        <div className="text-xs text-gray-500 mt-1 flex items-center gap-1">
          <span className="font-medium text-slate-800">Prime</span>
          <span>FREE Delivery</span>
        </div>

        <button 
          onClick={handleAddToCart}
          className="mt-4 w-full bg-yellow-400 hover:bg-yellow-500 text-sm font-medium text-black py-2 rounded-full transition-colors shadow-sm hover:shadow-md cursor-pointer z-10"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
