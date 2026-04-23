'use client'

import { useCart } from '@/context/CartContext'
import { placeCartOrder } from '@/app/profile/actions'
import { useState } from 'react'
import { Lock, AlertCircle } from 'lucide-react'

export default function CheckoutForm({ 
  selectedAddressId, 
  selectedPaymentMethod 
}: { 
  selectedAddressId?: string,
  selectedPaymentMethod: 'COD' | null
}) {
  const { cart, totalItems } = useCart()
  const [loading, setLoading] = useState(false)

  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0)
  const shipping = 0
  const tax = subtotal * 0.05 // 5% example tax
  const total = subtotal + shipping + tax

  const canPlaceOrder = !!selectedAddressId && !!selectedPaymentMethod

  const handleSubmit = async (e: React.FormEvent) => {
    if (!canPlaceOrder) {
      e.preventDefault()
      return
    }
    setLoading(true)
  }

  if (cart.length === 0) {
    return (
      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm text-center">
        <p className="text-gray-500 mb-4">Your cart is empty.</p>
        <a href="/products" className="text-cyan-700 hover:underline font-medium">Continue shopping</a>
      </div>
    )
  }

  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm sticky top-24">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Order Summary</h3>
      
      <div className="space-y-2 text-sm text-gray-600 mb-4 pb-4 border-b border-gray-100">
        <div className="flex justify-between">
          <span>Items ({totalItems}):</span>
          <span>₹{subtotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
        </div>
        <div className="flex justify-between">
          <span>Shipping & handling:</span>
          <span>₹{shipping.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
        </div>
        <div className="flex justify-between">
          <span>Estimated tax (5%):</span>
          <span>₹{tax.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
        </div>
      </div>

      <div className="flex justify-between text-xl font-bold text-red-700 mb-6">
        <span>Order Total:</span>
        <span>₹{total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
      </div>

      <form action={placeCartOrder} onSubmit={handleSubmit}>
        <input 
          type="hidden" 
          name="items" 
          value={JSON.stringify(cart.map(item => ({
            product_id: item.product.id,
            product_name: item.product.name,
            product_image: item.product.image_url,
            price: item.product.price,
            quantity: item.quantity
          })))} 
        />
        <input type="hidden" name="address_id" value={selectedAddressId} />
        <input type="hidden" name="payment_method" value={selectedPaymentMethod || ''} />
        
        <button 
          type="submit"
          disabled={loading || !canPlaceOrder}
          className="w-full bg-yellow-400 hover:bg-yellow-500 disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed text-black font-bold py-3 rounded-lg transition-all shadow-sm hover:shadow-md cursor-pointer flex items-center justify-center gap-2"
        >
          {loading ? (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
              Placing order...
            </div>
          ) : (
            <>
              <Lock size={16} />
              Place your order
            </>
          )}
        </button>
      </form>

      {!canPlaceOrder && (
        <div className="mt-4 p-3 bg-blue-50 text-blue-700 text-[11px] rounded-lg border border-blue-100 flex items-start gap-2">
          <AlertCircle size={14} className="shrink-0 mt-0.5" />
          <p>Please select a shipping address and payment method to continue.</p>
        </div>
      )}

      <p className="text-[10px] text-gray-500 mt-6 text-center leading-tight">
        By placing your order, you agree to Vmax&apos;s <span className="text-cyan-700">privacy notice</span> and <span className="text-cyan-700">conditions of use</span>.
      </p>
    </div>
  )
}
