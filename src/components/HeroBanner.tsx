import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const banners = [
  {
    id: 1,
    title: 'Electronics Sale',
    subtitle: 'Up to 70% OFF on Smartphones',
    bg: 'bg-gradient-to-r from-blue-600 to-blue-800',
    image: 'https://picsum.photos/1200/400?random=1'
  },
  {
    id: 2,
    title: 'Fashion Week',
    subtitle: 'Trending Styles | Extra 50% OFF',
    bg: 'bg-gradient-to-r from-pink-600 to-pink-800',
    image: 'https://picsum.photos/1200/400?random=2'
  },
  {
    id: 3,
    title: 'Home Appliances',
    subtitle: 'No Cost EMI Available',
    bg: 'bg-gradient-to-r from-green-600 to-green-800',
    image: 'https://picsum.photos/1200/400?random=3'
  },
];

export default function HeroBanner() {
  return (
    <div className="relative">
      <div className="overflow-hidden rounded-lg">
        <div className="relative h-80 bg-gradient-to-r from-blue-600 to-purple-600">
          <img
            src={banners[0].image}
            alt={banners[0].title}
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 flex items-center justify-center text-white">
            <div className="text-center space-y-4">
              <h1 className="text-5xl font-bold">{banners[0].title}</h1>
              <p className="text-2xl">{banners[0].subtitle}</p>
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                Shop Now
              </Button>
            </div>
          </div>
        </div>
      </div>
      
      <Button
        variant="ghost"
        size="icon"
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white"
      >
        <ChevronLeft className="w-6 h-6" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white"
      >
        <ChevronRight className="w-6 h-6" />
      </Button>
    </div>
  );
}