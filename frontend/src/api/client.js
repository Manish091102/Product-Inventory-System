const API_BASE = import.meta.env.VITE_API_URL || '/api';

class ApiError extends Error {
  constructor(message, status, errors = []) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.errors = errors;
  }
}

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new ApiError(
      data.message || 'Something went wrong',
      res.status,
      data.errors || []
    );
  }

  return data;
}

export const api = {
  getCategories: () => request('/categories'),
  getProducts: (params) => {
    const search = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value === undefined || value === '' || value === null) return;
      if (Array.isArray(value)) {
        if (value.length) search.set(key, value.join(','));
      } else {
        search.set(key, String(value));
      }
    });
    return request(`/products?${search.toString()}`);
  },
  createProduct: (body) =>
    request('/products', { method: 'POST', body: JSON.stringify(body) }),
  deleteProduct: (id) => request(`/products/${id}`, { method: 'DELETE' }),
};

export { ApiError };
