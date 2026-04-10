import HeroSection from '@/components/home/HeroSection';
import QuickBookingForm from '@/components/home/QuickBookingForm';
import AmenitiesHighlight from '@/components/home/AmenitiesHighlight';
import FeaturedRooms from '@/components/home/FeaturedRooms';
import GalleryPreview from '@/components/home/GalleryPreview';
import ReviewsSection from '@/components/home/ReviewsSection';
import CTASection from '@/components/home/CTASection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <QuickBookingForm />
      <AmenitiesHighlight />
      <FeaturedRooms />
      <GalleryPreview />
      <ReviewsSection />
      <CTASection />
    </>
  );
}
