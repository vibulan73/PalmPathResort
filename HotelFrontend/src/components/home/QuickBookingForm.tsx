'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Calendar, Users, Search } from 'lucide-react';

export default function QuickBookingForm() {
  const router = useRouter();
  const today = new Date().toISOString().split('T')[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];

  const [checkIn, setCheckIn] = useState(today);
  const [checkOut, setCheckOut] = useState(tomorrow);
  const [guests, setGuests] = useState(2);

  const handleSearch = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    router.push(`/booking?checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`);
  };

  return (
    <section className="relative z-20 -mt-16 px-4 md:px-12 max-w-5xl mx-auto">
      <div className="bg-white shadow-2xl rounded-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-[#1a1a2e] px-8 py-4 flex items-center gap-3">
          <div className="h-px flex-1 bg-[#C9A84C]/30" />
          <span className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase font-medium">Check Availability</span>
          <div className="h-px flex-1 bg-[#C9A84C]/30" />
        </div>

        {/* Form */}
        <form onSubmit={handleSearch} className="p-6 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            {/* Check In */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                <Calendar size={12} className="inline mr-1" />Check-In
              </label>
              <input
                type="date"
                value={checkIn}
                min={today}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full border-b-2 border-gray-200 focus:border-[#C9A84C] outline-none py-3 text-gray-800 font-medium transition-colors bg-transparent"
              />
            </div>

            {/* Check Out */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                <Calendar size={12} className="inline mr-1" />Check-Out
              </label>
              <input
                type="date"
                value={checkOut}
                min={checkIn}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full border-b-2 border-gray-200 focus:border-[#C9A84C] outline-none py-3 text-gray-800 font-medium transition-colors bg-transparent"
              />
            </div>

            {/* Guests */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                <Users size={12} className="inline mr-1" />Guests
              </label>
              <select
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full border-b-2 border-gray-200 focus:border-[#C9A84C] outline-none py-3 text-gray-800 font-medium transition-colors bg-transparent"
              >
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                ))}
              </select>
            </div>

            {/* Submit */}
            <button type="submit" className="btn-primary flex items-center justify-center gap-2 py-4">
              <Search size={16} />
              Search Rooms
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
