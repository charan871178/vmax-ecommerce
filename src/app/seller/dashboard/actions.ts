'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function addProduct(formData: FormData) {
  const supabase = await createClient()
  
  // SECURE BACKEND CHECK: Verify user is authenticated
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  if (authError || !user) {
    redirect('/login')
  }

  const name = formData.get('name') as string
  const description = formData.get('description') as string
  const price = parseFloat(formData.get('price') as string)
  const category = formData.get('category') as string
  const image_url = formData.get('image_url') as string

  // Simple validation
  if (!name || !description || isNaN(price) || !category || !image_url) {
    redirect('/seller/add-product?error=' + encodeURIComponent("All fields are required"))
  }

  const productData = {
    name,
    description,
    price,
    category,
    image_url,
    rating: 0,
    reviews: 0,
    seller_id: user.id
  }

  const { error } = await supabase.from('products').insert(productData)

  if (error) {
    console.error("Insert error:", error)
    redirect('/seller/add-product?error=' + encodeURIComponent(error.message))
  }

  revalidatePath('/products')
  revalidatePath('/')
  redirect('/products')
}
