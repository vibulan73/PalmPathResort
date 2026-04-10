'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Users, Maximize, Star } from 'lucide-react';
import { roomsApi } from '@/lib/api';
import type { Room } from '@/types';

const ROOM_COLORS: Record<string, string> = {
  STANDARD: 'from-slate-700 to-slate-900',
  DELUXE: 'from-blue-800 to-blue-950',
  FAMILY: 'from-emerald-800 to-emerald-950',
  SUITE: 'from-purple-800 to-purple-950',
  PRESIDENTIAL: 'from-amber-700 to-amber-900',
  VILLA: 'from-rose-800 to-rose-950',
};

// Fallback rooms for when API isn't available
const FALLBACK_ROOMS: Partial<Room>[] = [
  { id: 1, name: 'Deluxe Ocean View', type: 'DELUXE', pricePerNight: 280, description: 'Wake up to breathtaking ocean views in our spacious deluxe room with private balcony.', capacity: 2, sizeInSqft: 450, images: ['/upload/room-1.jpg'] },
  { id: 2, name: 'Family Suite', type: 'FAMILY', pricePerNight: 450, description: 'Perfect for families, featuring a separate living area, two bedrooms and ocean-facing balcony.', capacity: 4, sizeInSqft: 850, images: ['/upload/room-2.jpg'] },
  { id: 3, name: 'Presidential Suite', type: 'PRESIDENTIAL', pricePerNight: 1200, description: 'The pinnacle of luxury — panoramic ocean views, private pool, butler service.', capacity: 2, sizeInSqft: 1800, images: ['/upload/room-3.jpg'] },
];

export default function FeaturedRooms() {
  const [rooms, setRooms] = useState<Partial<Room>[]>(FALLBACK_ROOMS);

  useEffect(() => {
    roomsApi.getAll()
      .then((res) => {
        const data = res.data?.data;
        if (Array.isArray(data) && data.length > 0) setRooms(data.slice(0, 3));
      })
      .catch(() => {/* use fallback */});
  }, []);

  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase font-medium">Accommodations</span>
          <h2 className="text-4xl md:text-5xl font-serif text-[#1a1a2e] mt-2 mb-4">
            Featured Rooms & Suites
          </h2>
          <div className="gold-divider" />
        </div>

        {/* Room cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {rooms.map((room) => {
            const imageSrc = room.images?.[0];
            return (
              <div key={room.id} className="rounded-2xl overflow-hidden card-hover luxury-shadow group">
                {/* Image area */}
                <div className={`relative h-56 bg-gradient-to-br ${ROOM_COLORS[room.type || 'STANDARD']} flex items-center justify-center overflow-hidden`}>
                  {imageSrc && (
                    <img
                      src={imageSrc}
                      alt={room.name || 'Room'}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                    />
                  )}
                  {/* Price badge */}
                  <div className="absolute top-4 right-4 bg-[#C9A84C] text-[#1a1a2e] text-sm font-bold px-3 py-1.5 rounded-full z-10">
                    ${room.pricePerNight}/night
                  </div>
                  {/* Type badge */}
                  <div className="absolute bottom-4 left-4 bg-black/40 text-white text-xs px-3 py-1 rounded-full tracking-wider uppercase z-10 backdrop-blur-sm">
                    {room.type}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 bg-white">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-xl font-serif text-[#1a1a2e]">{room.name}</h3>
                    <div className="flex text-[#C9A84C]">
                      {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
                    </div>
                  </div>
                  <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-2">
                    {room.description}
                  </p>
                  <div className="flex items-center gap-4 text-gray-400 text-xs mb-5">
                    <span className="flex items-center gap-1">
                      <Users size={12} /> {room.capacity} Guests
                    </span>
                    <span className="flex items-center gap-1">
                      <Maximize size={12} /> {room.sizeInSqft} sqft
                    </span>
                  </div>
                  <Link
                    href={`/rooms/${room.id}`}
                    className="block w-full text-center btn-primary py-3 text-sm"
                  >
                    View Details & Book
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-10">
          <Link href="/rooms" className="btn-outline inline-block">
            View All Rooms
          </Link>
        </div>
      </div>
    </section>
  );
}
