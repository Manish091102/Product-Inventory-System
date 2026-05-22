import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Category from '../models/Category.js';
import Product from '../models/Product.js';

dotenv.config();

const SAMPLE_PRODUCTS = [
  {
    name: 'Wireless Optical Mouse',
    description: 'Ergonomic wireless mouse with 2.4GHz receiver and adjustable DPI.',
    quantity: 85,
    categories: ['Electronics', 'Office Supplies'],
  },
  {
    name: 'Mechanical Keyboard RGB',
    description: 'Tenkeyless mechanical keyboard with Cherry-style switches and RGB backlight.',
    quantity: 42,
    categories: ['Electronics'],
  },
  {
    name: 'Organic Cotton T-Shirt',
    description: 'Soft unisex crew-neck tee made from 100% organic cotton.',
    quantity: 120,
    categories: ['Clothing'],
  },
  {
    name: 'Performance Running Shoes',
    description: 'Lightweight running shoes with breathable mesh and cushioned sole.',
    quantity: 36,
    categories: ['Sports', 'Clothing'],
  },
  {
    name: 'Premium Green Tea Box',
    description: 'Assorted organic green tea bags, 50 count per box.',
    quantity: 200,
    categories: ['Food & Beverages'],
  },
  {
    name: 'Insulated Water Bottle 1L',
    description: 'Double-wall stainless steel bottle keeps drinks cold 24h or hot 12h.',
    quantity: 67,
    categories: ['Home & Garden', 'Sports'],
  },
  {
    name: 'Noise-Cancelling Headphones',
    description: 'Over-ear Bluetooth headphones with active noise cancellation.',
    quantity: 28,
    categories: ['Electronics'],
  },
  {
    name: 'Non-Slip Yoga Mat',
    description: '6mm thick eco-friendly yoga mat with carrying strap.',
    quantity: 54,
    categories: ['Sports', 'Health & Beauty'],
  },
  {
    name: 'Bestseller Fiction Bundle',
    description: 'Set of three popular fiction paperbacks for leisure reading.',
    quantity: 45,
    categories: ['Books'],
  },
  {
    name: 'Vitamin C Face Serum',
    description: 'Brightening serum with 15% vitamin C for daily skincare routine.',
    quantity: 73,
    categories: ['Health & Beauty'],
  },
  {
    name: 'Creative Building Blocks 500pc',
    description: 'Compatible building block set with 500 pieces and storage box.',
    quantity: 31,
    categories: ['Toys'],
  },
  {
    name: 'Universal Car Phone Mount',
    description: 'Vent-mounted phone holder with 360° rotation and firm grip.',
    quantity: 96,
    categories: ['Automotive'],
  },
  {
    name: 'Bamboo Desk Organizer',
    description: 'Multi-compartment desk caddy for pens, notes, and accessories.',
    quantity: 58,
    categories: ['Office Supplies', 'Home & Garden'],
  },
  {
    name: 'Artisan Dark Chocolate Assortment',
    description: 'Gift box of 24 handcrafted dark chocolate pieces.',
    quantity: 88,
    categories: ['Food & Beverages'],
  },
  {
    name: 'LED Desk Lamp Dimmable',
    description: 'USB-powered desk lamp with touch dimmer and adjustable arm.',
    quantity: 39,
    categories: ['Electronics', 'Home & Garden'],
  },
  {
    name: 'Thermal Winter Parka',
    description: 'Water-resistant insulated jacket for cold weather outdoor use.',
    quantity: 22,
    categories: ['Clothing'],
  },
  {
    name: 'Whey Protein Powder 2lb',
    description: 'Vanilla-flavored whey protein supplement, 30 servings per tub.',
    quantity: 64,
    categories: ['Health & Beauty', 'Food & Beverages'],
  },
  {
    name: 'Family Board Game Night Pack',
    description: 'Classic strategy board game suitable for ages 8 and up.',
    quantity: 47,
    categories: ['Toys', 'Books'],
  },
  {
    name: 'Stainless Garden Tool Set',
    description: 'Five-piece gardening kit including trowel, pruner, and gloves.',
    quantity: 33,
    categories: ['Home & Garden'],
  },
  {
    name: 'USB-C 7-in-1 Hub',
    description: 'Multi-port hub with HDMI, USB 3.0, SD card reader, and PD charging.',
    quantity: 51,
    categories: ['Electronics', 'Office Supplies'],
  },
];

const seed = async () => {
  try {
    const uri = process.env.MONGODB_URI;
    if (!uri) throw new Error('MONGODB_URI is not defined');

    await mongoose.connect(uri);
    console.log('Connected to MongoDB');

    const categories = await Category.find().lean();
    if (categories.length === 0) {
      throw new Error('No categories found. Run "npm run seed:categories" first.');
    }

    const categoryMap = Object.fromEntries(categories.map((c) => [c.name, c._id]));

    let created = 0;
    let updated = 0;
    let skipped = 0;

    for (const item of SAMPLE_PRODUCTS) {
      const categoryIds = item.categories.map((name) => categoryMap[name]).filter(Boolean);

      if (categoryIds.length === 0) {
        console.warn(`Skipping "${item.name}" — categories not found`);
        skipped++;
        continue;
      }

      const result = await Product.updateOne(
        { name: item.name },
        {
          $set: {
            description: item.description,
            quantity: item.quantity,
            categories: categoryIds,
          },
          $setOnInsert: { name: item.name },
        },
        { upsert: true }
      );

      if (result.upsertedCount > 0) created++;
      else if (result.modifiedCount > 0) updated++;
    }

    const total = await Product.countDocuments();
    console.log(`Product seeding complete.`);
    console.log(`  Created: ${created} | Updated: ${updated} | Skipped: ${skipped}`);
    console.log(`  Total products in database: ${total}`);

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('Product seeding failed:', error.message);
    process.exit(1);
  }
};

seed();
