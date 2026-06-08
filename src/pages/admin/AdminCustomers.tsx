import { useState } from 'react';
import { Search, Eye, Filter } from 'lucide-react';

const mockCustomers = [
  { id: 'CUST-001', name: 'Ahmed Hassan', email: 'ahmed.h@example.com', phone: '+201012345678', orders: 12, spent: '45,200 EGP', joined: '12 Jan 2024' },
  { id: 'CUST-002', name: 'Omar Ali', email: 'omar.ali@example.com', phone: '+201112345678', orders: 4, spent: '8,400 EGP', joined: '05 Mar 2024' },
  { id: 'CUST-003', name: 'Karim Mostafa', email: 'karim.m@example.com', phone: '+201212345678', orders: 7, spent: '18,800 EGP', joined: '22 Feb 2024' },
  { id: 'CUST-004', name: 'Youssef El-Din', email: 'youssef.e@example.com', phone: '+201512345678', orders: 1, spent: '850 EGP', joined: '19 Sep 2024' },
  { id: 'CUST-005', name: 'Tarek Ziad', email: 'tarek.z@example.com', phone: '+201098765432', orders: 25, spent: '120,500 EGP', joined: '01 Jan 2023' },
];

export default function AdminCustomers() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Customers</h1>
          <p className="text-sm text-gray-500 mt-1">Manage your customer base and view their history.</p>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-200 flex flex-col sm:flex-row gap-4 justify-between items-center bg-gray-50/50">
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search by name, email, phone..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1F6B45] focus:border-transparent bg-white"
            />
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-gray-50 text-gray-500 uppercase tracking-wider text-[11px] font-semibold border-b border-gray-200">
              <tr>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Contact</th>
                <th className="px-6 py-4">Orders</th>
                <th className="px-6 py-4">Total Spent</th>
                <th className="px-6 py-4">Joined Date</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {mockCustomers.map((customer) => (
                <tr key={customer.id} className="hover:bg-gray-50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-[#1F6B45] text-white flex items-center justify-center font-bold text-xs">
                        {customer.name.charAt(0)}
                      </div>
                      <div className="font-medium text-gray-900">{customer.name}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-gray-900">{customer.email}</div>
                    <div className="text-gray-500 text-xs mt-0.5">{customer.phone}</div>
                  </td>
                  <td className="px-6 py-4 font-medium text-gray-900">{customer.orders}</td>
                  <td className="px-6 py-4 font-medium text-gray-900">{customer.spent}</td>
                  <td className="px-6 py-4 text-gray-500">{customer.joined}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-1 text-gray-400 hover:text-[#1F6B45] transition-colors" title="View Profile">
                      <Eye className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
