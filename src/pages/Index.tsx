import { MadeWithApplaa } from "@/components/made-with-applaa";
import Header from '@/components/Header';
import CategoryNav from '@/components/CategoryNav';
import HeroBanner from '@/components/HeroBanner';
import DealSection from '@/components/DealSection';
import ProductCard from '@/components/ProductCard';
import { useProducts } from '@/hooks/useProducts';
import { Badge } from '@/components/ui/badge';
import { Loader2 } from 'lucide-react';
import { showSuccess, showError } from '@/utils/toast';

const Index = () => {
  const { products, loading, error } = useProducts();

  const handleAddToCart = (productId: number) => {
    showSuccess('Product added to cart!');
    console.log('Add to cart:', productId);
  };

  const handleAddToWishlist = (productId: number) => {
    showSuccess('Product added to wishlist!');
    console.log('Add to wishlist:', productId);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <CategoryNav />
      
      <main className="container mx-auto px-4 py-6 space-y-10">
        {/* Hero Banner */}
        <HeroBanner />

        {/* Deal Sections */}
        <DealSection />

        {/* Best Deals on Smartphones */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold text-gray-900">Best Deals on Smartphones</h2>
            {!loading && (
              <Badge variant="secondary" className="text-lg px-4 py-2">
                {products.length} Products
              </Badge>
            )}
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-12 h-12 animate-spin text-blue-600" />
            </div>
          ) : error ? (
            <div className="text-center py-12 bg-red-50 rounded-lg border border-red-200">
              <p className="text-red-600 text-lg font-semibold">{error}</p>
              <p className="text-gray-600 mt-2">Please try again later</p>
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-12 bg-gray-100 rounded-lg">
              <p className="text-gray-600 text-lg">No products available at the moment</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.slice(0, 8).map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={() => handleAddToCart(product.id)}
                  onAddToWishlist={() => handleAddToWishlist(product.id)}
                />
              ))}
            </div>
          )}
        </section>

        {/* Fashion Trends */}
        {!loading && products.length > 8 && (
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-3xl font-bold text-gray-900">Fashion Trends</h2>
              <a href="#" className="text-blue-600 hover:text-blue-700 font-semibold">
                View All →
              </a>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.slice(8, 12).map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={() => handleAddToCart(product.id)}
                  onAddToWishlist={() => handleAddToWishlist(product.id)}
                />
              ))}
            </div>
          </section>
        )}

        {/* Home & Kitchen */}
        {!loading && products.length > 12 && (
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-3xl font-bold text-gray-900">Home & Kitchen</h2>
              <a href="#" className="text-blue-600 hover:text-blue-700 font-semibold">
                View All →
              </a>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.slice(12, 16).map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={() => handleAddToCart(product.id)}
                  onAddToWishlist={() => handleAddToWishlist(product.id)}
                />
              ))}
            </div>
          </section>
        )}

        {/* Electronics Sale */}
        {!loading && products.length > 16 && (
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-3xl font-bold text-gray-900">Electronics Sale</h2>
              <a href="#" className="text-blue-600 hover:text-blue-700 font-semibold">
                View All →
              </a>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.slice(16, 20).map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={() => handleAddToCart(product.id)}
                  onAddToWishlist={() => handleAddToWishlist(product.id)}
                />
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-lg mb-4">About</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Contact Us</a></li>
                <li><a href="#" className="hover:text-white">About Us</a></li>
                <li><a href="#" className="hover:text-white">Careers</a></li>
                <li><a href="#" className="hover:text-white">Press</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4">Help</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Payments</a></li>
                <li><a href="#" className="hover:text-white">Shipping</a></li>
                <li><a href="#" className="hover:text-white">Returns</a></li>
                <li><a href="#" className="hover:text-white">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4">Policy</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Return Policy</a></li>
                <li><a href="#" className="hover:text-white">Terms Of Use</a></li>
                <li><a href="#" className="hover:text-white">Security</a></li>
                <li><a href="#" className="hover:text-white">Privacy</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4">Social</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Facebook</a></li>
                <li><a href="#" className="hover:text-white">Twitter</a></li><li><a href="#" className="hover:text-white">Twitter</a></li>
                <li><a href="#" className="hover:text-white">Instagram</a></li>
                <li><a href="#" className="hover:text-white">YouTube</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>© 2024 Flipkart Clone. All rights reserved.</p>
            <MadeWithApplaa />
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;