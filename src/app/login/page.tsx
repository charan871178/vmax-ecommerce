import Link from 'next/link'
import { ShoppingBag, Store } from 'lucide-react'

export default function LoginPortalPage() {
  return (
    <main className="min-h-[90vh] bg-white flex flex-col items-center justify-center py-16">
      <div className="w-full max-w-[1400px] mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-6xl font-black text-gray-900 tracking-tightest mb-6">VMAX</h1>
          <p className="text-2xl text-gray-500 mb-20 font-medium">Select your portal to continue</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <Link href="/login/customer" className="group flex flex-col items-center p-12 rounded-2xl hover:bg-slate-50 transition-all border-2 border-transparent hover:border-slate-100 cursor-pointer">
              <div className="bg-slate-900 text-white p-6 rounded-full mb-8 group-hover:scale-110 transition-transform shadow-xl">
                <ShoppingBag size={48} />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Customer</h2>
              <p className="text-gray-500 text-lg">Shop millions of products and manage your orders.</p>
            </Link>
            
            <Link href="/login/seller" className="group flex flex-col items-center p-12 rounded-2xl hover:bg-slate-50 transition-all border-2 border-transparent hover:border-slate-100 cursor-pointer">
              <div className="bg-orange-500 text-white p-6 rounded-full mb-8 group-hover:scale-110 transition-transform shadow-xl">
                <Store size={48} />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Seller Central</h2>
              <p className="text-gray-500 text-lg">Manage inventory and grow your business.</p>
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
