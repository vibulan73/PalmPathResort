import type { Metadata } from 'next';
import Link from 'next/link';

const MAPS_EMBED = process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL;

export const metadata: Metadata = {
  title: 'About Us | Palm Path Resort',
  description: 'Learn about Palm Path Resort — our story, vision, and commitment to luxury hospitality.',
};

const values = [
  { icon: '✨', title: 'Excellence', desc: 'We set the highest standards in every aspect of our service.' },
  { icon: '🌿', title: 'Sustainability', desc: 'Committed to eco-friendly practices that protect our paradise.' },
  { icon: '❤️', title: 'Warmth', desc: 'Genuine Sri Lankan hospitality in every interaction.' },
  { icon: '🔒', title: 'Privacy', desc: 'Your privacy and security are our top priority.' },
];

const team = [
  { name: 'Rohan Perera', role: 'General Manager', initial: 'R' },
  { name: 'Amara Silva', role: 'Head of Hospitality', initial: 'A' },
  { name: 'Kasun Fernando', role: 'Executive Chef', initial: 'K' },
  { name: 'Dilini Wickrama', role: 'Spa Director', initial: 'D' },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-64 md:h-80 bg-gradient-to-br from-[#1a1a2e] to-[#16213e] flex items-end pb-12 pt-28">
        <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
          <span className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase">Our Story</span>
          <h1 className="text-4xl md:text-5xl font-serif text-white mt-2">About Palm Path Resort</h1>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent opacity-40" />
      </section>

      {/* Story */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase font-medium">Est. 2009</span>
            <h2 className="text-4xl font-serif text-[#1a1a2e] mt-3 mb-5">A Legacy of Luxury</h2>
            <div className="w-14 h-0.5 bg-[#C9A84C] mb-6" />
            <p className="text-gray-600 leading-relaxed mb-4">
              Founded in 2009 on the pristine shores of Sri Lanka, Palm Path Resort was born from a singular vision: to create a sanctuary where luxury and nature coexist in perfect harmony.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              Over 15 years, we have grown from a boutique property to one of the most celebrated luxury resorts in South Asia, earning recognition from Condé Nast Traveler, Travel + Leisure, and Forbes Travel Guide.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Our 12-acre property features 50 uniquely designed rooms and suites, three dining venues, a world-class spa, and an array of curated experiences that celebrate the rich culture and natural beauty of Sri Lanka.
            </p>
          </div>
          <div className="bg-gradient-to-br from-[#C9A84C]/10 to-[#1a1a2e]/10 rounded-2xl p-10 text-center space-y-8">
            {[
              { num: '50+', label: 'Luxury Rooms & Suites' },
              { num: '15+', label: 'Years of Excellence' },
              { num: '10,000+', label: 'Happy Guests Annually' },
              { num: '12', label: 'Acres of Tropical Paradise' },
            ].map(({ num, label }) => (
              <div key={label} className="border-b border-gray-100 pb-6 last:border-0 last:pb-0">
                <div className="text-4xl font-bold text-[#C9A84C] font-serif">{num}</div>
                <div className="text-gray-500 text-sm mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-padding bg-[#1a1a2e]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-10">
          <div className="border border-[#C9A84C]/30 rounded-2xl p-10">
            <div className="text-[#C9A84C] text-3xl mb-4">🌟</div>
            <h3 className="text-2xl font-serif text-white mb-4">Our Vision</h3>
            <p className="text-white/60 leading-relaxed">
              To be South Asia&apos;s most celebrated luxury resort — a destination that transcends expectations, offering guests an immersive experience that blends the timeless elegance of the East with contemporary world-class hospitality.
            </p>
          </div>
          <div className="border border-[#C9A84C]/30 rounded-2xl p-10">
            <div className="text-[#C9A84C] text-3xl mb-4">🎯</div>
            <h3 className="text-2xl font-serif text-white mb-4">Our Mission</h3>
            <p className="text-white/60 leading-relaxed">
              To deliver extraordinarily personalized luxury experiences rooted in authentic Sri Lankan warmth, while operating with the highest standards of environmental responsibility and contributing meaningfully to our local community.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-serif text-[#1a1a2e] mb-4">Our Core Values</h2>
            <div className="gold-divider" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {values.map(({ icon, title, desc }) => (
              <div key={title} className="bg-white rounded-xl p-6 text-center card-hover">
                <div className="text-4xl mb-4">{icon}</div>
                <h4 className="font-semibold text-[#1a1a2e] mb-2">{title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase font-medium">Find Us</span>
            <h2 className="text-4xl font-serif text-[#1a1a2e] mt-3 mb-5">Our Location</h2>
            <div className="w-14 h-0.5 bg-[#C9A84C] mb-6" />
            <p className="text-gray-600 leading-relaxed mb-6">
              Nestled in the heart of Jaffna, Palm Path Resort offers a serene escape with easy access to the region&apos;s rich culture, historic landmarks, and coastal beauty.
            </p>
            <div className="space-y-3 text-gray-600">
              <p><strong className="text-[#1a1a2e]">Address:</strong> Amman Kovil Road, Jaffna 40000, Sri Lanka</p>
              <p><strong className="text-[#1a1a2e]">Airport:</strong> 10 min from Jaffna International Airport</p>
              <p><strong className="text-[#1a1a2e]">City Center:</strong> 5 min from Jaffna town</p>
            </div>
            <Link href="/contact" className="btn-primary inline-block mt-8">Get Directions</Link>
          </div>
          <div className="rounded-2xl overflow-hidden">
            <iframe
              src={MAPS_EMBED}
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
      </section>

      {/* Team */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-serif text-[#1a1a2e] mb-4">Meet Our Team</h2>
            <div className="gold-divider" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {team.map(({ name, role, initial }) => (
              <div key={name} className="bg-white rounded-xl p-6 text-center card-hover">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#C9A84C] to-[#E8C97A] flex items-center justify-center text-3xl font-bold text-[#1a1a2e] mx-auto mb-4">
                  {initial}
                </div>
                <h4 className="font-semibold text-[#1a1a2e]">{name}</h4>
                <p className="text-[#C9A84C] text-sm mt-1">{role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
