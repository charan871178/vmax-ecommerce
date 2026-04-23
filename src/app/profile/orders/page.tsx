import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import { cancelOrder } from '@/app/profile/actions'
import { Order } from '@/types'
import { Package, ChevronLeft, RotateCcw, ShoppingCart, X, Truck } from 'lucide-react'
import Link from 'next/link'

export const metadata = { title: 'Your Orders | Vmax' }

const statusConfig: Record<string, { label: string; color: string; bg: string }> = {
  pending:   { label: 'Pending',   color: 'text-yellow-700', bg: 'bg-yellow-100' },
  confirmed: { label: 'Confirmed', color: 'text-blue-700',   bg: 'bg-blue-100'   },
  shipped:   { label: 'Shipped',   color: 'text-indigo-700', bg: 'bg-indigo-100' },
  delivered: { label: 'Delivered', color: 'text-green-700',  bg: 'bg-green-100'  },
  cancelled: { label: 'Cancelled', color: 'text-red-700',    bg: 'bg-red-100'    },
  returned:  { label: 'Returned',  color: 'text-gray-700',   bg: 'bg-gray-100'   },
}

export default async function OrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ success?: string; message?: string }>
}) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const params = await searchParams
  const successMsg = params.success
  const errorMsg = params.message

  const { data, error } = await supabase
    .from('orders')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  const orders = (data || []) as Order[]
  const tableError = error?.message

  return (
    <main className="min-h-screen bg-gray-50 pb-16">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-[72px] z-10">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center gap-3">
          <Link href="/profile" className="text-gray-500 hover:text-orange-500 transition-colors">
            <ChevronLeft size={20} />
          </Link>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Your Orders</h1>
            <p className="text-sm text-gray-500">{orders.length} order{orders.length !== 1 ? 's' : ''} placed</p>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-6">
        {/* Messages */}
        {successMsg && (
          <div className="mb-4 p-4 bg-green-50 border border-green-200 text-green-800 rounded-xl text-sm font-medium">
            ✓ {decodeURIComponent(successMsg)}
          </div>
        )}
        {(errorMsg || tableError) && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm">
            {tableError ? (
              <>
                <p className="font-medium">Database table not set up yet.</p>
                <p className="mt-1 text-xs">Please run the orders table SQL in Supabase SQL Editor. See implementation plan for the SQL.</p>
              </>
            ) : decodeURIComponent(errorMsg!)}
          </div>
        )}

        {/* Empty State */}
        {orders.length === 0 && !tableError && (
          <div className="bg-white rounded-xl border border-gray-200 p-12 text-center shadow-sm">
            <div className="bg-orange-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Package size={36} className="text-orange-400" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">No orders yet</h2>
            <p className="text-gray-500 mb-6">When you place orders, they&apos;ll appear here.</p>
            <Link href="/products" className="inline-block bg-orange-400 hover:bg-orange-500 text-white font-bold px-8 py-3 rounded-full transition-colors">
              Start Shopping
            </Link>
          </div>
        )}

        {/* Orders List */}
        <div className="space-y-4">
          {orders.map(order => {
            const status = statusConfig[order.status] || statusConfig.pending
            const canCancel = order.status === 'pending' || order.status === 'confirmed'
            const canReturn = order.status === 'delivered'
            const orderDate = new Date(order.order_date || order.created_at).toLocaleDateString('en-IN', {
              day: 'numeric', month: 'short', year: 'numeric'
            })

            return (
              <div key={order.id} className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                {/* Order Header */}
                <div className="bg-gray-50 px-5 py-3 flex flex-wrap items-center justify-between gap-2 border-b border-gray-100">
                  <div className="flex flex-wrap gap-6 text-sm">
                    <div>
                      <p className="text-gray-500 text-xs uppercase tracking-wide">Order placed</p>
                      <p className="font-semibold text-gray-800">{orderDate}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-xs uppercase tracking-wide">Total</p>
                      <p className="font-semibold text-gray-800">₹{(order.price * order.quantity).toLocaleString('en-IN')}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-xs uppercase tracking-wide">Quantity</p>
                      <p className="font-semibold text-gray-800">{order.quantity}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs uppercase tracking-wide mb-1">Order ID</p>
                    <p className="text-xs font-mono text-gray-600">{order.id.slice(0, 8).toUpperCase()}</p>
                  </div>
                </div>

                {/* Order Body */}
                <div className="px-5 py-4 flex flex-col sm:flex-row gap-4">
                  {/* Product Image */}
                  <div className="w-20 h-20 rounded-lg bg-gray-100 flex-shrink-0 overflow-hidden">
                    {order.product_image ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img src={order.product_image} alt={order.product_name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Package size={24} className="text-gray-300" />
                      </div>
                    )}
                  </div>

                  {/* Details */}
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1 line-clamp-2">{order.product_name}</h3>
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${status.bg} ${status.color}`}>
                        <Truck size={11} />
                        {status.label}
                      </span>
                      {order.tracking_id && (
                        <span className="text-xs text-gray-500">Tracking: {order.tracking_id}</span>
                      )}
                    </div>
                    {order.delivery_date && (
                      <p className="text-xs text-green-700 mb-2">
                        Delivered on {new Date(order.delivery_date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long' })}
                      </p>
                    )}
                    <p className="text-sm font-bold text-gray-800">₹{order.price.toLocaleString('en-IN')} × {order.quantity}</p>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col gap-2 sm:items-end justify-start">
                    {order.product_id && (
                      <Link
                        href={`/product/${order.product_id}`}
                        className="flex items-center gap-2 text-sm text-cyan-700 hover:text-orange-500 font-medium hover:underline"
                      >
                        <ShoppingCart size={14} />
                        Buy Again
                      </Link>
                    )}
                    {canCancel && (
                      <form action={cancelOrder}>
                        <input type="hidden" name="order_id" value={order.id} />
                        <button
                          type="submit"
                          className="flex items-center gap-2 text-sm text-red-600 hover:text-red-800 font-medium hover:underline cursor-pointer"
                        >
                          <X size={14} />
                          Cancel Order
                        </button>
                      </form>
                    )}
                    {canReturn && (
                      <button className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-800 font-medium hover:underline cursor-pointer">
                        <RotateCcw size={14} />
                        Return/Refund
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </main>
  )
}
