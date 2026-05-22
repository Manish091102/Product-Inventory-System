import { useState, useEffect, useCallback } from 'react';
import { api, ApiError } from '../api/client';
import { useDebounce } from './useDebounce';
import { useToast } from '../context/ToastContext';

const PAGE_LIMIT = 10;

export function useProducts() {
  const { showToast } = useToast();
  const [products, setProducts] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  const debouncedSearch = useDebounce(search);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.getProducts({
        page,
        limit: PAGE_LIMIT,
        search: debouncedSearch,
        categories: categoryFilter,
      });
      setProducts(res.data);
      setPagination(res.pagination);
    } catch {
      showToast('Failed to load products', 'error');
    } finally {
      setLoading(false);
    }
  }, [page, debouncedSearch, categoryFilter, showToast]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, categoryFilter]);

  const deleteProduct = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;

    setDeletingId(id);
    try {
      await api.deleteProduct(id);
      showToast('Product deleted', 'success');
      const remainingOnPage = products.length - 1;
      if (remainingOnPage === 0 && page > 1) {
        setPage((p) => p - 1);
      } else {
        fetchProducts();
      }
    } catch (err) {
      showToast(err instanceof ApiError ? err.message : 'Delete failed', 'error');
    } finally {
      setDeletingId(null);
    }
  };

  const resetToFirstPage = () => setPage(1);

  return {
    products,
    pagination,
    search,
    setSearch,
    categoryFilter,
    setCategoryFilter,
    page,
    setPage,
    loading,
    deletingId,
    fetchProducts,
    deleteProduct,
    resetToFirstPage,
  };
}
