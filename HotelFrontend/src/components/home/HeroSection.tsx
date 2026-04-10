'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import { siteConfig } from '@/lib/config';

const slides = [
  {
    image: '/upload/hero-1.jpg',
    fallbackBg: 'bg-gradient-to-br from-slate-900 via-blue-950 to-slate-800',
    title: 'Where Luxury Meets',
    subtitle: 'Paradise',
    description: 'Discover an unparalleled retreat nestled between lush palms and crystal-clear waters.',
  },
  {
    image: '/upload/hero-1.jpg',
    fallbackBg: 'bg-gradient-to-br from-stone-900 via-amber-950 to-stone-800',
    title: 'Indulge in',
    subtitle: 'Pure Serenity',
    description: 'World-class spa, gourmet dining, and breathtaking ocean views — all in one place.',
  },
  {
    image: '/upload/hero-1.jpg',
    fallbackBg: 'bg-gradient-to-br from-emerald-950 via-teal-900 to-slate-900',
    title: 'Your Perfect',
    subtitle: 'Escape Awaits',
    description: 'From romantic getaways to family adventures, Palm Path Resort is your dream destination.',
  },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [imageLoaded, setImageLoaded] = useState<Record<number, boolean>>({});

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Preload images
  useEffect(() => {
    slides.forEach((slide, i) => {
      const img = new Image();
      img.onload = () => setImageLoaded((prev) => ({ ...prev, [i]: true }));
      img.onerror = () => setImageLoaded((prev) => ({ ...prev, [i]: false }));
      img.src = slide.image;
    });
  }, []);

  const slide = slides[current];
  const hasImage = imageLoaded[current];

  return (
    <section className={`relative min-h-screen flex items-center justify-center overflow-hidden ${!hasImage ? slide.fallbackBg : 'bg-[#1a1a2e]'} transition-all duration-1000`}>
      {/* Background image */}
      {slides.map((s, i) => (
        <div
          key={i}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${i === current ? 'opacity-100' : 'opacity-0'}`}
          style={imageLoaded[i] ? { backgroundImage: `url(${s.image})` } : undefined}
        />
      ))}

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Decorative overlay pattern */}
      <div className="absolute inset-0 opacity-10"
        style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.3) 1px, transparent 0)', backgroundSize: '40px 40px' }}
      />

      {/* Gold accent lines */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent opacity-60" />
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent opacity-60" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto pt-24">
        {/* Tagline badge */}
        <div className="inline-flex items-center gap-3 mb-8">
          <div className="h-px w-12 bg-[#C9A84C]" />
          <span className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase font-medium">
            {siteConfig.fullName}
          </span>
          <div className="h-px w-12 bg-[#C9A84C]" />
        </div>

        {/* Main heading */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white leading-tight mb-4 animate-fade-in">
          {slide.title}
          <br />
          <span className="text-[#C9A84C]">{slide.subtitle}</span>
        </h1>

        {/* Description */}
        <p className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto mt-6 mb-10 leading-relaxed">
          {slide.description}
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link href="/booking" className="btn-primary text-base px-10 py-4">
            Reserve Your Stay
          </Link>
          <Link href="/rooms" className="btn-outline text-base px-10 py-4">
            Explore Rooms
          </Link>
        </div>

        {/* Slide indicators */}
        <div className="flex gap-2 justify-center mt-12">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`rounded-full transition-all duration-300 ${
                i === current ? 'w-8 h-2 bg-[#C9A84C]' : 'w-2 h-2 bg-white/30 hover:bg-white/60'
              }`}
            />
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 mt-16 border-t border-white/10 pt-10 max-w-xl mx-auto">
          {[
            { num: siteConfig.statRooms, label: 'Luxury Rooms' },
            { num: siteConfig.statYears, label: 'Years of Excellence' },
            { num: siteConfig.statRating, label: 'Guest Rating' },
          ].map(({ num, label }) => (
            <div key={label} className="text-center">
              <div className="text-3xl font-bold text-[#C9A84C] font-serif">{num}</div>
              <div className="text-white/50 text-xs tracking-wider uppercase mt-1">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40 animate-bounce">
        <ChevronDown size={28} />
      </div>
    </section>
  );
}
