const API_URL = 'https://haix.ai/api';

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  original_price: number;
  discount_percentage: number;
  category: string;
  subcategory: string;
  brand: string;
  rating: number;
  reviews_count: number;
  image_url: string;
  images: string[];
  stock: number;
  seller_id: number;
  specifications: Record<string, string>;
  created_at: string;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  icon: string;
  product_count: number;
}

export interface CartItem {
  id: number;
  user_id: number;
  product_id: number;
  quantity: number;
  product?: Product;
  created_at: string;
}

export interface Order {
  id: number;
  user_id: number;
  total_amount: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  payment_method: string;
  shipping_address: string;
  created_at: string;
  items?: OrderItem[];
}

export interface OrderItem {
  id: number;
  order_id: number;
  product_id: number;
  quantity: number;
  price: number;
  product?: Product;
}

export interface Wishlist {
  id: number;
  user_id: number;
  product_id: number;
  product?: Product;
  created_at: string;
}

// Products API
export async function getProducts(category?: string, search?: string): Promise<Product[]> {
  let url = `${API_URL}/products`;
  const params = new URLSearchParams();
  if (category) params.append('category', category);
  if (search) params.append('search', search);
  if (params.toString()) url += `?${params.toString()}`;
  
  const response = await fetch(url);
  if (!response.ok) throw new Error('Failed to fetch products');
  return response.json();
}

export async function getProduct(id: number): Promise<Product> {
  const response = await fetch(`${API_URL}/products/${id}`);
  if (!response.ok) throw new Error('Failed to fetch product');
  return response.json();
}

// Categories API
export async function getCategories(): Promise<Category[]> {
  const response = await fetch(`${API_URL}/categories`);
  if (!response.ok) throw new Error('Failed to fetch categories');
  return response.json();
}

// Cart API
export async function getCart(userId: number): Promise<CartItem[]> {
  const response = await fetch(`${API_URL}/cart?user_id=${userId}`);
  if (!response.ok) throw new Error('Failed to fetch cart');
  return response.json();
}

export async function addToCart(userId: number, productId: number, quantity: number = 1): Promise<CartItem> {
  const response = await fetch(`${API_URL}/cart`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ user_id: userId, product_id: productId, quantity }),
  });
  if (!response.ok) throw new Error('Failed to add to cart');
  return response.json();
}

export async function updateCartItem(id: number, quantity: number): Promise<CartItem> {
  const response = await fetch(`${API_URL}/cart/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ quantity }),
  });
  if (!response.ok) throw new Error('Failed to update cart');
  return response.json();
}

export async function removeFromCart(id: number): Promise<void> {
  const response = await fetch(`${API_URL}/cart/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) throw new Error('Failed to remove from cart');
}

// Orders API
export async function getOrders(userId: number): Promise<Order[]> {
  const response = await fetch(`${API_URL}/orders?user_id=${userId}`);
  if (!response.ok) throw new Error('Failed to fetch orders');
  return response.json();
}

export async function createOrder(userId: number, totalAmount: number, shippingAddress: string, paymentMethod: string): Promise<Order> {
  const response = await fetch(`${API_URL}/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      user_id: userId,
      total_amount: totalAmount,
      shipping_address: shippingAddress,
      payment_method: paymentMethod,
      status: 'pending'
    }),
  });
  if (!response.ok) throw new Error('Failed to create order');
  return response.json();
}

// Wishlist API
export async function getWishlist(userId: number): Promise<Wishlist[]> {
  const response = await fetch(`${API_URL}/wishlist?user_id=${userId}`);
  if (!response.ok) throw new Error('Failed to fetch wishlist');
  return response.json();
}

export async function addToWishlist(userId: number, productId: number): Promise<Wishlist> {
  const response = await fetch(`${API_URL}/wishlist`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ user_id: userId, product_id: productId }),
  });
  if (!response.ok) throw new Error('Failed to add to wishlist');
  return response.json();
}

export async function removeFromWishlist(id: number): Promise<void> {
  const response = await fetch(`${API_URL}/wishlist/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) throw new Error('Failed to remove from wishlist');
}