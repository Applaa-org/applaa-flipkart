import { useState, useEffect } from 'react';
import { getProducts, type Product } from '@/lib/api';

export function useProducts(category?: string, search?: string) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadProducts();
  }, [category, search]);

  async function loadProducts() {
    try {
      setLoading(true);
      setError(null);
      const data = await getProducts(category, search);
      setProducts(data);
    } catch (err: any) {
      console.error('Failed to load products:', err);
      setError(err.message || 'Failed to load products');
    } finally {
      setLoading(false);
    }
  }

  return { products, loading, error, refresh: loadProducts };
}