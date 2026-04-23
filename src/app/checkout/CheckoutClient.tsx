'use client'

import { useState } from 'react'
import { Address } from '@/types'
import { MapPin, CreditCard, ShoppingBag, ChevronLeft, ShieldCheck, CheckCircle2 } from 'lucide-react'
import Link from 'next/link'
import CheckoutForm from './CheckoutForm'

export default function CheckoutClient({ 
  addresses, 
  user 
}: { 
  addresses: Address[], 
  user: any 
}) {
  const [paymentMethod, setPaymentMethod] = useState<'COD' | null>(null)

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Checkout Steps */}
      <div className="lg:col-span-2 space-y-6">
        {/* 1. Shipping Address */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 bg-gray-50/50 border-b border-gray-100 flex justify-between items-center">
            <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <span className="bg-orange-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs">1</span>
              Shipping Address
            </h2>
            {addresses.length > 0 && (
              <Link href="/profile/addresses" className="text-sm text-cyan-700 hover:underline">Change</Link>
            )}
          </div>
          <div className="p-6">
            {addresses.length > 0 ? (
              <div className="flex items-start gap-4">
                <MapPin className="text-orange-500 mt-1" size={20} />
                <div>
                  <p className="font-bold text-gray-900">{addresses[0].full_name}</p>
                  <p className="text-sm text-gray-600 mt-1">
                    {addresses[0].address_line1}, {addresses[0].address_line2 && addresses[0].address_line2 + ', '}
                    {addresses[0].city}, {addresses[0].state} {addresses[0].zip_code}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">Phone: {addresses[0].phone}</p>
                </div>
              </div>
            ) : (
              <div className="text-center py-4">
                <p className="text-gray-500 mb-4">No shipping addresses found.</p>
                <Link href="/profile/addresses" className="bg-orange-400 text-white px-6 py-2 rounded-lg font-bold shadow-sm hover:bg-orange-500 transition-all">Add Address</Link>
              </div>
            )}
          </div>
        </div>

        {/* 2. Payment Method */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 bg-gray-50/50 border-b border-gray-100">
            <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <span className="bg-orange-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs">2</span>
              Payment Method
            </h2>
          </div>
          <div className="p-6">
            <div 
              onClick={() => setPaymentMethod('COD')}
              className={`relative flex items-center gap-4 p-5 border-2 rounded-xl cursor-pointer transition-all ${
                paymentMethod === 'COD' 
                  ? 'border-orange-500 bg-orange-50 shadow-md ring-1 ring-orange-200' 
                  : 'border-gray-100 bg-white hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              <div className={`p-3 rounded-lg ${paymentMethod === 'COD' ? 'bg-orange-100 text-orange-600' : 'bg-gray-100 text-gray-400'}`}>
                <CreditCard size={24} />
              </div>
              <div className="flex-1">
                <p className={`font-bold ${paymentMethod === 'COD' ? 'text-orange-900' : 'text-gray-900'}`}>Cash on Delivery (COD)</p>
                <p className="text-xs text-gray-500">Scan & Pay on Delivery available. Pay cash/UPI to courier.</p>
              </div>
              {paymentMethod === 'COD' && (
                <div className="absolute top-4 right-4 text-orange-500 animate-in zoom-in duration-300">
                  <CheckCircle2 size={24} fill="white" />
                </div>
              )}
            </div>
            
            {/* Disabled Placeholder for future methods */}
            <div className="mt-4 flex items-center gap-4 p-5 border border-gray-100 bg-gray-50/50 rounded-xl opacity-60 grayscale cursor-not-allowed">
              <div className="p-3 bg-gray-200 rounded-lg text-gray-400">
                <ShoppingBag size={24} />
              </div>
              <div>
                <p className="font-bold text-gray-400">Net Banking / Cards</p>
                <p className="text-[10px] text-gray-400">Temporarily unavailable for your location.</p>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Review Items */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 bg-gray-50/50 border-b border-gray-100">
            <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <span className="bg-orange-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs">3</span>
              Review Items & Shipping
            </h2>
          </div>
          <div className="p-6">
            <div className="flex items-center gap-2 text-xs text-green-700 font-bold bg-green-50 p-3 rounded-lg border border-green-100 mb-4">
              <ShieldCheck size={16} />
              Your order is eligible for FREE Delivery.
            </div>
            <p className="text-sm text-gray-500 italic">By placing your order, you agree to Vmax's privacy notice and conditions of use.</p>
          </div>
        </div>
      </div>

      {/* Order Summary Sidebar */}
      <div className="lg:col-span-1">
        <CheckoutForm 
          selectedAddressId={addresses[0]?.id} 
          selectedPaymentMethod={paymentMethod} 
        />
      </div>
    </div>
  )
}
