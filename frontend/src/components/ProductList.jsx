import { Link } from 'react-router-dom';

function formatDate(iso) {
  return new Date(iso).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function ProductList({ products, onDelete, deletingId }) {
  if (products.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state__icon" aria-hidden>
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
          </svg>
        </div>
        <p className="empty-state__title">No products found</p>
        <p className="empty-state__hint">Try adjusting your search or filters, or add a new product.</p>
        <Link to="/add" className="btn btn--primary btn--sm">
          + Add Product
        </Link>
      </div>
    );
  }

  return (
    <ul className="product-grid">
      {products.map((product) => (
        <li key={product._id} className="product-card">
          <div className="product-card__body">
            <h3 className="product-card__name">{product.name}</h3>
            <div className="product-card__tags">
              {product.categories?.map((cat) => (
                <span key={cat._id} className="tag">
                  {cat.name}
                </span>
              ))}
            </div>
            <time className="product-card__date" dateTime={product.createdAt}>
              Added {formatDate(product.createdAt)}
            </time>
          </div>
          <button
            type="button"
            className="btn btn--danger btn--sm"
            onClick={() => onDelete(product._id)}
            disabled={deletingId === product._id}
            aria-label={`Delete ${product.name}`}
          >
            {deletingId === product._id ? 'Deleting…' : 'Delete'}
          </button>
        </li>
      ))}
    </ul>
  );
}
