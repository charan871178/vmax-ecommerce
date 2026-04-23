"use client";

import { useState } from "react";
import Link from "next/link";
import { X, ChevronRight, User, Package, Heart, Store, Settings, HelpCircle } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

interface SubCategory {
  name: string;
  href: string;
}

interface Category {
  name: string;
  href: string;
  subcategories: SubCategory[];
}

const categories: Category[] = [
  {
    name: "Electronics",
    href: "/products?category=Electronics",
    subcategories: [
      { name: "Mobiles & Smartphones", href: "/products?search=mobile" },
      { name: "Laptops & Computers", href: "/products?search=laptop" },
      { name: "Audio & Headphones", href: "/products?search=headphones" },
      { name: "Cameras & Photography", href: "/products?search=camera" },
      { name: "Accessories", href: "/products?search=accessories" },
    ],
  },
  {
    name: "Fashion",
    href: "/products?category=Fashion",
    subcategories: [
      { name: "Men's Clothing", href: "/products?search=men+clothing" },
      { name: "Women's Clothing", href: "/products?search=women+clothing" },
      { name: "Footwear", href: "/products?search=shoes" },
      { name: "Watches", href: "/products?search=watch" },
      { name: "Jewellery", href: "/products?search=jewellery" },
    ],
  },
  {
    name: "Home & Kitchen",
    href: "/products?category=Home",
    subcategories: [
      { name: "Furniture", href: "/products?search=furniture" },
      { name: "Kitchen Appliances", href: "/products?search=kitchen" },
      { name: "Home Decor", href: "/products?search=decor" },
      { name: "Bedding & Linen", href: "/products?search=bedding" },
    ],
  },
  {
    name: "Grocery",
    href: "/products?category=Grocery",
    subcategories: [
      { name: "Staples", href: "/products?search=staples" },
      { name: "Snacks & Beverages", href: "/products?search=snacks" },
      { name: "Dairy & Fresh", href: "/products?search=dairy" },
    ],
  },
  {
    name: "Beauty & Health",
    href: "/products?category=Beauty",
    subcategories: [
      { name: "Skincare", href: "/products?search=skincare" },
      { name: "Haircare", href: "/products?search=haircare" },
      { name: "Fragrances", href: "/products?search=perfume" },
      { name: "Health Supplements", href: "/products?search=supplements" },
    ],
  },
  {
    name: "Sports & Fitness",
    href: "/products?category=Fitness",
    subcategories: [
      { name: "Exercise Equipment", href: "/products?search=exercise" },
      { name: "Sportswear", href: "/products?search=sportswear" },
      { name: "Fitness Trackers", href: "/products?search=fitness+tracker" },
    ],
  },
  {
    name: "Books",
    href: "/products?category=Books",
    subcategories: [
      { name: "Fiction", href: "/products?search=fiction" },
      { name: "Non-Fiction", href: "/products?search=nonfiction" },
      { name: "Academic", href: "/products?search=academic" },
      { name: "Children's Books", href: "/products?search=children+books" },
    ],
  },
  {
    name: "Toys & Games",
    href: "/products?category=Toys",
    subcategories: [
      { name: "Action Figures", href: "/products?search=action+figures" },
      { name: "Board Games", href: "/products?search=board+games" },
      { name: "Educational Toys", href: "/products?search=educational+toys" },
    ],
  },
  {
    name: "Automotive",
    href: "/products?category=Automotive",
    subcategories: [
      { name: "Car Accessories", href: "/products?search=car+accessories" },
      { name: "Bike Accessories", href: "/products?search=bike+accessories" },
      { name: "Tools & Equipment", href: "/products?search=tools" },
    ],
  },
];

