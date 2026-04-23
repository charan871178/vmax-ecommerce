import { forgotPassword } from '@/app/login/actions'
import { AlertCircle, CheckCircle, Mail, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export const metadata = {
  title: "Forgot Password | Vmax",
  description: "Reset your Vmax account password",
};

export default async function ForgotPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ message?: string; success?: string; returnTo?: string }>
}) {
  const params = await searchParams;
  const message = params.message;
  const success = params.success === 'true';
  const returnTo = params.returnTo || '/login/customer';

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center pb-20">
      <div className="flex-1 flex flex-col w-full px-8 sm:max-w-md justify-center gap-2 mx-auto">
        <div className="flex justify-center mb-4">
          <div className="bg-orange-100 p-3 rounded-full">
            <Mail className="text-orange-600" size={28} />
          </div>
        </div>
        <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200">
          {success ? (
            /* Success State */
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="bg-green-100 p-3 rounded-full">
                  <CheckCircle className="text-green-600" size={32} />
                </div>
              </div>
              <h1 className="text-2xl font-bold mb-3">Check your email</h1>
              <p className="text-gray-600 mb-6 leading-relaxed">
                We&apos;ve sent a password reset link to your email address. 
                Please check your inbox (and spam folder) and click the link to reset your password.
              </p>
              <p className="text-sm text-gray-400 mb-6">
                The link will expire in 1 hour for security.
              </p>
              <Link
                href={returnTo}
                className="inline-flex items-center gap-2 text-sm text-cyan-700 hover:text-orange-500 hover:underline font-medium"
              >
                <ArrowLeft size={14} />
                Back to Sign In
              </Link>
            </div>
          ) : (
            /* Form State */
            <form className="flex flex-col gap-2">
              <h1 className="text-2xl font-bold text-center mb-2">Forgot your password?</h1>
              <p className="text-gray-500 text-sm text-center mb-4">
                Enter the email address associated with your account and we&apos;ll send you a link to reset your password.
              </p>
              
              <input type="hidden" name="returnTo" value={returnTo} />

              <label className="text-sm font-medium mb-1" htmlFor="email">
                Email Address
              </label>
              <input
                className="rounded-md px-4 py-2.5 bg-inherit border mb-4 focus:outline-none focus:ring-2 focus:ring-orange-400"
                name="email"
                id="email"
                type="email"
                placeholder="you@example.com"
                required
              />

              <button
                formAction={forgotPassword}
                className="bg-gradient-to-r from-orange-400 to-orange-500 hover:from-orange-500 hover:to-orange-600 font-medium rounded-full px-4 py-2.5 text-white mb-3 transition-all shadow-sm cursor-pointer"
              >
                Send Reset Link
              </button>

              {message && (
                <p className="mt-2 p-3 bg-red-50 text-red-700 text-sm flex items-center justify-center gap-2 border border-red-200 rounded-md">
                  <AlertCircle size={16} />
                  {message}
                </p>
              )}

              <div className="mt-4 text-center">
                <Link
                  href={returnTo}
                  className="inline-flex items-center gap-2 text-sm text-gray-500 hover:underline"
                >
                  <ArrowLeft size={14} />
                  Back to Sign In
                </Link>
              </div>
            </form>
          )}
        </div>
      </div>
    </main>
  )
}
