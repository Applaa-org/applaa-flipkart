import Header from '@/components/Header';
import CategoryNav from '@/components/CategoryNav';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Trash2, ShoppingCart } from 'lucide-react';

export default function Wishlist() {
  const wishlistItems = [
    {
      id: 1,
      name: 'Sony WH-1000XM5 Wireless Headphones',
      price: 29990,
      originalPrice: 34990,
      discount: 14,
      image: 'https://picsum.photos/200/200?random=10',
      brand: 'Sony',
      rating: 4.5
    },
    {
      id: 2,
      name: 'Apple Watch Series 9',
      price: 41900,
      originalPrice: 49900,
      discount: 16,
      image: 'https://picsum.photos/200/200?random=11',
      brand: 'Apple',
      rating: 4.7
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <CategoryNav />

      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">My Wishlist ({wishlistItems.length} items)</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlistItems.map(item => (
            <Card key={item.id} className="group hover:shadow-xl transition-all">
              <CardContent className="p-4">
                <div className="relative">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-48 object-cover rounded mb-4"
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-2 right-2 bg-white/90 hover:bg-white"
                  >
                    <Trash2 className="w-5 h-5 text-red-600" />
                  </Button>
                </div>
                <p className="text-sm text-gray-600">{item.brand}</p>
                <h3 className="font-semibold text-lg line-clamp-2 mt-1">{item.name}</h3>
                <div className="flex items-center space-x-2 mt-2">
                  <span className="text-2xl font-bold">₹{item.price.toLocaleString()}</span>
                  <span className="text-gray-400 line-through">₹{item.originalPrice.toLocaleString()}</span>
                  <span className="text-green-600 font-semibold">{item.discount}% off</span>
                </div>
                <Button className="w-full mt-4 bg-blue-600 hover:bg-blue-700">
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Move to Cart
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}