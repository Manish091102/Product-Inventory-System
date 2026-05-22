import Product from '../models/Product.js';
import Category from '../models/Category.js';

const DEFAULT_LIMIT = 10;

export const createProduct = async (req, res, next) => {
  try {
    const { name, description, quantity, categories } = req.body;

    const categoryCount = await Category.countDocuments({ _id: { $in: categories } });
    if (categoryCount !== categories.length) {
      return res.status(400).json({
        success: false,
        message: 'One or more selected categories are invalid',
      });
    }

    const product = await Product.create({
      name,
      description,
      quantity,
      categories,
    });

    const populated = await Product.findById(product._id)
      .populate('categories', 'name')
      .lean();

    res.status(201).json({ success: true, data: populated });
  } catch (error) {
    next(error);
  }
};

export const getProducts = async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(50, Math.max(1, parseInt(req.query.limit, 10) || DEFAULT_LIMIT));
    const search = (req.query.search || '').trim();
    const categoryParam = req.query.categories;

    const filter = {};

    if (search) {
      filter.name = { $regex: search, $options: 'i' };
    }

    if (categoryParam) {
      const categoryIds = Array.isArray(categoryParam)
        ? categoryParam
        : categoryParam.split(',').filter(Boolean);
      if (categoryIds.length > 0) {
        filter.categories = { $in: categoryIds };
      }
    }

    const skip = (page - 1) * limit;

    const [products, total] = await Promise.all([
      Product.find(filter)
        .populate('categories', 'name')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Product.countDocuments(filter),
    ]);

    const totalPages = Math.ceil(total / limit) || 1;

    res.json({
      success: true,
      data: products,
      pagination: {
        page,
        limit,
        total,
        totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    res.json({ success: true, message: 'Product deleted successfully' });
  } catch (error) {
    next(error);
  }
};
