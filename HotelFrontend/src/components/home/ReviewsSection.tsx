'use client';

import { useEffect, useState } from 'react';
import { Star, Quote } from 'lucide-react';
import { reviewsApi } from '@/lib/api';
import type { Review } from '@/types';

const FALLBACK_REVIEWS: Partial<Review>[] = [
  { id: 1, user: { name: 'Sarah Johnson', email: '', id: 1, role: 'CUSTOMER', createdAt: '' }, rating: 5, comment: 'An absolutely magical experience. The staff went above and beyond to make our anniversary unforgettable. The ocean view suite was breathtaking!' },
  { id: 2, user: { name: 'Michael Chen', email: '', id: 2, role: 'CUSTOMER', createdAt: '' }, rating: 5, comment: 'World-class hospitality. The spa treatments were divine and the food at the restaurant is some of the best we\'ve had anywhere in the world.' },
  { id: 3, user: { name: 'Emma Rodriguez', email: '', id: 3, role: 'CUSTOMER', createdAt: '' }, rating: 5, comment: 'We came with our family and the kids absolutely loved the pool and beach activities. Perfect blend of relaxation and fun!' },
];

export default function ReviewsSection() {
  const [reviews, setReviews] = useState<Partial<Review>[]>(FALLBACK_REVIEWS);
  const [active, setActive] = useState(0);

  useEffect(() => {
    reviewsApi.getApproved()
      .then((res) => {
        const data = res.data?.data;
        if (Array.isArray(data) && data.length > 0) setReviews(data);
      })
      .catch(() => {/* use fallback */});
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setActive((p) => (p + 1) % reviews.length), 4000);
    return () => clearInterval(timer);
  }, [reviews.length]);

  const review = reviews[active];

  return (
    <section className="section-padding bg-gray-50">
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase font-medium">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-serif text-[#1a1a2e] mt-2 mb-4">
            Guest Experiences
          </h2>
          <div className="gold-divider" />
        </div>

        {/* Review card */}
        <div className="bg-white rounded-2xl p-10 md:p-14 luxury-shadow text-center relative">
          <Quote size={48} className="text-[#C9A84C]/20 absolute top-8 left-8" />

          {/* Stars */}
          <div className="flex justify-center gap-1 mb-6">
            {[...Array(review?.rating || 5)].map((_, i) => (
              <Star key={i} size={20} className="text-[#C9A84C]" fill="#C9A84C" />
            ))}
          </div>

          {/* Quote */}
          <p className="text-gray-600 text-lg md:text-xl leading-relaxed italic mb-8 max-w-2xl mx-auto">
            &ldquo;{review?.comment}&rdquo;
          </p>

          {/* Author */}
          <div className="flex items-center justify-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#C9A84C] to-[#E8C97A] flex items-center justify-center text-[#1a1a2e] font-bold text-lg">
              {review?.user?.name?.[0]}
            </div>
            <div className="text-left">
              <div className="font-semibold text-[#1a1a2e]">{review?.user?.name}</div>
              <div className="text-gray-400 text-sm">Verified Guest</div>
            </div>
          </div>

          {/* Indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`rounded-full transition-all duration-300 ${i === active ? 'w-6 h-2 bg-[#C9A84C]' : 'w-2 h-2 bg-gray-200'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
