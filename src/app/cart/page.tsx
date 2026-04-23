"use client";

import { useCart } from "@/context/CartContext";
import Image from "next/image";
import Link from "next/link";
import { Trash2, Plus, Minus } from "lucide-react";

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, totalItems } = useCart();

  const subtotal = cart.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );

  return (
    <main className="min-h-screen bg-white py-12">
      <div className="max-w-[1400px] mx-auto px-4 grid grid-cols-1 lg:grid-cols-4 gap-10">
        
        {/* Main Cart Items Section */}
        <div className="lg:col-span-3 bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex justify-between items-end border-b border-gray-200 pb-4 mb-4">
            <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>
            <span className="text-gray-500 text-sm hidden sm:block">Price</span>
          </div>

          {cart.length === 0 ? (
            <div className="py-8">
              <h2 className="text-xl font-medium mb-4">Your Vmax Cart is empty.</h2>
              <Link href="/products" className="text-cyan-700 hover:text-orange-500 hover:underline">
                Shop today's deals
              </Link>
            </div>
          ) : (
            <div className="flex flex-col gap-6">
              {cart.map((item) => (
                <div key={item.product.id} className="flex flex-col sm:flex-row gap-6 border-b border-gray-100 pb-6">
                  {/* Product Image */}
                  <Link href={`/product/${item.product.id}`} className="shrink-0 relative w-32 sm:w-48 aspect-square bg-gray-50 rounded-md p-2">
                    <Image
                      src={item.product.image_url || "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600"}
                      alt={item.product.name}
                      fill
                      className="object-contain p-2"
                      sizes="(max-width: 768px) 150px, 200px"
                    />
                  </Link>

                  {/* Product Details & Controls */}
                  <div className="flex-1 flex flex-col">
                    <div className="flex justify-between items-start gap-4">
                      <Link href={`/product/${item.product.id}`}>
                        <h3 className="text-lg font-medium text-gray-900 line-clamp-2 hover:text-orange-500">
                          {item.product.name}
                        </h3>
                      </Link>
                      <span className="font-bold text-lg whitespace-nowrap hidden sm:block">
                        ₹{item.product.price.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </div>

                    <div className="text-sm text-green-700 my-1">In Stock</div>
                    <div className="text-sm text-gray-500 mb-4">Eligible for FREE Shipping</div>

                    {/* Controls (Mobile Price included here) */}
                    <div className="mt-auto flex items-center gap-6 flex-wrap">
                      <div className="flex items-center bg-gray-100 rounded-full border border-gray-300 overflow-hidden">
                        <button 
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="px-3 py-1.5 hover:bg-gray-200 transition-colors text-gray-700"
                        >
                          {item.quantity <= 1 ? <Trash2 size={16} /> : <Minus size={16} />}
                        </button>
                        <span className="px-3 py-1 font-medium text-sm min-w-[2rem] text-center bg-white">
                          {item.quantity}
                        </span>
                        <button 
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="px-3 py-1.5 hover:bg-gray-200 transition-colors text-gray-700"
                        >
                          <Plus size={16} />
                        </button>
                      </div>

                      <div className="w-px h-6 bg-gray-300 hidden sm:block"></div>

                      <button 
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-sm text-cyan-700 hover:text-orange-500 hover:underline"
                      >
                        Delete
                      </button>

                      {/* Mobile Price */}
                      <span className="font-bold text-lg sm:hidden ml-auto">
                        ₹{item.product.price.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
              
              {/* Bottom Subtotal (Main Section) */}
              <div className="text-right pt-2">
                <span className="text-lg">Subtotal ({totalItems} items): </span>
                <span className="text-xl font-bold">₹{subtotal.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              </div>
            </div>
          )}
        </div>

        {/* Right Sidebar - Checkout Box */}
        {cart.length > 0 && (
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 sticky top-24">
              <div className="mb-4">
                <span className="text-lg font-medium">Subtotal ({totalItems} items): </span>
                <span className="text-xl font-bold">₹{subtotal.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              </div>
              
              <Link 
                href="/checkout"
                className="w-full bg-yellow-400 hover:bg-yellow-500 text-sm font-bold text-black py-3 rounded-full transition-all shadow-sm hover:shadow-md cursor-pointer active:scale-[0.98] inline-block text-center"
              >
                Proceed to Checkout
              </Link>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
