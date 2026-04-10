'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Calendar, Users, DollarSign, Clock } from 'lucide-react';
import { bookingsApi } from '@/lib/api';
import { isAuthenticated } from '@/lib/auth';
import type { Booking } from '@/types';

const STATUS_COLORS: Record<string, string> = {
  PENDING: 'bg-yellow-100 text-yellow-700',
  CONFIRMED: 'bg-green-100 text-green-700',
  CHECKED_IN: 'bg-blue-100 text-blue-700',
  CHECKED_OUT: 'bg-gray-100 text-gray-600',
  CANCELLED: 'bg-red-100 text-red-600',
};

export default function MyBookingsPage() {
  const router = useRouter();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated()) { router.push('/login'); return; }
    bookingsApi.getMyBookings()
      .then((res) => {
        const data = res.data?.data;
        if (Array.isArray(data)) setBookings(data);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [router]);

  const handleCancel = async (id: number) => {
    if (!confirm('Cancel this booking?')) return;
    try {
      await bookingsApi.cancel(id);
      setBookings((prev) => prev.map((b) => b.id === id ? { ...b, status: 'CANCELLED' } : b));
    } catch { /* handled */ }
  };

  return (
    <>
      <section className="relative h-48 bg-gradient-to-br from-[#1a1a2e] to-[#16213e] flex items-end pb-10 pt-24">
        <div className="max-w-4xl mx-auto px-6 w-full">
          <h1 className="text-3xl font-serif text-white">My Bookings</h1>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 py-12">
        {loading ? (
          <div className="text-center py-20 text-gray-400">Loading your bookings...</div>
        ) : bookings.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl luxury-shadow">
            <div className="text-6xl mb-4">📋</div>
            <h3 className="text-xl font-semibold text-[#1a1a2e] mb-2">No Bookings Yet</h3>
            <p className="text-gray-500 mb-6">Your stay history will appear here.</p>
            <a href="/rooms" className="btn-primary inline-block">Browse Rooms</a>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((booking) => (
              <div key={booking.id} className="bg-white rounded-2xl luxury-shadow overflow-hidden">
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                  <span className="font-mono text-sm text-gray-500">Booking #{booking.id}</span>
                  <span className={`text-xs px-3 py-1 rounded-full font-medium ${STATUS_COLORS[booking.status]}`}>
                    {booking.status.replace('_', ' ')}
                  </span>
                </div>
                <div className="p-6 grid sm:grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <div className="flex items-center gap-1 text-gray-400 text-xs mb-1"><Calendar size={12} /> Check-In</div>
                    <div className="font-semibold text-[#1a1a2e]">{booking.checkIn}</div>
                  </div>
                  <div>
                    <div className="flex items-center gap-1 text-gray-400 text-xs mb-1"><Calendar size={12} /> Check-Out</div>
                    <div className="font-semibold text-[#1a1a2e]">{booking.checkOut}</div>
                  </div>
                  <div>
                    <div className="flex items-center gap-1 text-gray-400 text-xs mb-1"><Users size={12} /> Guests</div>
                    <div className="font-semibold text-[#1a1a2e]">{booking.guests}</div>
                  </div>
                  <div>
                    <div className="flex items-center gap-1 text-gray-400 text-xs mb-1"><DollarSign size={12} /> Total</div>
                    <div className="font-semibold text-[#C9A84C]">${booking.totalPrice}</div>
                  </div>
                </div>
                <div className="px-6 pb-4 flex items-center justify-between">
                  <div className="flex items-center gap-1 text-gray-400 text-xs">
                    <Clock size={12} /> Booked on {new Date(booking.createdAt).toLocaleDateString()}
                  </div>
                  {booking.status === 'PENDING' && (
                    <button onClick={() => handleCancel(booking.id)}
                      className="text-sm text-red-500 hover:text-red-700 font-medium transition-colors">
                      Cancel Booking
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
