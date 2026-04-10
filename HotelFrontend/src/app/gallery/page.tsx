'use client';

import { useState } from 'react';
import type { GalleryImage } from '@/types';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const CATEGORIES = ['All', 'Rooms', 'Pool', 'Dining', 'Spa', 'Beach', 'Outdoors'];

const GALLERY: GalleryImage[] = [
  { id: 1, url: '/upload/room-1.jpg', title: 'Standard Room', category: 'Rooms', altText: 'Standard Room' },
  { id: 2, url: '/upload/room-2.jpg', title: 'Deluxe Room', category: 'Rooms', altText: 'Deluxe Room' },
  { id: 3, url: '/upload/room-3.jpg', title: 'Family Suite', category: 'Rooms', altText: 'Family Suite' },
  { id: 4, url: '/upload/room-4.jpg', title: 'Executive Suite', category: 'Rooms', altText: 'Executive Suite' },
  { id: 5, url: '/upload/room-5.jpg', title: 'Presidential Suite', category: 'Rooms', altText: 'Presidential Suite' },
  { id: 6, url: '/upload/room-3.jpg', title: 'Infinity Pool', category: 'Pool', altText: 'Infinity Pool' },
  { id: 7, url: '/upload/room-4.jpg', title: 'Pool Bar', category: 'Pool', altText: 'Pool Bar' },
  { id: 8, url: '/upload/room-2.jpg', title: 'Fine Dining', category: 'Dining', altText: 'Fine Dining' },
  { id: 9, url: '/upload/room-5.jpg', title: 'Sunset Dining', category: 'Dining', altText: 'Sunset Dining' },
  { id: 10, url: '/upload/room-1.jpg', title: 'Spa Treatment', category: 'Spa', altText: 'Spa' },
  { id: 11, url: '/upload/room-4.jpg', title: 'Beachfront', category: 'Beach', altText: 'Beach' },
  { id: 12, url: '/upload/room-5.jpg', title: 'Garden Terrace', category: 'Outdoors', altText: 'Garden' },
];

const CARD_COLORS = [
  'from-blue-700 to-blue-900', 'from-amber-700 to-amber-900', 'from-emerald-700 to-emerald-900',
  'from-purple-700 to-purple-900', 'from-rose-700 to-rose-900', 'from-teal-700 to-teal-900',
  'from-indigo-700 to-indigo-900', 'from-orange-700 to-orange-900', 'from-cyan-700 to-cyan-900',
];

export default function GalleryPage() {
  const [active, setActive] = useState('All');
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = active === 'All' ? GALLERY : GALLERY.filter((img) => img.category === active);

  const openLightbox = (index: number) => setLightbox(index);
  const closeLightbox = () => setLightbox(null);
  const prevImage = () => setLightbox((prev) => (prev !== null ? (prev - 1 + filtered.length) % filtered.length : null));
  const nextImage = () => setLightbox((prev) => (prev !== null ? (prev + 1) % filtered.length : null));

  return (
    <>
      {/* Hero */}
      <section className="relative h-64 md:h-80 bg-gradient-to-br from-[#1a1a2e] to-[#16213e] flex items-end pb-12 pt-28">
        <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
          <span className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase">Visual Journey</span>
          <h1 className="text-4xl md:text-5xl font-serif text-white mt-2">Gallery</h1>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent opacity-40" />
      </section>

      {/* Filter */}
      <div className="sticky top-16 z-30 bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-4 flex gap-3 overflow-x-auto">
          {CATEGORIES.map((cat) => (
            <button key={cat} onClick={() => setActive(cat)}
              className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${active === cat ? 'bg-[#C9A84C] text-[#1a1a2e]' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
            {filtered.map((img, i) => (
              <div
                key={img.id}
                onClick={() => openLightbox(i)}
                className={`break-inside-avoid rounded-xl overflow-hidden bg-gradient-to-br ${CARD_COLORS[i % CARD_COLORS.length]} cursor-pointer group relative`}
                style={{ height: i % 3 === 0 ? '200px' : i % 3 === 1 ? '280px' : '240px' }}
              >
                {/* Actual image */}
                {img.url && (
                  <img
                    src={img.url}
                    alt={img.altText || img.title || 'Gallery image'}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                  />
                )}
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors duration-300 flex items-end">
                  <div className="p-4 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <p className="text-white font-medium text-sm">{img.title}</p>
                    {img.category && <p className="text-white/60 text-xs">{img.category}</p>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && filtered[lightbox] && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 md:p-8"
          onClick={closeLightbox}
        >
          {/* Close button */}
          <button className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors z-10" onClick={closeLightbox}>
            <X size={28} />
          </button>

          {/* Nav: Previous */}
          <button
            className="absolute left-4 text-white/60 hover:text-white transition-colors z-10"
            onClick={(e) => { e.stopPropagation(); prevImage(); }}
          >
            <ChevronLeft size={36} />
          </button>

          {/* Image */}
          <div className="max-w-4xl w-full text-center" onClick={(e) => e.stopPropagation()}>
            <img
              src={filtered[lightbox].url}
              alt={filtered[lightbox].altText || filtered[lightbox].title || ''}
              className="max-h-[75vh] w-auto mx-auto rounded-xl object-contain"
            />
            <h3 className="text-white text-xl font-semibold mt-4">{filtered[lightbox].title}</h3>
            <p className="text-white/40 text-sm mt-1">{filtered[lightbox].category}</p>
          </div>

          {/* Nav: Next */}
          <button
            className="absolute right-4 text-white/60 hover:text-white transition-colors z-10"
            onClick={(e) => { e.stopPropagation(); nextImage(); }}
          >
            <ChevronRight size={36} />
          </button>
        </div>
      )}
    </>
  );
}
