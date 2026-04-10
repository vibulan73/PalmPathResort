export interface Room {
  id: number;
  name: string;
  type: 'STANDARD' | 'DELUXE' | 'FAMILY' | 'SUITE' | 'PRESIDENTIAL' | 'VILLA';
  pricePerNight: number;
  description: string;
  capacity: number;
  bedrooms: number;
  bathrooms: number;
  sizeInSqft: number;
  available: boolean;
  images: string[];
  amenities: string[];
}

export interface Booking {
  id: number;
  room: Room;
  user: User;
  checkIn: string;
  checkOut: string;
  guests: number;
  totalPrice: number;
  status: 'PENDING' | 'CONFIRMED' | 'CHECKED_IN' | 'CHECKED_OUT' | 'CANCELLED';
  specialRequests?: string;
  createdAt: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  phone?: string;
  role: 'CUSTOMER' | 'ADMIN' | 'STAFF';
  createdAt: string;
  active?: boolean;
}

export interface Amenity {
  id: number;
  name: string;
  icon?: string;
  category: string;
  description?: string;
  active: boolean;
}

export interface Facility {
  id: number;
  name: string;
  category: string;
  description?: string;
  icon?: string;
  active: boolean;
}

export interface GalleryImage {
  id: number;
  url: string;
  title?: string;
  category?: string;
  altText?: string;
}

export interface Review {
  id: number;
  user: User;
  rating: number;
  comment: string;
  createdAt: string;
  approved: boolean;
}

export interface AuthResponse {
  token: string;
  email: string;
  name: string;
  role: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}

export interface BookingRequest {
  roomId: number;
  checkIn: string;
  checkOut: string;
  guests: number;
  specialRequests?: string;
}
