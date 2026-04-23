import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => request.cookies.set(name, value));
          supabaseResponse = NextResponse.next({
            request,
          });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Helper: fetch the user's role from public.profiles, normalize to lowercase.
  // Falls back to user_metadata.role, then to 'buyer'.
  const getUserRole = async (userId: string): Promise<string> => {
    const { data } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', userId)
      .single();

    const raw = data?.role || user?.user_metadata?.role || 'buyer';
    return raw.trim().toLowerCase();
  };

  // Determine role once (only if user exists)
  let role = 'buyer';
  const isAdmin = user?.email === 'vmaxship@gmail.com';
  if (user) {
    role = await getUserRole(user.id);
    if (isAdmin) role = 'admin';
  }

  // --- Route Protection ---

  // 1. Admin routes: only the hardcoded admin email
  if (request.nextUrl.pathname.startsWith('/admin')) {
    if (!user || !isAdmin) {
      const url = request.nextUrl.clone();
      url.pathname = '/';
      url.searchParams.set('error', 'Unauthorized Access');
      return NextResponse.redirect(url);
    }
  }

  // 2. Seller routes: must be logged in AND have 'seller' or 'admin' role
  if (request.nextUrl.pathname.startsWith('/seller')) {
    if (!user) {
      const url = request.nextUrl.clone();
      url.pathname = '/login';
      return NextResponse.redirect(url);
    }
    if (role !== 'seller' && role !== 'admin') {
      const url = request.nextUrl.clone();
      url.pathname = '/';
      url.searchParams.set('error', 'Only sellers can access the dashboard');
      return NextResponse.redirect(url);
    }
  }

  // 3. Already-logged-in users visiting /login → redirect to their dashboard
  if (user && request.nextUrl.pathname.startsWith('/login')) {
    const url = request.nextUrl.clone();
    switch (role) {
      case 'admin':
        url.pathname = '/admin/dashboard';
        break;
      case 'seller':
        url.pathname = '/seller/dashboard';
        break;
      default:
        url.pathname = '/';
        break;
    }
    return NextResponse.redirect(url);
  }

  return supabaseResponse;
}
