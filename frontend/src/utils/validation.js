export function validateProductForm({ name, description, quantity, categories }) {
  const errors = {};

  const trimmedName = (name || '').trim();
  if (!trimmedName) {
    errors.name = 'Name is required';
  } else if (trimmedName.length > 100) {
    errors.name = 'Name must be at most 100 characters';
  }

  const trimmedDesc = (description || '').trim();
  if (!trimmedDesc) {
    errors.description = 'Description is required';
  } else if (trimmedDesc.length > 500) {
    errors.description = 'Description must be at most 500 characters';
  }

  const qty = Number(quantity);
  if (quantity === '' || quantity === null || quantity === undefined) {
    errors.quantity = 'Quantity is required';
  } else if (!Number.isInteger(qty) || qty < 0) {
    errors.quantity = 'Quantity must be a non-negative whole number';
  }

  if (!categories || categories.length === 0) {
    errors.categories = 'Select at least one category';
  }

  return errors;
}
