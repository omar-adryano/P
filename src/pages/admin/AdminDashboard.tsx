import { 
  DollarSign, 
  ShoppingCart, 
  Package, 
  Users,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';

const revenueData = [
  { name: 'Mon', total: 12000 },
  { name: 'Tue', total: 18000 },
  { name: 'Wed', total: 15000 },
  { name: 'Thu', total: 22000 },
  { name: 'Fri', total: 28000 },
  { name: 'Sat', total: 35000 },
  { name: 'Sun', total: 42000 },
];

const ordersData = [
  { name: 'Mon', orders: 12 },
  { name: 'Tue', orders: 18 },
  { name: 'Wed', orders: 15 },
  { name: 'Thu', orders: 20 },
  { name: 'Fri', orders: 25 },
  { name: 'Sat', orders: 35 },
  { name: 'Sun', orders: 40 },
];

const recentOrders = [
  { id: '#ORD-001', customer: 'Ahmed Hassan', date: '2 mins ago', amount: '2,950 EGP', status: 'Pending' },
  { id: '#ORD-002', customer: 'Omar Ali', date: '15 mins ago', amount: '1,400 EGP', status: 'Confirmed' },
  { id: '#ORD-003', customer: 'Karim Mostafa', date: '1 hour ago', amount: '3,800 EGP', status: 'Shipped' },
  { id: '#ORD-004', customer: 'Youssef El-Din', date: '3 hours ago', amount: '850 EGP', status: 'Delivered' },
  { id: '#ORD-005', customer: 'Tarek Ziad', date: '5 hours ago', amount: '5,200 EGP', status: 'Delivered' },
];

const topProducts = [
  { name: 'Monochrome Cotton Tee', sales: 124, revenue: '142,600 EGP' },
  { name: 'Essential Casual Chinos', sales: 98, revenue: '284,200 EGP' },
  { name: 'Premium Basic Tank Top', sales: 86, revenue: '210,700 EGP' },
  { name: 'Relaxed Utility Cargo Pants', sales: 67, revenue: '254,600 EGP' },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Dashboard Overview</h1>
        <p className="text-sm text-gray-500 mt-1">Welcome back. Here's what's happening today.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-gray-500 uppercase tracking-widest">Total Revenue</h3>
            <DollarSign className="h-5 w-5 text-gray-400" />
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <p className="text-3xl font-bold text-gray-900">172,000</p>
            <span className="text-sm font-medium text-gray-500">EGP</span>
          </div>
          <div className="mt-2 flex items-center gap-1 text-sm text-emerald-600">
            <ArrowUpRight className="h-4 w-4" />
            <span className="font-medium">+12.5%</span>
            <span className="text-gray-500 ml-1">from last week</span>
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-gray-500 uppercase tracking-widest">Total Orders</h3>
            <ShoppingCart className="h-5 w-5 text-gray-400" />
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <p className="text-3xl font-bold text-gray-900">165</p>
          </div>
          <div className="mt-2 flex items-center gap-1 text-sm text-emerald-600">
            <ArrowUpRight className="h-4 w-4" />
            <span className="font-medium">+8.2%</span>
            <span className="text-gray-500 ml-1">from last week</span>
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-gray-500 uppercase tracking-widest">Total Products</h3>
            <Package className="h-5 w-5 text-gray-400" />
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <p className="text-3xl font-bold text-gray-900">42</p>
            <span className="text-sm font-medium text-gray-500">Active</span>
          </div>
          <div className="mt-2 flex items-center gap-1 text-sm text-emerald-600">
            <ArrowUpRight className="h-4 w-4" />
            <span className="font-medium">+3</span>
            <span className="text-gray-500 ml-1">new this week</span>
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-gray-500 uppercase tracking-widest">Customers</h3>
            <Users className="h-5 w-5 text-gray-400" />
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <p className="text-3xl font-bold text-gray-900">2,405</p>
          </div>
          <div className="mt-2 flex items-center gap-1 text-sm text-red-600">
            <ArrowDownRight className="h-4 w-4" />
            <span className="font-medium">-1.2%</span>
            <span className="text-gray-500 ml-1">from last week</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-7">
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm lg:col-span-4 flex flex-col">
          <h3 className="text-base font-semibold text-gray-900 mb-6">Revenue This Week</h3>
          <div className="h-[300px] w-full mt-auto">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1F6B45" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#1F6B45" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} tickFormatter={(val) => `${val / 1000}k`} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  formatter={(value: number) => [`${value} EGP`, 'Revenue']}
                />
                <Area type="monotone" dataKey="total" stroke="#1F6B45" strokeWidth={2} fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm lg:col-span-3 flex flex-col">
          <h3 className="text-base font-semibold text-gray-900 mb-6">Orders This Week</h3>
          <div className="h-[300px] w-full mt-auto">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ordersData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  cursor={{ fill: '#F3F4F6' }}
                />
                <Bar dataKey="orders" fill="#1F6B45" radius={[4, 4, 0, 0]} barSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
          <div className="border-b border-gray-200 p-6 flex justify-between items-center bg-white">
            <h3 className="text-base font-semibold text-gray-900">Recent Orders</h3>
            <button className="text-sm font-medium text-[#1F6B45] hover:text-[#145A32]">View all</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-gray-50 text-gray-500 uppercase tracking-wider text-xs">
                <tr>
                  <th className="px-6 py-3 font-medium">Order ID</th>
                  <th className="px-6 py-3 font-medium">Customer</th>
                  <th className="px-6 py-3 font-medium">Amount</th>
                  <th className="px-6 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-gray-900">{order.id}</td>
                    <td className="px-6 py-4">
                      <div className="text-gray-900 font-medium">{order.customer}</div>
                      <div className="text-gray-500 text-xs">{order.date}</div>
                    </td>
                    <td className="px-6 py-4 text-gray-900">{order.amount}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize
                        ${order.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' : ''}
                        ${order.status === 'Confirmed' ? 'bg-blue-100 text-blue-800' : ''}
                        ${order.status === 'Shipped' ? 'bg-purple-100 text-purple-800' : ''}
                        ${order.status === 'Delivered' ? 'bg-green-100 text-green-800' : ''}
                      `}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden flex flex-col">
          <div className="border-b border-gray-200 p-6 flex justify-between items-center bg-white">
            <h3 className="text-base font-semibold text-gray-900">Top Selling Products</h3>
            <button className="text-sm font-medium text-[#1F6B45] hover:text-[#145A32]">View report</button>
          </div>
          <div className="flex-1 p-6 space-y-6">
            {topProducts.map((product, idx) => (
              <div key={idx} className="flex items-center">
                <div className="h-12 w-12 rounded-lg bg-gray-100 flex items-center justify-center font-bold text-gray-500 shrink-0">
                  {idx + 1}
                </div>
                <div className="ml-4 flex-1">
                  <h4 className="text-sm font-semibold text-gray-900">{product.name}</h4>
                  <p className="text-xs text-gray-500 mt-0.5">{product.sales} sales</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-900">{product.revenue}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
