import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white pt-12 mt-auto">
      <div className="max-w-[1600px] mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 pb-12 border-b border-slate-700">
        <div>
          <h4 className="font-bold mb-4 text-lg">Get to Know Us</h4>
          <ul className="space-y-2 text-sm text-gray-300 hover:text-white">
            <li><Link href="#" className="hover:underline">Careers</Link></li>
            <li><Link href="#" className="hover:underline">Blog</Link></li>
            <li><Link href="#" className="hover:underline">About Vmax</Link></li>
            <li><Link href="#" className="hover:underline">Investor Relations</Link></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-bold mb-4 text-lg">Make Money with Us</h4>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><Link href="#" className="hover:underline">Sell products on Vmax</Link></li>
            <li><Link href="#" className="hover:underline">Sell on Vmax Business</Link></li>
            <li><Link href="#" className="hover:underline">Become an Affiliate</Link></li>
            <li><Link href="#" className="hover:underline">Advertise Your Products</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-4 text-lg">Vmax Payment Products</h4>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><Link href="#" className="hover:underline">Vmax Business Card</Link></li>
            <li><Link href="#" className="hover:underline">Shop with Points</Link></li>
            <li><Link href="#" className="hover:underline">Reload Your Balance</Link></li>
            <li><Link href="#" className="hover:underline">Vmax Currency Converter</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-4 text-lg">Let Us Help You</h4>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><Link href="#" className="hover:underline">Vmax and COVID-19</Link></li>
            <li><Link href="#" className="hover:underline">Your Account</Link></li>
            <li><Link href="#" className="hover:underline">Your Orders</Link></li>
            <li><Link href="#" className="hover:underline">Shipping Rates & Policies</Link></li>
            <li><Link href="#" className="hover:underline">Returns & Replacements</Link></li>
            <li><Link href="#" className="hover:underline">Help</Link></li>
          </ul>
        </div>
      </div>

      <div className="bg-slate-950 py-8 flex flex-col items-center justify-center gap-4">
        <Link href="/" className="flex items-center gap-1">
          <span className="text-3xl font-extrabold tracking-tighter text-white">VMAX</span>
        </Link>
        <div className="flex gap-4 text-xs text-gray-300">
          <Link href="#" className="hover:underline">Conditions of Use</Link>
          <Link href="#" className="hover:underline">Privacy Notice</Link>
          <Link href="#" className="hover:underline">Consumer Health Data Privacy Disclosure</Link>
          <Link href="#" className="hover:underline">Your Ads Privacy Choices</Link>
        </div>
        <p className="text-xs text-gray-400">© 2024-2026, Vmax.com, Inc. or its affiliates</p>
      </div>
    </footer>
  );
}
