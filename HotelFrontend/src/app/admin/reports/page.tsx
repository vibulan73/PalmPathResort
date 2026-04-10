'use client';

import { useEffect, useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { bookingsApi } from '@/lib/api';
import type { Booking } from '@/types';
import { TrendingUp, Calendar, DollarSign, Users } from 'lucide-react';

export default function AdminReportsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    bookingsApi.getAll()
      .then((r) => { if (Array.isArray(r.data?.data)) setBookings(r.data.data); })
      .catch(() => {});
  }, []);

  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const monthlyBookings = bookings.filter((b) => {
    const d = new Date(b.createdAt);
    return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
  });

  const totalRevenue = bookings.filter((b) => b.status !== 'CANCELLED').reduce((sum, b) => sum + (b.totalPrice || 0), 0);
  const monthlyRevenue = monthlyBookings.filter((b) => b.status !== 'CANCELLED').reduce((sum, b) => sum + (b.totalPrice || 0), 0);
  const confirmedCount = bookings.filter((b) => b.status === 'CONFIRMED' || b.status === 'CHECKED_IN').length;
  const cancelledCount = bookings.filter((b) => b.status === 'CANCELLED').length;

  const statusBreakdown = ['PENDING', 'CONFIRMED', 'CHECKED_IN', 'CHECKED_OUT', 'CANCELLED'].map((s) => ({
    status: s,
    count: bookings.filter((b) => b.status === s).length,
    revenue: bookings.filter((b) => b.status === s).reduce((sum, b) => sum + (b.totalPrice || 0), 0),
  }));

  const STATUS_COLORS: Record<string, string> = {
    PENDING: 'bg-yellow-400', CONFIRMED: 'bg-green-500', CHECKED_IN: 'bg-blue-500',
    CHECKED_OUT: 'bg-gray-400', CANCELLED: 'bg-red-400',
  };

  return (
    <AdminLayout>
      <div className="mb-6">
        <h1 className="text-3xl font-serif text-[#1a1a2e]">Reports</h1>
        <p className="text-gray-500 text-sm mt-1">Revenue and booking analytics</p>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {[
          { label: 'Total Revenue', value: `$${totalRevenue.toFixed(2)}`, icon: DollarSign, color: 'bg-[#C9A84C]' },
          { label: 'Monthly Revenue', value: `$${monthlyRevenue.toFixed(2)}`, icon: TrendingUp, color: 'bg-emerald-500' },
          { label: 'Active Bookings', value: confirmedCount, icon: Calendar, color: 'bg-blue-500' },
          { label: 'Cancelled', value: cancelledCount, icon: Users, color: 'bg-red-400' },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-white rounded-2xl p-6 luxury-shadow flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center shrink-0`}>
              <Icon size={22} className="text-white" />
            </div>
            <div>
              <div className="text-xl font-bold text-[#1a1a2e]">{value}</div>
              <div className="text-gray-400 text-xs mt-0.5">{label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Status breakdown */}
      <div className="bg-white rounded-2xl luxury-shadow p-6 mb-6">
        <h2 className="font-semibold text-[#1a1a2e] mb-5">Booking Status Breakdown</h2>
        <div className="space-y-3">
          {statusBreakdown.map(({ status, count, revenue }) => {
            const pct = bookings.length ? (count / bookings.length) * 100 : 0;
            return (
              <div key={status}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="font-medium text-gray-600">{status.replace('_', ' ')}</span>
                  <div className="flex gap-4 text-gray-500">
                    <span>{count} bookings</span>
                    <span className="font-semibold text-[#C9A84C]">${revenue.toFixed(2)}</span>
                  </div>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className={`h-full ${STATUS_COLORS[status]} rounded-full transition-all duration-500`} style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent transactions */}
      <div className="bg-white rounded-2xl luxury-shadow overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="font-semibold text-[#1a1a2e]">All Bookings Revenue</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>{['Booking ID', 'Guest', 'Room', 'Check-In', 'Status', 'Amount'].map((h) => (
                <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
              ))}</tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {bookings.slice(0, 10).map((b) => (
                <tr key={b.id} className="hover:bg-gray-50">
                  <td className="px-5 py-3 text-sm font-mono text-gray-500">#{b.id}</td>
                  <td className="px-5 py-3 text-sm font-medium text-[#1a1a2e]">{b.user?.name}</td>
                  <td className="px-5 py-3 text-sm text-gray-600">{b.room?.name}</td>
                  <td className="px-5 py-3 text-sm text-gray-600">{b.checkIn}</td>
                  <td className="px-5 py-3">
                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${b.status === 'CONFIRMED' ? 'bg-green-100 text-green-700' : b.status === 'CANCELLED' ? 'bg-red-100 text-red-600' : 'bg-yellow-100 text-yellow-700'}`}>{b.status}</span>
                  </td>
                  <td className="px-5 py-3 text-sm font-semibold text-[#C9A84C]">${b.totalPrice}</td>
                </tr>
              ))}
              {bookings.length === 0 && <tr><td colSpan={6} className="text-center py-12 text-gray-400">No data available</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}
