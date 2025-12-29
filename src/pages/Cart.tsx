import { useState } from 'react';
import Header from '@/components/Header';
import CategoryNav from '@/components/CategoryNav';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import { showSuccess } from '@/utils/toast';

export default function Cart() {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: 'Apple iPhone 15 Pro Max (256GB) - Natural Titanium',
      price: 134900,
      quantity: 1,
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=200&h=200&fit=crop',
      brand: 'Apple',
      inStock: true
    },
    {
      id: 2,
      name: 'Samsung Galaxy S24 Ultra 5G (Titanium Gray, 12GB, 256GB)',
      price: 124999,
      quantity: 1,
      image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=200&h=200&fit=crop',
      brand: 'Samsung',
      inStock: true
    },
  ]);

  const updateQuantity = (id: number, delta: number) => {
    setCartItems(items =>
      items.map(item =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const removeItem = (id: number) => {
    setCartItems(items => items.filter(item => item.id !== id));
    showSuccess('Item removed from cart');
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = subtotal * 0.1;
  const delivery = subtotal > 40000 ? 0 : 40;
  const total = subtotal - discount + delivery;

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <CategoryNav />
        <main className="container mx-auto px-4 py-16">
          <Card className="max-w-md mx-auto p-8 text-center">
            <ShoppingBag className="w-20 h-20 mx-auto text-gray-300 mb-4" />
            <h2 className="text-2xl font-bold mb-2">Your cart is empty</h2>
            <p className="text-gray-600 mb-6">Add items to get started</p>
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
        <h1 className="text-3xl font-bold mb-8">Shopping Cart ({cartItems.length} items)</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map(item => (
              <Card key={item.id} className="shadow-md hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-32 h-32 object-cover rounded border"
                    />
                    <div className="flex-1">
                      <p className="text-sm text-gray-500 uppercase tracking-wide font-semibold">{item.brand}</p>
                      <h3 className="font-semibold text-lg mt-1 mb-2">{item.name}</h3>
                      <p className="text-3xl font-bold text-gray-900">₹{item.price.toLocaleString()}</p>
                      {item.inStock ? (
                        <p className="text-green-600 text-sm font-semibold mt-2">In Stock</p>
                      ) : (
                        <p className="text-red-600 text-sm font-semibold mt-2">Out of Stock</p>
                      )}
                    </div>
                    <div className="flex flex-col items-end space-y-4">
                      <div className="flex items-center space-x-3 border rounded-lg p-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => updateQuantity(item.id, -1)}
                          className="h-8 w-8"
                        >
                          <Minus className="w-4 h-4" />
                        </Button>
                        <span className="font-bold text-lg w-8 text-center">
                          {item.quantity}
                        </span>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => updateQuantity(item.id, 1)}
                          className="h-8 w-8"
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeItem(item.id)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Remove
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div>
            <Card className="sticky top-24 shadow-lg">
              <CardContent className="p-6 space-y-4">
                <h2 className="text-2xl font-bold mb-4">Price Details</h2>
                <div className="space-y-3 text-lg">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Price ({cartItems.length} items)</span>
                    <span className="font-semibold">₹{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-green-600">
                    <span>Discount</span>
                    <span className="font-semibold">-₹{discount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Delivery Charges</span>
                    <span className={`font-semibold ${delivery === 0 ? 'text-green-600' : ''}`}>
                      {delivery === 0 ? 'FREE' : `₹${delivery}`}
                    </span>
                  </div>
                  <div className="border-t-2 pt-3 flex justify-between text-xl">
                    <span className="font-bold">Total Amount</span>
                    <span className="font-bold">₹{total.toLocaleString()}</span>
                  </div>
                </div>
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <p className="text-green-700 font-bold text-center">
                    You will save ₹{discount.toLocaleString()} on this order
                  </p>
                </div>
                <Button 
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white text-lg py-6 font-bold shadow-lg"
                  onClick={() => showSuccess('Order placed successfully!')}
                >
                  Place Order
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}