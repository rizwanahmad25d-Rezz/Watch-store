// scripts/seed.js
require('dotenv').config({ path: '.env.local' });
const mongoose = require('mongoose');

// Product schema
const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    price: { type: Number, required: true },
    description: { type: String },
    images: { type: [String], required: [true, 'Product image is required'] },
    category: { type: String },
    brand: { type: String },
    countInStock: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const Product = mongoose.models.Product || mongoose.model('Product', productSchema);

// ✅ 25 products
const products = [
  {
    name: 'Classic Steel Watch',
    slug: 'classic-steel-watch',
    price: 129,
    description: 'Elegant stainless steel watch for formal and casual wear.',
    images: ['/images/classic-steel.jpg'],
    category: 'Men',
    brand: 'ChronoElite',
    countInStock: 12,
  },
  {
    name: 'Sporty Chrono',
    slug: 'sporty-chrono',
    price: 199,
    description: 'Durable sports chronograph with water resistance.',
    images: ['/images/sporty-chrono.jpg'],
    category: 'Unisex',
    brand: 'SwiftTime',
    countInStock: 8,
  },
  {
    name: 'Luxury Gold Edition',
    slug: 'luxury-gold-edition',
    price: 499,
    description: 'Premium gold-plated luxury wristwatch with leather strap.',
    images: ['/images/luxury-gold.jpg'],
    category: 'Men',
    brand: 'GoldenEra',
    countInStock: 5,
  },
  {
    name: 'Elegant Rose',
    slug: 'elegant-rose',
    price: 220,
    description: 'Rose gold ladies watch with a minimal dial.',
    images: ['/images/elegant-rose.jpg'],
    category: 'Women',
    brand: 'FemiTime',
    countInStock: 10,
  },
  {
    name: 'Digital Pro',
    slug: 'digital-pro',
    price: 89,
    description: 'Digital multifunction watch with stopwatch and alarm.',
    images: ['/images/digital-pro.jpg'],
    category: 'Unisex',
    brand: 'TechnoTick',
    countInStock: 20,
  },
  {
    name: 'Ocean Diver',
    slug: 'ocean-diver',
    price: 350,
    description: 'Professional diver’s watch with 300m water resistance.',
    images: ['/images/ocean-diver.jpg'],
    category: 'Men',
    brand: 'AquaEdge',
    countInStock: 7,
  },
  {
    name: 'Minimal Black',
    slug: 'minimal-black',
    price: 110,
    description: 'All-black minimalist watch design for modern style.',
    images: ['/images/minimal-black.jpg'],
    category: 'Unisex',
    brand: 'UrbanTime',
    countInStock: 15,
  },
  {
    name: 'Diamond Lady',
    slug: 'diamond-lady',
    price: 650,
    description: 'Women’s luxury watch with diamond-studded bezel.',
    images: ['/images/diamond-lady.jpg'],
    category: 'Women',
    brand: 'Elegancia',
    countInStock: 4,
  },
  {
    name: 'Vintage Leather',
    slug: 'vintage-leather',
    price: 175,
    description: 'Classic vintage leather strap watch with retro dial.',
    images: ['/images/vintage-leather.jpg'],
    category: 'Men',
    brand: 'OldTown',
    countInStock: 9,
  },
  {
    name: 'Smart Hybrid',
    slug: 'smart-hybrid',
    price: 260,
    description: 'Hybrid smartwatch with fitness tracking and analog design.',
    images: ['/images/smart-hybrid.jpg'],
    category: 'Unisex',
    brand: 'NeoTime',
    countInStock: 14,
  },
  {
    name: 'Kids ColorFun',
    slug: 'kids-colorfun',
    price: 45,
    description: 'Colorful water-resistant kids’ watch with cartoon theme.',
    images: ['/images/kids-colorfun.jpg'],
    category: 'Kids',
    brand: 'FunTick',
    countInStock: 25,
  },
  {
    name: 'Titanium Pro',
    slug: 'titanium-pro',
    price: 399,
    description: 'Lightweight titanium body watch with sapphire glass.',
    images: ['/images/titanium-pro.jpg'],
    category: 'Men',
    brand: 'TitanX',
    countInStock: 6,
  },
  {
    name: 'Slim Silver',
    slug: 'slim-silver',
    price: 135,
    description: 'Ultra-slim silver watch for casual and formal use.',
    images: ['/images/slim-silver.jpg'],
    category: 'Unisex',
    brand: 'Slimora',
    countInStock: 18,
  },
  {
    name: 'Pilot Master',
    slug: 'pilot-master',
    price: 280,
    description: 'Aviation-inspired chronograph watch with large dial.',
    images: ['/images/pilot-master.jpg'],
    category: 'Men',
    brand: 'AeroTime',
    countInStock: 8,
  },
  {
    name: 'Pearl Shine',
    slug: 'pearl-shine',
    price: 210,
    description: 'Ladies watch with pearl dial and stainless bracelet.',
    images: ['/images/pearl-shine.jpg'],
    category: 'Women',
    brand: 'FemiTime',
    countInStock: 11,
  },
  {
    name: 'Carbon Sport',
    slug: 'carbon-sport',
    price: 320,
    description: 'Carbon fiber sports watch with bold accents.',
    images: ['/images/carbon-sport.jpg'],
    category: 'Unisex',
    brand: 'SwiftTime',
    countInStock: 9,
  },
  {
    name: 'Desert Sand',
    slug: 'desert-sand',
    price: 150,
    description: 'Beige desert-inspired watch with rugged strap.',
    images: ['/images/desert-sand.jpg'],
    category: 'Men',
    brand: 'ChronoElite',
    countInStock: 13,
  },
  {
    name: 'Royal Blue',
    slug: 'royal-blue',
    price: 230,
    description: 'Deep blue dial watch with polished stainless steel.',
    images: ['/images/royal-blue.jpg'],
    category: 'Unisex',
    brand: 'BlueWave',
    countInStock: 10,
  },
  {
    name: 'Field Explorer',
    slug: 'field-explorer',
    price: 190,
    description: 'Military-style watch with rugged durability.',
    images: ['/images/field-explorer.jpg'],
    category: 'Men',
    brand: 'RuggedPro',
    countInStock: 12,
  },
  {
    name: 'Crystal Bloom',
    slug: 'crystal-bloom',
    price: 275,
    description: 'Women’s crystal-embedded designer watch.',
    images: ['/images/crystal-bloom.jpg'],
    category: 'Women',
    brand: 'Elegancia',
    countInStock: 6,
  },
  {
    name: 'CityLife Modern',
    slug: 'citylife-modern',
    price: 160,
    description: 'Trendy urban-style modern wristwatch.',
    images: ['/images/citylife-modern.jpg'],
    category: 'Unisex',
    brand: 'UrbanTime',
    countInStock: 17,
  },
  {
    name: 'Forest Green',
    slug: 'forest-green',
    price: 145,
    description: 'Green dial and strap inspired by nature.',
    images: ['/images/forest-green.jpg'],
    category: 'Unisex',
    brand: 'EcoTick',
    countInStock: 10,
  },
  {
    name: 'Galaxy Spark',
    slug: 'galaxy-spark',
    price: 300,
    description: 'Space-inspired galaxy dial with luminous hands.',
    images: ['/images/galaxy-spark.jpg'],
    category: 'Unisex',
    brand: 'StarTime',
    countInStock: 8,
  },
  {
    name: 'Heritage Classic',
    slug: 'heritage-classic',
    price: 270,
    description: 'Classic design inspired by vintage heritage watches.',
    images: ['/images/heritage-classic.jpg'],
    category: 'Men',
    brand: 'OldTown',
    countInStock: 9,
  },
  {
    name: 'Aurora Lady',
    slug: 'aurora-lady',
    price: 325,
    description: 'Elegant ladies watch with aurora-inspired dial.',
    images: ['/images/aurora-lady.jpg'],
    category: 'Women',
    brand: 'FemiTime',
    countInStock: 7,
  },
];

async function seedDatabase() {
  try {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
      console.error('❌ MONGODB_URI not found in .env.local');
      process.exit(1);
    }

    await mongoose.connect(uri);
    console.log('✅ Connected to MongoDB');

    await Product.deleteMany({});
    console.log('🗑️ Cleared old products');

    await Product.insertMany(products);
    console.log(`🎉 Inserted ${products.length} products`);

    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  } catch (err) {
    console.error('❌ Seeding error:', err);
    process.exit(1);
  }
}

seedDatabase();
