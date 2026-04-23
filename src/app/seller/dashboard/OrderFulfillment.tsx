'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/utils/supabase/client'
import { Truck, ShoppingBag, AlertCircle } from 'lucide-react'
import { updateOrderStatus } from '@/app/profile/actions'

export default function OrderFulfillment({ 
  initialOrders, 
  sellerId 
}: { 
  initialOrders: any[], 
  sellerId: string 
}) {
  const [orders, setOrders] = useState(initialOrders)
  const supabase = createClient()

  useEffect(() => {
    // Set up real-time subscription for the orders table
    const channel = supabase
      .channel('seller-orders')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'orders',
          filter: `seller_id=eq.${sellerId}`
        },
        async (payload) => {
          console.log('Order Change Detected:', payload)
          
          if (payload.eventType === 'INSERT') {
            // Fetch the full order with joined address for the new row
            const { data: newOrder } = await supabase
              .from('orders')
              .select('*, addresses!shipping_address_id(*)')
              .eq('id', payload.new.id)
              .single()
            
            if (newOrder) {
              setOrders(prev => [newOrder, ...prev])
            }
          } else if (payload.eventType === 'UPDATE') {
            setOrders(prev => prev.map(o => o.id === payload.new.id ? { ...o, ...payload.new } : o))
          } else if (payload.eventType === 'DELETE') {
            setOrders(prev => prev.filter(o => o.id === payload.old.id))
          }
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [supabase, sellerId])

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col h-[600px]">
      <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center">
        <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          <Truck size={20} className="text-orange-500" />
          Order Fulfillment
        </h2>
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          <span className="text-xs text-green-600 font-bold uppercase tracking-wider">Live</span>
          <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-full font-bold uppercase ml-2">{orders.length} Orders</span>
        </div>
      </div>
      <div className="overflow-x-auto flex-1 p-0">
        <table className="w-full text-left text-sm min-w-[600px]">
          <thead className="bg-gray-50 text-gray-600 sticky top-0 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 font-medium text-xs uppercase tracking-wider">Item</th>
              <th className="px-6 py-3 font-medium text-xs uppercase tracking-wider">Customer / Shipping</th>
              <th className="px-6 py-3 font-medium text-xs uppercase tracking-wider">Payment</th>
              <th className="px-6 py-3 font-medium text-xs uppercase tracking-wider text-right">Fulfillment</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {orders.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-6 py-12 text-center">
                  <ShoppingBag size={40} className="mx-auto text-gray-300 mb-2" />
                  <p className="text-gray-500">No orders received for your products yet.</p>
                </td>
              </tr>
            ) : (
              orders.map(o => (
                <tr key={o.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="font-bold text-gray-900 line-clamp-1">{o.product_name}</p>
                    <p className="text-[10px] text-gray-400 font-mono">ID: {o.id.slice(0,8).toUpperCase()}</p>
                  </td>
                  <td className="px-6 py-4">
                    {o.addresses ? (
                      <>
                        <p className="font-bold text-gray-900 text-xs">{o.addresses.full_name}</p>
                        <p className="text-[10px] text-gray-500 line-clamp-2 max-w-[180px]">
                          {o.addresses.address_line1}, {o.addresses.address_line2 && o.addresses.address_line2 + ', '}
                          {o.addresses.city}, {o.addresses.state} {o.addresses.zip_code}
                        </p>
                        <p className="text-[10px] text-orange-600 font-medium mt-1">📞 {o.addresses.phone}</p>
                      </>
                    ) : (
                      <div className="flex items-center gap-1.5 text-xs text-red-500 font-medium italic">
                        <AlertCircle size={12} />
                        Address link broken
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase mb-1 inline-block ${o.payment_method === 'COD' ? 'bg-orange-50 text-orange-600' : 'bg-blue-50 text-blue-600'}`}>
                      {o.payment_method}
                    </span>
                    <p className={`text-[10px] font-medium ${o.status === 'cancelled' ? 'text-red-500' : 'text-gray-400'}`}>
                      {o.status === 'cancelled' ? 'Payment Revoked' : o.payment_status}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col items-end gap-1">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase mb-1 ${
                        o.status === 'delivered' ? 'bg-green-100 text-green-700' :
                        o.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                        'bg-yellow-100 text-yellow-700'
                      }`}>
                        {o.status}
                      </span>
                      {o.status !== 'cancelled' && (
                        <form action={updateOrderStatus} className="flex flex-col items-end gap-1">
                          <input type="hidden" name="order_id" value={o.id} />
                          <div className="flex gap-1">
                            <select name="status" defaultValue={o.status} className="text-[10px] border border-gray-300 rounded px-2 py-1 outline-none bg-white">
                              <option value="pending">Pending</option>
                              <option value="confirmed">Confirmed</option>
                              <option value="shipped">Shipped</option>
                              <option value="delivered">Delivered</option>
                            </select>
                            <button type="submit" className="text-[10px] bg-slate-900 text-white px-3 py-1 rounded-md hover:bg-slate-800 transition-colors cursor-pointer">Update</button>
                          </div>
                          <input name="tracking_id" defaultValue={o.tracking_id || ''} placeholder="Add Tracking ID" className="text-[10px] border border-gray-200 rounded px-2 py-1 outline-none w-32" />
                        </form>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
