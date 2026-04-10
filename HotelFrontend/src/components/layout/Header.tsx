'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone, ChevronDown } from 'lucide-react';
import { isAuthenticated, isAdmin, getUser, clearAuth } from '@/lib/auth';
import { siteConfig, tel, mailto } from '@/lib/config';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/rooms', label: 'Rooms' },
  { href: '/amenities', label: 'Amenities' },
  { href: '/facilities', label: 'Facilities' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [authed, setAuthed] = useState(false);
  const [admin, setAdmin] = useState(false);
  const [user, setUser] = useState<ReturnType<typeof getUser>>(null);
  const pathname = usePathname();
  const isHome = pathname === '/';

  useEffect(() => {
    setAuthed(isAuthenticated());
    setAdmin(isAdmin());
    setUser(getUser());
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = () => {
    clearAuth();
    window.location.href = '/';
  };

  const headerClass = isHome && !scrolled
    ? 'fixed top-0 left-0 right-0 z-50 bg-transparent transition-all duration-300'
    : 'fixed top-0 left-0 right-0 z-50 bg-[#1a1a2e] shadow-lg transition-all duration-300';

  return (
    <header className={headerClass}>
      {/* Top bar */}
      <div className="bg-[#C9A84C] text-[#1a1a2e] py-1.5 px-6 hidden md:flex justify-between text-sm font-medium">
        <span>Welcome to {siteConfig.fullName}</span>
        <div className="flex items-center gap-4">
          <a href={tel()} className="flex items-center gap-1 hover:underline">
            <Phone size={12} /> {siteConfig.phone}
          </a>
          <a href={mailto()} className="hover:underline">
            {siteConfig.email}
          </a>
        </div>
      </div>

      {/* Main nav */}
      <div className="flex items-center justify-between px-6 md:px-12 py-4">
        {/* Logo */}
        <Link href="/" className="flex flex-col leading-tight">
          <span className="text-2xl font-bold text-[#C9A84C] tracking-widest font-serif">{siteConfig.name?.toUpperCase()}</span>
          <span className="text-xs text-white tracking-[0.3em] uppercase">{siteConfig.tagline}</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium tracking-wide uppercase transition-colors duration-200
                ${pathname === link.href
                  ? 'text-[#C9A84C]'
                  : 'text-white hover:text-[#C9A84C]'}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden lg:flex items-center gap-4">
          <Link href="/booking" className="btn-primary text-sm py-2.5 px-6">
            Book Now
          </Link>

          {authed && (
            <div className="relative">
              <button
                className="flex items-center gap-2 text-white text-sm"
                onClick={() => setDropdownOpen(!dropdownOpen)}
              >
                <span className="w-8 h-8 rounded-full bg-[#C9A84C] flex items-center justify-center text-[#1a1a2e] font-bold">
                  {user?.name?.[0]?.toUpperCase()}
                </span>
                <ChevronDown size={14} />
              </button>
              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white shadow-xl rounded-lg py-2 z-50">
                  <Link href="/my-bookings" className="block px-4 py-2 text-sm hover:bg-gray-50 text-gray-700">
                    My Bookings
                  </Link>
                  {admin && (
                    <Link href="/admin" className="block px-4 py-2 text-sm hover:bg-gray-50 text-gray-700">
                      Admin Dashboard
                    </Link>
                  )}
                  <hr className="my-1" />
                  <button onClick={handleLogout} className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-50 text-red-600">
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          className="lg:hidden text-white p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#1a1a2e] border-t border-white/10 px-6 pb-6">
          <nav className="flex flex-col gap-4 pt-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-white hover:text-[#C9A84C] font-medium uppercase tracking-wide text-sm"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/booking" className="btn-primary text-center text-sm py-3 mt-2">
              Book Now
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
