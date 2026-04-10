import Link from 'next/link';

const amenities = [
  { icon: '🏊', title: 'Infinity Pool', desc: 'Ocean-view pool open year-round' },
  { icon: '🌿', title: 'Luxury Spa', desc: 'Full-service wellness & treatments' },
  { icon: '🍽️', title: 'Fine Dining', desc: 'Award-winning restaurant & bar' },
  { icon: '🏋️', title: 'Fitness Center', desc: 'State-of-the-art gym facilities' },
  { icon: '🚗', title: 'Free Parking', desc: 'Secure on-site parking available' },
  { icon: '🏖️', title: 'Private Beach', desc: 'Exclusive beachfront access' },
  { icon: '🔒', title: '24/7 Security', desc: 'CCTV & round-the-clock safety' },
  { icon: '🍳', title: 'Breakfast', desc: 'Complimentary daily breakfast' },
];

export default function AmenitiesHighlight() {
  return (
    <section className="section-padding bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section header */}
        <div className="text-center mb-14">
          <span className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase font-medium">World-Class</span>
          <h2 className="text-4xl md:text-5xl font-serif text-[#1a1a2e] mt-2 mb-4">
            Premium Amenities
          </h2>
          <div className="gold-divider" />
          <p className="text-gray-500 max-w-xl mx-auto mt-4 leading-relaxed">
            Every detail crafted for your ultimate comfort and indulgence.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {amenities.map(({ icon, title, desc }) => (
            <div
              key={title}
              className="bg-white p-6 rounded-xl text-center card-hover border border-gray-100 group"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {icon}
              </div>
              <h3 className="font-semibold text-[#1a1a2e] mb-1">{title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/amenities" className="btn-outline inline-block">
            View All Amenities
          </Link>
        </div>
      </div>
    </section>
  );
}
