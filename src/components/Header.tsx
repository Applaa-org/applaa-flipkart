import { Link } from '@tanstack/react-router';
import { ShoppingCart, Heart, User, Search, Menu } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-blue-600 shadow-lg">
      <div className="container mx-auto px-4">
        {/* Top bar */}
        <div className="flex items-center justify-between py-3 border-b border-blue-500">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
              <span className="text-blue-600 font-bold text-xl">F</span>
            </div>
            <div>
              <span className="text-white font-bold text-2xl">Flipkart</span>
              <p className="text-yellow-300 text-xs italic">Explore <span className="font-semibold">Plus</span></p>
            </div>
          </Link>

          {/* Search bar */}
          <div className="flex-1 max-w-2xl mx-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Search for products, brands and more"
                className="w-full pl-10 bg-white"
              />
            </div>
          </div>

          {/* Right actions */}
          <div className="flex items-center space-x-6">
            <Link to="/cart">
              <Button variant="ghost" className="text-white hover:bg-blue-700 relative">
                <ShoppingCart className="w-5 h-5 mr-2" />
                Cart
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  0
                </span>
              </Button>
            </Link>
            <Link to="/wishlist">
              <Button variant="ghost" className="text-white hover:bg-blue-700">
                <Heart className="w-5 h-5 mr-2" />
                Wishlist
              </Button>
            </Link>
            <Button variant="ghost" className="text-white hover:bg-blue-700">
              <User className="w-5 h-5 mr-2" />
              Login
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}