import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import { signout } from '@/app/login/actions'
import {
  Package, Shield, MapPin, CreditCard,
  Heart, Store, User, ChevronRight, Settings
} from 'lucide-react'
import Link from 'next/link'

export const metadata = {
  title: 'Your Account | Vmax',
  description: 'Manage your Vmax account, orders, addresses and more.',
}

const accountCards = [
  {
    href: '/profile/orders',
    icon: Package,
    title: 'Your Orders',
    description: 'Track, return, cancel, or buy things again',
    iconBg: 'bg-orange-100',
    iconColor: 'text-orange-600',
    border: 'hover:border-orange-300',
  },
  {
    href: '/profile/security',
    icon: Shield,
    title: 'Login & Security',
    description: 'Manage password, email and security settings',
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
    border: 'hover:border-blue-300',
  },
  {
    href: '/profile/addresses',
    icon: MapPin,
    title: 'Your Addresses',
    description: 'Add, edit or delete delivery addresses',
    iconBg: 'bg-green-100',
    iconColor: 'text-green-600',
    border: 'hover:border-green-300',
  },
  {
    href: '/profile/payments',
    icon: CreditCard,
    title: 'Payment Options',
    description: 'Manage payment methods and preferences',
    iconBg: 'bg-purple-100',
    iconColor: 'text-purple-600',
    border: 'hover:border-purple-300',
  },
  {
    href: '/profile/wishlist',
    icon: Heart,
    title: 'Your Wishlist',
    description: 'Saved items — move to cart or remove',
    iconBg: 'bg-pink-100',
    iconColor: 'text-pink-600',
    border: 'hover:border-pink-300',
  },
]

export default async function ProfilePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { data: profileData } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single()

  const role = profileData?.role?.toLowerCase() || user.user_metadata?.role || 'buyer'
  const isAdmin = user.email === 'vmaxship@gmail.com' || role === 'admin'
  const isSeller = role === 'seller'

  // Fetch quick stats
  const { count: orderCount } = await supabase
    .from('orders')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', user.id)

  const { count: wishlistCount } = await supabase
    .from('wishlist')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', user.id)

  const { count: addressCount } = await supabase
    .from('addresses')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', user.id)

  const displayName = user.email?.split('@')[0] ?? 'User'
  const memberSince = new Date(user.created_at).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header Banner */}
      <div className="bg-slate-900 text-white py-8">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center gap-4">
            <div className="bg-orange-400 w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold text-slate-900">
              {displayName[0]?.toUpperCase()}
            </div>
            <div>
              <h1 className="text-2xl font-bold">Hello, {displayName}</h1>
              <p className="text-gray-400 text-sm capitalize">{role} Account · Member since {memberSince}</p>
              <p className="text-gray-500 text-xs mt-0.5">{user.email}</p>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-4 mt-6">
            {[
              { label: 'Orders', value: orderCount ?? 0 },
              { label: 'Wishlist', value: wishlistCount ?? 0 },
              { label: 'Addresses', value: addressCount ?? 0 },
            ].map(stat => (
              <div key={stat.label} className="bg-slate-800 rounded-lg p-3 text-center">
                <p className="text-2xl font-bold text-orange-400">{stat.value}</p>
                <p className="text-gray-400 text-xs">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <h2 className="text-xl font-bold text-gray-800 mb-5">Your Account</h2>

        {/* Main Account Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {accountCards.map(card => (
            <Link
              key={card.href}
              href={card.href}
              className={`bg-white rounded-xl border border-gray-200 ${card.border} p-6 flex items-start gap-4 transition-all hover:shadow-md group`}
            >
              <div className={`${card.iconBg} p-3 rounded-xl flex-shrink-0`}>
                <card.icon size={24} className={card.iconColor} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-gray-900 mb-1 group-hover:text-orange-600 transition-colors">{card.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{card.description}</p>
              </div>
              <ChevronRight size={18} className="text-gray-300 group-hover:text-orange-400 transition-colors flex-shrink-0 mt-1" />
            </Link>
          ))}

          {/* Seller Dashboard Card (conditional) */}
          {(isSeller || isAdmin) && (
            <Link
              href="/seller/dashboard"
              className="bg-white rounded-xl border border-yellow-200 hover:border-yellow-400 p-6 flex items-start gap-4 transition-all hover:shadow-md group"
            >
              <div className="bg-yellow-100 p-3 rounded-xl flex-shrink-0">
                <Store size={24} className="text-yellow-600" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-gray-900 mb-1 group-hover:text-yellow-600 transition-colors">Seller Dashboard</h3>
                <p className="text-sm text-gray-500 leading-relaxed">Manage products, view orders received</p>
              </div>
              <ChevronRight size={18} className="text-gray-300 group-hover:text-yellow-400 transition-colors flex-shrink-0 mt-1" />
            </Link>
          )}

          {/* Admin Panel Card (conditional) */}
          {isAdmin && (
            <Link
              href="/admin/dashboard"
              className="bg-white rounded-xl border border-red-200 hover:border-red-400 p-6 flex items-start gap-4 transition-all hover:shadow-md group"
            >
              <div className="bg-red-100 p-3 rounded-xl flex-shrink-0">
                <Settings size={24} className="text-red-600" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-gray-900 mb-1 group-hover:text-red-600 transition-colors">Admin Panel</h3>
                <p className="text-sm text-gray-500 leading-relaxed">Manage users, products and platform</p>
              </div>
              <ChevronRight size={18} className="text-gray-300 group-hover:text-red-400 transition-colors flex-shrink-0 mt-1" />
            </Link>
          )}
        </div>

        {/* Account Info + Sign Out */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gray-100 p-2.5 rounded-full">
              <User size={20} className="text-gray-600" />
            </div>
            <div>
              <p className="font-semibold text-gray-900">{displayName}</p>
              <p className="text-sm text-gray-500">{user.email}</p>
            </div>
          </div>
          <form action={signout}>
            <button className="bg-red-50 hover:bg-red-100 text-red-600 text-sm font-medium px-5 py-2 rounded-lg transition-colors cursor-pointer">
              Sign Out
            </button>
          </form>
        </div>
      </div>
    </main>
  )
}
