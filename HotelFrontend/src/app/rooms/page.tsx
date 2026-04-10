'use client';

import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Users, Maximize, BedDouble, Bath, Star, Filter } from 'lucide-react';
import { ROOMS } from '@/lib/rooms-data';
import type { Room } from '@/types';

const TYPES = ['ALL', 'STANDARD', 'DELUXE', 'FAMILY', 'SUITE', 'PRESIDENTIAL', 'VILLA'];

const ROOM_COLORS: Record<string, string> = {
  STANDARD: 'from-slate-700 to-slate-900',
  DELUXE: 'from-blue-800 to-blue-950',
  FAMILY: 'from-emerald-800 to-emerald-950',
  SUITE: 'from-purple-800 to-purple-950',
  PRESIDENTIAL: 'from-amber-700 to-amber-900',
  VILLA: 'from-rose-800 to-rose-950',
};

function RoomsContent() {
  const searchParams = useSearchParams();
  const [activeType, setActiveType] = useState('ALL');

  const guests = Number(searchParams.get('guests')) || 0;

  const base: Room[] = guests > 0
    ? ROOMS.filter((r) => r.available && r.capacity >= guests)
    : ROOMS.filter((r) => r.available);

  const filtered = activeType === 'ALL' ? base : base.filter((r) => r.type === activeType);

  return (
    <>
      {/* Hero */}
      <section className="relative h-64 md:h-80 bg-gradient-to-br from-[#1a1a2e] to-[#16213e] flex items-end pb-12 pt-28">
        <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
          <span className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase">Accommodations</span>
          <h1 className="text-4xl md:text-5xl font-serif text-white mt-2">Rooms & Suites</h1>
          {guests > 0 && (
            <p className="text-white/50 text-sm mt-2">Showing rooms for {guests} guest{guests !== 1 ? 's' : ''}</p>
          )}
        </div>
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent opacity-40" />
      </section>

      {/* Filter */}
      <section className="sticky top-16 z-30 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-4 flex items-center gap-3 overflow-x-auto">
          <Filter size={16} className="text-gray-400 shrink-0" />
          {TYPES.map((type) => (
            <button
              key={type}
              onClick={() => setActiveType(type)}
              className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeType === type
                  ? 'bg-[#C9A84C] text-[#1a1a2e]'
                  : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </section>

      {/* Rooms */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-5xl mb-4">😕</div>
              <p className="text-gray-500">No rooms found for your criteria.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {filtered.map((room) => {
                const imageSrc = room.images?.[0];
                return (
                  <div key={room.id} className="bg-white rounded-2xl overflow-hidden card-hover luxury-shadow group">
                    {/* Image */}
                    <div className={`relative h-52 bg-gradient-to-br ${ROOM_COLORS[room.type]} flex items-center justify-center overflow-hidden`}>
                      {imageSrc ? (
                        <img
                          src={imageSrc}
                          alt={room.name}
                          className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                          onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                        />
                      ) : (
                        <BedDouble size={64} className="text-white/20 group-hover:scale-110 transition-transform duration-500" />
                      )}
                      <div className="absolute top-4 right-4 bg-[#C9A84C] text-[#1a1a2e] text-sm font-bold px-3 py-1.5 rounded-full z-10">
                        ${room.pricePerNight}<span className="text-xs font-normal">/night</span>
                      </div>
                      <div className={`absolute top-4 left-4 text-xs px-2 py-1 rounded-full font-medium z-10 backdrop-blur-sm ${room.available ? 'bg-green-500/80 text-white' : 'bg-red-500/80 text-white'}`}>
                        {room.available ? 'Available' : 'Booked'}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-xl font-serif text-[#1a1a2e]">{room.name}</h3>
                        <span className="text-xs bg-gray-100 text-gray-500 px-2 py-1 rounded">{room.type}</span>
                      </div>
                      <div className="flex text-[#C9A84C] mb-3">
                        {[...Array(5)].map((_, i) => <Star key={i} size={11} fill="currentColor" />)}
                      </div>
                      <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-2">{room.description}</p>

                      {/* Details */}
                      <div className="flex items-center gap-4 text-gray-400 text-xs mb-4 flex-wrap">
                        <span className="flex items-center gap-1"><Users size={12} /> {room.capacity} guests</span>
                        <span className="flex items-center gap-1"><BedDouble size={12} /> {room.bedrooms} bed{room.bedrooms > 1 ? 's' : ''}</span>
                        <span className="flex items-center gap-1"><Bath size={12} /> {room.bathrooms} bath{room.bathrooms > 1 ? 's' : ''}</span>
                        <span className="flex items-center gap-1"><Maximize size={12} /> {room.sizeInSqft} sqft</span>
                      </div>

                      {/* Amenity tags */}
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {room.amenities?.slice(0, 4).map((a) => (
                          <span key={a} className="text-xs bg-[#C9A84C]/10 text-[#C9A84C] px-2 py-0.5 rounded">{a}</span>
                        ))}
                      </div>

                      <Link href={`/rooms/${room.id}`} className="block w-full text-center btn-primary py-3 text-sm">
                        View & Book
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default function RoomsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center pt-20">Loading...</div>}>
      <RoomsContent />
    </Suspense>
  );
}
