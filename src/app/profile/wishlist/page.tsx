import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import { removeFromWishlist } from '@/app/profile/actions'
import { Product } from '@/types'
import { Heart, ChevronLeft, ShoppingCart, Trash2, Package } from 'lucide-react'
import Link from 'next/link'

export const metadata = { title: 'Your Wishlist | Vmax' }

export default async function WishlistPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data, error } = await supabase
    .from('wishlist')
    .select('*, products(*)')
    .eq('user_id', user.id)

  const wishlistItems = data || []
  const tableError = error?.message

  return (
    <main className="min-h-screen bg-gray-50 pb-16">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-[72px] z-10">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center gap-3">
          <Link href="/profile" className="text-gray-500 hover:text-orange-500 transition-colors">
            <ChevronLeft size={20} />
          </Link>
          <h1 className="text-xl font-bold text-gray-900">Your Wishlist</h1>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8">
        {tableError && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm font-medium">
            Table error: Please run the wishlist table SQL in Supabase.
          </div>
        )}

        {wishlistItems.length === 0 && !tableError ? (
          <div className="bg-white rounded-xl border border-gray-200 p-16 text-center shadow-sm max-w-2xl mx-auto">
            <div className="bg-pink-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart size={48} className="text-pink-400" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Your wishlist is empty</h2>
            <p className="text-gray-500 mb-8 leading-relaxed">
              Save items you want to buy later. They will appear here until you move them to cart or remove them.
            </p>
            <Link href="/products" className="inline-block bg-orange-400 hover:bg-orange-500 text-white font-bold px-10 py-3 rounded-full transition-colors shadow-sm hover:shadow-md">
              Discover Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {wishlistItems.map((item: any) => {
              const product = item.products as Product
              if (!product) return null

              return (
                <div key={item.id} className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col group hover:shadow-md transition-shadow">
                  <Link href={`/product/${product.id}`} className="block aspect-square relative bg-gray-50 p-6">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img 
                      src={product.image_url} 
                      alt={product.name} 
                      className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300"
                    />
                  </Link>
                  
                  <div className="p-5 flex-1 flex flex-col">
                    <Link href={`/product/${product.id}`}>
                      <h3 className="font-bold text-gray-900 mb-1 line-clamp-2 hover:text-orange-500 transition-colors">{product.name}</h3>
                    </Link>
                    <p className="text-sm text-gray-500 mb-3">{product.category}</p>
                    <p className="text-xl font-bold text-gray-900 mb-5">₹{product.price.toLocaleString('en-IN')}</p>

                    <div className="mt-auto space-y-2">
                      <button className="w-full bg-orange-400 hover:bg-orange-500 text-white font-bold py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2 text-sm shadow-sm cursor-pointer">
                        <ShoppingCart size={16} />
                        Add to Cart
                      </button>
                      <form action={removeFromWishlist}>
                        <input type="hidden" name="product_id" value={product.id} />
                        <button type="submit" className="w-full bg-gray-50 hover:bg-red-50 text-gray-600 hover:text-red-600 font-medium py-2 rounded-lg transition-colors flex items-center justify-center gap-2 text-xs border border-gray-100 hover:border-red-100 cursor-pointer">
                          <Trash2 size={14} />
                          Remove Item
                        </button>
                      </form>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </main>
  )
}
