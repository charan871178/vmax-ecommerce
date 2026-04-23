'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'

// ─────────────────────────────────────────────
// ORDERS
// ─────────────────────────────────────────────

export async function placeOrder(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const product_id = formData.get('product_id') as string
  const product_name = formData.get('product_name') as string
  const product_image = formData.get('product_image') as string
  const price = parseFloat(formData.get('price') as string)
  const quantity = parseInt(formData.get('quantity') as string) || 1

  const addressId = formData.get('address_id') as string | null

  const { error } = await supabase.from('orders').insert({
    user_id: user.id,
    product_id: product_id || null,
    product_name,
    product_image: product_image || null,
    price,
    quantity,
    status: 'confirmed',
    shipping_address_id: addressId,
  })

  if (error) {
    redirect('/profile/orders?message=' + encodeURIComponent(error.message))
  }

  revalidatePath('/profile/orders')
  redirect('/profile/orders?success=Order+placed+successfully')
}

export async function placeCartOrder(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const itemsJson = formData.get('items') as string
  if (!itemsJson) redirect('/cart')

  let items: { product_id: string; product_name: string; product_image: string; price: number; quantity: number }[]
  try {
    items = JSON.parse(itemsJson)
  } catch {
    redirect('/cart?error=Invalid+order+data')
  }

  const addressId = formData.get('address_id') as string | null
  const paymentMethod = formData.get('payment_method') as string || 'COD'

  // Fetch seller_ids for the products
  const productIds = items.map(i => i.product_id)
  const { data: prodData } = await supabase.from('products').select('id, seller_id').in('id', productIds)
  const sellerMap = new Map(prodData?.map(p => [p.id, p.seller_id]) || [])

  const rows = items.map(item => ({
    user_id: user.id,
    product_id: item.product_id || null,
    product_name: item.product_name,
    product_image: item.product_image || null,
    price: item.price,
    quantity: item.quantity,
    status: 'confirmed',
    shipping_address_id: addressId,
    payment_method: paymentMethod,
    payment_status: paymentMethod === 'COD' ? 'Pay on Delivery' : 'Paid',
    seller_id: sellerMap.get(item.product_id) || null
  }))

  const { data: insertedData, error } = await supabase.from('orders').insert(rows).select()

  if (error) {
    redirect('/checkout?error=' + encodeURIComponent(error.message))
  }

  revalidatePath('/profile/orders')
  // Pass the first order ID for the success page (multiple items will have multiple IDs but one common timestamp/batch in a real app)
  redirect(`/order-success?order_id=${insertedData[0].id}&method=${paymentMethod}`)
}

export async function cancelOrder(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const orderId = formData.get('order_id') as string

  await supabase
    .from('orders')
    .update({ status: 'cancelled' })
    .eq('id', orderId)
    .eq('user_id', user.id)

  revalidatePath('/profile/orders')
}

export async function updateOrderStatus(formData: FormData) {
  // Admin/Seller only
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const orderId = formData.get('order_id') as string
  const status = formData.get('status') as string
  const tracking_id = formData.get('tracking_id') as string | null

  const update: Record<string, string | null> = { status }
  if (tracking_id) update.tracking_id = tracking_id
  if (status === 'delivered') update.delivery_date = new Date().toISOString()

  await supabase.from('orders').update(update).eq('id', orderId)

  revalidatePath('/admin/dashboard')
  revalidatePath('/seller/dashboard')
}

// ─────────────────────────────────────────────
// ADDRESSES
// ─────────────────────────────────────────────

export async function addAddress(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { error } = await supabase.from('addresses').insert({
    user_id: user.id,
    full_name: formData.get('full_name') as string,
    phone: formData.get('phone') as string,
    address_line1: formData.get('address_line1') as string,
    address_line2: (formData.get('address_line2') as string) || null,
    city: formData.get('city') as string,
    state: formData.get('state') as string,
    zip_code: formData.get('zip_code') as string,
    country: (formData.get('country') as string) || 'India',
    is_default: false,
  })

  if (error) {
    redirect('/profile/addresses?error=' + encodeURIComponent(error.message))
  }

  revalidatePath('/profile/addresses')
  redirect('/profile/addresses')
}

export async function updateAddress(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const addressId = formData.get('address_id') as string

  const { error } = await supabase
    .from('addresses')
    .update({
      full_name: formData.get('full_name') as string,
      phone: formData.get('phone') as string,
      address_line1: formData.get('address_line1') as string,
      address_line2: (formData.get('address_line2') as string) || null,
      city: formData.get('city') as string,
      state: formData.get('state') as string,
      zip_code: formData.get('zip_code') as string,
      country: (formData.get('country') as string) || 'India',
    })
    .eq('id', addressId)
    .eq('user_id', user.id)

  if (error) {
    redirect('/profile/addresses?error=' + encodeURIComponent(error.message))
  }

  revalidatePath('/profile/addresses')
  redirect('/profile/addresses')
}

export async function deleteAddress(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const addressId = formData.get('address_id') as string
  await supabase.from('addresses').delete().eq('id', addressId).eq('user_id', user.id)

  revalidatePath('/profile/addresses')
}

export async function setDefaultAddress(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const addressId = formData.get('address_id') as string

  // Clear all defaults first
  await supabase.from('addresses').update({ is_default: false }).eq('user_id', user.id)
  // Set new default
  await supabase.from('addresses').update({ is_default: true }).eq('id', addressId).eq('user_id', user.id)

  revalidatePath('/profile/addresses')
}

// ─────────────────────────────────────────────
// WISHLIST
// ─────────────────────────────────────────────

export async function addToWishlist(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const product_id = formData.get('product_id') as string

  await supabase.from('wishlist').upsert({
    user_id: user.id,
    product_id,
  }, { onConflict: 'user_id,product_id' })

  revalidatePath('/profile/wishlist')
}

export async function removeFromWishlist(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const product_id = formData.get('product_id') as string

  await supabase.from('wishlist').delete().eq('user_id', user.id).eq('product_id', product_id)

  revalidatePath('/profile/wishlist')
  revalidatePath('/product/[id]', 'page')
}
