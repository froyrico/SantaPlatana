import { useState, useEffect } from 'react';
import { supabase, handleSupabaseError } from '../lib/supabase';
import { Product } from '../types';

export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);

      const { data, error: fetchError } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

      if (fetchError) {
        throw fetchError;
      }

      // Transform database format to app format
      const transformedProducts: Product[] = (data || []).map(item => ({
        id: item.id,
        name: item.name,
        description: item.description,
        price: Number(item.price),
        originalPrice: item.original_price ? Number(item.original_price) : undefined,
        category: item.category,
        images: Array.isArray(item.images) ? item.images : [],
        isNew: item.is_new,
        rating: Number(item.rating),
        reviews: item.reviews,
        dateAdded: item.created_at
      }));

      setProducts(transformedProducts);
    } catch (err) {
      setError(handleSupabaseError(err));
    } finally {
      setLoading(false);
    }
  };

  const addProduct = async (product: Omit<Product, 'id' | 'dateAdded'>) => {
    try {
      const { data, error: insertError } = await supabase
        .from('products')
        .insert({
          name: product.name,
          description: product.description,
          price: product.price,
          original_price: product.originalPrice || null,
          category: product.category,
          images: product.images,
          is_new: product.isNew || false,
          rating: product.rating || 5,
          reviews: product.reviews || 0
        })
        .select()
        .single();

      if (insertError) {
        throw insertError;
      }

      await fetchProducts(); // Refresh the list
      return data;
    } catch (err) {
      throw new Error(handleSupabaseError(err));
    }
  };

  const updateProduct = async (id: string, updates: Partial<Product>) => {
    try {
      const { error: updateError } = await supabase
        .from('products')
        .update({
          name: updates.name,
          description: updates.description,
          price: updates.price,
          original_price: updates.originalPrice || null,
          category: updates.category,
          images: updates.images,
          is_new: updates.isNew,
          rating: updates.rating,
          reviews: updates.reviews,
          updated_at: new Date().toISOString()
        })
        .eq('id', id);

      if (updateError) {
        throw updateError;
      }

      await fetchProducts(); // Refresh the list
    } catch (err) {
      throw new Error(handleSupabaseError(err));
    }
  };

  const deleteProduct = async (id: string) => {
    try {
      const { error: deleteError } = await supabase
        .from('products')
        .delete()
        .eq('id', id);

      if (deleteError) {
        throw deleteError;
      }

      await fetchProducts(); // Refresh the list
    } catch (err) {
      throw new Error(handleSupabaseError(err));
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return {
    products,
    loading,
    error,
    fetchProducts,
    addProduct,
    updateProduct,
    deleteProduct
  };
};