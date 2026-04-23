import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import { Address } from '@/types'
import { ChevronLeft, ShieldCheck } from 'lucide-react'
import Link from 'next/link'
import CheckoutClient from './CheckoutClient'

export const metadata = { title: 'Checkout | Vmax' }

export default async function CheckoutPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>
}) {
  const params = await searchParams
  const errorMsg = params.error
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) {
    redirect('/login?next=/checkout')
  }

  // Fetch addresses for the user
  const { data: addressesData } = await supabase
    .from('addresses')
    .select('*')
    .eq('user_id', user.id)
    .order('is_default', { ascending: false })

  const addresses = (addressesData || []) as Address[]

  return (
    <main className="min-h-screen bg-gray-50 pb-20">
      <div className="py-8">
        {errorMsg && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm flex items-center gap-2">
            <ShieldCheck className="text-red-500" size={16} />
            {decodeURIComponent(errorMsg)}
          </div>
        )}

        <div className="flex items-center gap-4 mb-8">
          <Link href="/cart" className="text-gray-500 hover:text-orange-500 transition-colors">
            <ChevronLeft size={24} />
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Checkout</h1>
        </div>

        <CheckoutClient addresses={addresses} user={user} />
      </div>
    </main>
  )
}
