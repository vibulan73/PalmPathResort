import Link from 'next/link';
import { Phone } from 'lucide-react';
import { siteConfig, tel } from '@/lib/config';

export default function CTASection() {
  return (
    <section className="relative py-28 bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#1a1a2e] overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#C9A84C]/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#C9A84C]/5 rounded-full translate-x-1/2 translate-y-1/2" />

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-3 mb-6">
          <div className="h-px w-12 bg-[#C9A84C]" />
          <span className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase font-medium">Limited Availability</span>
          <div className="h-px w-12 bg-[#C9A84C]" />
        </div>

        <h2 className="text-4xl md:text-6xl font-serif text-white mb-4">
          Begin Your <span className="text-[#C9A84C]">Luxury</span> Journey
        </h2>
        <p className="text-white/60 text-lg max-w-xl mx-auto mb-10 leading-relaxed">
          Reserve your dream escape at {siteConfig.fullName} today and experience a world where every moment is crafted for you.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link href="/booking" className="btn-primary text-base px-12 py-4">Book Your Stay</Link>
          <a href={tel()} className="flex items-center gap-3 text-white hover:text-[#C9A84C] transition-colors font-medium">
            <div className="w-12 h-12 rounded-full border border-[#C9A84C]/40 flex items-center justify-center">
              <Phone size={16} className="text-[#C9A84C]" />
            </div>
            {siteConfig.phone}
          </a>
        </div>

        <div className="grid grid-cols-3 gap-8 mt-14 border-t border-white/10 pt-10 max-w-lg mx-auto text-center">
          {[
            { label: 'Best Rate', sub: 'Guaranteed' },
            { label: 'Free', sub: 'Cancellation' },
            { label: 'Loyalty', sub: 'Rewards' },
          ].map(({ label, sub }) => (
            <div key={label}>
              <div className="text-[#C9A84C] font-bold text-lg">{label}</div>
              <div className="text-white/40 text-xs tracking-wider uppercase mt-0.5">{sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
