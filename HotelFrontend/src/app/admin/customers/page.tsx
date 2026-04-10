'use client';

import { useEffect, useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { adminApi } from '@/lib/api';
import type { User } from '@/types';
import { Trash2, Mail, Phone, Calendar } from 'lucide-react';

export default function AdminCustomersPage() {
  const [customers, setCustomers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const load = () => {
    adminApi.getCustomers()
      .then((r) => { if (Array.isArray(r.data?.data)) setCustomers(r.data.data); })
      .catch(() => {})
      .finally(() => setLoading(false));
  };
  useEffect(() => { load(); }, []);

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this customer? Their bookings will also be deleted.')) return;
    await adminApi.deleteCustomer(id);
    load();
  };

  const filtered = customers.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) || c.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AdminLayout>
      <div className="mb-6 flex items-center justify-between flex-wrap gap-4">
        <div><h1 className="text-3xl font-serif text-[#1a1a2e]">Customers</h1><p className="text-gray-500 text-sm mt-1">{customers.length} registered guests</p></div>
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name or email..."
          className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#C9A84C] w-64" />
      </div>

      <div className="bg-white rounded-2xl luxury-shadow overflow-hidden">
        {loading ? (
          <div className="text-center py-16 text-gray-400">Loading customers...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>{['Name', 'Email', 'Phone', 'Joined', 'Status', 'Actions'].map((h) => (
                  <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                ))}</tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map((c) => (
                  <tr key={c.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#C9A84C] flex items-center justify-center text-[#1a1a2e] font-bold text-sm">
                          {c.name[0].toUpperCase()}
                        </div>
                        <span className="font-medium text-[#1a1a2e] text-sm">{c.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-sm text-gray-500">
                      <span className="flex items-center gap-1"><Mail size={12} />{c.email}</span>
                    </td>
                    <td className="px-5 py-3 text-sm text-gray-500">
                      {c.phone ? <span className="flex items-center gap-1"><Phone size={12} />{c.phone}</span> : '-'}
                    </td>
                    <td className="px-5 py-3 text-sm text-gray-500">
                      <span className="flex items-center gap-1"><Calendar size={12} />{new Date(c.createdAt).toLocaleDateString()}</span>
                    </td>
                    <td className="px-5 py-3">
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${c.active !== false ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                        {c.active !== false ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <button onClick={() => handleDelete(c.id)} className="p-1.5 text-red-400 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={15} /></button>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr><td colSpan={6} className="text-center py-12 text-gray-400">No customers found</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
