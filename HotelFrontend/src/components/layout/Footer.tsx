'use client';

import { useState } from 'react';
import Link from 'next/link';
import { MapPin, Phone, Mail } from 'lucide-react';
import { siteConfig, tel, mailto, whatsappUrl } from '@/lib/config';

const socialIcons = [
  { href: siteConfig.facebook, svg: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z' },
  { href: siteConfig.instagram, svg: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z' },
  { href: siteConfig.twitter, svg: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z' },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [subLoading, setSubLoading] = useState(false);

  const handleSubscribe = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email) return;
    setSubLoading(true);
    try {
      await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
    } finally {
      setSubscribed(true);
      setEmail('');
      setSubLoading(false);
    }
  };

  return (
    <footer className="bg-[#1a1a2e] text-white">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <div className="mb-4">
            <span className="text-2xl font-bold text-[#C9A84C] tracking-widest block font-serif">
              {siteConfig.name?.toUpperCase()}
            </span>
            <span className="text-xs text-gray-400 tracking-[0.3em] uppercase">{siteConfig.tagline}</span>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Experience luxury redefined at {siteConfig.fullName} — where pristine beaches meet world-class hospitality.
          </p>
          <div className="flex gap-3">
            {socialIcons.map(({ href, svg }, i) => (
              <a key={i} href={href} target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-[#C9A84C]/40 flex items-center justify-center text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#1a1a2e] transition-colors">
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d={svg} /></svg>
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-[#C9A84C] font-semibold uppercase tracking-wider mb-4 text-sm">Quick Links</h4>
          <ul className="space-y-2.5">
            {[
              ['/', 'Home'], ['/about', 'About Us'], ['/rooms', 'Our Rooms'],
              ['/amenities', 'Amenities'], ['/facilities', 'Facilities'],
              ['/gallery', 'Gallery'], ['/contact', 'Contact'],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="text-gray-400 hover:text-[#C9A84C] text-sm transition-colors">{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Room Types */}
        <div>
          <h4 className="text-[#C9A84C] font-semibold uppercase tracking-wider mb-4 text-sm">Accommodations</h4>
          <ul className="space-y-2.5">
            {['Standard Room', 'Deluxe Room', 'Family Suite', 'Executive Suite', 'Presidential Suite', 'Private Villa'].map((room) => (
              <li key={room}>
                <Link href="/rooms" className="text-gray-400 hover:text-[#C9A84C] text-sm transition-colors">{room}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-[#C9A84C] font-semibold uppercase tracking-wider mb-4 text-sm">Contact Us</h4>
          <ul className="space-y-4">
            <li className="flex gap-3 text-sm text-gray-400">
              <MapPin size={16} className="text-[#C9A84C] shrink-0 mt-0.5" />
              <span>{siteConfig.address}</span>
            </li>
            <li className="flex gap-3 text-sm text-gray-400">
              <Phone size={16} className="text-[#C9A84C] shrink-0" />
              <a href={tel()} className="hover:text-[#C9A84C]">{siteConfig.phone}</a>
            </li>
            <li className="flex gap-3 text-sm text-gray-400">
              <Mail size={16} className="text-[#C9A84C] shrink-0" />
              <a href={mailto()} className="hover:text-[#C9A84C]">{siteConfig.email}</a>
            </li>
          </ul>

          {/* WhatsApp */}
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white text-sm px-4 py-2.5 rounded-full transition-colors">
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Chat on WhatsApp
          </a>
        </div>
      </div>

      {/* Newsletter */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="text-white font-semibold text-base mb-1">Stay in the Loop</h4>
            <p className="text-gray-400 text-sm">Get exclusive offers and resort news delivered to your inbox.</p>
          </div>
          {subscribed ? (
            <p className="text-[#C9A84C] text-sm font-medium">Thank you for subscribing!</p>
          ) : (
            <form onSubmit={handleSubscribe} className="flex w-full md:w-auto gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 md:w-64 px-4 py-2.5 rounded-full bg-white/10 border border-white/20 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#C9A84C]"
              />
              <button
                type="submit"
                disabled={subLoading}
                className="px-6 py-2.5 rounded-full bg-[#C9A84C] text-[#1a1a2e] text-sm font-semibold hover:bg-[#b8943e] transition-colors whitespace-nowrap disabled:opacity-60"
              >
                {subLoading ? 'Sending...' : 'Subscribe'}
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 py-5 px-6 text-center text-gray-500 text-xs">
        <p>© {new Date().getFullYear()} {siteConfig.fullName}. All rights reserved.</p>
      </div>
    </footer>
  );
}
