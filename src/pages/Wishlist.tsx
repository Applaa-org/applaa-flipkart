import Header from '@/components/Header';
import CategoryNav from '@/components/CategoryNav';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Trash2, ShoppingCart, Heart } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import { showSuccess } from '@/utils/toast';

export default function Wishlist() {
  const wishlistItems = [
    {
      id: 1,
      name: 'Sony WH-1000XM5 Wireless Industry Leading Noise Canceling Headphones',
      price: 29990,
      originalPrice: 34990,
      discount: 14,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
      brand: 'Sony',
      rating: 4.5,
      inStock: true
    },
    {
      id: 2,
      name: 'Apple Watch Series 9 GPS 41mm Midnight Aluminium Case',
      price: 41900,
      originalPrice: 49900,
      discount: 16,
      image: 'https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=400&h=400&fit=crop',
      brand: 'Apple',
      rating: 4.7,
      inStock: true
    },
    {
      id: 3,
      name: 'Samsung 43 Inch 4K Ultra HD Smart LED TV',
      price: 32999,
      originalPrice: 45990,
      discount: 28,
      image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=400&fit=crop',
      brand: 'Samsung',
      rating: 4.3,
      inStock: true
    },
    {
      id: 4,
      name: 'Canon EOS 1500D DSLR Camera with 18-55mm Lens',
      price: 31999,
      originalPrice: 42995,
      discount: 26,
      image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&h=400&fit=crop',
      brand: 'Canon',
      rating: 4.6,
      inStock: false
    },
  ];

  if (wishlistItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <CategoryNav />
        <main className="container mx-auto px-4 py-16">
          <Card className="max-w-md mx-auto p-8 text-center">
            <Heart className="w-20 h-20 mx-auto text-gray-300 mb-4" />
            <h2 className="text-2xl font-bold mb-2">Your wishlist is empty</h2>
            <p className="text-gray-600 mb-6">Save your favorite items here</p>
            <Link to="/">
              <Button className="bg-blue-600 hover:bg-blue-700">
                Continue Shopping
              </Button>
            </Link>
          </Card>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <CategoryNav />

      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">My Wishlist ({wishlistItems.length} items)</h1>
          <Link to="/">
            <Button variant="outline">Continue Shopping</Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlistItems.map(item => (
            <Card key={item.id} className="group hover:shadow-2xl transition-all shadow-md">
              <CardContent className="p-4">
                <div className="relative">
                  <Link to="/product/$id" params={{ id: String(item.id) }}>
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-56 object-cover rounded-lg mb-4 group-hover:scale-105 transition-transform duration-300"
                    />
                  </Link>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-2 right-2 bg-white/95 hover:bg-white shadow-lg"
                    onClick={() => showSuccess('Removed from wishlist')}
                  >
                    <Trash2 className="w-5 h-5 text-red-600" />
                  </Button>
                  {item.discount > 0 && (
                    <div className="absolute top-2 left-2 bg-green-600 text-white px-3 py-1 rounded-lg text-sm font-bold shadow-lg">
                      {item.discount}% OFF
                    </div>
                  )}
                </div>
                <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold">{item.brand}</p>
                <Link to="/product/$id" params={{ id: String(item.id) }}>
                  <h3 className="font-semibold text-base line-clamp-2 mt-1 group-hover:text-blue-600 transition-colors min-h-[3rem]">
                    {item.name}
                  </h3>
                </Link>
                <div className="flex items-center space-x-2 mt-3">
                  <span className="text-2xl font-bold text-gray-900">₹{item.price.toLocaleString()}</span>
                  <span className="text-sm text-gray-400 line-through">₹{item.originalPrice.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-sm text-green-600 font-bold">{item.discount}% off</span>
                  <div className="flex items-center text-sm">
                    <span className="text-yellow-500">★</span>
                    <span className="ml-1 font-semibold">{item.rating}</span>
                  </div>
                </div>
                {item.inStock ? (
                  <Button 
                    className="w-full mt-4 bg-blue-600 hover:bg-blue-700 font-semibold"
                    onClick={() => showSuccess('Added to cart!')}
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Move to Cart
                  </Button>
                ) : (
                  <Button 
                    variant="outline" 
                    className="w-full mt-4 border-red-300 text-red-600"
                    disabled
                  >
                    Out of Stock
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}