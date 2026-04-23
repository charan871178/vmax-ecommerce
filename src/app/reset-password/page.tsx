import { resetPassword } from '@/app/login/actions'
import { AlertCircle, Lock } from 'lucide-react'
import Link from 'next/link'

export const metadata = {
  title: "Reset Password | Vmax",
  description: "Set a new password for your Vmax account",
};

export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ message?: string }>
}) {
  const params = await searchParams;
  const message = params.message;

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center pb-20">
      <div className="flex-1 flex flex-col w-full px-8 sm:max-w-md justify-center gap-2 mx-auto">
        <div className="flex justify-center mb-4">
          <div className="bg-green-100 p-3 rounded-full">
            <Lock className="text-green-600" size={28} />
          </div>
        </div>
        <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200">
          <form className="flex flex-col gap-2">
            <h1 className="text-2xl font-bold text-center mb-2">Set new password</h1>
            <p className="text-gray-500 text-sm text-center mb-4">
              Enter your new password below. Make sure it&apos;s at least 6 characters long.
            </p>

            <label className="text-sm font-medium mb-1" htmlFor="password">
              New Password
            </label>
            <input
              className="rounded-md px-4 py-2.5 bg-inherit border mb-4 focus:outline-none focus:ring-2 focus:ring-green-500"
              type="password"
              name="password"
              id="password"
              placeholder="••••••••"
              minLength={6}
              required
            />

            <label className="text-sm font-medium mb-1" htmlFor="confirmPassword">
              Confirm New Password
            </label>
            <input
              className="rounded-md px-4 py-2.5 bg-inherit border mb-6 focus:outline-none focus:ring-2 focus:ring-green-500"
              type="password"
              name="confirmPassword"
              id="confirmPassword"
              placeholder="••••••••"
              minLength={6}
              required
            />

            <button
              formAction={resetPassword}
              className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 font-medium rounded-full px-4 py-2.5 text-white mb-3 transition-all shadow-sm cursor-pointer"
            >
              Update Password
            </button>

            {message && (
              <p className="mt-2 p-3 bg-red-50 text-red-700 text-sm flex items-center justify-center gap-2 border border-red-200 rounded-md">
                <AlertCircle size={16} />
                {message}
              </p>
            )}

            <div className="mt-4 text-center">
              <Link href="/login" className="text-sm text-gray-500 hover:underline">
                ← Back to Sign In
              </Link>
            </div>
          </form>
        </div>
      </div>
    </main>
  )
}
