'use client'

import { useState } from 'react'
import { Heart } from 'lucide-react'
import { addToWishlist, removeFromWishlist } from '@/app/profile/actions'

export default function WishlistButton({ 
  productId, 
  initialIsWishlisted = false 
}: { 
  productId: string, 
  initialIsWishlisted?: boolean 
}) {
  const [isWishlisted, setIsWishlisted] = useState(initialIsWishlisted)
  const [loading, setLoading] = useState(false)

  const toggleWishlist = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    const formData = new FormData()
    formData.append('product_id', productId)

    try {
      if (isWishlisted) {
        await removeFromWishlist(formData)
        setIsWishlisted(false)
      } else {
        await addToWishlist(formData)
        setIsWishlisted(true)
      }
    } catch (err) {
      console.error("Wishlist toggle failed", err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <button 
      onClick={toggleWishlist}
      disabled={loading}
      className={`w-full mt-3 flex items-center justify-center gap-2 py-2 px-4 rounded-full border transition-all text-sm font-medium cursor-pointer shadow-sm active:scale-[0.98] ${
        isWishlisted 
          ? 'bg-pink-50 border-pink-200 text-pink-600 hover:bg-pink-100' 
          : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
      }`}
    >
      <Heart size={18} fill={isWishlisted ? "currentColor" : "none"} className={loading ? 'animate-pulse' : ''} />
      {isWishlisted ? 'Wishlisted' : 'Add to Wishlist'}
    </button>
  )
}
