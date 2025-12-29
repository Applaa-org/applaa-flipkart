import { useState, useEffect } from 'react';
import { useParams } from '@tanstack/react-router';
import Header from '@/components/Header';
import CategoryNav from '@/components/CategoryNav';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Star, ShoppingCart, Heart, Truck, Shield, RotateCcw, Zap, Loader2, ChevronLeft } from 'lucide-react';
import { getProduct, type Product } from '@/lib/api';
import { showSuccess } from '@/utils/toast';
import { Link } from '@tanstack/react-router';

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
        <div className="container mx-auto px-4 py-8 flex items-center justify-center min-h-[60vh]">
          <Loader2 className="w-12 h-12 animate-spin text-blue-600" />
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
          <Card className="p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">Product not found</h2>
            <p className="text-gray-600 mb-6">The product you're looking for doesn't exist.</p>
            <Link to="/">
              <Button>
                <ChevronLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
          </Card>
        </div>
      </div>
    );
  }

  const images = product.images?.length > 0 ? product.images : [
    product.image_url || `https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop&random=${product.id}`,
    `https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop&random=${product.id}`,
    `https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&h=600&fit=crop&random=${product.id}`,
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <CategoryNav />

      <main className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="mb-6 flex items-center text-sm text-gray-600">
          <Link to="/" className="hover:text-blue-600">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-400">{product.category}</span>
          <span className="mx-2">/</span>
          <span className="text-gray-900 font-semibold">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Image Gallery */}
          <div className="space-y-4">
            <Card className="overflow-hidden border-0 shadow-lg">
              <CardContent className="p-4">
                <div className="bg-gray-50 rounded-lg overflow-hidden">
                  <img
                    src={images[selectedImage]}
                    alt={product.name}
                    className="w-full h-96 object-contain"
                  />
                </div>
              </CardContent>
            </Card>
            <div className="flex space-x-3 overflow-x-auto pb-2">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`border-2 rounded-lg overflow-hidden flex-shrink-0 transition-all ${
                    selectedImage === idx ? 'border-blue-600 shadow-lg' : 'border-gray-300 hover:border-blue-400'
                  }`}
                >
                  <img src={img} alt="" className="w-20 h-20 object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <p className="text-sm text-gray-500 uppercase tracking-wide font-semibold">{product.brand}</p>
              <h1 className="text-3xl font-bold mt-2 text-gray-900">{product.name}</h1>
              <p className="text-gray-600 mt-3 leading-relaxed">{product.description}</p>
            </div>

            <div className="flex items-center space-x-3">
              <div className="flex items-center bg-green-600 text-white px-3 py-1.5 rounded shadow-md">
                <span className="font-bold text-lg">{product.rating}</span>
                <Star className="w-4 h-4 ml-1 fill-current" />
              </div>
              <span className="text-gray-700 font-semibold">
                {product.reviews_count.toLocaleString()} Ratings & Reviews
              </span>
            </div>

            <Card className="border-2 border-blue-100 bg-blue-50/50">
              <CardContent className="p-6">
                <p className="text-sm text-gray-600 mb-2">Special Price</p>
                <div className="flex items-baseline space-x-3">
                  <span className="text-4xl font-bold text-gray-900">₹{product.price.toLocaleString()}</span>
                  {product.original_price > product.price && (
                    <>
                      <span className="text-xl text-gray-400 line-through">
                        ₹{product.original_price.toLocaleString()}
                      </span>
                      <Badge className="bg-green-600 text-white text-base px-3 py-1">
                        {product.discount_percentage}% OFF
                      </Badge>
                    </>
                  )}
                </div>
                {product.original_price > product.price && (
                  <p className="text-green-600 font-bold mt-2 text-lg">
                    You save ₹{(product.original_price - product.price).toLocaleString()}!
                  </p>
                )}
              </CardContent>
            </Card>

            <div className="space-y-3">
              <Button 
                className="w-full bg-yellow-500 hover:bg-yellow-600 text-gray-900 text-lg py-6 font-bold shadow-lg hover:shadow-xl transition-all"
                onClick={() => showSuccess('Product added to cart!')}
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                Add to Cart
              </Button>
              <Button 
                className="w-full bg-orange-500 hover:bg-orange-600 text-white text-lg py-6 font-bold shadow-lg hover:shadow-xl transition-all"
                onClick={() => showSuccess('Proceeding to checkout!')}
              >
                <Zap className="w-5 h-5 mr-2" />
                Buy Now
              </Button>
              <Button 
                variant="outline" 
                className="w-full text-lg py-6 font-semibold border-2 hover:bg-gray-50"
                onClick={() => showSuccess('Added to wishlist!')}
              >
                <Heart className="w-5 h-5 mr-2 text-red-500" />
                Add to Wishlist
              </Button>
            </div>

            {/* Delivery & Services */}
            <Card className="shadow-md">
              <CardContent className="p-6 space-y-5">
                <h3 className="font-bold text-lg mb-4">Delivery & Services</h3>
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-blue-50 rounded-full">
                    <Truck className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Free Delivery</p>
                    <p className="text-sm text-gray-600">Delivery by 3-5 business days</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-green-50 rounded-full">
                    <RotateCcw className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">7 Days Replacement</p>
                    <p className="text-sm text-gray-600">Easy returns policy available</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-purple-50 rounded-full">
                    <Shield className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Warranty</p>
                    <p className="text-sm text-gray-600">1 Year Manufacturer Warranty</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {product.stock > 0 && (
              <div className="flex items-center space-x-2 text-green-600">
                <Badge className="bg-green-100 text-green-700 border-green-300">In Stock</Badge>
                <span className="text-sm font-semibold">{product.stock} units available</span>
              </div>
            )}
          </div>
        </div>

        {/* Specifications */}
        <Card className="mt-10 shadow-md">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">Product Specifications</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex justify-between border-b pb-3">
                <span className="text-gray-600 font-medium">Brand</span>
                <span className="font-semibold text-gray-900">{product.brand}</span>
              </div>
              <div className="flex justify-between border-b pb-3">
                <span className="text-gray-600 font-medium">Category</span>
                <span className="font-semibold text-gray-900">{product.category}</span>
              </div>
              {product.subcategory && (
                <div className="flex justify-between border-b pb-3">
                  <span className="text-gray-600 font-medium">Subcategory</span>
                  <span className="font-semibold text-gray-900">{product.subcategory}</span>
                </div>
              )}
              {product.specifications && Object.entries(product.specifications).map(([key, value]) => (
                <div key={key} className="flex justify-between border-b pb-3">
                  <span className="text-gray-600 font-medium">{key}</span>
                  <span className="font-semibold text-gray-900">{value as string}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Reviews Section */}
        <Card className="mt-10 shadow-md">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">Ratings & Reviews</h2>
            <div className="flex items-start space-x-8">
              <div className="text-center">
                <div className="text-5xl font-bold text-gray-900">{product.rating}</div>
                <div className="flex items-center justify-center text-yellow-500 my-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <p className="text-sm text-gray-600 font-semibold">
                  {product.reviews_count.toLocaleString()} Reviews
                </p>
              </div>
              <div className="flex-1">
                <div className="space-y-3">
                  {[5, 4, 3, 2, 1].map((rating) => (
                    <div key={rating} className="flex items-center space-x-3">
                      <span className="text-sm font-medium w-12">{rating} ★</span>
                      <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-green-600 rounded-full"
                          style={{ width: `${Math.random() * 80 + 10}%` }}
                        />
                      </div>
                      <span className="text-sm text-gray-600 w-16 text-right">
                        {Math.floor(Math.random() * 500)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}