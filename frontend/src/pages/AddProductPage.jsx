import { useNavigate, Link } from 'react-router-dom';
import PageHeader from '../components/layout/PageHeader';
import ProductForm from '../components/ProductForm';
import { useCategories } from '../context/CategoriesContext';
import { useToast } from '../context/ToastContext';

export default function AddProductPage() {
  const navigate = useNavigate();
  const { categories } = useCategories();
  const { showToast } = useToast();

  return (
    <div className="page page--form">
      <PageHeader
        title="Add New Product"
        description="Fill in the details below. Product name must be unique."
        action={
          <Link to="/" className="btn btn--ghost btn--sm">
            ← Back to products
          </Link>
        }
      />

      <div className="card card--form">
        <ProductForm
          categories={categories}
          onSuccess={(msg) => {
            showToast(msg, 'success');
            navigate('/');
          }}
          onError={(msg) => showToast(msg, 'error')}
        />
      </div>
    </div>
  );
}
