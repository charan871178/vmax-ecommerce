import { addProduct } from './actions'
import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import { Package, Plus, Truck, AlertCircle, ShoppingBag } from 'lucide-react'
import { updateOrderStatus } from '@/app/profile/actions'
import OrderFulfillment from './OrderFulfillment'

export default async function SellerDashboard({
  searchParams
}: {
  searchParams: Promise<{ error?: string }>
}) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const params = await searchParams
  const error = params.error

  // Fetch orders specifically for this seller with joined address info
  const { data: ordersData } = await supabase
    .from('orders')
    .select('*, addresses!shipping_address_id(*)')
    .eq('seller_id', user.id)
    .order('created_at', { ascending: false })
  
  const orders = (ordersData || []) as any[]

  return (
    <main className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Seller Central</h1>
          <p className="text-gray-500 mt-1">Manage your inventory and fulfill customer orders.</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm flex items-center gap-2">
            <AlertCircle size={16} />
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Order Fulfillment Section */}
          <div className="lg:col-span-2 space-y-6">
            <OrderFulfillment initialOrders={orders} sellerId={user.id} />
          </div>

          {/* Add Product Section */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Plus size={20} className="text-orange-500" />
                Add Product
              </h2>
              <form action={addProduct} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5">Product Name</label>
                  <input name="name" required className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-400 outline-none text-sm transition-all" placeholder="Vmax Gaming Laptop" />
                </div>
                
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5">Description</label>
                  <textarea name="description" required rows={3} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-400 outline-none text-sm transition-all" placeholder="Describe the product..." />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5">Price (₹)</label>
                    <input name="price" type="number" step="0.01" required className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-400 outline-none text-sm transition-all" placeholder="0.00" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5">Category</label>
                    <select name="category" required className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-400 outline-none text-sm transition-all bg-white cursor-pointer">
                      <option value="Electronics">Electronics</option>
                      <option value="Wearables">Wearables</option>
                      <option value="Home">Home</option>
                      <option value="Gaming">Gaming</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5">Image URL</label>
                  <input name="image_url" required className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-400 outline-none text-sm transition-all" placeholder="https://unsplash.com/..." />
                </div>

                <button type="submit" className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 rounded-lg transition-all shadow-sm hover:shadow-md cursor-pointer mt-2">
                  Publish Product
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
