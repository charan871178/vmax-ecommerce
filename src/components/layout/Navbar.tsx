"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, ShoppingCart, Menu, MapPin } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useEffect, useState } from "react";
import { signout } from "@/app/login/actions";
import { useAuth } from "@/context/AuthContext";
import { useLocation } from "@/context/LocationContext";
import MegaMenu from "@/components/layout/MegaMenu";

export default function Navbar() {
  const { user, profile } = useAuth();
  const { totalItems } = useCart();
  const { location, openModal } = useLocation();
  const [serviceArea, setServiceArea] = useState<string>("Loading...");
  const router = useRouter();

  const [mounted, setMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchCategory, setSearchCategory] = useState("All");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Fetch service area from admin_settings
  useEffect(() => {
    setMounted(true);
    const fetchServiceArea = async () => {
      try {
        const { createClient } = await import('@/utils/supabase/client');
        const supabase = createClient();
        
        // 1. Initial Fetch
        const { data } = await supabase
          .from('admin_settings')
          .select('value')
          .eq('key', 'service_area')
          .single();
        
        if (data) setServiceArea(data.value);
        else setServiceArea("India 110001");

        // 2. Realtime Subscription
        const channel = supabase
          .channel('admin-settings-changes')
          .on(
            'postgres_changes',
            {
              event: 'UPDATE',
              schema: 'public',
              table: 'admin_settings',
              filter: `key=eq.service_area`
            },
            (payload) => {
              if (payload.new && payload.new.value) {
                setServiceArea(payload.new.value);
              }
            }
          )
          .subscribe();

        return () => {
          supabase.removeChannel(channel);
        };
      } catch (err) {
        setServiceArea("India 110001");
      }
    };
    fetchServiceArea();
  }, []);

  const handleSearch = (e?: React.FormEvent) => {
    e?.preventDefault();
    const query = searchQuery.trim();
    if (!query) return;

    const params = new URLSearchParams();
    params.set("search", query);
    if (searchCategory !== "All") {
      params.set("category", searchCategory);
    }
    router.push(`/products?${params.toString()}`);
  };

  const role = profile?.role?.toLowerCase();
  const isAdmin = user?.email === "vmaxship@gmail.com" || role === "admin";
  const isSeller = role === "seller";

  // Sub-nav links with proper routing
  const subNavLinks = [
    { label: "Today's Deals", href: "/deals" },
    { label: "Customer Service", href: "/help" },
    { label: "Registry", href: "/registry" },
    { label: "Gift Cards", href: "/gift-cards" },
    { label: "Sell", href: "/login/seller" },
  ];

  return (
    <header className="bg-slate-900 text-white sticky top-0 z-50">
      {/* Top Navbar */}
      <div className="flex items-center justify-between px-4 md:px-8 py-2 gap-4 w-full">
        {/* Left: Hamburger + Logo */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsMenuOpen(true)}
            className="p-1 hover:bg-slate-800 rounded-md transition-colors sm:hidden"
          >
            <Menu size={24} />
          </button>
          <Link href="/" className="flex items-center gap-1 hover:border-white border border-transparent p-1 rounded-sm transition-colors">
            <span className="text-2xl font-extrabold tracking-tighter">VMAX</span>
          </Link>
        </div>

        {/* Deliver To (Hidden on mobile) */}
        <div className="hidden lg:flex items-center gap-2">
          <div className="flex flex-col items-start border border-transparent p-1 rounded-sm text-sm text-left select-none">
            <span className="text-gray-300 text-xs px-1">Deliver to</span>
            <span className="font-bold flex items-center gap-1 px-1">
              <MapPin size={14} className="text-white" />
              {serviceArea}
            </span>
          </div>
          {isAdmin && (
            <Link 
              href="/admin/dashboard#settings" 
              className="text-[10px] text-orange-400 hover:underline font-bold uppercase tracking-tighter"
            >
              Edit
            </Link>
          )}
        </div>

        {/* Search Bar (Hidden on mobile, replaced by icon) */}
        <form onSubmit={handleSearch} className="flex-1 hidden md:flex items-center rounded-md overflow-hidden bg-white focus-within:ring-2 focus-within:ring-orange-400 max-w-2xl mx-4">
          <select
            value={searchCategory}
            onChange={(e) => setSearchCategory(e.target.value)}
            className="bg-gray-100 text-gray-700 h-10 px-2 border-r border-gray-300 outline-none text-sm cursor-pointer hover:bg-gray-200"
          >
            <option>All</option>
            <option>Electronics</option>
            <option>Books</option>
            <option>Home</option>
            <option>Fitness</option>
          </select>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Vmax"
            className="flex-1 h-10 px-3 text-black outline-none placeholder:text-gray-500"
          />
          <button
            type="submit"
            className="bg-orange-400 hover:bg-orange-500 h-10 px-4 transition-colors flex items-center justify-center text-slate-900"
          >
            <Search size={20} />
          </button>
        </form>

        {/* Right Section */}
        <div className="flex items-center gap-1 sm:gap-4 text-sm">
          {/* Mobile Search Icon */}
          <Link href="/products" className="p-2 hover:bg-slate-800 rounded-full md:hidden">
            <Search size={20} />
          </Link>

          {/* Account (Hidden on small mobile) */}
          {user ? (
            <div className="flex items-center gap-3 hidden md:flex">
              {(isSeller || isAdmin) && (
                <Link href="/seller/dashboard" className="hover:border-white border border-transparent p-1 rounded-sm transition-colors text-yellow-400 font-bold">
                  Seller Dashboard
                </Link>
              )}
              {isAdmin && (
                <Link href="/admin/dashboard" className="hover:border-white border border-transparent p-1 rounded-sm transition-colors text-red-400 font-bold">
                  Admin Dashboard
                </Link>
              )}
              <Link
                href={isAdmin ? "/admin/dashboard" : isSeller ? "/seller/dashboard" : "/profile"}
                className="flex flex-col items-start hover:border-white border border-transparent p-1 rounded-sm transition-colors cursor-pointer text-left"
              >
                <span className="text-gray-300 text-xs px-1">
                  Hello, {isAdmin ? "Admin" : user.email?.split("@")[0]}
                </span>
                <span className="font-bold flex items-center px-1">
                  {role ? role.charAt(0).toUpperCase() + role.slice(1) : "Buyer"} Account
                </span>
              </Link>
              {/* Sign Out (Desktop) */}
              <form action={signout} className="hidden md:flex items-center ml-2 border-l border-slate-700 pl-4">
                <button type="submit" className="text-gray-300 text-xs hover:text-white hover:underline transition-colors whitespace-nowrap">
                  Sign Out
                </button>
              </form>
            </div>
          ) : (
            <Link href="/login" className="flex flex-col items-start hover:border-white border border-transparent p-1 rounded-sm transition-colors cursor-pointer hidden md:flex">
              <span className="text-gray-300 text-xs px-1">Hello, sign in</span>
              <span className="font-bold flex items-center px-1">Account &amp; Lists</span>
            </Link>
          )}

          {/* Returns & Orders (Desktop only) */}
          <Link
            href={user ? "/profile" : "/login"}
            className="hidden lg:flex flex-col items-start hover:border-white border border-transparent p-1 rounded-sm transition-colors cursor-pointer"
          >
            <span className="text-gray-300 text-xs px-1">Returns</span>
            <span className="font-bold px-1">&amp; Orders</span>
          </Link>

          {/* Cart */}
          <Link href="/cart" className="flex items-center hover:border-white border border-transparent p-1 rounded-sm transition-colors cursor-pointer relative">
            <div className="relative">
              <ShoppingCart size={28} />
              <span className="absolute -top-2 -right-2 text-slate-900 font-extrabold bg-orange-400 rounded-full h-5 w-5 flex items-center justify-center text-[10px] shadow-sm">
                {mounted ? totalItems : 0}
              </span>
            </div>
            <span className="font-bold ml-2 hidden sm:block">Cart</span>
          </Link>
        </div>
      </div>

      {/* Bottom Sub-nav */}
      <div className="bg-slate-800 px-4 md:px-8 py-1 flex items-center text-sm font-medium overflow-x-auto whitespace-nowrap hide-scrollbar">
        <button
          onClick={() => setIsMenuOpen(true)}
          className="flex items-center gap-1 hover:border-white border border-transparent p-1 rounded-sm transition-colors mr-2 cursor-pointer"
        >
          <Menu size={18} />
          All
        </button>
        <Link href="/products" className="hover:border-white border border-transparent p-1 rounded-sm transition-colors mx-1">
          All Products
        </Link>
        {subNavLinks.map((link) => (
          <Link key={link.label} href={link.href} className="hover:border-white border border-transparent p-1 rounded-sm transition-colors mx-1">
            {link.label}
          </Link>
        ))}
      </div>

      {/* Mega Menu Drawer */}
      <MegaMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </header>
  );
}
