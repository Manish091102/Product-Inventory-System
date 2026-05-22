import { useState } from 'react';
import { api, ApiError } from '../api/client';
import { validateProductForm } from '../utils/validation';
import MultiSelect from './MultiSelect';

const initialForm = { name: '', description: '', quantity: '', categories: [] };

export default function ProductForm({ categories, onSuccess, onError }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleCategories = (selected) => {
    setForm((prev) => ({ ...prev, categories: selected }));
    setErrors((prev) => ({ ...prev, categories: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateProductForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    try {
      await api.createProduct({
        name: form.name.trim(),
        description: form.description.trim(),
        quantity: parseInt(form.quantity, 10),
        categories: form.categories,
      });
      setForm(initialForm);
      setErrors({});
      onSuccess?.('Product added successfully');
    } catch (err) {
      if (err instanceof ApiError) {
        const fieldErrors = {};
        err.errors?.forEach(({ field, message }) => {
          fieldErrors[field] = message;
        });
        setErrors(fieldErrors);
        onError?.(err.message);
      } else {
        onError?.('Failed to add product. Please try again.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <div className="form__grid">
        <div className={`field ${errors.name ? 'field--error' : ''}`}>
          <label className="field__label" htmlFor="name">
            Name <span className="required">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            className="field__input"
            value={form.name}
            onChange={handleChange}
            placeholder="e.g. Wireless Mouse"
            maxLength={100}
            disabled={submitting}
          />
          {errors.name && <span className="field__error">{errors.name}</span>}
        </div>

        <div className={`field ${errors.quantity ? 'field--error' : ''}`}>
          <label className="field__label" htmlFor="quantity">
            Quantity <span className="required">*</span>
          </label>
          <input
            id="quantity"
            name="quantity"
            type="number"
            min="0"
            step="1"
            className="field__input"
            value={form.quantity}
            onChange={handleChange}
            placeholder="0"
            disabled={submitting}
          />
          {errors.quantity && <span className="field__error">{errors.quantity}</span>}
        </div>
      </div>

      <div className={`field ${errors.description ? 'field--error' : ''}`}>
        <label className="field__label" htmlFor="description">
          Description <span className="required">*</span>
        </label>
        <textarea
          id="description"
          name="description"
          className="field__input field__textarea"
          value={form.description}
          onChange={handleChange}
          placeholder="Brief product description"
          rows={4}
          maxLength={500}
          disabled={submitting}
        />
        {errors.description && (
          <span className="field__error">{errors.description}</span>
        )}
      </div>

      <MultiSelect
        id="form-categories"
        label={
          <>
            Categories <span className="required">*</span>
          </>
        }
        options={categories}
        value={form.categories}
        onChange={handleCategories}
        placeholder="Select one or more categories"
        error={errors.categories}
      />

      <div className="form__actions">
        <button type="submit" className="btn btn--primary" disabled={submitting}>
          {submitting ? 'Adding…' : 'Add Product'}
        </button>
      </div>
    </form>
  );
}
