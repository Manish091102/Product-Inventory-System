import { Router } from 'express';
import {
  createProduct,
  getProducts,
  deleteProduct,
} from '../controllers/productController.js';
import { handleValidation } from '../middleware/validate.js';
import {
  createProductRules,
  listProductsRules,
  productIdRule,
} from '../validators/productValidators.js';

const router = Router();

router.get('/', listProductsRules, handleValidation, getProducts);
router.post('/', createProductRules, handleValidation, createProduct);
router.delete('/:id', productIdRule, handleValidation, deleteProduct);

export default router;
