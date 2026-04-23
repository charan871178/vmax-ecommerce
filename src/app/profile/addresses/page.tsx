import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import { addAddress, deleteAddress, setDefaultAddress, updateAddress } from '@/app/profile/actions'
import { Address } from '@/types'
import { MapPin, Plus, Trash2, ChevronLeft, Home, Building, Pencil } from 'lucide-react'
import Link from 'next/link'

export const metadata = { title: 'Your Addresses | Vmax' }

export default async function AddressesPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; edit?: string }>
}) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data, error } = await supabase
    .from('addresses')
    .select('*')
    .eq('user_id', user.id)
    .order('is_default', { ascending: false })
    .order('created_at', { ascending: false })

  const addresses = (data || []) as Address[]
  const tableError = error?.message
  const params = await searchParams
  const errorMsg = params.error
  const editId = params.edit
  const editAddress = addresses.find(a => a.id === editId)

  return (
    <main className="min-h-screen bg-gray-50 pb-16">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-[72px] z-10">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center gap-3">
          <Link href="/profile" className="text-gray-500 hover:text-orange-500 transition-colors">
            <ChevronLeft size={20} />
          </Link>
          <h1 className="text-xl font-bold text-gray-900">Your Addresses</h1>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8">
        {(errorMsg || tableError) && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm">
            {tableError ? "Please run the addresses table SQL in your Supabase SQL Editor." : decodeURIComponent(errorMsg!)}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Add New Address Card */}
          <Link href="/profile/addresses" className="bg-white rounded-xl border-2 border-dashed border-gray-300 p-8 flex flex-col items-center justify-center gap-4 hover:border-orange-400 hover:bg-orange-50 transition-all group cursor-pointer h-full min-h-[220px]">
            <div className="bg-gray-100 p-3 rounded-full group-hover:bg-orange-100 transition-colors">
              <Plus size={32} className="text-gray-400 group-hover:text-orange-500" />
            </div>
            <p className="font-bold text-gray-700 group-hover:text-orange-600">Add Address</p>
          </Link>

          {/* Address Cards */}
          {addresses.map((address) => (
            <div 
              key={address.id} 
              className={`bg-white rounded-xl border shadow-sm flex flex-col h-full min-h-[220px] ${address.is_default ? 'border-orange-400 ring-1 ring-orange-400' : 'border-gray-200'}`}
            >
              {address.is_default && (
                <div className="bg-orange-400 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-t-[10px] w-full">
                  Default Address
                </div>
              )}
              
              <div className="p-6 flex-1">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-bold text-gray-900">{address.full_name}</h3>
                  {address.zip_code.length > 5 ? <Building size={16} className="text-gray-400" /> : <Home size={16} className="text-gray-400" />}
                </div>
                
                <div className="text-sm text-gray-600 space-y-0.5 mb-4">
                  <p>{address.address_line1}</p>
                  {address.address_line2 && <p>{address.address_line2}</p>}
                  <p>{address.city}, {address.state} {address.zip_code}</p>
                  <p>{address.country}</p>
                  {address.phone && <p className="mt-2 text-gray-500">Phone: {address.phone}</p>}
                </div>
              </div>

              <div className="px-6 py-3 border-t border-gray-100 flex items-center gap-4 text-sm font-medium">
                <Link href={`/profile/addresses?edit=${address.id}`} className="text-cyan-700 hover:text-orange-600 transition-colors cursor-pointer flex items-center gap-1">
                  <Pencil size={14} />
                  Edit
                </Link>
                <div className="w-px h-4 bg-gray-200"></div>
                <form action={deleteAddress}>
                  <input type="hidden" name="address_id" value={address.id} />
                  <button type="submit" className="text-red-600 hover:text-red-800 transition-colors cursor-pointer flex items-center gap-1">
                    <Trash2 size={14} />
                    Delete
                  </button>
                </form>
                {!address.is_default && (
                  <>
                    <div className="w-px h-4 bg-gray-200"></div>
                    <form action={setDefaultAddress}>
                      <input type="hidden" name="address_id" value={address.id} />
                      <button type="submit" className="text-cyan-700 hover:text-orange-600 transition-colors cursor-pointer">Set as Default</button>
                    </form>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic Form (Add or Edit) */}
        <div className="mt-12 bg-white rounded-xl border border-gray-200 p-8 shadow-sm max-w-2xl scroll-mt-24" id="address-form">
          <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
            <MapPin size={20} className="text-orange-500" />
            {editAddress ? 'Update address' : 'Add a new address'}
          </h2>
          <form action={editAddress ? updateAddress : addAddress} className="space-y-4">
            {editAddress && <input type="hidden" name="address_id" value={editAddress.id} />}
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full name</label>
                <input name="full_name" required defaultValue={editAddress?.full_name || ''} className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-orange-400 outline-none" placeholder="John Doe" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Mobile number</label>
                <input name="phone" required defaultValue={editAddress?.phone || ''} className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-orange-400 outline-none" placeholder="10-digit mobile number" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Flat, House no., Building, Company, Apartment</label>
              <input name="address_line1" required defaultValue={editAddress?.address_line1 || ''} className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-orange-400 outline-none" placeholder="Address line 1" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Area, Street, Sector, Village</label>
              <input name="address_line2" defaultValue={editAddress?.address_line2 || ''} className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-orange-400 outline-none" placeholder="Address line 2" />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                <input name="city" required defaultValue={editAddress?.city || ''} className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-orange-400 outline-none" placeholder="City" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
                <input name="state" required defaultValue={editAddress?.state || ''} className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-orange-400 outline-none" placeholder="State" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Pincode / ZIP</label>
                <input name="zip_code" required defaultValue={editAddress?.zip_code || ''} className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-orange-400 outline-none" placeholder="6 digits" />
              </div>
            </div>

            <div className="flex gap-4">
              <button type="submit" className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-3 px-8 rounded-lg transition-all shadow-sm cursor-pointer mt-4">
                {editAddress ? 'Update Address' : 'Add Address'}
              </button>
              {editAddress && (
                <Link href="/profile/addresses" className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold py-3 px-8 rounded-lg transition-all shadow-sm cursor-pointer mt-4 inline-block text-center">
                  Cancel
                </Link>
              )}
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
