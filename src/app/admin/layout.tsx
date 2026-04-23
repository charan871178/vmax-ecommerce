import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { createClient } from '@/utils/supabase/server';

export const metadata: Metadata = {
  title: 'Admin Dashboard | Vmax',
  description: 'Manage Vmax platform.',
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  // Double check in layout to ensure hardcoded admin logic
  if (!user || user.email !== 'vmaxship@gmail.com') {
    redirect('/?error=Unauthorized Access');
  }

  return (
    <div className="bg-gray-50 flex flex-col w-full pb-20">
      <main className="flex-1 w-full max-w-[1600px] mx-auto px-4 py-8">
        {children}
      </main>
    </div>
  );
}
