'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'

export async function login(formData: FormData) {
  const supabase = await createClient()

  const data = {
    email: (formData.get('email') as string).trim(),
    password: formData.get('password') as string,
  }

  const { data: authData, error } = await supabase.auth.signInWithPassword(data)

  const formRole = formData.get('role') as string || 'buyer'
  const errorRedirectUrl = formRole === 'seller' ? '/login/seller' : '/login/customer'

  if (error) {
    redirect(`${errorRedirectUrl}?message=` + encodeURIComponent(error.message))
  }

  let role = 'buyer';
  if (authData.user) {
    const { data: profileData } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', authData.user.id)
      .single();
      
    if (profileData?.role) {
      role = profileData.role;
    } else {
      role = authData.user.user_metadata?.role || 'buyer';
    }
    
    if (authData.user.email === 'vmaxship@gmail.com') {
      role = 'admin';
    }
  }

  revalidatePath('/', 'layout')
  
  switch (role) {
    case 'admin':
      redirect('/admin/dashboard')
      break;
    case 'seller':
      redirect('/seller/dashboard')
      break;
    case 'buyer':
    default:
      redirect('/')
      break;
  }
}

export async function signup(formData: FormData) {
  const supabase = await createClient()

  const email = (formData.get('email') as string).trim()
  const password = formData.get('password') as string
  const role = formData.get('role') as string || 'buyer'
  
  const errorRedirectUrl = role === 'seller' ? '/login/seller' : '/login/customer'

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    redirect(`${errorRedirectUrl}?mode=signup&message=` + encodeURIComponent("Invalid email address format"))
  }

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        role,
      }
    }
  })

  if (error) {
    redirect(`${errorRedirectUrl}?mode=signup&message=` + encodeURIComponent(error.message))
  }

  revalidatePath('/', 'layout')
  
  if (role === 'seller') {
    redirect('/seller/dashboard')
  } else {
    redirect('/')
  }
}

export async function signout() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  revalidatePath('/', 'layout')
  redirect('/login')
}

export async function forgotPassword(formData: FormData) {
  const supabase = await createClient()
  const email = (formData.get('email') as string).trim()
  const returnTo = (formData.get('returnTo') as string) || '/login/customer'

  if (!email) {
    redirect(`/forgot-password?message=` + encodeURIComponent('Please enter your email address') + `&returnTo=${returnTo}`)
  }

  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/reset-password`,
  })

  if (error) {
    redirect(`/forgot-password?message=` + encodeURIComponent(error.message) + `&returnTo=${returnTo}`)
  }

  redirect(`/forgot-password?success=true&returnTo=${returnTo}`)
}

export async function resetPassword(formData: FormData) {
  const supabase = await createClient()
  const password = formData.get('password') as string
  const confirmPassword = formData.get('confirmPassword') as string

  if (!password || password.length < 6) {
    redirect('/reset-password?message=' + encodeURIComponent('Password must be at least 6 characters'))
  }

  if (password !== confirmPassword) {
    redirect('/reset-password?message=' + encodeURIComponent('Passwords do not match'))
  }

  const { error } = await supabase.auth.updateUser({ password })

  if (error) {
    redirect('/reset-password?message=' + encodeURIComponent(error.message))
  }

  redirect('/login/customer?message=' + encodeURIComponent('Password updated successfully! Please sign in.'))
}
