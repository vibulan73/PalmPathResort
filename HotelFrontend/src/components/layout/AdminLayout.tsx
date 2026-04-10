'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  LayoutDashboard, BedDouble, CalendarCheck, Dumbbell, Building2,
  Image, Users, DollarSign, LogOut, Menu, X
} from 'lucide-react';
import { isAuthenticated, isAdmin, clearAuth } from '@/lib/auth';
import { useState } from 'react';

const navItems = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/rooms', label: 'Rooms', icon: BedDouble },
  { href: '/admin/bookings', label: 'Bookings', icon: CalendarCheck },
  { href: '/admin/amenities', label: 'Amenities', icon: Dumbbell },
  { href: '/admin/facilities', label: 'Facilities', icon: Building2 },
  { href: '/admin/gallery', label: 'Gallery', icon: Image },
  { href: '/admin/customers', label: 'Customers', icon: Users },
  { href: '/admin/reports', label: 'Reports', icon: DollarSign },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!isAuthenticated() || !isAdmin()) {
      router.push('/login');
    }
  }, [router]);

  const handleLogout = () => {
    clearAuth();
    router.push('/');
  };

  const Sidebar = () => (
    <aside className="flex flex-col h-full bg-[#1a1a2e] w-64">
      {/* Brand */}
      <div className="px-6 py-6 border-b border-white/10">
        <div className="text-xl font-bold text-[#C9A84C] tracking-widest font-serif">PALM PATH</div>
        <div className="text-xs text-white/30 tracking-widest uppercase mt-0.5">Admin Panel</div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || (href !== '/admin' && pathname.startsWith(href));
          return (
            <Link key={href} href={href}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                active
                  ? 'bg-[#C9A84C] text-[#1a1a2e]'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}>
              <Icon size={18} />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="px-3 py-4 border-t border-white/10">
        <button onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 w-full transition-colors">
          <LogOut size={18} /> Logout
        </button>
        <Link href="/" className="flex items-center gap-3 px-4 py-2 text-xs text-white/30 hover:text-white/60 transition-colors mt-1">
          ← Back to Website
        </Link>
      </div>
    </aside>
  );

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      {/* Desktop sidebar */}
      <div className="hidden md:flex shrink-0">
        <Sidebar />
      </div>

      {/* Mobile sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div className="flex-1">
            <Sidebar />
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="flex-1 bg-black/50"
          />
        </div>
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile top bar */}
        <div className="md:hidden flex items-center justify-between px-4 py-3 bg-[#1a1a2e] text-white">
          <span className="font-bold text-[#C9A84C] tracking-wider">PALM PATH Admin</span>
          <button onClick={() => setSidebarOpen(true)}>
            <Menu size={22} />
          </button>
        </div>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
