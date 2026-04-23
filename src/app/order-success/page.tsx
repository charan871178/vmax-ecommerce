import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import { CheckCircle2, ChevronRight, ShoppingBag, Package } from 'lucide-react'
import Link from 'next/link'

export const metadata = { title: 'Order Success | Vmax' }

export default async function OrderSuccessPage({
  searchParams
}: {
  searchParams: Promise<{ order_id?: string; method?: string }>
}) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const params = await searchParams
  const orderId = params.order_id
  const method = params.method || 'Cash on Delivery'

  if (!orderId) redirect('/profile/orders')

  // Estimated delivery date (7 days from now)
  const deliveryDate = new Date()
  deliveryDate.setDate(deliveryDate.getDate() + 7)
  const dateStr = deliveryDate.toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long'
  })

  return (
    <main className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-3xl mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          {/* Success Header */}
          <div className="bg-green-50 px-8 py-10 text-center border-b border-green-100">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-full shadow-sm mb-6 animate-in zoom-in duration-500">
              <CheckCircle2 size={48} className="text-green-500" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Order placed, thank you!</h1>
            <p className="text-green-700 font-medium">Confirmation will be sent to your email.</p>
          </div>

          {/* Order Info */}
          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 pb-8 border-b border-gray-100">
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Order Details</p>
                <p className="text-sm text-gray-600 mb-1">Order ID: <span className="font-mono font-bold text-gray-900">{orderId.toUpperCase()}</span></p>
                <p className="text-sm text-gray-600">Payment: <span className="font-bold text-gray-900">{method}</span></p>
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Estimated Delivery</p>
                <p className="text-sm font-bold text-green-700 flex items-center gap-2">
                  <Package size={16} />
                  {dateStr}
                </p>
                <p className="text-xs text-gray-500 mt-1">Guaranteed delivery by Vmax Logistics</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                href="/profile/orders" 
                className="flex-1 bg-white border border-gray-300 hover:bg-gray-50 text-gray-800 font-bold py-3 px-6 rounded-xl transition-all flex items-center justify-center gap-2"
              >
                <ShoppingBag size={20} />
                View Your Orders
              </Link>
              <Link 
                href="/products" 
                className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 px-6 rounded-xl transition-all flex items-center justify-center gap-2"
              >
                Continue Shopping
                <ChevronRight size={20} />
              </Link>
            </div>
          </div>
        </div>

        {/* Support Link */}
        <p className="text-center mt-8 text-sm text-gray-500">
          Need help with your order? <Link href="/help" className="text-cyan-700 hover:underline">Visit Customer Service</Link>
        </p>
      </div>
    </main>
  )
}
