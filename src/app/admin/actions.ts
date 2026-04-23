'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function deleteProductAction(formData: FormData) {
  const productId = formData.get('id') as string;
  if (!productId) return;

  const supabase = await createClient()
  
  // Verify admin
  const { data: { user } } = await supabase.auth.getUser()
  if (!user || user.email !== 'vmaxship@gmail.com') {
    throw new Error('Unauthorized')
  }

  const { error } = await supabase.from('products').delete().eq('id', productId)
  
  if (error) {
    console.error("Delete product error:", error)
  }

  revalidatePath('/admin/dashboard')
  revalidatePath('/products')
  revalidatePath('/')
}
