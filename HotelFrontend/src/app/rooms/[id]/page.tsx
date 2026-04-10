'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Users, Maximize, BedDouble, Bath, Check, ArrowLeft, Calendar } from 'lucide-react';
import { roomsApi, bookingsApi } from '@/lib/api';
import { isAuthenticated } from '@/lib/auth';
import type { Room } from '@/types';

const ROOM_COLORS: Record<string, string> = {
  STANDARD: 'from-slate-700 to-slate-900', DELUXE: 'from-blue-800 to-blue-950',
  FAMILY: 'from-emerald-800 to-emerald-950', SUITE: 'from-purple-800 to-purple-950',
  PRESIDENTIAL: 'from-amber-700 to-amber-900', VILLA: 'from-rose-800 to-rose-950',
};

export default function RoomDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [room, setRoom] = useState<Room | null>(null);
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState({ checkIn: '', checkOut: '', guests: 2, specialRequests: '' });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const today = new Date().toISOString().split('T')[0];

  useEffect(() => {
    roomsApi.getById(Number(id))
      .then((res) => setRoom(res.data?.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  const handleBook = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated()) { router.push('/login'); return; }
    setSubmitting(true);
    setError('');
    try {
      await bookingsApi.create({ roomId: Number(id), ...booking });
      setSuccess(true);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Booking failed. Please try again.';
      setError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center pt-20 bg-gray-50">
      <div className="text-gray-400 text-lg">Loading room details...</div>
    </div>
  );

  if (!room) return (
    <div className="min-h-screen flex flex-col items-center justify-center pt-20 bg-gray-50">
      <div className="text-5xl mb-4">🚫</div>
      <p className="text-gray-500 mb-4">Room not found.</p>
      <Link href="/rooms" className="btn-primary">Back to Rooms</Link>
    </div>
  );

  return (
    <>
      {/* Hero */}
      <div className={`h-72 md:h-96 bg-gradient-to-br ${ROOM_COLORS[room.type]} flex items-center justify-center relative`}>
        <BedDouble size={100} className="text-white/15" />
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <Link href="/rooms" className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm mb-4 transition-colors">
            <ArrowLeft size={14} /> Back to Rooms
          </Link>
          <h1 className="text-4xl md:text-5xl font-serif text-white">{room.name}</h1>
          <span className="text-white/60 text-sm">{room.type}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 grid lg:grid-cols-3 gap-10">
        {/* Details */}
        <div className="lg:col-span-2 space-y-8">
          {/* Overview */}
          <div className="bg-white rounded-2xl p-8 luxury-shadow">
            <div className="flex flex-wrap gap-6 mb-6 text-gray-500 text-sm">
              <span className="flex items-center gap-2"><Users size={16} className="text-[#C9A84C]" /> {room.capacity} Guests</span>
              <span className="flex items-center gap-2"><BedDouble size={16} className="text-[#C9A84C]" /> {room.bedrooms} Bedroom(s)</span>
              <span className="flex items-center gap-2"><Bath size={16} className="text-[#C9A84C]" /> {room.bathrooms} Bathroom(s)</span>
              <span className="flex items-center gap-2"><Maximize size={16} className="text-[#C9A84C]" /> {room.sizeInSqft} sqft</span>
            </div>
            <p className="text-gray-600 leading-relaxed text-lg">{room.description}</p>
          </div>

          {/* Amenities */}
          <div className="bg-white rounded-2xl p-8 luxury-shadow">
            <h2 className="text-2xl font-serif text-[#1a1a2e] mb-6">Room Amenities</h2>
            <div className="grid grid-cols-2 gap-3">
              {(room.amenities?.length ? room.amenities : ['Air Conditioning', 'Free WiFi', 'Smart TV', 'Mini-bar', 'Safe', 'Balcony']).map((a) => (
                <div key={a} className="flex items-center gap-2 text-gray-600 text-sm">
                  <Check size={14} className="text-[#C9A84C] shrink-0" /> {a}
                </div>
              ))}
            </div>
          </div>

          {/* Availability indicator */}
          <div className={`rounded-2xl p-6 flex items-center gap-4 ${room.available ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
            <div className={`w-3 h-3 rounded-full ${room.available ? 'bg-green-500' : 'bg-red-500'}`} />
            <span className={`font-medium ${room.available ? 'text-green-700' : 'text-red-700'}`}>
              {room.available ? 'This room is currently available for booking.' : 'This room is currently unavailable.'}
            </span>
          </div>
        </div>

        {/* Booking form */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl luxury-shadow overflow-hidden sticky top-24">
            <div className="bg-[#1a1a2e] p-6 text-center">
              <div className="text-[#C9A84C] text-3xl font-bold font-serif">${room.pricePerNight}</div>
              <div className="text-white/50 text-sm">per night</div>
            </div>

            {success ? (
              <div className="p-8 text-center">
                <div className="text-5xl mb-4">✅</div>
                <h3 className="text-xl font-semibold text-[#1a1a2e] mb-2">Booking Submitted!</h3>
                <p className="text-gray-500 text-sm mb-6">We&apos;ll send you a confirmation email shortly.</p>
                <Link href="/my-bookings" className="btn-primary block text-center">View My Bookings</Link>
              </div>
            ) : (
              <form onSubmit={handleBook} className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                    <Calendar size={12} className="inline mr-1" /> Check-In
                  </label>
                  <input type="date" required min={today} value={booking.checkIn}
                    onChange={(e) => setBooking({ ...booking, checkIn: e.target.value })}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#C9A84C] transition-colors" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                    <Calendar size={12} className="inline mr-1" /> Check-Out
                  </label>
                  <input type="date" required min={booking.checkIn || today} value={booking.checkOut}
                    onChange={(e) => setBooking({ ...booking, checkOut: e.target.value })}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#C9A84C] transition-colors" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Guests</label>
                  <select value={booking.guests} onChange={(e) => setBooking({ ...booking, guests: Number(e.target.value) })}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#C9A84C]">
                    {[...Array(room.capacity)].map((_, i) => (
                      <option key={i + 1} value={i + 1}>{i + 1} Guest{i > 0 ? 's' : ''}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Special Requests</label>
                  <textarea value={booking.specialRequests} rows={3} placeholder="Any special requests..."
                    onChange={(e) => setBooking({ ...booking, specialRequests: e.target.value })}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#C9A84C] resize-none" />
                </div>

                {error && <p className="text-red-500 text-sm">{error}</p>}

                <button type="submit" disabled={submitting || !room.available}
                  className="btn-primary w-full py-3.5 text-sm disabled:opacity-50 disabled:cursor-not-allowed">
                  {submitting ? 'Booking...' : 'Book Now'}
                </button>
                <p className="text-center text-gray-400 text-xs">No credit card required now</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
