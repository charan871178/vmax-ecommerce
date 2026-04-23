import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import { ChevronLeft, Shield, Mail, Phone, Lock, Eye, EyeOff } from 'lucide-react'
import Link from 'next/link'

export const metadata = { title: 'Login & Security | Vmax' }

export default async function SecurityPage({
  searchParams,
}: {
  searchParams: Promise<{ message?: string; success?: string }>
}) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const params = await searchParams
  const message = params.message
  const success = params.success

  return (
    <main className="min-h-screen bg-gray-50 pb-16">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-[72px] z-10">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center gap-3">
          <Link href="/profile" className="text-gray-500 hover:text-orange-500 transition-colors">
            <ChevronLeft size={20} />
          </Link>
          <h1 className="text-xl font-bold text-gray-900">Login & Security</h1>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-8">
        {success && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 text-green-800 rounded-xl text-sm font-medium">
            ✓ {decodeURIComponent(success)}
          </div>
        )}
        {message && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm">
            {decodeURIComponent(message)}
          </div>
        )}

        <div className="bg-white rounded-xl border border-gray-200 shadow-sm divide-y divide-gray-100">
          {/* Email Section */}
          <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="bg-blue-50 p-2.5 rounded-lg text-blue-600">
                <Mail size={20} />
              </div>
              <div>
                <p className="font-bold text-gray-900">Email Address</p>
                <p className="text-sm text-gray-500">{user.email}</p>
              </div>
            </div>
            <button className="text-sm font-medium text-cyan-700 hover:text-orange-600 transition-colors px-4 py-2 bg-gray-50 rounded-lg border border-gray-200 cursor-not-allowed" disabled>
              Update Email
            </button>
          </div>

          {/* Password Section */}
          <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="bg-orange-50 p-2.5 rounded-lg text-orange-600">
                <Lock size={20} />
              </div>
              <div>
                <p className="font-bold text-gray-900">Password</p>
                <p className="text-sm text-gray-500">••••••••••••</p>
              </div>
            </div>
            <Link 
              href="/forgot-password" 
              className="text-sm font-medium text-cyan-700 hover:text-orange-600 transition-colors px-4 py-2 bg-gray-50 rounded-lg border border-gray-200 text-center"
            >
              Change Password
            </Link>
          </div>

          {/* Mobile Section */}
          <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="bg-green-50 p-2.5 rounded-lg text-green-600">
                <Phone size={20} />
              </div>
              <div>
                <p className="font-bold text-gray-900">Mobile Phone Number</p>
                <p className="text-sm text-gray-500">Not added</p>
              </div>
            </div>
            <button className="text-sm font-medium text-cyan-700 hover:text-orange-600 transition-colors px-4 py-2 bg-gray-50 rounded-lg border border-gray-200 cursor-pointer">
              Add Mobile
            </button>
          </div>

          {/* 2FA Section */}
          <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="bg-purple-50 p-2.5 rounded-lg text-purple-600">
                <Shield size={20} />
              </div>
              <div>
                <p className="font-bold text-gray-900">Two-Step Verification (2SV)</p>
                <p className="text-sm text-gray-500">Enhanced security for your VMAX account</p>
              </div>
            </div>
            <button className="text-sm font-medium text-cyan-700 hover:text-orange-600 transition-colors px-4 py-2 bg-gray-50 rounded-lg border border-gray-200 cursor-pointer">
              Enable 2SV
            </button>
          </div>
        </div>

        <div className="mt-8 bg-blue-50 rounded-xl p-6 border border-blue-100">
          <div className="flex gap-3">
            <Shield size={24} className="text-blue-600 flex-shrink-0" />
            <div>
              <h3 className="font-bold text-blue-900 mb-1 text-sm uppercase tracking-wider">Account Protection</h3>
              <p className="text-sm text-blue-800 leading-relaxed">
                Vmax uses industry-standard encryption to protect your data. We will never ask for your password over phone or email. 
                Always ensure you are on <span className="font-bold">vmax.com</span> before signing in.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
