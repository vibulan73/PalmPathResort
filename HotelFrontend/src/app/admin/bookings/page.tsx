'use client';

import { useEffect, useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { bookingsApi } from '@/lib/api';
import type { Booking } from '@/types';
import { Calendar, Users, DollarSign } from 'lucide-react';

const STATUSES = ['PENDING', 'CONFIRMED', 'CHECKED_IN', 'CHECKED_OUT', 'CANCELLED'];
const STATUS_COLORS: Record<string, string> = {
  PENDING: 'bg-yellow-100 text-yellow-700', CONFIRMED: 'bg-green-100 text-green-700',
  CHECKED_IN: 'bg-blue-100 text-blue-700', CHECKED_OUT: 'bg-gray-100 text-gray-600',
  CANCELLED: 'bg-red-100 text-red-600',
};

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [filter, setFilter] = useState('ALL');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    bookingsApi.getAll()
      .then((res) => { if (Array.isArray(res.data?.data)) setBookings(res.data.data); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const filtered = filter === 'ALL' ? bookings : bookings.filter((b) => b.status === filter);

  const updateStatus = async (id: number, status: string) => {
    try {
      await bookingsApi.updateStatus(id, status);
      setBookings((prev) => prev.map((b) => b.id === id ? { ...b, status: status as Booking['status'] } : b));
    } catch { /* handled */ }
  };

  return (
    <AdminLayout>
      <div className="mb-6 flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-serif text-[#1a1a2e]">Bookings</h1>
          <p className="text-gray-500 text-sm mt-1">Manage all resort bookings</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {['ALL', ...STATUSES].map((s) => (
            <button key={s} onClick={() => setFilter(s)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${filter === s ? 'bg-[#C9A84C] text-[#1a1a2e]' : 'bg-white text-gray-500 hover:bg-gray-100'}`}>
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl luxury-shadow overflow-hidden">
        {loading ? (
          <div className="text-center py-16 text-gray-400">Loading bookings...</div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16 text-gray-400">No bookings found</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  {['ID', 'Guest', 'Room', 'Check-In', 'Check-Out', 'Guests', 'Total', 'Status', 'Action'].map((h) => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map((b) => (
                  <tr key={b.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 text-sm font-mono text-gray-500">#{b.id}</td>
                    <td className="px-4 py-3 text-sm font-medium text-[#1a1a2e]">{b.user?.name}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{b.room?.name}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      <span className="flex items-center gap-1"><Calendar size={12} />{b.checkIn}</span>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">{b.checkOut}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      <span className="flex items-center gap-1"><Users size={12} />{b.guests}</span>
                    </td>
                    <td className="px-4 py-3 text-sm font-semibold text-[#C9A84C]">
                      <span className="flex items-center gap-1"><DollarSign size={12} />{b.totalPrice}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${STATUS_COLORS[b.status]}`}>{b.status}</span>
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={b.status}
                        onChange={(e) => updateStatus(b.id, e.target.value)}
                        className="text-xs border border-gray-200 rounded-lg px-2 py-1.5 focus:outline-none focus:border-[#C9A84C]"
                      >
                        {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
