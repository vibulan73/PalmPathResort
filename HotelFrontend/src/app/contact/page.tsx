'use client';

import { useState } from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { siteConfig, tel, mailto } from '@/lib/config';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      setSubmitted(true);
    } catch {
      setError('Something went wrong. Please try again or contact us directly.');
    } finally {
      setLoading(false);
    }
  };

  const contacts = [
    { icon: Phone, label: 'Phone', value: siteConfig.phone, href: tel() },
    { icon: Mail, label: 'Email', value: siteConfig.email, href: mailto() },
    { icon: MapPin, label: 'Address', value: siteConfig.addressShort, href: '#map' },
    { icon: Clock, label: 'Check-in / Check-out', value: `${siteConfig.checkIn} / ${siteConfig.checkOut}`, href: undefined },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative h-64 md:h-80 bg-gradient-to-br from-[#1a1a2e] to-[#16213e] flex items-end pb-12 pt-28">
        <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
          <span className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase">Get In Touch</span>
          <h1 className="text-4xl md:text-5xl font-serif text-white mt-2">Contact Us</h1>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent opacity-40" />
      </section>

      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-14">
          {/* Info */}
          <div>
            <h2 className="text-3xl font-serif text-[#1a1a2e] mb-3">We&apos;d Love to Hear From You</h2>
            <div className="w-14 h-0.5 bg-[#C9A84C] mb-6" />
            <p className="text-gray-600 leading-relaxed mb-10">
              Whether you have a booking inquiry, need local recommendations, or want to plan a special event, our team is here 24 hours a day, 7 days a week.
            </p>

            <div className="space-y-5">
              {contacts.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-4 bg-white rounded-xl p-5 luxury-shadow">
                  <div className="w-10 h-10 rounded-full bg-[#C9A84C]/10 flex items-center justify-center shrink-0">
                    <Icon size={18} className="text-[#C9A84C]" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 uppercase tracking-wider font-medium">{label}</div>
                    {href ? (
                      <a href={href} className="text-[#1a1a2e] font-medium hover:text-[#C9A84C] transition-colors mt-0.5 block">
                        {value}
                      </a>
                    ) : (
                      <div className="text-[#1a1a2e] font-medium mt-0.5">{value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Map */}
            <div id="map" className="mt-8 rounded-2xl overflow-hidden">
              <iframe
                src={siteConfig.googleMapsEmbed}
                width="100%"
                height="320"
                style={{ border: 0, display: 'block' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Palm Path Resort Location"
              />
            </div>
          </div>

          {/* Form */}
          <div className="bg-white rounded-2xl luxury-shadow p-8 md:p-10">
            {submitted ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">✉️</div>
                <h3 className="text-2xl font-serif text-[#1a1a2e] mb-2">Message Sent!</h3>
                <p className="text-gray-500">Thank you for reaching out. We&apos;ll respond within 24 hours.</p>
                <button onClick={() => setSubmitted(false)} className="btn-primary mt-6">Send Another</button>
              </div>
            ) : (
              <>
                <h3 className="text-2xl font-serif text-[#1a1a2e] mb-6">Send a Message</h3>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-gray-500 uppercase tracking-wider mb-1.5">Name</label>
                      <input required placeholder="Your name" value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#C9A84C] transition-colors" />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-500 uppercase tracking-wider mb-1.5">Phone</label>
                      <input placeholder="+1 234 567 890" value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#C9A84C] transition-colors" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 uppercase tracking-wider mb-1.5">Email</label>
                    <input type="email" required placeholder="your@email.com" value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#C9A84C] transition-colors" />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 uppercase tracking-wider mb-1.5">Subject</label>
                    <select value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#C9A84C] transition-colors bg-white">
                      <option value="">Select a topic</option>
                      <option>Booking Inquiry</option>
                      <option>Special Event / Celebration</option>
                      <option>Spa & Wellness</option>
                      <option>Group Booking</option>
                      <option>Feedback</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 uppercase tracking-wider mb-1.5">Message</label>
                    <textarea required rows={5} placeholder="How can we help you?" value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#C9A84C] transition-colors resize-none" />
                  </div>
                  {error && <p className="text-red-500 text-sm">{error}</p>}
                  <button type="submit" disabled={loading} className="btn-primary w-full py-4">
                    {loading ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
