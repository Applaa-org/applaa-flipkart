import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Star, Heart, ShoppingCart, Zap } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import type { Product } from '@/lib/api';

interface ProductCardProps {
  product: Product;
  onAddToCart?: () => void;
  onAddToWishlist?: () => void;
}

export default function ProductCard({ product, onAddToCart, onAddToWishlist }: ProductCardProps) {
  return (
    <Card className="group hover:shadow-2xl transition-all duration-300 overflow-hidden border-0 shadow-md">
      <Link to="/product/$id" params={{ id: String(product.id) }}>
        <div className="relative overflow-hidden bg-gray-50 aspect-square">
          <img
            src={product.image_url || `https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop&random=${product.id}`}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          {product.discount_percentage > 0 && (
            <Badge className="absolute top-3 left-3 bg-green-600 text-white px-3 py-1 text-sm font-bold shadow-lg">
              {product.discount_percentage}% OFF
            </Badge>
          )}
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-3 right-3 bg-white/95 hover:bg-white shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={(e) => {
              e.preventDefault();
              onAddToWishlist?.();
            }}
          >
            <Heart className="w-5 h-5 text-red-500" />
          </Button>

          {product.stock < 10 && product.stock > 0 && (
            <Badge className="absolute bottom-3 left-3 bg-red-600 text-white px-3 py-1 shadow-lg animate-pulse">
              <Zap className="w-3 h-3 inline mr-1" />
              Only {product.stock} left!
            </Badge>
          )}
        </div>
      </Link>

      <CardContent className="p-4">
        <Link to="/product/$id" params={{ id: String(product.id) }}>
          <div className="space-y-2">
            <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold">{product.brand}</p>
            <h3 className="font-semibold text-base line-clamp-2 group-hover:text-blue-600 transition-colors min-h-[3rem]">
              {product.name}
            </h3>
            
            <div className="flex items-center space-x-1">
              <div className="flex items-center bg-green-600 text-white px-2 py-0.5 rounded text-xs font-semibold">
                <span>{product.rating}</span>
                <Star className="w-3 h-3 ml-1 fill-current" />
              </div>
              <span className="text-gray-500 text-xs">({product.reviews_count.toLocaleString()})</span>
            </div>

            <div className="flex items-center space-x-2 pt-1">
              <span className="text-2xl font-bold text-gray-900">₹{product.price.toLocaleString()}</span>
              {product.original_price > product.price && (
                <>
                  <span className="text-sm text-gray-400 line-through">₹{product.original_price.toLocaleString()}</span>
                  <span className="text-sm text-green-600 font-bold">{product.discount_percentage}% off</span>
                </>
              )}
            </div>

            <Button
              className="w-full bg-blue-600 hover:bg-blue-700 mt-3 font-semibold"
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