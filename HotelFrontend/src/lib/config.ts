/**
 * Central site configuration — all values sourced from .env.local
 * Edit .env.local (copy from .env.example) to customise for your property.
 */
export const siteConfig = {
  // Identity
  name:        process.env.NEXT_PUBLIC_RESORT_NAME,
  fullName:    process.env.NEXT_PUBLIC_RESORT_FULL_NAME,
  tagline:     process.env.NEXT_PUBLIC_RESORT_TAGLINE,
  established: process.env.NEXT_PUBLIC_RESORT_ESTABLISHED,

  // Contact
  phone:       process.env.NEXT_PUBLIC_RESORT_PHONE,
  phoneRaw:    process.env.NEXT_PUBLIC_RESORT_PHONE_RAW,
  email:       process.env.NEXT_PUBLIC_RESORT_EMAIL,
  whatsapp:    process.env.NEXT_PUBLIC_RESORT_WHATSAPP,

  // Location
  address:      process.env.NEXT_PUBLIC_RESORT_ADDRESS,
  addressShort: process.env.NEXT_PUBLIC_RESORT_ADDRESS_SHORT,
  city:         process.env.NEXT_PUBLIC_RESORT_CITY,
  country:      process.env.NEXT_PUBLIC_RESORT_COUNTRY,
  googleMaps:   process.env.NEXT_PUBLIC_GOOGLE_MAPS_URL,
  googleMapsEmbed: process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL,

  // Social
  facebook:  process.env.NEXT_PUBLIC_FACEBOOK_URL,
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL,
  twitter:   process.env.NEXT_PUBLIC_TWITTER_URL,

  // SEO / Meta
  siteUrl:      process.env.NEXT_PUBLIC_SITE_URL,
  metaTitle:    process.env.NEXT_PUBLIC_META_TITLE,
  metaDesc:     process.env.NEXT_PUBLIC_META_DESCRIPTION,
  metaKeywords: process.env.NEXT_PUBLIC_META_KEYWORDS,

  // Hours
  checkIn:  process.env.NEXT_PUBLIC_CHECKIN_TIME,
  checkOut: process.env.NEXT_PUBLIC_CHECKOUT_TIME,

  // Stats
  statRooms:  process.env.NEXT_PUBLIC_STAT_ROOMS,
  statYears:  process.env.NEXT_PUBLIC_STAT_YEARS,
  statRating: process.env.NEXT_PUBLIC_STAT_RATING,

  // API
  apiUrl: process.env.NEXT_PUBLIC_API_URL,
} as const;

// Helper URLs
export const tel     = (raw = siteConfig.phoneRaw) => `tel:${raw}`;
export const mailto  = (email = siteConfig.email)  => `mailto:${email}`;
export const whatsappUrl = (wa = siteConfig.whatsapp) => `https://wa.me/${wa}`;
