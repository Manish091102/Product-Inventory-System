import { Link } from 'react-router-dom';
import PageHeader from '../components/layout/PageHeader';
import ProductFilters from '../components/ProductFilters';
import ProductList from '../components/ProductList';
import Pagination from '../components/Pagination';
import { useCategories } from '../context/CategoriesContext';
import { useProducts } from '../hooks/useProducts';

export default function InventoryPage() {
  const { categories } = useCategories();
  const {
    products,
    pagination,
    search,
    setSearch,
    categoryFilter,
    setCategoryFilter,
    setPage,
    loading,
    deletingId,
    deleteProduct,
  } = useProducts();

  return (
    <div className="page">
      <PageHeader
        title="Products"
        description={
          loading
            ? 'Loading inventory…'
            : `${pagination.total} ${pagination.total === 1 ? 'item' : 'items'} in inventory`
        }
        action={
          <Link to="/add" className="btn btn--primary btn--sm">
            + Add Product
          </Link>
        }
      />

      <div className="card">
        <ProductFilters
          search={search}
          onSearchChange={setSearch}
          categoryFilter={categoryFilter}
          onCategoryFilterChange={setCategoryFilter}
          categories={categories}
        />

        {loading ? (
          <div className="loading" aria-live="polite">
            <span className="loading__spinner" aria-hidden />
            <span>Loading products…</span>
          </div>
        ) : (
          <>
            <ProductList
              products={products}
              onDelete={deleteProduct}
              deletingId={deletingId}
            />
            <Pagination
              page={pagination.page}
              totalPages={pagination.totalPages}
              onPageChange={setPage}
            />
          </>
        )}
      </div>
    </div>
  );
}
