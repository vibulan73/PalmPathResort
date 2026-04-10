'use client';

import { useEffect, useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { adminApi, bookingsApi } from '@/lib/api';
import { BedDouble, Users, CalendarCheck, DollarSign, TrendingUp, Clock } from 'lucide-react';

interface Stats {
  totalRooms: number;
  totalUsers: number;
  totalBookings: number;
  activeBookings: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats>({ totalRooms: 0, totalUsers: 0, totalBookings: 0, activeBookings: 0 });
  const [recentBookings, setRecentBookings] = useState<{ id: number; status: string; totalPrice: number; checkIn: string }[]>([]);

  useEffect(() => {
    adminApi.getDashboard()
      .then((res) => { if (res.data?.data) setStats(res.data.data); })
      .catch(() => {});

    bookingsApi.getAll()
      .then((res) => {
        const data = res.data?.data;
        if (Array.isArray(data)) setRecentBookings(data.slice(0, 5));
      })
      .catch(() => {});
  }, []);

  const cards = [
    { label: 'Total Rooms', value: stats.totalRooms, icon: BedDouble, color: 'bg-blue-500' },
    { label: 'Total Guests', value: stats.totalUsers, icon: Users, color: 'bg-emerald-500' },
    { label: 'Total Bookings', value: stats.totalBookings, icon: CalendarCheck, color: 'bg-purple-500' },
    { label: 'Active Bookings', value: stats.activeBookings, icon: TrendingUp, color: 'bg-[#C9A84C]' },
  ];

  const STATUS_COLORS: Record<string, string> = {
    PENDING: 'bg-yellow-100 text-yellow-700',
    CONFIRMED: 'bg-green-100 text-green-700',
    CHECKED_IN: 'bg-blue-100 text-blue-700',
    CHECKED_OUT: 'bg-gray-100 text-gray-600',
    CANCELLED: 'bg-red-100 text-red-600',
  };

  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-serif text-[#1a1a2e]">Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">Welcome back — here&apos;s what&apos;s happening at Palm Path Resort.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {cards.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-white rounded-2xl p-6 luxury-shadow flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center shrink-0`}>
              <Icon size={22} className="text-white" />
            </div>
            <div>
              <div className="text-2xl font-bold text-[#1a1a2e]">{value}</div>
              <div className="text-gray-400 text-xs mt-0.5">{label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent bookings */}
        <div className="bg-white rounded-2xl luxury-shadow overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="font-semibold text-[#1a1a2e] flex items-center gap-2"><CalendarCheck size={18} /> Recent Bookings</h2>
            <a href="/admin/bookings" className="text-[#C9A84C] text-xs hover:underline">View all →</a>
          </div>
          {recentBookings.length === 0 ? (
            <div className="text-center py-10 text-gray-400 text-sm">No bookings yet</div>
          ) : (
            <div className="divide-y divide-gray-50">
              {recentBookings.map((b) => (
                <div key={b.id} className="px-6 py-4 flex items-center justify-between">
                  <div>
                    <div className="font-medium text-[#1a1a2e] text-sm">Booking #{b.id}</div>
                    <div className="flex items-center gap-1 text-gray-400 text-xs mt-0.5">
                      <Clock size={11} /> {b.checkIn}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-semibold text-[#C9A84C] text-sm">${b.totalPrice}</span>
                    <span className={`text-xs px-2 py-1 rounded-full ${STATUS_COLORS[b.status] || 'bg-gray-100'}`}>
                      {b.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick actions */}
        <div className="bg-white rounded-2xl luxury-shadow overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="font-semibold text-[#1a1a2e]">Quick Actions</h2>
          </div>
          <div className="p-6 grid grid-cols-2 gap-3">
            {[
              { label: 'Add New Room', href: '/admin/rooms', icon: BedDouble, color: 'bg-blue-50 text-blue-600 hover:bg-blue-100' },
              { label: 'View Bookings', href: '/admin/bookings', icon: CalendarCheck, color: 'bg-purple-50 text-purple-600 hover:bg-purple-100' },
              { label: 'Upload Gallery', href: '/admin/gallery', icon: DollarSign, color: 'bg-amber-50 text-amber-600 hover:bg-amber-100' },
              { label: 'View Customers', href: '/admin/customers', icon: Users, color: 'bg-green-50 text-green-600 hover:bg-green-100' },
            ].map(({ label, href, icon: Icon, color }) => (
              <a key={label} href={href} className={`${color} rounded-xl p-4 flex flex-col items-center gap-2 text-center transition-colors`}>
                <Icon size={22} />
                <span className="text-sm font-medium">{label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