export default function MegaMenu({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const { user, profile } = useAuth();
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  const role = profile?.role?.toLowerCase();
  const isAdmin = user?.email === "vmaxship@gmail.com" || role === "admin";
  const isSeller = role === "seller";

  const toggleCategory = (name: string) => {
    setExpandedCategory(expandedCategory === name ? null : name);
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/50 z-[80] transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 left-0 h-full w-[320px] sm:w-[365px] bg-white z-[90] transform transition-transform duration-300 ease-in-out ${isOpen ? "translate-x-0" : "-translate-x-full"} flex flex-col shadow-2xl`}
      >
        {/* Header */}
        <div className="bg-slate-900 px-5 py-3.5 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="bg-slate-700 p-1.5 rounded-full">
              <User size={18} className="text-white" />
            </div>
            <span className="text-white font-bold text-lg">
              {user ? `Hello, ${isAdmin ? "Admin" : user.email?.split("@")[0]}` : "Hello, Sign In"}
            </span>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors p-1"
          >
            <X size={22} />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto">
          {/* Shop by Category */}
          <div className="border-b border-gray-200">
            <h3 className="px-5 pt-4 pb-2 text-xs font-bold text-gray-400 uppercase tracking-wider">
              Shop by Category
            </h3>
            {categories.map((cat) => (
              <div key={cat.name}>
                <button
                  onClick={() => toggleCategory(cat.name)}
                  className="w-full flex items-center justify-between px-5 py-3 hover:bg-gray-50 transition-colors text-left cursor-pointer"
                >
                  <span className="font-medium text-gray-800">{cat.name}</span>
                  <ChevronRight
                    size={16}
                    className={`text-gray-400 transition-transform duration-200 ${expandedCategory === cat.name ? "rotate-90" : ""}`}
                  />
                </button>
                {/* Subcategories */}
                {expandedCategory === cat.name && (
                  <div className="bg-gray-50 border-t border-gray-100">
                    <Link
                      href={cat.href}
                      onClick={onClose}
                      className="block px-8 py-2.5 text-sm text-orange-600 font-semibold hover:bg-gray-100 transition-colors"
                    >
                      See All {cat.name}
                    </Link>
                    {cat.subcategories.map((sub) => (
                      <Link
                        key={sub.name}
                        href={sub.href}
                        onClick={onClose}
                        className="block px-8 py-2.5 text-sm text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-colors"
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Programs & Features */}
          <div className="border-b border-gray-200">
            <h3 className="px-5 pt-4 pb-2 text-xs font-bold text-gray-400 uppercase tracking-wider">
              Programs &amp; Features
            </h3>
            <Link href="/deals" onClick={onClose} className="flex items-center gap-3 px-5 py-3 hover:bg-gray-50 transition-colors">
              <span className="font-medium text-gray-800">Today&apos;s Deals</span>
            </Link>
            <Link href="/gift-cards" onClick={onClose} className="flex items-center gap-3 px-5 py-3 hover:bg-gray-50 transition-colors">
              <span className="font-medium text-gray-800">Gift Cards</span>
            </Link>
            <Link href="/registry" onClick={onClose} className="flex items-center gap-3 px-5 py-3 hover:bg-gray-50 transition-colors">
              <span className="font-medium text-gray-800">Registry</span>
            </Link>
            {(isSeller || isAdmin) && (
              <Link href="/seller/dashboard" onClick={onClose} className="flex items-center gap-3 px-5 py-3 hover:bg-gray-50 transition-colors">
                <Store size={16} className="text-yellow-500" />
                <span className="font-medium text-yellow-700">Seller Central</span>
              </Link>
            )}
            {isAdmin && (
              <Link href="/admin/dashboard" onClick={onClose} className="flex items-center gap-3 px-5 py-3 hover:bg-gray-50 transition-colors">
                <Settings size={16} className="text-red-500" />
                <span className="font-medium text-red-600">Admin Panel</span>
              </Link>
            )}
          </div>

          {/* Help & Settings */}
          <div>
            <h3 className="px-5 pt-4 pb-2 text-xs font-bold text-gray-400 uppercase tracking-wider">
              Help &amp; Settings
            </h3>
            {user ? (
              <>
                <Link href={isAdmin ? "/admin/dashboard" : isSeller ? "/seller/dashboard" : "/profile"} onClick={onClose} className="flex items-center gap-3 px-5 py-3 hover:bg-gray-50 transition-colors">
                  <User size={16} className="text-gray-500" />
                  <span className="font-medium text-gray-800">Your Account</span>
                </Link>
                <Link href="/profile" onClick={onClose} className="flex items-center gap-3 px-5 py-3 hover:bg-gray-50 transition-colors">
                  <Package size={16} className="text-gray-500" />
                  <span className="font-medium text-gray-800">Your Orders</span>
                </Link>
                <Link href="/products" onClick={onClose} className="flex items-center gap-3 px-5 py-3 hover:bg-gray-50 transition-colors">
                  <Heart size={16} className="text-gray-500" />
                  <span className="font-medium text-gray-800">Wishlist</span>
                </Link>
              </>
            ) : (
              <Link href="/login" onClick={onClose} className="flex items-center gap-3 px-5 py-3 hover:bg-gray-50 transition-colors">
                <User size={16} className="text-gray-500" />
                <span className="font-medium text-gray-800">Sign In</span>
              </Link>
            )}
            <Link href="/help" onClick={onClose} className="flex items-center gap-3 px-5 py-3 hover:bg-gray-50 transition-colors">
              <HelpCircle size={16} className="text-gray-500" />
              <span className="font-medium text-gray-800">Customer Service</span>
            </Link>
          </div>

          {/* Bottom Padding */}
          <div className="h-6" />
        </div>
      </div>
    </>
  );
}
