'use client';

import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Calendar, Users, BedDouble, Check } from 'lucide-react';
import { ROOMS } from '@/lib/rooms-data';
import type { Room } from '@/types';

function BookingContent() {
  const searchParams = useSearchParams();
  const today = new Date().toISOString().split('T')[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];

  const [step, setStep] = useState(1);
  const [search, setSearch] = useState({
    checkIn: searchParams.get('checkIn') || today,
    checkOut: searchParams.get('checkOut') || tomorrow,
    guests: Number(searchParams.get('guests')) || 2,
  });
  const [rooms, setRooms] = useState<Room[]>([]);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '', specialRequests: '' });
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const nights = Math.max(1, Math.ceil(
    (new Date(search.checkOut).getTime() - new Date(search.checkIn).getTime()) / 86400000
  ));

  const searchRooms = () => {
    if (search.checkOut <= search.checkIn) {
      setError('Check-out date must be after check-in date.');
      return;
    }
    setError('');
    const available = ROOMS.filter((r) => r.available && r.capacity >= search.guests);
    setRooms(available);
    setStep(2);
  };

  const handleBook = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedRoom) return;
    setLoading(true);
    setError('');
    try {
      await fetch('/api/booking-confirmation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          roomName: selectedRoom.name,
          checkIn: search.checkIn,
          checkOut: search.checkOut,
          nights,
          guests: search.guests,
          total: selectedRoom.pricePerNight * nights,
          specialRequests: form.specialRequests,
        }),
      });
    } catch {
      // Non-blocking — show success even if email fails
    } finally {
      setLoading(false);
    }
    setSuccess(true);
  };

  const ROOM_COLORS: Record<string, string> = {
    STANDARD: 'from-slate-700 to-slate-900',
    DELUXE: 'from-blue-800 to-blue-950',
    FAMILY: 'from-emerald-800 to-emerald-950',
    SUITE: 'from-purple-800 to-purple-950',
    PRESIDENTIAL: 'from-amber-700 to-amber-900',
    VILLA: 'from-rose-800 to-rose-950',
  };

  if (success && selectedRoom) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center pt-20 px-6">
        <div className="bg-white rounded-2xl luxury-shadow p-12 text-center max-w-lg w-full">
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
            <Check size={40} className="text-green-600" />
          </div>
          <h1 className="text-3xl font-serif text-[#1a1a2e] mb-3">Booking Request Sent!</h1>
          <p className="text-gray-500 mb-1">
            Thank you, <strong>{form.name}</strong>. Your reservation enquiry for the{' '}
            <strong>{selectedRoom.name}</strong> has been received.
          </p>
          <p className="text-gray-400 text-sm mb-2">
            Check-in: <strong>{search.checkIn}</strong> &nbsp;·&nbsp; Check-out: <strong>{search.checkOut}</strong>
          </p>
          <p className="text-gray-400 text-sm mb-8">
            Our team will contact you at <strong>{form.email}</strong> to confirm your booking.
          </p>
          <div className="flex gap-3">
            <Link href="/" className="btn-primary flex-1 text-center py-3">Back to Home</Link>
            <button
              onClick={() => { setSuccess(false); setStep(1); setSelectedRoom(null); setForm({ name: '', email: '', phone: '', specialRequests: '' }); }}
              className="btn-outline flex-1 py-3"
            >
              Book Another
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <section className="relative h-64 bg-gradient-to-br from-[#1a1a2e] to-[#16213e] flex items-end pb-12 pt-28">
        <div className="max-w-5xl mx-auto px-6 w-full">
          <span className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase">Reserve Your Stay</span>
          <h1 className="text-4xl md:text-5xl font-serif text-white mt-2">Book a Room</h1>
        </div>
      </section>

      {/* Steps */}
      <div className="bg-white border-b border-gray-100 sticky top-16 z-20">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center gap-4">
          {[{ n: 1, label: 'Search' }, { n: 2, label: 'Select Room' }, { n: 3, label: 'Your Details' }].map(({ n, label }) => (
            <div key={n} className="flex items-center gap-2">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${step >= n ? 'bg-[#C9A84C] text-[#1a1a2e]' : 'bg-gray-200 text-gray-500'}`}>{n}</div>
              <span className={`text-sm ${step >= n ? 'text-[#1a1a2e] font-medium' : 'text-gray-400'}`}>{label}</span>
              {n < 3 && <div className={`h-px w-8 ${step > n ? 'bg-[#C9A84C]' : 'bg-gray-200'}`} />}
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-12">

        {/* Step 1: Search */}
        {step === 1 && (
          <div className="bg-white rounded-2xl luxury-shadow p-8">
            <h2 className="text-2xl font-serif text-[#1a1a2e] mb-2">Choose Your Dates</h2>
            <p className="text-gray-400 text-sm mb-8">Select your check-in, check-out dates and number of guests to see available rooms.</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                  <Calendar size={12} className="inline mr-1" />Check-In
                </label>
                <input
                  type="date"
                  value={search.checkIn}
                  min={today}
                  onChange={(e) => setSearch({ ...search, checkIn: e.target.value })}
                  className="w-full border-b-2 border-gray-200 focus:border-[#C9A84C] outline-none py-3 text-gray-800 font-medium transition-colors bg-transparent"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                  <Calendar size={12} className="inline mr-1" />Check-Out
                </label>
                <input
                  type="date"
                  value={search.checkOut}
                  min={search.checkIn}
                  onChange={(e) => setSearch({ ...search, checkOut: e.target.value })}
                  className="w-full border-b-2 border-gray-200 focus:border-[#C9A84C] outline-none py-3 text-gray-800 font-medium transition-colors bg-transparent"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                  <Users size={12} className="inline mr-1" />Guests
                </label>
                <select
                  value={search.guests}
                  onChange={(e) => setSearch({ ...search, guests: Number(e.target.value) })}
                  className="w-full border-b-2 border-gray-200 focus:border-[#C9A84C] outline-none py-3 text-gray-800 font-medium bg-transparent"
                >
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>{n} Guest{n > 1 ? 's' : ''}</option>
                  ))}
                </select>
              </div>
            </div>
            {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
            <button onClick={searchRooms} className="btn-primary px-10 py-4">
              Search Available Rooms
            </button>
          </div>
        )}

        {/* Step 2: Select room */}
        {step === 2 && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-serif text-[#1a1a2e]">{rooms.length} Room{rooms.length !== 1 ? 's' : ''} Available</h2>
                <p className="text-gray-400 text-sm mt-1">{search.checkIn} → {search.checkOut} · {nights} night{nights !== 1 ? 's' : ''} · {search.guests} guest{search.guests !== 1 ? 's' : ''}</p>
              </div>
              <button onClick={() => setStep(1)} className="text-[#C9A84C] text-sm hover:underline">← Modify Search</button>
            </div>

            {rooms.length === 0 ? (
              <div className="bg-white rounded-2xl luxury-shadow p-12 text-center">
                <div className="text-5xl mb-4">😕</div>
                <p className="text-gray-500 mb-2">No rooms available for {search.guests} guest{search.guests !== 1 ? 's' : ''}.</p>
                <p className="text-gray-400 text-sm">Try reducing the guest count or choosing different dates.</p>
                <button onClick={() => setStep(1)} className="btn-primary mt-6">Back to Search</button>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-5">
                {rooms.map((room) => (
                  <div
                    key={room.id}
                    onClick={() => { setSelectedRoom(room); setStep(3); }}
                    className="bg-white rounded-2xl luxury-shadow overflow-hidden cursor-pointer card-hover"
                  >
                    <div className={`h-44 bg-gradient-to-br ${ROOM_COLORS[room.type]} flex items-center justify-center relative`}>
                      <BedDouble size={56} className="text-white/20" />
                      <span className="absolute top-3 left-3 bg-white/20 text-white text-xs px-3 py-1 rounded-full backdrop-blur-sm">
                        {room.type}
                      </span>
                      <span className="absolute top-3 right-3 bg-[#C9A84C] text-[#1a1a2e] text-xs font-bold px-3 py-1 rounded-full">
                        ${room.pricePerNight}/night
                      </span>
                    </div>
                    <div className="p-5">
                      <h3 className="font-serif text-[#1a1a2e] text-lg mb-1">{room.name}</h3>
                      <p className="text-gray-500 text-sm mb-3 line-clamp-2">{room.description}</p>
                      <div className="flex gap-4 text-gray-400 text-xs mb-4">
                        <span><Users size={11} className="inline mr-1" />{room.capacity} guests</span>
                        <span><BedDouble size={11} className="inline mr-1" />{room.bedrooms} bed{room.bedrooms > 1 ? 's' : ''}</span>
                        <span>{room.bathrooms} bath{room.bathrooms > 1 ? 's' : ''}</span>
                        <span>{room.sizeInSqft} sqft</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {room.amenities.slice(0, 4).map((a) => (
                          <span key={a} className="bg-gray-50 text-gray-500 text-xs px-2 py-0.5 rounded-full border border-gray-100">{a}</span>
                        ))}
                        {room.amenities.length > 4 && (
                          <span className="text-[#C9A84C] text-xs">+{room.amenities.length - 4} more</span>
                        )}
                      </div>
                      <div className="flex justify-between items-center border-t border-gray-50 pt-4">
                        <span className="text-gray-400 text-xs">{nights} night{nights !== 1 ? 's' : ''}</span>
                        <span className="font-bold text-[#C9A84C]">Total: ${(room.pricePerNight * nights).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Step 3: Guest details & confirm */}
        {step === 3 && selectedRoom && (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl luxury-shadow p-8">
                <h2 className="text-2xl font-serif text-[#1a1a2e] mb-6">Your Details</h2>
                <form onSubmit={handleBook} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Full Name *</label>
                      <input
                        required
                        placeholder="John Smith"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#C9A84C] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Phone</label>
                      <input
                        placeholder="+1 234 567 890"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#C9A84C] transition-colors"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="john@example.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#C9A84C] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Special Requests</label>
                    <textarea
                      rows={4}
                      placeholder="Dietary needs, anniversary setup, late check-in..."
                      value={form.specialRequests}
                      onChange={(e) => setForm({ ...form, specialRequests: e.target.value })}
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#C9A84C] resize-none transition-colors"
                    />
                  </div>
                  <button type="submit" className="btn-primary w-full py-4">Confirm Booking Request</button>
                </form>
              </div>
            </div>

            {/* Summary sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl luxury-shadow p-6 sticky top-28">
                <h3 className="font-serif text-[#1a1a2e] text-lg mb-4">Booking Summary</h3>
                <div className={`h-28 bg-gradient-to-br ${ROOM_COLORS[selectedRoom.type]} rounded-xl mb-4 flex items-center justify-center`}>
                  <BedDouble size={40} className="text-white/20" />
                </div>
                <p className="font-serif text-[#1a1a2e] font-semibold mb-3">{selectedRoom.name}</p>
                <div className="space-y-2 text-sm border-b border-gray-100 pb-4 mb-4">
                  {[
                    ['Check-In', search.checkIn],
                    ['Check-Out', search.checkOut],
                    ['Nights', nights],
                    ['Guests', search.guests],
                  ].map(([label, val]) => (
                    <div key={String(label)} className="flex justify-between">
                      <span className="text-gray-400">{label}</span>
                      <span className="font-medium text-[#1a1a2e]">{val}</span>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-400">${selectedRoom.pricePerNight} × {nights} nights</span>
                  <span className="text-gray-600">${(selectedRoom.pricePerNight * nights).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm mb-4">
                  <span className="text-gray-400">Taxes & fees</span>
                  <span className="text-gray-400">Included</span>
                </div>
                <div className="flex justify-between font-bold text-[#1a1a2e] text-base border-t border-gray-100 pt-4">
                  <span>Total</span>
                  <span className="text-[#C9A84C]">${(selectedRoom.pricePerNight * nights).toLocaleString()}</span>
                </div>
                <button onClick={() => setStep(2)} className="w-full text-center text-xs text-gray-400 hover:text-gray-600 mt-4">
                  ← Choose a different room
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default function BookingPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <BookingContent />
    </Suspense>
  );
}
