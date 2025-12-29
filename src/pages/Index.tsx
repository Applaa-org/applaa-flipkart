import { MadeWithApplaa } from "@/components/made-with-applaa";
import Header from '@/components/Header';
import CategoryNav from '@/components/CategoryNav';
import HeroBanner from '@/components/HeroBanner';
import ProductCard from '@/components/ProductCard';
import { useProducts } from '@/hooks/useProducts';
import { Badge } from '@/components/ui/badge';
import { Zap, TrendingUp, Gift } from 'lucide-react';

const Index = () => {
  const { products, loading, error } = useProducts();

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <CategoryNav />
      
      <main className="container mx-auto px-4 py-6 space-y-8">
        {/* Hero Banner */}
        <HeroBanner />

        {/* Deal Sections */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg p-6 text-white">
            <Zap className="w-8 h-8 mb-2" />
            <h3 className="text-xl font-bold mb-1">Flash Deals</h3>
            <p className="text-sm">Up to 80% OFF</p>
          </div>
          <div className="bg-gradient-to-r from-green-400 to-emerald-500 rounded-lg p-6 text-white">
            <TrendingUp className="w-8 h-8 mb-2" />
            <h3 className="text-xl font-bold mb-1">Top Offers</h3>
            <p className="text-sm">Best Selling Products</p>
          </div>
          <div className="bg-gradient-to-r from-pink-400 to-rose-500 rounded-lg p-6 text-white">
            <Gift className="w-8 h-8 mb-2" />
            <h3 className="text-xl font-bold mb-1">Special Deals</h3>
            <p className="text-sm">Limited Time Only</p>
          </div>
        </div>

        {/* Products Section */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold">Best Deals on Smartphones</h2>
            <Badge variant="secondary" className="text-lg px-4 py-2">
              {products.length} Products
            </Badge>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="bg-white rounded-lg h-96 animate-pulse" />
              ))}
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-red-600 text-lg">{error}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.slice(0, 8).map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={() => console.log('Add to cart:', product.id)}
                  onAddToWishlist={() => console.log('Add to wishlist:', product.id)}
                />
              ))}
            </div>
          )}
        </section>

        {/* More Sections */}
        <section>
          <h2 className="text-3xl font-bold mb-6">Fashion Trends</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.slice(8, 12).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={() => console.log('Add to cart:', product.id)}
                onAddToWishlist={() => console.log('Add to wishlist:', product.id)}
              />
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-6">Home & Kitchen</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.slice(12, 16).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={() => console.log('Add to cart:', product.id)}
                onAddToWishlist={() => console.log('Add to wishlist:', product.id)}
              />
            ))}
          </div>
        </section>
      </main>

      <footer className="bg-gray-900 text-white py-8 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400">© 2024 Flipkart Clone. All rights reserved.</p>
          <MadeWithApplaa />
        </div>
      </footer>
    </div>
  );
};

export default Index;