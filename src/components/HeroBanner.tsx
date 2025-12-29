import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const banners = [
  {
    id: 1,
    title: 'Electronics Sale',
    subtitle: 'Up to 70% OFF on Smartphones',
    bg: 'from-blue-600 to-blue-800',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1200&h=400&fit=crop'
  },
  {
    id: 2,
    title: 'Fashion Week',
    subtitle: 'Trending Styles | Extra 50% OFF',
    bg: 'from-pink-600 to-rose-800',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&h=400&fit=crop'
  },
  {
    id: 3,
    title: 'Home Appliances',
    subtitle: 'No Cost EMI Available',
    bg: 'from-green-600 to-emerald-800',
    image: 'https://images.unsplash.com/photo-1556911261-6bd341186b2f?w=1200&h=400&fit=crop'
  },
];

export default function HeroBanner() {
  const [currentBanner, setCurrentBanner] = useState(0);

  const nextBanner = () => {
    setCurrentBanner((prev) => (prev + 1) % banners.length);
  };

  const prevBanner = () => {
    setCurrentBanner((prev) => (prev - 1 + banners.length) % banners.length);
  };

  const banner = banners[currentBanner];

  return (
    <div className="relative rounded-lg overflow-hidden">
      <div className={`relative h-80 bg-gradient-to-r ${banner.bg}`}>
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute inset-0 flex items-center justify-center text-white">
          <div className="text-center space-y-4 z-10">
            <h1 className="text-6xl font-bold drop-shadow-lg">{banner.title}</h1>
            <p className="text-3xl drop-shadow-md">{banner.subtitle}</p>
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-6 mt-4">
              Shop Now
            </Button>
          </div>
        </div>
      </div>
      
      <Button
        variant="ghost"
        size="icon"
        onClick={prevBanner}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white shadow-lg"
      >
        <ChevronLeft className="w-6 h-6" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        onClick={nextBanner}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white shadow-lg"
      >
        <ChevronRight className="w-6 h-6" />
      </Button>

      {/* Dots indicator */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {banners.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentBanner(idx)}
            className={`w-2 h-2 rounded-full transition-all ${
              idx === currentBanner ? 'bg-white w-8' : 'bg-white/50'
            }`}
          />
        ))}
      </div>
    </div>
  );
}