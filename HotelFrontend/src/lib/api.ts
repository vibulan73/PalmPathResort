import axios from 'axios';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login';
      }
    }
    return Promise.reject(err);
  }
);

// Auth
export const authApi = {
  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }),
  register: (name: string, email: string, password: string, phone?: string) =>
    api.post('/auth/register', { name, email, password, phone }),
};

// Rooms
export const roomsApi = {
  getAll: () => api.get('/rooms'),
  getById: (id: number) => api.get(`/rooms/${id}`),
  getAvailable: (checkIn: string, checkOut: string) =>
    api.get(`/rooms/available?checkIn=${checkIn}&checkOut=${checkOut}`),
  create: (room: object) => api.post('/rooms', room),
  update: (id: number, room: object) => api.put(`/rooms/${id}`, room),
  delete: (id: number) => api.delete(`/rooms/${id}`),
  toggleAvailability: (id: number) => api.patch(`/rooms/${id}/toggle-availability`),
};

// Bookings
export const bookingsApi = {
  create: (data: object) => api.post('/bookings', data),
  getMyBookings: () => api.get('/bookings/my'),
  getAll: () => api.get('/bookings'),
  updateStatus: (id: number, status: string) =>
    api.patch(`/bookings/${id}/status?status=${status}`),
  cancel: (id: number) => api.delete(`/bookings/${id}/cancel`),
};

// Amenities
export const amenitiesApi = {
  getAll: () => api.get('/amenities'),
  create: (data: object) => api.post('/amenities', data),
  update: (id: number, data: object) => api.put(`/amenities/${id}`, data),
  delete: (id: number) => api.delete(`/amenities/${id}`),
};

// Facilities
export const facilitiesApi = {
  getAll: () => api.get('/facilities'),
  create: (data: object) => api.post('/facilities', data),
  update: (id: number, data: object) => api.put(`/facilities/${id}`, data),
  delete: (id: number) => api.delete(`/facilities/${id}`),
};

// Gallery
export const galleryApi = {
  getAll: () => api.get('/gallery'),
  upload: (formData: FormData) =>
    api.post('/gallery/upload', formData, { headers: { 'Content-Type': 'multipart/form-data' } }),
  delete: (id: number) => api.delete(`/gallery/${id}`),
};

// Reviews
export const reviewsApi = {
  getApproved: () => api.get('/reviews'),
  getAll: () => api.get('/reviews/all'),
  create: (rating: number, comment: string) => api.post('/reviews', { rating, comment }),
  approve: (id: number) => api.patch(`/reviews/${id}/approve`),
  delete: (id: number) => api.delete(`/reviews/${id}`),
};

// Admin
export const adminApi = {
  getDashboard: () => api.get('/admin/dashboard'),
  getCustomers: () => api.get('/admin/customers'),
  deleteCustomer: (id: number) => api.delete(`/admin/customers/${id}`),
};

export default api;
