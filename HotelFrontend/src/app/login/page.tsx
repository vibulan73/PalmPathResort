'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { authApi } from '@/lib/api';
import { setAuth } from '@/lib/auth';

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true); setError('');

    // Local admin credentials (frontend-only access)
    if (form.email === 'admin@palmpathresort.com' && form.password === 'Admin@123') {
      setAuth('local-admin-token', { name: 'Admin', email: form.email, role: 'ADMIN' });
      router.push('/admin');
      return;
    }

    try {
      const res = await authApi.login(form.email, form.password);
      const data = res.data?.data;
      setAuth(data.token, { name: data.name, email: data.email, role: data.role });
      router.push(data.role === 'ADMIN' ? '/admin' : '/');
    } catch {
      setError('Invalid email or password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a1a2e] to-[#16213e] flex items-center justify-center px-6 py-20">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="text-3xl font-bold text-[#C9A84C] tracking-widest font-serif">PALM PATH</div>
          <div className="text-xs text-white/40 tracking-[0.3em] uppercase mt-1">Resort</div>
        </div>

        <div className="bg-white rounded-2xl overflow-hidden luxury-shadow">
          <div className="bg-[#1a1a2e] border-b border-[#C9A84C]/20 px-8 py-5 text-center">
            <h1 className="text-xl font-serif text-white">Welcome Back</h1>
            <p className="text-white/40 text-sm mt-1">Sign in to your account</p>
          </div>

          <form onSubmit={handleSubmit} className="p-8 space-y-5">
            <div>
              <label className="block text-xs text-gray-500 uppercase tracking-wider mb-1.5">Email Address</label>
              <input type="email" required placeholder="your@email.com" value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#C9A84C] transition-colors" />
            </div>
            <div>
              <label className="block text-xs text-gray-500 uppercase tracking-wider mb-1.5">Password</label>
              <input type="password" required placeholder="••••••••" value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#C9A84C] transition-colors" />
            </div>

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <button type="submit" disabled={loading} className="btn-primary w-full py-3.5 disabled:opacity-50">
              {loading ? 'Signing in...' : 'Sign In'}
            </button>

            <p className="text-center text-gray-400 text-sm">
              Don&apos;t have an account?{' '}
              <Link href="/register" className="text-[#C9A84C] hover:underline font-medium">Register</Link>
            </p>
          </form>
        </div>

        <p className="text-center text-white/30 text-xs mt-6">
          <Link href="/" className="hover:text-white/60 transition-colors">← Back to Home</Link>
        </p>
      </div>
    </div>
  );
}
