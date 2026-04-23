'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function updateServiceArea(formData: FormData): Promise<void> {
  const supabase = await createClient()
  const serviceArea = formData.get('service_area') as string

  if (!serviceArea) return;

  // Perform an upsert on the key 'service_area'
  const { error } = await supabase
    .from('admin_settings')
    .upsert(
      { key: 'service_area', value: serviceArea },
      { onConflict: 'key' }
    )

  if (error) {
    console.error("Upsert error:", error)
    return;
  }

  revalidatePath('/')
}
