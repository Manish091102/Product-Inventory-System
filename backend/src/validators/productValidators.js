import { body, param, query } from 'express-validator';
import mongoose from 'mongoose';

const objectId = (value) => mongoose.Types.ObjectId.isValid(value);

export const createProductRules = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ max: 100 })
    .withMessage('Name must be at most 100 characters'),
  body('description')
    .trim()
    .notEmpty()
    .withMessage('Description is required')
    .isLength({ max: 500 })
    .withMessage('Description must be at most 500 characters'),
  body('quantity')
    .notEmpty()
    .withMessage('Quantity is required')
    .isInt({ min: 0 })
    .withMessage('Quantity must be a non-negative integer'),
  body('categories')
    .isArray({ min: 1 })
    .withMessage('At least one category is required'),
  body('categories.*')
    .custom(objectId)
    .withMessage('Invalid category ID'),
];

export const listProductsRules = [
  query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
  query('limit').optional().isInt({ min: 1, max: 50 }).withMessage('Limit must be between 1 and 50'),
  query('search').optional().trim().isLength({ max: 100 }).withMessage('Search term too long'),
  query('categories')
    .optional()
    .custom((value) => {
      const ids = Array.isArray(value) ? value : value.split(',').filter(Boolean);
      return ids.every((id) => objectId(id));
    })
    .withMessage('Invalid category filter'),
];

export const productIdRule = [
  param('id').custom(objectId).withMessage('Invalid product ID'),
];
