import { useState } from 'react';
import { Search, Eye, Filter } from 'lucide-react';

const mockOrders = [
  { id: '#ORD-001', date: '21 Sep 2024, 14:30', customer: 'Ahmed Hassan', items: 3, total: '2,950 EGP', status: 'Pending', payment: 'Cash on Delivery' },
  { id: '#ORD-002', date: '21 Sep 2024, 12:15', customer: 'Omar Ali', items: 1, total: '1,400 EGP', status: 'Confirmed', payment: 'Credit Card' },
  { id: '#ORD-003', date: '20 Sep 2024, 09:45', customer: 'Karim Mostafa', items: 4, total: '3,800 EGP', status: 'Shipped', payment: 'Cash on Delivery' },
  { id: '#ORD-004', date: '19 Sep 2024, 18:20', customer: 'Youssef El-Din', items: 1, total: '850 EGP', status: 'Delivered', payment: 'Credit Card' },
  { id: '#ORD-005', date: '19 Sep 2024, 16:05', customer: 'Tarek Ziad', items: 2, total: '5,200 EGP', status: 'Delivered', payment: 'Cash on Delivery' },
  { id: '#ORD-006', date: '18 Sep 2024, 11:30', customer: 'Mahmoud Fathy', items: 1, total: '1,250 EGP', status: 'Cancelled', payment: 'Credit Card' },
  { id: '#ORD-007', date: '18 Sep 2024, 08:15', customer: 'Ibrahim Samy', items: 2, total: '4,500 EGP', status: 'Delivered', payment: 'Cash on Delivery' },
];

export default function AdminOrders() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Orders</h1>
          <p className="text-sm text-gray-500 mt-1">Manage and track customer orders here.</p>
        </div>
        <button className="flex items-center justify-center gap-2 border border-gray-300 bg-white text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
          <Filter className="h-4 w-4" />
          Advanced Filter
        </button>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-200 flex flex-col sm:flex-row gap-4 justify-between items-center bg-gray-50/50">
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search by Order ID, Customer..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1F6B45] focus:border-transparent bg-white"
            />
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
             <select className="border border-gray-200 bg-white rounded-lg px-3 py-2 text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-[#1F6B45] w-full sm:w-auto">
              <option>All Statuses</option>
              <option>Pending</option>
              <option>Confirmed</option>
              <option>Shipped</option>
              <option>Delivered</option>
              <option>Cancelled</option>
            </select>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-gray-50 text-gray-500 uppercase tracking-wider text-[11px] font-semibold border-b border-gray-200">
              <tr>
                <th className="px-6 py-4">Order ID</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Items</th>
                <th className="px-6 py-4">Total</th>
                <th className="px-6 py-4">Payment</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {mockOrders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50 transition-colors group">
                  <td className="px-6 py-4 font-medium text-[#1F6B45]">{order.id}</td>
                  <td className="px-6 py-4 text-gray-500">{order.date}</td>
                  <td className="px-6 py-4 font-medium text-gray-900">{order.customer}</td>
                  <td className="px-6 py-4 text-gray-500">{order.items}</td>
                  <td className="px-6 py-4 font-medium text-gray-900">{order.total}</td>
                  <td className="px-6 py-4 text-gray-500">{order.payment}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize
                      ${order.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' : ''}
                      ${order.status === 'Confirmed' ? 'bg-emerald-100 text-emerald-800' : ''}
                      ${order.status === 'Shipped' ? 'bg-purple-100 text-purple-800' : ''}
                      ${order.status === 'Delivered' ? 'bg-green-100 text-green-800' : ''}
                      ${order.status === 'Cancelled' ? 'bg-red-100 text-red-800' : ''}
                    `}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-1 text-gray-400 hover:text-[#1F6B45] transition-colors" title="View Details">
                      <Eye className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="p-4 border-t border-gray-200 flex items-center justify-between text-sm text-gray-500 bg-white">
          <div>Showing 1 to {mockOrders.length} of {mockOrders.length} results</div>
          <div className="flex gap-1">
            <button className="px-3 py-1 border border-gray-200 rounded-md hover:bg-gray-50 disabled:opacity-50">Previous</button>
            <button className="px-3 py-1 border border-gray-200 rounded-md bg-[#1F6B45] text-white">1</button>
            <button className="px-3 py-1 border border-gray-200 rounded-md hover:bg-gray-50 disabled:opacity-50">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
