import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Category from '../models/Category.js';

dotenv.config();

const DEFAULT_CATEGORIES = [
  'Electronics',
  'Clothing',
  'Food & Beverages',
  'Home & Garden',
  'Sports',
  'Books',
  'Health & Beauty',
  'Toys',
  'Automotive',
  'Office Supplies',
];

const seed = async () => {
  try {
    const uri = process.env.MONGODB_URI;
    if (!uri) throw new Error('MONGODB_URI is not defined');

    await mongoose.connect(uri);
    console.log('Connected to MongoDB');

    for (const name of DEFAULT_CATEGORIES) {
      await Category.updateOne({ name }, { $setOnInsert: { name } }, { upsert: true });
    }

    const count = await Category.countDocuments();
    console.log(`Seeding complete. ${count} categories in database.`);
    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error.message);
    process.exit(1);
  }
};

seed();
