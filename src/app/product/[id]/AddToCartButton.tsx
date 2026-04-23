"use client";

import { useCart } from "@/context/CartContext";
import { Product } from "@/types";
import { useState } from "react";

export default function AddToCartButton({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const handleAdd = () => {
    addToCart(product, quantity);
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <label htmlFor="quantity" className="text-sm font-medium text-gray-700">
          Qty:
        </label>
        <select
          id="quantity"
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
          className="bg-gray-100 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-orange-500 focus:border-orange-500 block p-2"
        >
          {[...Array(10)].map((_, i) => (
            <option key={i + 1} value={i + 1}>
              {i + 1}
            </option>
          ))}
        </select>
      </div>

      <button
        onClick={handleAdd}
        className="w-full bg-yellow-400 hover:bg-yellow-500 text-sm font-medium text-black py-3 rounded-full transition-colors shadow-sm hover:shadow-md cursor-pointer"
      >
        Add to Cart
      </button>
      
      <button className="w-full bg-orange-400 hover:bg-orange-500 text-sm font-medium text-black py-3 rounded-full transition-colors shadow-sm hover:shadow-md cursor-pointer">
        Buy Now
      </button>
    </div>
  );
}
