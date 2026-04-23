import { createClient } from '@/utils/supabase/server'
import { createClient as createAdminClient } from '@supabase/supabase-js'
import { Product } from '@/types'
import { deleteProductAction } from '../actions'
import { Trash2, Users, Package, AlertCircle } from 'lucide-react'
import { updateOrderStatus } from '@/app/profile/actions'
import { updateServiceArea } from './actions'

export default async function AdminDashboard() {
  const supabase = await createClient()

  // Fetch all products
  const { data: productsData } = await supabase.from('products').select('*').order('created_at', { ascending: false })
  const products = (productsData || []) as Product[]

  // Fetch all orders
  const { data: allOrdersData } = await supabase.from('orders').select('*').order('created_at', { ascending: false })
  const allOrders = (allOrdersData || []) as any[]

  // Fetch service area setting
  const { data: settingData } = await supabase
    .from('admin_settings')
    .select('value')
    .eq('key', 'service_area')
    .single()
  const currentServiceArea = settingData?.value || "India 110001"

  // Fetch all users using admin API
  let users: any[] = []
  let usersError = null
  let isUsingMockUsers = false

  if (process.env.SUPABASE_SERVICE_ROLE_KEY) {
    const supabaseAdmin = createAdminClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY
    )
    const { data: { users: authUsers }, error } = await supabaseAdmin.auth.admin.listUsers()
    if (!error) {
      users = authUsers
    } else {
      usersError = error.message
    }
  } else {
    isUsingMockUsers = true
    users = [
      { id: '1', email: 'vmaxship@gmail.com', created_at: new Date().toISOString(), user_metadata: { role: 'admin' } },
      { id: '2', email: 'mockbuyer@example.com', created_at: new Date().toISOString(), user_metadata: { role: 'buyer' } },
      { id: '3', email: 'mockseller@example.com', created_at: new Date().toISOString(), user_metadata: { role: 'seller' } },
    ]
  }

  const totalProducts = products.length;
  const totalUsers = users.length;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Admin Dashboard</h1>
        <p className="text-gray-500 mt-2">Manage your platform inventory, users, and orders securely.</p>
      </div>

      {isUsingMockUsers && (
        <div className="bg-orange-50 border-l-4 border-orange-400 p-4 rounded-md flex items-start gap-3">
          <AlertCircle className="text-orange-500 w-5 h-5 mt-0.5" />
          <div>
            <h3 className="text-orange-800 font-medium">Missing Service Role Key</h3>
            <p className="text-orange-700 text-sm mt-1">
              Add `SUPABASE_SERVICE_ROLE_KEY` to your `.env.local` to fetch real users.
            </p>
          </div>
        </div>
      )}
      
      {usersError && (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-md">
          <p className="text-red-700 text-sm">Failed to fetch users: {usersError}</p>
        </div>
      )}

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="bg-blue-100 p-4 rounded-full text-blue-600">
            <Package size={32} />
          </div>
          <div>
            <p className="text-gray-500 font-medium">Products</p>
            <h2 className="text-3xl font-bold text-gray-900">{totalProducts}</h2>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="bg-green-100 p-4 rounded-full text-green-600">
            <Users size={32} />
          </div>
          <div>
            <p className="text-gray-500 font-medium">Users</p>
            <h2 className="text-3xl font-bold text-gray-900">{totalUsers}</h2>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="bg-orange-100 p-4 rounded-full text-orange-600">
            <Package size={32} />
          </div>
          <div>
            <p className="text-gray-500 font-medium">Orders</p>
            <h2 className="text-3xl font-bold text-gray-900">{allOrders.length}</h2>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* User Management */}
        <div className="lg:col-span-1 bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col h-[600px]">
          <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50">
            <h2 className="text-xl font-bold text-gray-800">User Management</h2>
          </div>
          <div className="overflow-x-auto flex-1 p-0">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-gray-50 text-gray-600 sticky top-0 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 font-medium">Email</th>
                  <th className="px-6 py-3 font-medium">Role</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {users.map(u => (
                  <tr key={u.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-gray-900 truncate max-w-[150px]">{u.email}</td>
                    <td className="px-6 py-4 capitalize">{u.user_metadata?.role || 'buyer'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Order Management */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col h-[600px]">
          <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center">
            <h2 className="text-xl font-bold text-gray-800">Order Management</h2>
          </div>
          <div className="overflow-x-auto flex-1 p-0">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-600 sticky top-0 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 font-medium text-xs uppercase">Order</th>
                  <th className="px-6 py-3 font-medium text-xs uppercase">Customer</th>
                  <th className="px-6 py-3 font-medium text-xs uppercase">Payment</th>
                  <th className="px-6 py-3 font-medium text-xs uppercase">Status</th>
                  <th className="px-6 py-3 font-medium text-xs uppercase text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {allOrders.map(o => (
                  <tr key={o.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <p className="font-bold text-gray-900 line-clamp-1">{o.product_name}</p>
                      <p className="text-[10px] text-gray-400 font-mono">ID: {o.id.slice(0,8).toUpperCase()}</p>
                    </td>
                    <td className="px-6 py-4 text-xs">{o.user_id.slice(0,8)}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase mb-1 ${o.payment_method === 'COD' ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'}`}>
                        {o.payment_method}
                      </span>
                      <p className="text-[10px] text-gray-500">{o.payment_status}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        o.status === 'delivered' ? 'bg-green-100 text-green-700' :
                        o.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                        'bg-yellow-100 text-yellow-700'
                      }`}>
                        {o.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <form action={updateOrderStatus} className="flex flex-col gap-1 items-end">
                        <input type="hidden" name="order_id" value={o.id} />
                        <div className="flex gap-1">
                          <select name="status" defaultValue={o.status} className="text-[10px] border rounded p-1 bg-white outline-none">
                            <option value="pending">Pending</option>
                            <option value="confirmed">Confirmed</option>
                            <option value="shipped">Shipped</option>
                            <option value="delivered">Delivered</option>
                            <option value="cancelled">Cancelled</option>
                          </select>
                          <button type="submit" className="text-[10px] bg-slate-900 text-white px-2 py-1 rounded hover:bg-slate-800">Update</button>
                        </div>
                        <input name="tracking_id" defaultValue={o.tracking_id || ''} placeholder="Tracking #" className="text-[10px] border rounded p-1 w-24 outline-none" />
                      </form>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Inventory Control */}
        <div className="lg:col-span-3 bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col h-[600px]">
          <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50">
            <h2 className="text-xl font-bold text-gray-800">Inventory Control</h2>
          </div>
          <div className="overflow-x-auto flex-1 p-0">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-gray-50 text-gray-600 sticky top-0 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 font-medium">Product</th>
                  <th className="px-6 py-3 font-medium">Price</th>
                  <th className="px-6 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {products.map(p => (
                  <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-gray-900">{p.name}</td>
                    <td className="px-6 py-4">₹{p.price.toFixed(2)}</td>
                    <td className="px-6 py-4 text-right">
                      <form action={deleteProductAction}>
                        <input type="hidden" name="id" value={p.id} />
                        <button type="submit" className="text-red-500 hover:text-red-700">
                          <Trash2 size={16} />
                        </button>
                      </form>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* System Settings Section */}
      <div id="settings" className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50 flex items-center gap-2">
          <AlertCircle size={20} className="text-orange-500" />
          <h2 className="text-xl font-bold text-gray-800">System Settings</h2>
        </div>
        <div className="p-6">
          <form action={async (formData: FormData) => {
            'use server';
            await updateServiceArea(formData);
          }} className="max-w-md space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5">Global Service Area (Navbar)</label>
              <div className="flex gap-2">
                <input 
                  name="service_area" 
                  defaultValue={currentServiceArea}
                  placeholder="e.g. Mumbai, MH 400001"
                  className="flex-1 px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-400 outline-none text-sm transition-all"
                />
                <button type="submit" className="bg-slate-900 text-white px-6 py-2 rounded-lg font-bold text-sm hover:bg-slate-800 transition-colors">
                  Save
                </button>
              </div>
              <p className="text-[10px] text-gray-400 mt-2 italic">
                Updating this will change the "Deliver to" text in the Navbar for all users immediately.
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
