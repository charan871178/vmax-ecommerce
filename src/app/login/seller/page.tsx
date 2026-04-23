import { login, signup } from '@/app/login/actions'
import { AlertCircle, Store } from 'lucide-react'
import Link from 'next/link'

export default async function SellerLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ message?: string, mode?: string }>
}) {
  const params = await searchParams;
  const message = params.message;
  const isSignUp = params.mode === 'signup';
  
  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center pb-20">
      <div className="flex-1 flex flex-col w-full px-8 sm:max-w-md justify-center gap-2 mx-auto">
        <div className="flex justify-center mb-4">
          <div className="bg-yellow-100 p-3 rounded-full">
            <Store className="text-yellow-600" size={28} />
          </div>
        </div>
        <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200">
          <form className="animate-in flex-1 flex flex-col w-full justify-center gap-2 text-foreground">
            <h1 className="text-2xl font-bold text-center mb-6">
              {isSignUp ? "Join Vmax as a Seller" : "Seller Central Login"}
            </h1>
            
            <input type="hidden" name="role" value="seller" />
            
            <label className="text-sm font-medium mb-1" htmlFor="email">
              Email
            </label>
            <input
              className="rounded-md px-4 py-2 bg-inherit border mb-4 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              name="email"
              placeholder="seller@example.com"
              required
            />
            
            <label className="text-sm font-medium mb-1" htmlFor="password">
              Password
            </label>
            <input
              className="rounded-md px-4 py-2 bg-inherit border mb-2 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              type="password"
              name="password"
              placeholder="••••••••"
              required
            />
            {!isSignUp && (
              <div className="text-right mb-4">
                <Link href="/forgot-password?returnTo=/login/seller" className="text-xs text-yellow-600 hover:text-orange-500 hover:underline">
                  Forgot your password?
                </Link>
              </div>
            )}
            {isSignUp && <div className="mb-4" />}
            
            {isSignUp ? (
              <button
                formAction={signup}
                className="bg-yellow-400 hover:bg-yellow-500 font-medium rounded-full px-4 py-2 text-black mb-3 transition-colors shadow-sm cursor-pointer"
              >
                Create Seller Account
              </button>
            ) : (
              <button
                formAction={login}
                className="bg-yellow-400 hover:bg-yellow-500 font-medium rounded-full px-4 py-2 text-black mb-3 transition-colors shadow-sm cursor-pointer"
              >
                Sign In to Seller Central
              </button>
            )}
            
            {!isSignUp && (
              <>
                <div className="relative flex items-center py-2">
                  <div className="flex-grow border-t border-gray-200"></div>
                  <span className="flex-shrink-0 mx-4 text-gray-400 text-sm">New to Vmax Sellers?</span>
                  <div className="flex-grow border-t border-gray-200"></div>
                </div>

                <Link
                  href="/login/seller?mode=signup"
                  className="border border-gray-300 hover:bg-gray-50 font-medium rounded-full px-4 py-2 text-gray-900 mb-2 transition-colors cursor-pointer text-center block w-full"
                >
                  Create your Seller account
                </Link>
              </>
            )}

            {isSignUp && (
              <div className="mt-2 text-center">
                <Link href="/login/seller" className="text-sm text-yellow-700 hover:text-orange-500 hover:underline">
                  Already a seller? Sign In
                </Link>
              </div>
            )}
            
            {message && (
              <p className="mt-4 p-3 bg-red-50 text-red-700 text-sm flex items-center justify-center gap-2 border border-red-200 rounded-md">
                <AlertCircle size={16} />
                {message}
              </p>
            )}

            <div className="mt-6 text-center">
              <Link href="/login" className="text-sm text-gray-500 hover:underline">
                ← Back to Login Selection
              </Link>
            </div>
          </form>
        </div>
      </div>
    </main>
  )
}
