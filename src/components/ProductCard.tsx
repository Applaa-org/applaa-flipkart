import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Star, Heart, ShoppingCart } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import type { Product } from '@/lib/api';

interface ProductCardProps {
  product: Product;
  onAddToCart?: () => void;
  onAddToWishlist?: () => void;
}

export default function ProductCard({ product, onAddToCart, onAddToWishlist }: ProductCardProps) {
  return (
    <Card className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
      <Link to="/product/$id" params={{ id: String(product.id) }}>
        <div className="relative overflow-hidden bg-gray-50 aspect-square">
          <img
            src={product.image_url || 'https://picsum.photos/400/400?random=' + product.id}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
          {product.discount_percentage > 0 && (
            <Badge className="absolute top-2 left-2 bg-green-600 text-white">
              {product.discount_percentage}% OFF
            </Badge>
          )}
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-2 right-2 bg-white/90 hover:bg-white"
            onClick={(e) => {
              e.preventDefault();
              onAddToWishlist?.();
            }}
          >
            <Heart className="w-5 h-5" />
          </Button>
        </div>
      </Link>

      <CardContent className="p-4">
        <Link to="/product/$id" params={{ id: String(product.id) }}>
          <div className="space-y-2">
            <p className="text-sm text-gray-600">{product.brand}</p>
            <h3 className="font-semibold text-lg line-clamp-2 group-hover:text-blue-600 transition-colors">
              {product.name}
            </h3>
            
            <div className="flex items-center space-x-1">
              <div className="flex items-center bg-green-600 text-white px-2 py-1 rounded text-xs">
                <span className="font-semibold">{product.rating}</span>
                <Star className="w-3 h-3 ml-1 fill-current" />
              </div>
              <span className="text-gray-500 text-sm">({product.reviews_count.toLocaleString()})</span>
            </div>

            <div className="flex items-center space-x-2">
              <span className="text-2xl font-bold">₹{product.price.toLocaleString()}</span>
              {product.original_price > product.price && (
                <>
                  <span className="text-gray-400 line-through">₹{product.original_price.toLocaleString()}</span>
                  <span className="text-green-600 font-semibold">{product.discount_percentage}% off</span>
                </>
              )}
            </div>

            {product.stock < 10 && product.stock > 0 && (
              <p className="text-red-600 text-sm">Only {product.stock} left!</p>
            )}

            <Button
              className="w-full bg-blue-600 hover:bg-blue-700 mt-2"
              onClick={(e) => {
                e.preventDefault();
                onAddToCart?.();
              }}
            >
              <ShoppingCart className="w-4 h-4 mr-2" />
              Add to Cart
            </Button>
          </div>
        </Link>
      </CardContent>
    </Card>
  );
}