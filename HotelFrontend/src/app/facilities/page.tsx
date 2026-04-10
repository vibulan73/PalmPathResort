import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Facilities | Palm Path Resort',
};

const facilities = [
  {
    category: 'Food & Dining',
    icon: '🍷',
    color: 'border-amber-400',
    items: ['Daily Breakfast (buffet or à la carte)', 'Fine Dining Restaurant', 'Poolside Bar & Grill', 'Wine & Champagne Selection', 'Fresh Fruit Platters', 'Room Service (24 hours)', 'Themed Dinner Evenings'],
  },
  {
    category: 'Kitchen Facilities',
    icon: '👨‍🍳',
    color: 'border-orange-400',
    items: ['In-room Kitchen (Suites & Villas)', 'Shared Kitchen (Family Wing)', 'Kitchenette with Microwave', 'Coffee / Tea Making Facilities', 'Refrigerator & Mini-bar'],
  },
  {
    category: 'Parking',
    icon: '🅿️',
    color: 'border-blue-400',
    items: ['Private Valet Parking', 'Free On-site Parking', 'Covered Parking Bay', 'EV Charging Points', 'Accessible Parking Spaces'],
  },
  {
    category: 'Activities & Sports',
    icon: '🏄',
    color: 'border-cyan-400',
    items: ['Beachfront Access', 'Watersports (Surfing, Snorkeling, Kayaking)', 'Indoor Heated Pool (year-round)', 'Kids Pool & Splash Zone', 'Tennis Courts', 'Yoga & Meditation Classes', 'Fishing Excursions', 'Cultural Tours', 'Playground for Children'],
  },
  {
    category: 'Entertainment',
    icon: '🎭',
    color: 'border-purple-400',
    items: ['Live Music (evenings)', 'Cultural Performance Nights', 'Outdoor Kids Play Equipment', 'Indoor Game Room', 'Movie Screening (on request)', 'Library / Reading Lounge', 'Business Meeting Rooms'],
  },
  {
    category: 'General Facilities',
    icon: '🏨',
    color: 'border-gray-400',
    items: ['Non-smoking Rooms', 'Family Rooms', 'Soundproof Rooms', 'Air Conditioning (all rooms)', 'Smoke-free Property', 'Elevator / Lift', 'Currency Exchange', 'ATM on Premises', 'Gift Shop'],
  },
  {
    category: 'Guest Services',
    icon: '🛎️',
    color: 'border-yellow-400',
    items: ['24-hour Front Desk', 'Concierge Service', 'Room Service', 'Luggage Storage', 'Shuttle Service (Airport / City)', 'Tour & Excursion Desk', 'Invoice / Receipt on Request', 'Laundry & Dry Cleaning', 'Babysitting Service (on request)'],
  },
  {
    category: 'Outdoors',
    icon: '🌿',
    color: 'border-green-400',
    items: ['BBQ Facilities', 'Tropical Garden (12 acres)', 'Sun Deck & Loungers', 'Outdoor Fireplace', 'Outdoor Furniture & Cabanas', 'Private Terrace / Balcony', 'Beachfront Gazebo'],
  },
  {
    category: 'Security & Safety',
    icon: '🔐',
    color: 'border-red-400',
    items: ['24-hour Security Personnel', 'CCTV on All Floors & Grounds', 'In-room Electronic Safe', 'Sanitization & Hygiene Protocols', 'First Aid Kits on Each Floor', 'Face Masks Available', 'Cashless Payment Options', 'Fire Safety System'],
  },
  {
    category: 'Spa & Wellness Pools',
    icon: '💆',
    color: 'border-teal-400',
    items: ['Full-service Spa & Wellness Center', 'Infinity Swimming Pool', 'Kids Pool (shallow end)', 'Jacuzzi & Hot Tub (select rooms)', 'Sauna & Steam Room', 'Massage Therapy Suites', 'Beauty Salon'],
  },
];

export default function FacilitiesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-64 md:h-80 bg-gradient-to-br from-[#1a1a2e] to-[#16213e] flex items-end pb-12 pt-28">
        <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
          <span className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase">What We Provide</span>
          <h1 className="text-4xl md:text-5xl font-serif text-white mt-2">Facilities</h1>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent opacity-40" />
      </section>

      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-serif text-[#1a1a2e] mb-4">Complete Facilities Overview</h2>
            <div className="gold-divider" />
            <p className="text-gray-500 max-w-xl mx-auto mt-4">Everything you need for an unforgettable stay, all under one roof.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {facilities.map(({ category, icon, color, items }) => (
              <div key={category} className={`bg-white rounded-2xl overflow-hidden luxury-shadow border-t-4 ${color}`}>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-5">
                    <span className="text-3xl">{icon}</span>
                    <h3 className="text-xl font-serif text-[#1a1a2e]">{category}</h3>
                  </div>
                  <ul className="space-y-2">
                    {items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-gray-600 text-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C9A84C] shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
