import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Amenities | Palm Path Resort',
  description: 'Explore the world-class amenities at Palm Path Resort.',
};

const categories = [
  {
    title: 'Leisure & Recreation',
    icon: '🏊',
    items: [
      { name: 'Infinity Pool', desc: 'Ocean-view pool with sun deck' },
      { name: 'Private Pool', desc: 'Select villas feature private pools' },
      { name: 'Kids Pool', desc: 'Shallow, safe pool for children' },
      { name: 'Sports Activities', desc: 'Tennis, volleyball, and water sports' },
      { name: 'Private Beach', desc: 'Exclusive beachfront access' },
      { name: 'Fireplace / Heating', desc: 'Available in select rooms' },
    ],
  },
  {
    title: 'Dining & Food',
    icon: '🍽️',
    items: [
      { name: 'Restaurant', desc: 'Award-winning fine dining' },
      { name: 'Breakfast Included', desc: 'Complimentary daily breakfast' },
      { name: 'Barbecue / Outdoor Cooking', desc: 'BBQ facilities by the pool' },
      { name: 'Kitchen (in-room)', desc: 'Available in suites & villas' },
      { name: 'Room Service', desc: '24-hour in-room dining' },
    ],
  },
  {
    title: 'Comfort & Convenience',
    icon: '❄️',
    items: [
      { name: 'Air Conditioning', desc: 'Climate control in all rooms' },
      { name: 'Balcony / Terrace', desc: 'Private outdoor space' },
      { name: 'Ocean View', desc: 'Panoramic sea views' },
      { name: 'Free WiFi', desc: 'High-speed internet throughout' },
      { name: 'Flat-screen TV', desc: 'Smart TV with streaming' },
      { name: 'Child Friendly', desc: 'Family-oriented facilities' },
    ],
  },
  {
    title: 'Transport & Parking',
    icon: '🚗',
    items: [
      { name: 'Free Parking', desc: 'On-site secure parking' },
      { name: 'Private Parking', desc: 'Covered valet parking' },
      { name: 'Shuttle Service', desc: 'Airport & city transfers' },
      { name: 'Transportation', desc: 'Concierge vehicle arrangements' },
    ],
  },
  {
    title: 'Security & Safety',
    icon: '🔒',
    items: [
      { name: '24-hour Security', desc: 'Round-the-clock guard service' },
      { name: 'CCTV Surveillance', desc: 'Property-wide camera system' },
      { name: 'Safe in Room', desc: 'In-room electronic safe' },
      { name: 'First Aid Kit', desc: 'Medical kits on every floor' },
      { name: 'Sanitization', desc: 'Enhanced cleanliness standards' },
      { name: 'Cashless Payment', desc: 'NFC and digital payments' },
    ],
  },
  {
    title: 'Guest Services',
    icon: '🛎️',
    items: [
      { name: '24-hour Front Desk', desc: 'Always here to help' },
      { name: 'Concierge', desc: 'Expert local recommendations' },
      { name: 'Butler Service', desc: 'Available for suites & villas' },
      { name: 'Laundry Service', desc: 'Same-day service available' },
      { name: 'Tour Desk', desc: 'Curated excursion booking' },
    ],
  },
  {
    title: 'Outdoors & Nature',
    icon: '🌿',
    items: [
      { name: 'Tropical Garden', desc: '12-acre lush landscape' },
      { name: 'Sun Deck', desc: 'Poolside lounging area' },
      { name: 'Outdoor Furniture', desc: 'Premium cabanas & loungers' },
      { name: 'Outdoor Fireplace', desc: 'Romantic evening setting' },
      { name: 'Designated Smoking Area', desc: 'Specific outdoor zones' },
    ],
  },
  {
    title: 'Entertainment',
    icon: '🎭',
    items: [
      { name: 'Live Music', desc: 'Regular evening performances' },
      { name: 'Cultural Shows', desc: 'Traditional Sri Lankan dance' },
      { name: 'Kids Playground', desc: 'Safe outdoor play area' },
      { name: 'Game Room', desc: 'Indoor entertainment' },
    ],
  },
];

export default function AmenitiesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-64 md:h-80 bg-gradient-to-br from-[#1a1a2e] to-[#16213e] flex items-end pb-12 pt-28">
        <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
          <span className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase">What We Offer</span>
          <h1 className="text-4xl md:text-5xl font-serif text-white mt-2">Amenities</h1>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent opacity-40" />
      </section>

      {/* Intro */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto text-center px-6">
          <h2 className="text-3xl font-serif text-[#1a1a2e] mb-4">Every Comfort, Perfectly Curated</h2>
          <div className="gold-divider" />
          <p className="text-gray-500 leading-relaxed mt-6">
            At Palm Path Resort, every amenity is designed to elevate your stay from memorable to extraordinary. Explore our comprehensive range of facilities crafted for your ultimate comfort.
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="pb-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-12">
          {categories.map(({ title, icon, items }) => (
            <div key={title} className="bg-white rounded-2xl overflow-hidden luxury-shadow">
              {/* Category header */}
              <div className="bg-[#1a1a2e] px-8 py-5 flex items-center gap-4">
                <span className="text-3xl">{icon}</span>
                <h3 className="text-xl font-serif text-white">{title}</h3>
              </div>
              {/* Items grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-0">
                {items.map(({ name, desc }, i) => (
                  <div key={name} className={`p-6 flex items-start gap-4 ${i % 3 !== 2 ? 'border-r border-gray-100' : ''} border-b border-gray-100`}>
                    <div className="w-8 h-8 rounded-full bg-[#C9A84C]/10 flex items-center justify-center shrink-0 mt-0.5">
                      <span className="text-[#C9A84C] text-lg">✓</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-[#1a1a2e] text-sm">{name}</h4>
                      <p className="text-gray-400 text-xs mt-0.5">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
