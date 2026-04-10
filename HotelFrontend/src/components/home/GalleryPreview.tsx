'use client';

import Link from 'next/link';

const galleryItems = [
  { label: 'Deluxe Suite', color: 'from-blue-600 to-cyan-800', image: '/upload/room-1.jpg', span: 'md:col-span-2 md:row-span-2' },
  { label: 'Ocean View Room', color: 'from-indigo-700 to-blue-900', image: '/upload/room-2.jpg', span: '' },
  { label: 'Family Suite', color: 'from-amber-700 to-orange-900', image: '/upload/room-3.jpg', span: '' },
  { label: 'Executive Suite', color: 'from-emerald-700 to-green-900', image: '/upload/room-4.jpg', span: '' },
  { label: 'Presidential Suite', color: 'from-rose-600 to-pink-900', image: '/upload/room-5.jpg', span: '' },
];

export default function GalleryPreview() {
  return (
    <section className="section-padding bg-[#1a1a2e]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase font-medium">Visual Journey</span>
          <h2 className="text-4xl md:text-5xl font-serif text-white mt-2 mb-4">
            Gallery
          </h2>
          <div className="gold-divider" />
        </div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 h-auto md:h-96">
          {galleryItems.map(({ label, color, image, span }) => (
            <div
              key={label}
              className={`relative rounded-xl overflow-hidden bg-gradient-to-br ${color} group cursor-pointer ${span}`}
            >
              {/* Image */}
              <img
                src={image}
                alt={label}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />
              {/* Label */}
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <span className="text-white font-medium text-sm tracking-wide">{label}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/gallery" className="btn-outline inline-block">
            View Full Gallery
          </Link>
        </div>
      </div>
    </section>
  );
}
