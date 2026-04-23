import { ChevronLeft, CreditCard, ShieldCheck, Wallet, Landmark, Info } from 'lucide-react'
import Link from 'next/link'

export const metadata = { title: 'Payment Options | Vmax' }

export default function PaymentsPage() {
  return (
    <main className="min-h-screen bg-gray-50 pb-16">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-[72px] z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center gap-3">
          <Link href="/profile" className="text-gray-500 hover:text-orange-500 transition-colors">
            <ChevronLeft size={20} />
          </Link>
          <h1 className="text-xl font-bold text-gray-900">Payment Options</h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="space-y-8">
          {/* Saved Methods Section */}
          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <CreditCard size={20} className="text-orange-500" />
              Cards & Wallet
            </h2>
            <div className="bg-white rounded-xl border border-gray-200 p-8 text-center border-dashed">
              <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <CreditCard size={28} className="text-gray-400" />
              </div>
              <h3 className="font-bold text-gray-800 mb-1">No saved cards</h3>
              <p className="text-sm text-gray-500 mb-6">Save your credit or debit cards for faster checkout.</p>
              <button className="bg-orange-400 hover:bg-orange-500 text-white font-bold px-6 py-2 rounded-lg transition-colors cursor-not-allowed" disabled>
                Add Card
              </button>
            </div>
          </section>

          {/* Other Methods */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Net Banking */}
            <div className="bg-white rounded-xl border border-gray-200 p-6 flex items-start gap-4 hover:shadow-sm transition-shadow">
              <div className="bg-blue-50 p-3 rounded-xl text-blue-600">
                <Landmark size={24} />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-gray-900 mb-1">Net Banking</h3>
                <p className="text-xs text-gray-500 mb-3 leading-relaxed">Choose from all major banks in India.</p>
                <span className="text-[10px] bg-blue-100 text-blue-700 font-bold px-2 py-0.5 rounded-full uppercase">Enabled</span>
              </div>
            </div>

            {/* UPI */}
            <div className="bg-white rounded-xl border border-gray-200 p-6 flex items-start gap-4 hover:shadow-sm transition-shadow">
              <div className="bg-purple-50 p-3 rounded-xl text-purple-600">
                <Wallet size={24} />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-gray-900 mb-1">Other UPI Apps</h3>
                <p className="text-xs text-gray-500 mb-3 leading-relaxed">Google Pay, PhonePe, BHIM and more.</p>
                <span className="text-[10px] bg-purple-100 text-purple-700 font-bold px-2 py-0.5 rounded-full uppercase">Enabled</span>
              </div>
            </div>
          </section>

          {/* Cash on Delivery */}
          <section className="bg-white rounded-xl border border-orange-200 p-6 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-4">
              <div className="bg-orange-50 p-3 rounded-xl text-orange-600">
                <ShieldCheck size={24} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Cash on Delivery (COD)</h3>
                <p className="text-sm text-gray-500">Pay when your package arrives. No extra charges.</p>
              </div>
            </div>
            <div className="hidden sm:block">
              <span className="text-xs font-bold text-orange-600 bg-orange-50 px-3 py-1 rounded-full uppercase border border-orange-100">
                Active Default
              </span>
            </div>
          </section>

          {/* Info Note */}
          <div className="flex gap-3 bg-gray-100 rounded-xl p-5 border border-gray-200">
            <Info size={20} className="text-gray-500 flex-shrink-0" />
            <p className="text-sm text-gray-600 leading-relaxed">
              Vmax follows international security standards (PCI DSS) to keep your payment information safe. 
              We do not store your full card details or CVV on our servers.
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
