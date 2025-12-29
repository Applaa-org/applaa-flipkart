import { useState, useEffect } from 'react';
import { useParams } from '@tanstack/react-router';
import Header from '@/components/Header';
import CategoryNav from '@/components/CategoryNav';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Star, ShoppingCart, Heart, Truck, Shield, RotateCcw, Zap } from 'lucide-react';
import { getProduct, type Product } from '@/lib/api';

export default function ProductDetail() {
  const { id } = useParams({ from: '/product/$id' });
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    loadProduct();
  }, [id]);

  async function loadProduct() {
    try {
      setLoading(true);
      const data = await getProduct(Number(id));
      setProduct(data);
    } catch (err: any) {
      console.error('Failed to load product:', err);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <CategoryNav />
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse">Loading...</div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <CategoryNav />
        <div className="container mx-auto px-4 py-8">
          <p>Product not found</p>
        </div>
      </div>
    );
  }

  const images = product.images?.length > 0 ? product.images : [product.image_url];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <CategoryNav />

      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="bg-white rounded-lg p-4 border">
              <img
                src={images[selectedImage] || `https://picsum.photos/600/600?random=${product.id}`}
                alt={product.name}
                className="w-full h-96 object-contain"
              />
            </div>
            <div className="flex space-x-2">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`border-2 rounded ${selectedImage === idx ? 'border-blue-600' : 'border-gray-300'}`}
                >
                  <img src={img} alt="" className="w-20 h-20 object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <p className="text-gray-600">{product.brand}</p>
              <h1 className="text-3xl font-bold mt-2">{product.name}</h1>
              <p className="text-gray-600 mt-2">{product.description}</p>
            </div>

            <div className="flex items-center space-x-2">
              <div className="flex items-center bg-green-600 text-white px-3 py-1 rounded">
                <span className="font-semibold">{product.rating}</span>
                <Star className="w-4 h-4 ml-1 fill-current" />
              </div>
              <span className="text-gray-600">{product.reviews_count.toLocaleString()} Ratings & Reviews</span>
            </div>

            <div className="border-t pt-6">
              <div className="flex items-baseline space-x-3">
                <span className="text-4xl font-bold">₹{product.price.toLocaleString()}</span>
                {product.original_price > product.price && (
                  <>
                    <span className="text-xl text-gray-400 line-through">
                      ₹{product.original_price.toLocaleString()}
                    </span>
                    <Badge className="bg-green-600 text-white text-lg">
                      {product.discount_percentage}% OFF
                    </Badge>
                  </>
                )}
              </div>
              <p className="text-green-600 font-semibold mt-2">
                You save ₹{(product.original_price - product.price).toLocaleString()}!
              </p>
            </div>

            <div className="space-y-3">
              <Button className="w-full bg-yellow-500 hover:bg-yellow-600 text-white text-lg py-6">
                <ShoppingCart className="w-5 h-5 mr-2" />
                Add to Cart
              </Button>
              <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white text-lg py-6">
                <Zap className="w-5 h-5 mr-2" />
                Buy Now
              </Button>
              <Button variant="outline" className="w-full text-lg py-6">
                <Heart className="w-5 h-5 mr-2" />
                Add to Wishlist
              </Button>
            </div>

            {/* Delivery & Services */}
            <Card>
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center space-x-3">
                  <Truck className="w-6 h-6 text-blue-600" />
                  <div>
                    <p className="font-semibold">Free Delivery</p>
                    <p className="text-sm text-gray-600">Delivery by 3-5 days</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <RotateCcw className="w-6 h-6 text-blue-600" />
                  <div>
                    <p className="font-semibold">7 Days Replacement</p>
                    <p className="text-sm text-gray-600">Easy returns policy</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Shield className="w-6 h-6 text-blue-600" />
                  <div>
                    <p className="font-semibold">Warranty</p>
                    <p className="text-sm text-gray-600">1 Year Manufacturer Warranty</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Specifications */}
        <Card className="mt-8">
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold mb-4">Specifications</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {product.specifications && Object.entries(product.specifications).map(([key, value]) => (
                <div key={key} className="flex justify-between border-b pb-2">
                  <span className="text-gray-600">{key}</span>
                  <span className="font-semibold">{value as string}</span>
                </div>
              ))}
              <div className="flex justify-between border-b pb-2">
                <span className="text-gray-600">Brand</span>
                <span className="font-semibold">{product.brand}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-gray-600">Category</span>
                <span className="font-semibold">{product.category}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Reviews Section */}
        <Card className="mt-8">
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold mb-4">Ratings & Reviews</h2>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="text-center">
                  <div className="text-4xl font-bold">{product.rating}</div>
                  <div className="flex items-center justify-center text-yellow-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm text-gray-600 mt-1">
                    {product.reviews_count.toLocaleString()} Reviews
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}